#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_PERMISSION_PATH = "docs/content-licensing.md";

// The two ways the permission record can be supported. A record without a 'Permission basis' row is
// a legacy written-permission record; a present row must be exactly one of these values.
const WRITTEN_PERMISSION_BASIS = "written-permission";
const OWNER_ATTESTATION_BASIS = "owner-attestation";

// Owner attestations the checker accepts, by Backlog decision id and decision date (not an ISED
// permission date). Accepting another attestation needs a reviewed change to this list.
const ACCEPTED_OWNER_ATTESTATIONS = [{ decision: "decision-1", date: "2026-12-13" }];

// Exact cell values for an owner-attestation record. The attestation supplies no permission
// metadata and establishes no scope, so these rows must say so and nothing else.
const ATTESTATION_NOT_SUPPLIED = "Not supplied by owner";
const ATTESTATION_NOT_ESTABLISHED = "Not established by attestation";
const ATTESTATION_NOT_SUPPLIED_FIELDS = [
  "ISED reference number",
  "Permission date",
  "Permission scope",
  "Storage location for permission evidence",
];
const ATTESTATION_NOT_ESTABLISHED_FIELDS = [
  "Covered source artifacts",
  "Covers verbatim question text as app data",
  "Covers official reference sheet in app tools",
];
const ATTESTATION_KEYS = ["attested by", "decision", "decision date", "statement"];
const RELEASE_REVIEW_ERROR = "Release review status must be recorded as cleared, not blocked.";

// Words that negate, delay or undo a grant or a release review wherever they appear.
const NEGATING_WORDS = /\b(blocked|not|no|denied|refused|rejected|declined|pending|conditional|partial|revoked|withdrawn|rescinded|cancell?ed|expired|suspended)\b/iu;

export function extractPermissionRecord(markdown) {
  const headingMatch = markdown.match(/^## Permission record\s*$/mu);
  if (headingMatch === null || headingMatch.index === undefined) {
    throw new Error("docs/content-licensing.md does not contain a '## Permission record' section.");
  }

  const sectionStart = headingMatch.index + headingMatch[0].length;
  const rest = markdown.slice(sectionStart);
  const nextHeading = rest.search(/^##\s+/mu);
  const section = nextHeading === -1 ? rest : rest.slice(0, nextHeading);
  const fields = new Map();

  for (const line of section.split(/\r?\n/u)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|") || /^\|\s*-+\s*\|/u.test(trimmed) || /^\|\s*Field\s*\|/iu.test(trimmed)) {
      continue;
    }
    const cells = trimmed
      .slice(1, trimmed.endsWith("|") ? -1 : undefined)
      .split("|")
      .map((cell) => cell.trim());
    if (cells.length >= 2) {
      if (fields.has(cells[0])) {
        throw new Error(`Permission record has a duplicate '${cells[0]}' row; keep exactly one row per field.`);
      }
      fields.set(cells[0], cells.slice(1).join(" | "));
    }
  }

  return fields;
}

export function checkReleasePermission(markdown) {
  const { ok, errors } = evaluateReleasePermission(markdown);
  return { ok, errors };
}

// Returns the checker result plus the permission basis the record was evaluated under
// (undefined when the basis itself is missing, unknown or ambiguous).
export function evaluateReleasePermission(markdown) {
  let fields;
  try {
    fields = extractPermissionRecord(markdown);
  } catch (error) {
    return { ok: false, errors: [error instanceof Error ? error.message : String(error)], basis: undefined };
  }

  const hasAttestationRow = fields.has("Owner attestation");
  let basis = WRITTEN_PERMISSION_BASIS;
  if (fields.has("Permission basis")) {
    basis = fields.get("Permission basis").trim();
    if (basis !== WRITTEN_PERMISSION_BASIS && basis !== OWNER_ATTESTATION_BASIS) {
      return {
        ok: false,
        errors: [`Permission basis must be exactly '${WRITTEN_PERMISSION_BASIS}' or '${OWNER_ATTESTATION_BASIS}'.`],
        basis: undefined,
      };
    }
  } else if (hasAttestationRow) {
    return {
      ok: false,
      errors: [`An 'Owner attestation' row requires 'Permission basis' to be exactly '${OWNER_ATTESTATION_BASIS}'.`],
      basis: undefined,
    };
  }

  const errors = basis === OWNER_ATTESTATION_BASIS ? attestationErrors(fields) : writtenPermissionErrors(fields, hasAttestationRow);
  errors.push(...releaseReviewErrors(fields.get("Release review status") ?? ""));
  return { ok: errors.length === 0, errors, basis };
}

function writtenPermissionErrors(fields, hasAttestationRow) {
  const requestStatus = fields.get("Request status") ?? "";
  const referenceNumber = fields.get("ISED reference number") ?? "";
  const permissionDate = fields.get("Permission date") ?? "";
  const permissionScope = fields.get("Permission scope") ?? "";
  const coveredArtifacts = fields.get("Covered source artifacts") ?? "";
  const coversAppData = fields.get("Covers verbatim question text as app data") ?? "";
  const evidenceLocation = fields.get("Storage location for permission evidence") ?? "";

  const errors = [];
  if (hasAttestationRow) {
    errors.push(`A '${WRITTEN_PERMISSION_BASIS}' record must not include an 'Owner attestation' row.`);
  }
  if (!isGrantedStatus(requestStatus)) {
    errors.push("Request status must record ISED permission as granted.");
  }
  if (!isConcreteValue(referenceNumber)) {
    errors.push("ISED reference number must be recorded.");
  }
  const permissionDateMatch = permissionDate.match(/\b(\d{4}-\d{2}-\d{2})\b/u);
  if (!isConcreteValue(permissionDate) || permissionDateMatch === null || !isValidIsoDate(permissionDateMatch[1])) {
    errors.push("Permission date must be recorded in YYYY-MM-DD form.");
  }
  if (!isConcreteValue(permissionScope)) {
    errors.push("Permission scope must be recorded.");
  }
  if (!/^yes$/iu.test(coversAppData.trim())) {
    errors.push("'Covers verbatim question text as app data' must be exactly 'yes'.");
  }
  if (!isConcreteValue(coveredArtifacts)) {
    errors.push("Covered source artifacts must be recorded.");
  }
  if (!isConcreteValue(evidenceLocation)) {
    errors.push("Storage location for permission evidence must be recorded.");
  }
  return errors;
}

function attestationErrors(fields) {
  const errors = [];
  const attestation = parseOwnerAttestation(fields.get("Owner attestation"), fields.get("Permission holder") ?? "");
  errors.push(...attestation.errors);

  const requestStatus = fields.get("Request status") ?? "";
  const statusMatch = requestStatus.trim().match(/^Owner attestation accepted \((decision-\d+)\)/u);
  if (
    statusMatch === null
    || isGrantedStatus(requestStatus)
    || (attestation.decision !== undefined && statusMatch[1] !== attestation.decision)
  ) {
    errors.push(
      "Request status must start with 'Owner attestation accepted (decision-N)' for the attested decision and must not record a written grant.",
    );
  }

  for (const field of ATTESTATION_NOT_SUPPLIED_FIELDS) {
    if ((fields.get(field) ?? "").trim() !== ATTESTATION_NOT_SUPPLIED) {
      errors.push(`'${field}' must be exactly '${ATTESTATION_NOT_SUPPLIED}'; an owner attestation supplies no permission metadata.`);
    }
  }
  for (const field of ATTESTATION_NOT_ESTABLISHED_FIELDS) {
    if ((fields.get(field) ?? "").trim() !== ATTESTATION_NOT_ESTABLISHED) {
      errors.push(`'${field}' must be exactly '${ATTESTATION_NOT_ESTABLISHED}'; an owner attestation establishes no scope.`);
    }
  }
  return errors;
}

// Expected cell: "attested by: <owner>; decision: decision-N; decision date: YYYY-MM-DD; statement: <text>".
function parseOwnerAttestation(value, permissionHolder) {
  const invalid = (message) => ({ errors: [message], decision: undefined });
  if (value === undefined) {
    return invalid("An 'Owner attestation' row must be recorded for the owner-attestation basis.");
  }
  const format = "'attested by: <owner>; decision: decision-N; decision date: YYYY-MM-DD; statement: <text>'";
  for (const key of ATTESTATION_KEYS) {
    const occurrences = value.match(new RegExp(`\\b${key}\\s*:`, "giu")) ?? [];
    if (occurrences.length !== 1) {
      return invalid(`Owner attestation must contain exactly one '${key}:' part, in the form ${format}.`);
    }
  }
  const match = value.trim().match(/^attested by\s*:\s*([^;]+?)\s*;\s*decision\s*:\s*([^;]+?)\s*;\s*decision date\s*:\s*([^;]+?)\s*;\s*statement\s*:\s*(.+)$/iu);
  if (match === null) {
    return invalid(`Owner attestation must have the form ${format}.`);
  }
  const [, attestedBy, decision, decisionDate, statement] = match;
  const errors = [];
  if (!isConcreteValue(attestedBy) || attestedBy.trim() !== permissionHolder.trim()) {
    errors.push("Owner attestation 'attested by' must identify the owner and equal the 'Permission holder' row.");
  }
  const decisionAccepted = ACCEPTED_OWNER_ATTESTATIONS.some((accepted) => accepted.decision === decision && accepted.date === decisionDate);
  if (!decisionAccepted) {
    const accepted = ACCEPTED_OWNER_ATTESTATIONS.map((entry) => `${entry.decision} on ${entry.date}`).join(", ");
    errors.push(`Owner attestation must cite an accepted owner decision and its decision date (${accepted}).`);
  }
  if (
    statement.trim().length < 20
    || !/\battests?\s+that\s+ISED\s+permission\s+(?:was|has\s+been)\s+obtained\b/iu.test(statement)
    || NEGATING_WORDS.test(statement)
  ) {
    errors.push("Owner attestation statement must explicitly attest that ISED permission was obtained, without negating or conditional wording.");
  }
  return { errors, decision: decisionAccepted ? decision : undefined };
}

function releaseReviewErrors(releaseReview) {
  if (!/^cleared\b/iu.test(releaseReview.trim()) || NEGATING_WORDS.test(releaseReview)) {
    return [RELEASE_REVIEW_ERROR];
  }
  return [];
}

function isGrantedStatus(value) {
  const normalized = value.trim().toLowerCase();
  if (/\bnot\s+(?:yet\s+)?granted\b/u.test(normalized)) {
    return false;
  }
  if (/\b(revoked|withdrawn|rescinded|cancell?ed|expired|suspended)\b/u.test(normalized)) {
    return false;
  }

  // The status cell has several `;`-separated parts (e.g. "Drafted (...); sent: ...; granted: ...").
  // Exactly one part may mention a grant, and it must be the whole part: "granted: yes" or
  // "granted: YYYY-MM-DD", optionally followed by one bracketed note.
  const grantParts = normalized
    .split(";")
    .map((part) => part.trim())
    .filter((part) => /\bgranted\b/u.test(part));
  if (grantParts.length !== 1) {
    return false;
  }

  const grantMatch = grantParts[0].match(/^granted\s*:\s*(yes|\d{4}-\d{2}-\d{2})(?:\s*\(([^)]*)\))?$/u);
  if (grantMatch === null) {
    return false;
  }
  const note = grantMatch[2] ?? "";
  if (/\b(denied|refused|rejected|declined|pending|not|no|revoked|withdrawn|rescinded|conditional|partial)\b/u.test(note)) {
    return false;
  }

  const grantedValue = grantMatch[1];
  return grantedValue === "yes" || isValidIsoDate(grantedValue);
}

function isValidIsoDate(value) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/u);
  if (match === null) {
    return false;
  }

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  if (month < 1 || month > 12) {
    return false;
  }

  const daysInMonth = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  return day >= 1 && day <= daysInMonth;
}

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function isConcreteValue(value) {
  const normalized = value.trim().toLowerCase();
  return normalized.length > 0 && !/\b(pending|todo|tbd|fill\s+in|not\s+recorded)\b/u.test(normalized);
}

async function runCli(argv) {
  if (argv.includes("--self-test")) {
    runSelfTest();
    console.log("release permission gate self-test passed.");
    return 0;
  }

  const target = argv.find((arg) => !arg.startsWith("-")) ?? DEFAULT_PERMISSION_PATH;
  const markdown = await readFile(path.resolve(process.cwd(), target), "utf8");
  const result = evaluateReleasePermission(markdown);
  if (!result.ok) {
    console.error("release permission gate failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    return 1;
  }
  const basisSummary = result.basis === OWNER_ATTESTATION_BASIS
    ? "the owner attestation is recorded (no reference number, date or scope) and the release review is cleared"
    : "written ISED permission is recorded with a reference number and date and the release review is cleared";
  console.log(`release permission gate passed: ${basisSummary}. This does not authorize any deployment, upload or release by itself.`);
  return 0;
}

function runSelfTest() {
  const pending = permissionRecord({
    status: "Drafted (2026-09-28 owner decision); sent: pending; granted: pending",
    reference: "Pending: fill in permission reference number",
    date: "Pending: fill in permission date",
  });
  assert.deepEqual(checkReleasePermission(pending), {
    ok: false,
    errors: [
      "Request status must record ISED permission as granted.",
      "ISED reference number must be recorded.",
      "Permission date must be recorded in YYYY-MM-DD form.",
    ],
  });

  assert.deepEqual(checkReleasePermission(permissionRecord({
    status: "Granted: yes (written permission received)",
    reference: VALID_REFERENCE,
    date: VALID_PERMISSION_DATE,
  })), { ok: true, errors: [] });

  assert.deepEqual(checkReleasePermission(permissionRecord({
    status: "Granted: 2026-10-02 (written permission received)",
    reference: VALID_REFERENCE,
    date: VALID_PERMISSION_DATE,
  })), { ok: true, errors: [] });

  for (const status of [
    "Granted: no",
    "Granted: refused",
    "Granted: denied",
    "Granted: pending",
    "Granted: TBD",
    "Granted: not yet",
    "Not yet granted",
    "Not granted",
    "Permission requested; awaiting reply",
    "Granted: 2026-02-30",
    "Granted: yes but revoked 2026-11-01",
    "Sent: yes; granted: pending; granted: yes",
    "Granted: yes-ish",
    "Granted: 2026-10-02-revoked",
    "Granted: yes; later withdrawn",
    "Granted: yes (permission denied)",
    "Granted: yes (pending confirmation)",
    "Granted: 2026-10-02 (not for public release)",
  ]) {
    assert.deepEqual(checkReleasePermission(permissionRecord({
      status,
      reference: VALID_REFERENCE,
      date: VALID_PERMISSION_DATE,
    })), {
      ok: false,
      errors: ["Request status must record ISED permission as granted."],
    });
  }

  const duplicateStatus = permissionRecord({
    status: "Granted: no",
    reference: VALID_REFERENCE,
    date: VALID_PERMISSION_DATE,
  }).replace("| Request status | Granted: no |", "| Request status | Granted: no |\n| Request status | Granted: yes |");
  assert.equal(checkReleasePermission(duplicateStatus).ok, false);
  assert.match(checkReleasePermission(duplicateStatus).errors.join("\n"), /duplicate 'Request status' row/u);

  for (const [field, overrides, message] of [
    ["scope", { scope: "Pending: paste concise scope from written permission" }, "Permission scope must be recorded."],
    ["app data", { coversAppData: "Pending" }, "'Covers verbatim question text as app data' must be exactly 'yes'."],
    ["app data", { coversAppData: "no" }, "'Covers verbatim question text as app data' must be exactly 'yes'."],
    ["app data", { coversAppData: "yes, except the apps" }, "'Covers verbatim question text as app data' must be exactly 'yes'."],
    ["artifacts", { artifacts: "Pending scope: request includes the Basic bank" }, "Covered source artifacts must be recorded."],
    ["evidence", { evidence: "Pending: private owner records" }, "Storage location for permission evidence must be recorded."],
    ["review", { review: "Blocked until scope is recorded" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Not cleared" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Denied" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Ready pending approval" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Cleared pending legal review" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Cleared on 2026-10-02; later revoked" }, RELEASE_REVIEW_ERROR],
    ["review", { review: "Cleared on 2026-10-02 (withdrawn)" }, RELEASE_REVIEW_ERROR],
  ]) {
    const result = checkReleasePermission(permissionRecord({
      status: "Granted: yes",
      reference: VALID_REFERENCE,
      date: VALID_PERMISSION_DATE,
      ...overrides,
    }));
    assert.deepEqual(result, { ok: false, errors: [message] }, `${field} override should fail`);
  }

  const impossibleDate = permissionRecord({
    status: "Granted: yes",
    reference: VALID_REFERENCE,
    date: "2026-13-40",
  });
  assert.deepEqual(checkReleasePermission(impossibleDate), {
    ok: false,
    errors: ["Permission date must be recorded in YYYY-MM-DD form."],
  });

  const missingDate = permissionRecord({
    status: "Granted: yes",
    reference: VALID_REFERENCE,
    date: "October 2, 2026",
  });
  assert.deepEqual(checkReleasePermission(missingDate), {
    ok: false,
    errors: ["Permission date must be recorded in YYYY-MM-DD form."],
  });

  runWrittenBasisSelfTest();
  runOwnerAttestationSelfTest();
  runLiveRecordSelfTest();
}

const VALID_REFERENCE = "ISED-ABC-12345";
const VALID_PERMISSION_DATE = "2026-10-02";

function permissionRecord({
  status,
  reference,
  date,
  scope = "Reproduce the ISED Basic and Advanced question-bank text verbatim (EN/FR) as structured app data in the web and Apple apps, including future revisions",
  artifacts = "Basic 2025 question bank TXT and PDF; Advanced question bank",
  coversAppData = "yes",
  evidence = "Owner's private records",
  review = "Cleared on 2026-10-03 against the recorded scope",
  extraRows = [],
}) {
  return recordFromRows([
    ["Permission holder", "Owner / project maintainer"],
    ["Request status", status],
    ["ISED reference number", reference],
    ["Permission date", date],
    ["Permission scope", scope],
    ["Covered source artifacts", artifacts],
    ["Covers verbatim question text as app data", coversAppData],
    ["Storage location for permission evidence", evidence],
    ["Release review status", review],
    ...extraRows,
  ]);
}

function recordFromRows(rows) {
  const table = rows.map(([field, value]) => `| ${field} | ${value} |`).join("\n");
  return `# Content licensing and attribution plan\n\n## Permission record\n\n| Field | Value |\n|---|---|\n${table}\n\n## Interim private-development policy\n`;
}

const VALID_ATTESTATION_STATEMENT = "The owner attests that ISED permission was obtained and asks that it be accepted without further proof.";
const VALID_OWNER_ATTESTATION = `attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`;
const VALID_ATTESTATION_REVIEW = "Cleared on 2027-01-15 after the release-candidate pass and owner release approval";

// Rows of a valid owner-attestation record; `overrides` replace a row's value, `omit` drops rows,
// `extraRows` append (possibly duplicate) rows.
function attestationRecord({ overrides = {}, omit = [], extraRows = [] } = {}) {
  const rows = [
    ["Permission holder", "Owner / project maintainer"],
    ["Permission basis", OWNER_ATTESTATION_BASIS],
    ["Owner attestation", VALID_OWNER_ATTESTATION],
    ["Request status", "Owner attestation accepted (decision-1); no written ISED permission record exists"],
    ["ISED reference number", ATTESTATION_NOT_SUPPLIED],
    ["Permission date", ATTESTATION_NOT_SUPPLIED],
    ["Permission scope", ATTESTATION_NOT_SUPPLIED],
    ["Covered source artifacts", ATTESTATION_NOT_ESTABLISHED],
    ["Covers verbatim question text as app data", ATTESTATION_NOT_ESTABLISHED],
    ["Covers official reference sheet in app tools", ATTESTATION_NOT_ESTABLISHED],
    ["Storage location for permission evidence", ATTESTATION_NOT_SUPPLIED],
    ["Release review status", VALID_ATTESTATION_REVIEW],
  ]
    .filter(([field]) => !omit.includes(field))
    .map(([field, value]) => [field, field in overrides ? overrides[field] : value]);
  return recordFromRows([...rows, ...extraRows]);
}

function runWrittenBasisSelfTest() {
  const written = {
    status: "Granted: yes (written permission received)",
    reference: VALID_REFERENCE,
    date: VALID_PERMISSION_DATE,
  };
  // An explicit written basis behaves like a legacy record without a basis row.
  const explicitWritten = permissionRecord({ ...written, extraRows: [["Permission basis", WRITTEN_PERMISSION_BASIS]] });
  assert.deepEqual(evaluateReleasePermission(explicitWritten), { ok: true, errors: [], basis: WRITTEN_PERMISSION_BASIS });
  assert.deepEqual(evaluateReleasePermission(permissionRecord(written)), { ok: true, errors: [], basis: WRITTEN_PERMISSION_BASIS });

  // A written record may not borrow the attestation, and the attestation may not stand in for written fields.
  const mixed = permissionRecord({ ...written, extraRows: [["Owner attestation", VALID_OWNER_ATTESTATION]] });
  assert.equal(checkReleasePermission(mixed).ok, false);
  assert.equal(evaluateReleasePermission(mixed).basis, undefined);
  const mixedWithBasis = permissionRecord({
    ...written,
    extraRows: [["Permission basis", WRITTEN_PERMISSION_BASIS], ["Owner attestation", VALID_OWNER_ATTESTATION]],
  });
  assert.deepEqual(checkReleasePermission(mixedWithBasis), {
    ok: false,
    errors: [`A '${WRITTEN_PERMISSION_BASIS}' record must not include an 'Owner attestation' row.`],
  });
  for (const basis of ["", "granted", "Written-Permission", "attestation", "written-permission; owner-attestation", "unknown"]) {
    const result = checkReleasePermission(permissionRecord({ ...written, extraRows: [["Permission basis", basis]] }));
    assert.deepEqual(result, {
      ok: false,
      errors: [`Permission basis must be exactly '${WRITTEN_PERMISSION_BASIS}' or '${OWNER_ATTESTATION_BASIS}'.`],
    }, `basis '${basis}' should fail`);
  }
}

function runOwnerAttestationSelfTest() {
  assert.deepEqual(evaluateReleasePermission(attestationRecord()), { ok: true, errors: [], basis: OWNER_ATTESTATION_BASIS });
  assert.deepEqual(checkReleasePermission(attestationRecord()), { ok: true, errors: [] });
  // A long, historical request status is fine as long as it starts with the acceptance and claims no grant.
  assert.equal(checkReleasePermission(attestationRecord({
    overrides: {
      "Request status": "Owner attestation accepted (decision-1); no written ISED permission record exists. History: request sent 2026-10-02; granted: pending",
    },
  })).ok, true);

  // The attestation never clears the release review: every non-cleared review still fails.
  for (const review of [
    "Blocked until the release-candidate pass and explicit owner release approval",
    "Pending",
    "Not cleared",
    "Ready pending approval",
    "Cleared pending legal review",
    "Cleared on 2027-01-15; later revoked",
    "Uncleared",
    "",
  ]) {
    assert.deepEqual(
      checkReleasePermission(attestationRecord({ overrides: { "Release review status": review } })),
      { ok: false, errors: [RELEASE_REVIEW_ERROR] },
      `attested record with review '${review}' should fail`,
    );
  }
  assert.deepEqual(
    checkReleasePermission(attestationRecord({ omit: ["Release review status"] })),
    { ok: false, errors: [RELEASE_REVIEW_ERROR] },
  );

  // Unknown, missing or ambiguous basis and attestation rows fail closed.
  assert.equal(checkReleasePermission(attestationRecord({ overrides: { "Permission basis": "owner attestation" } })).ok, false);
  assert.equal(checkReleasePermission(attestationRecord({ overrides: { "Permission basis": "Owner-Attestation" } })).ok, false);
  assert.equal(checkReleasePermission(attestationRecord({ overrides: { "Permission basis": WRITTEN_PERMISSION_BASIS } })).ok, false);
  assert.match(
    checkReleasePermission(attestationRecord({ omit: ["Permission basis"] })).errors.join("\n"),
    /requires 'Permission basis'/u,
  );
  assert.match(
    checkReleasePermission(attestationRecord({ omit: ["Owner attestation"] })).errors.join("\n"),
    /'Owner attestation' row must be recorded/u,
  );
  for (const duplicate of [
    ["Permission basis", OWNER_ATTESTATION_BASIS],
    ["Owner attestation", VALID_OWNER_ATTESTATION],
    ["Request status", "Owner attestation accepted (decision-1)"],
    ["Permission date", ATTESTATION_NOT_SUPPLIED],
    ["Release review status", VALID_ATTESTATION_REVIEW],
  ]) {
    const result = checkReleasePermission(attestationRecord({ extraRows: [duplicate] }));
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), new RegExp(`duplicate '${duplicate[0]}' row`, "u"));
  }

  // The attestation must identify the owner, an accepted decision, its date and an explicit statement.
  const attestation = (parts) => ({ "Owner attestation": parts });
  const OWNER_ERROR = "Owner attestation 'attested by' must identify the owner and equal the 'Permission holder' row.";
  const DECISION_ERROR = "Owner attestation must cite an accepted owner decision and its decision date (decision-1 on 2026-12-13).";
  const STATEMENT_ERROR = "Owner attestation statement must explicitly attest that ISED permission was obtained, without negating or conditional wording.";
  const FORMAT_ERROR = "Owner attestation must have the form 'attested by: <owner>; decision: decision-N; decision date: YYYY-MM-DD; statement: <text>'.";
  const cases = [
    ["a different holder", `attested by: Someone Else; decision: decision-1; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`, [OWNER_ERROR]],
    ["a blank owner", `attested by: ; decision: decision-1; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`, [OWNER_ERROR]],
    ["an unknown decision", `attested by: Owner / project maintainer; decision: decision-9; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`, [DECISION_ERROR]],
    ["a malformed decision", `attested by: Owner / project maintainer; decision: the owner decided; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`, [DECISION_ERROR]],
    ["a wrong date", `attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-10-02; statement: ${VALID_ATTESTATION_STATEMENT}`, [DECISION_ERROR]],
    ["an invalid date", `attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-02-30; statement: ${VALID_ATTESTATION_STATEMENT}`, [DECISION_ERROR]],
    ["a missing date", `attested by: Owner / project maintainer; decision: decision-1; statement: ${VALID_ATTESTATION_STATEMENT}`, null],
    ["a missing statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13", null],
    ["an empty statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement:", [FORMAT_ERROR]],
    ["a vague statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: owner attestation", [STATEMENT_ERROR]],
    ["a negated statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: The owner attests that ISED permission was not obtained.", [STATEMENT_ERROR]],
    ["a conditional statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: The owner attests that ISED permission was obtained, pending ISED confirmation.", [STATEMENT_ERROR]],
    ["a statement about something else", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: The owner accepts the risk of the history purge being canceled.", [STATEMENT_ERROR]],
    ["a bare magic phrase", "Owner attestation accepted (decision-1) 2026-12-13", null],
    ["reordered parts", `decision: decision-1; attested by: Owner / project maintainer; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`, [FORMAT_ERROR]],
    ["a duplicate key", `attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT} decision: decision-2`, [
      "Owner attestation must contain exactly one 'decision:' part, in the form 'attested by: <owner>; decision: decision-N; decision date: YYYY-MM-DD; statement: <text>'.",
    ]],
  ];
  for (const [name, value, expected] of cases) {
    const result = checkReleasePermission(attestationRecord({ overrides: attestation(value) }));
    assert.equal(result.ok, false, `attestation with ${name} should fail`);
    if (expected !== null) {
      assert.deepEqual(result.errors, expected, `attestation with ${name}`);
    }
  }

  // The attestation date is the owner decision date and cannot be passed off as a permission date,
  // and no permission metadata or scope may be invented or inferred.
  const unsuppliedError = (field) => `'${field}' must be exactly '${ATTESTATION_NOT_SUPPLIED}'; an owner attestation supplies no permission metadata.`;
  const unestablishedError = (field) => `'${field}' must be exactly '${ATTESTATION_NOT_ESTABLISHED}'; an owner attestation establishes no scope.`;
  for (const field of ATTESTATION_NOT_SUPPLIED_FIELDS) {
    for (const value of [VALID_REFERENCE, VALID_PERMISSION_DATE, "2026-12-13", "Pending", "", "not supplied by owner", `${ATTESTATION_NOT_SUPPLIED} (see decision-1)`, "yes"]) {
      assert.deepEqual(
        checkReleasePermission(attestationRecord({ overrides: { [field]: value } })),
        { ok: false, errors: [unsuppliedError(field)] },
        `${field} = '${value}' should fail`,
      );
    }
    assert.deepEqual(checkReleasePermission(attestationRecord({ omit: [field] })), { ok: false, errors: [unsuppliedError(field)] });
  }
  for (const field of ATTESTATION_NOT_ESTABLISHED_FIELDS) {
    for (const value of ["yes", "Basic 2025 question bank TXT and PDF; Advanced question bank", "Official Basic exam reference sheet", "Pending", ""]) {
      assert.deepEqual(
        checkReleasePermission(attestationRecord({ overrides: { [field]: value } })),
        { ok: false, errors: [unestablishedError(field)] },
        `${field} = '${value}' should fail`,
      );
    }
    assert.deepEqual(checkReleasePermission(attestationRecord({ omit: [field] })), { ok: false, errors: [unestablishedError(field)] });
  }

  // The attestation is not a written grant, and the request status must name the same decision.
  const STATUS_ERROR = "Request status must start with 'Owner attestation accepted (decision-N)' for the attested decision and must not record a written grant.";
  for (const status of [
    "Granted: yes",
    "Granted: 2026-12-13",
    "Owner attestation accepted (decision-1); granted: yes",
    "Owner attestation accepted (decision-2)",
    "Owner attestation accepted",
    "Owner attestation pending (decision-1)",
    "Drafted; sent: 2026-10-02; granted: pending",
    "",
  ]) {
    assert.deepEqual(
      checkReleasePermission(attestationRecord({ overrides: { "Request status": status } })),
      { ok: false, errors: [STATUS_ERROR] },
      `status '${status}' should fail`,
    );
  }
  assert.equal(checkReleasePermission(attestationRecord({ omit: ["Request status"] })).ok, false);
  assert.equal(checkReleasePermission(attestationRecord({ omit: ["Permission holder"] })).ok, false);

  // Several faults are all reported.
  const partial = checkReleasePermission(attestationRecord({
    overrides: {
      "Request status": "pending",
      "Permission date": "Pending",
      "Release review status": "Blocked",
    },
  }));
  assert.deepEqual(partial.errors, [STATUS_ERROR, unsuppliedError("Permission date"), RELEASE_REVIEW_ERROR]);
}

// The live record in docs/content-licensing.md: its owner-attestation basis must be well formed, and
// the only thing that may stop the real gate is the release review status, which stays Blocked until
// the release-candidate pass and the owner's explicit release approval.
function runLiveRecordSelfTest() {
  const livePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", DEFAULT_PERMISSION_PATH);
  const live = readFileSync(livePath, "utf8");
  const result = evaluateReleasePermission(live);
  assert.equal(result.basis, OWNER_ATTESTATION_BASIS, "the live permission record must use the owner-attestation basis");
  assert.deepEqual(
    result.errors.filter((error) => error !== RELEASE_REVIEW_ERROR),
    [],
    "the live permission record may only fail on its release review status",
  );

  // The live record passes once, and only once, a cleared release review is substituted.
  const reviewRow = /^\|\s*Release review status\s*\|.*$/mu;
  assert.match(live, reviewRow);
  const cleared = live.replace(reviewRow, `| Release review status | ${VALID_ATTESTATION_REVIEW} |`);
  assert.deepEqual(evaluateReleasePermission(cleared), { ok: true, errors: [], basis: OWNER_ATTESTATION_BASIS });
  const blocked = live.replace(reviewRow, "| Release review status | Blocked |");
  assert.deepEqual(checkReleasePermission(blocked), { ok: false, errors: [RELEASE_REVIEW_ERROR] });
}

function isDirectCliInvocation() {
  return process.argv[1] !== undefined && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
}

if (isDirectCliInvocation()) {
  runCli(process.argv.slice(2)).then((exitCode) => {
    process.exitCode = exitCode;
  }).catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`release permission gate error: ${message}`);
    process.exitCode = 1;
  });
}
