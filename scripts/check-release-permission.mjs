#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_PERMISSION_PATH = "docs/content-licensing.md";

// The two ways the permission record can be supported. A record without a 'Permission basis' row is
// a legacy written-permission record; a present row must be exactly one of these values.
const WRITTEN_PERMISSION_BASIS = "written-permission";
const OWNER_ATTESTATION_BASIS = "owner-attestation";

// Owner attestations the checker accepts. Each entry pins the exact owner attestation cell and the
// exact request status for one Backlog decision (the date is the owner decision date, not an ISED
// permission date). Anything else, including a reworded statement or an appended status note, fails;
// accepting another attestation needs a reviewed change to this list.
const ACCEPTED_OWNER_ATTESTATIONS = [
  {
    decision: "decision-1",
    date: "2026-12-13",
    holder: "Owner / project maintainer",
    statement: "The owner attests that ISED permission was obtained and asks that it be accepted without further proof.",
    requestStatus: "Owner attestation accepted (decision-1); no written ISED permission record exists in this repository.",
  },
];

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
// The only rows an owner-attestation record may have; any other row (including case variants) fails.
const ATTESTATION_ALLOWED_FIELDS = new Set([
  "Permission holder",
  "Permission basis",
  "Owner attestation",
  "Request status",
  ...ATTESTATION_NOT_SUPPLIED_FIELDS,
  ...ATTESTATION_NOT_ESTABLISHED_FIELDS,
  "Release review status",
]);
// Field names a written-permission record may use; case or spacing variants of these are rejected.
const WRITTEN_KNOWN_FIELDS = new Set([...ATTESTATION_ALLOWED_FIELDS]);

// Release actions an owner-attested review can clear, one per gated action. The checker is run by
// deploy-web.yml with the default action, so only a review that names web-deploy opens that gate.
const RELEASE_ACTIONS = ["web-deploy", "repository-public", "external-testflight", "app-store-submission"];
const DEFAULT_RELEASE_ACTION = "web-deploy";

// Legacy (written-permission) release review predicate: a status that starts with "Cleared" and has
// no negating word. It is deliberately loose and is kept only for written-permission records; the
// owner-attestation basis uses the strict syntax below.
const RELEASE_REVIEW_ERROR = "Release review status must be recorded as cleared, not blocked.";
const ATTESTATION_REVIEW_FORMAT = `Cleared on YYYY-MM-DD for: <action>[, <action>] (actions: ${RELEASE_ACTIONS.join(", ")})`;
const ATTESTATION_REVIEW_ERROR = `Release review status must be recorded as cleared, not blocked: '${ATTESTATION_REVIEW_FORMAT}' with a real calendar date.`;

// Words that negate, delay or undo a grant or a legacy release review wherever they appear.
const NEGATING_WORDS = /\b(blocked|not|no|denied|refused|rejected|declined|pending|conditional|partial|revoked|withdrawn|rescinded|cancell?ed|expired|suspended)\b/iu;

// Reads the data rows of the table under '## Permission record': lines starting with '|', except the
// 'Field | Value' header and the separator line. Only those rows are fields; other text is ignored.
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

export function checkReleasePermission(markdown, options) {
  const { ok, errors } = evaluateReleasePermission(markdown, options);
  return { ok, errors };
}

// Returns the checker result plus the permission basis the record was evaluated under
// (undefined when the basis itself is missing, unknown or ambiguous).
export function evaluateReleasePermission(markdown, { action = DEFAULT_RELEASE_ACTION } = {}) {
  if (!RELEASE_ACTIONS.includes(action)) {
    return { ok: false, errors: [`Unknown release action '${action}'; use one of: ${RELEASE_ACTIONS.join(", ")}.`], basis: undefined };
  }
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

  const releaseReview = fields.get("Release review status") ?? "";
  const errors = basis === OWNER_ATTESTATION_BASIS
    ? [...attestationErrors(fields), ...attestationReviewErrors(releaseReview, action)]
    : [...writtenPermissionErrors(fields, hasAttestationRow), ...legacyReleaseReviewErrors(releaseReview)];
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
  for (const field of fields.keys()) {
    if (isFieldNameVariant(field)) {
      errors.push(`Row '${field}' is a case or spacing variant of a recognised field; use the exact field name.`);
    }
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

function isFieldNameVariant(field) {
  const lowered = field.trim().replace(/\s+/gu, " ").toLowerCase();
  return !WRITTEN_KNOWN_FIELDS.has(field) && [...WRITTEN_KNOWN_FIELDS].some((known) => known.toLowerCase() === lowered);
}

function attestationErrors(fields) {
  const errors = [];
  for (const field of fields.keys()) {
    if (!ATTESTATION_ALLOWED_FIELDS.has(field)) {
      errors.push(`Unexpected row '${field}' in an owner-attestation record; an attestation supplies no further permission details.`);
    }
  }

  // The attestation cell and the request status must match one accepted owner attestation exactly.
  const attestation = fields.get("Owner attestation");
  const accepted = attestation === undefined
    ? undefined
    : ACCEPTED_OWNER_ATTESTATIONS.find((entry) => attestation.trim() === expectedAttestationCell(entry));
  if (attestation === undefined) {
    errors.push("An 'Owner attestation' row must be recorded for the owner-attestation basis.");
  } else if (accepted === undefined) {
    const expected = ACCEPTED_OWNER_ATTESTATIONS.map((entry) => `'${expectedAttestationCell(entry)}'`).join(" or ");
    errors.push(`Owner attestation must exactly match an accepted owner attestation: ${expected}.`);
  }
  if (accepted !== undefined && (fields.get("Permission holder") ?? "").trim() !== accepted.holder) {
    errors.push(`'Permission holder' must be exactly '${accepted.holder}' for the accepted owner attestation.`);
  }

  const requestStatus = (fields.get("Request status") ?? "").trim();
  const statusAccepted = accepted === undefined
    ? ACCEPTED_OWNER_ATTESTATIONS.some((entry) => requestStatus === entry.requestStatus)
    : requestStatus === accepted.requestStatus;
  if (!statusAccepted || isGrantedStatus(requestStatus)) {
    errors.push("Request status must be exactly the accepted owner attestation status for the attested decision and must not record a written grant.");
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

function expectedAttestationCell(entry) {
  return `attested by: ${entry.holder}; decision: ${entry.decision}; decision date: ${entry.date}; statement: ${entry.statement}`;
}

// Owner-attestation review syntax: "Cleared on YYYY-MM-DD for: <action>[, <action>]", a real calendar
// date and distinct actions from RELEASE_ACTIONS. It must name the action being checked, so a review
// cleared for one release action does not open the gate for another.
function attestationReviewErrors(releaseReview, action) {
  const match = releaseReview.trim().match(/^Cleared on (\d{4}-\d{2}-\d{2}) for: ([a-z-]+(?:, [a-z-]+)*)$/u);
  if (match === null || !isValidIsoDate(match[1])) {
    return [ATTESTATION_REVIEW_ERROR];
  }
  const actions = match[2].split(", ");
  if (actions.some((name) => !RELEASE_ACTIONS.includes(name)) || new Set(actions).size !== actions.length) {
    return [ATTESTATION_REVIEW_ERROR];
  }
  if (!actions.includes(action)) {
    return [`Release review status does not clear the '${action}' action (cleared: ${actions.join(", ")}).`];
  }
  return [];
}

function legacyReleaseReviewErrors(releaseReview) {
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

// A written-permission value is concrete only if it is visible, not blank and not a placeholder.
//
// Visible-metadata contract: written reference numbers, scopes, covered artifacts and evidence
// locations must be plain visible text. Before any normalisation or word matching, a value containing
// a Unicode Default_Ignorable_Code_Point (zero-width characters, BOM, soft hyphen, variation selectors,
// fillers, ...), a format character (Cf: bidi and tag controls), a control character other than a tab
// (Cc), a line or paragraph separator, a private-use, unassigned or surrogate code point is rejected.
// Ordinary visible text is kept: letters with accents or combining marks (EN/FR), punctuation, digits,
// spaces, tabs and other space separators such as the no-break space. Text copied with hidden format
// controls must be cleaned by whoever edits the record; the checker never "repairs" it, because
// stripping or spacing such characters in every possible placement cannot be made reliable.
//
// After that, matching ignores case, underscores and Unicode compatibility forms (NFKC). The placeholder
// word list is a best-effort filter, not authentication: it does not detect lookalike letters from other
// scripts or claim the text is natural language. A real written-permission record still needs a human
// review of the actual metadata; the checker only refuses the known placeholder shapes.
const HIDDEN_OR_CONTROL_CHARACTERS = /[\p{Default_Ignorable_Code_Point}\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Cs}\p{Zl}\p{Zp}]/u;

function isConcreteValue(value) {
  if (HIDDEN_OR_CONTROL_CHARACTERS.test(value.replace(/\t/gu, " "))) {
    return false;
  }
  return isConcreteNormalized(value.normalize("NFKC").toLowerCase().replace(/_/gu, " ").replace(/\s+/gu, " ").trim());
}

function isConcreteNormalized(normalized) {
  if (normalized.length === 0) {
    return false;
  }
  // Placeholder phrases anywhere in the value. The plain words "supplied", "specified", "established"
  // and "determined" are ordinary and only count with a "not"/"un" prefix.
  if (/\b(pending|todo|tbd|fill in|not recorded|not (?:yet )?(?:supplied|established|provided|available|specified|known|determined|confirmed|applicable|given|stated)|un(?:supplied|established|specified|determined)|unknown|placeholder|to be (?:determined|confirmed|supplied|provided))\b/u.test(normalized)) {
    return false;
  }
  // Values that are only a "nothing here" marker; a genuine value may still contain these words.
  const marker = normalized.replace(/[\s.,;:()[\]{}"'`*-]+/gu, " ").trim();
  return !["", "n/a", "n a", "na", "none", "nil", "null", "no", "empty", "blank", "attestation", "owner attestation", "attested"].includes(marker)
    && !/^[\p{P}\p{S}\s]*$/u.test(normalized);
}

// Usage: check-release-permission.mjs [path] [--action <name>] | --self-test
// The action defaults to web-deploy, the only caller (deploy-web.yml); it matters only for an
// owner-attestation record, whose release review must name the action being checked.
async function runCli(argv) {
  if (argv.includes("--self-test")) {
    runSelfTest();
    console.log("release permission gate self-test passed.");
    return 0;
  }

  let action = DEFAULT_RELEASE_ACTION;
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--action") {
      action = argv[index + 1] ?? "";
      index += 1;
    } else if (arg.startsWith("--action=")) {
      action = arg.slice("--action=".length);
    } else if (!arg.startsWith("-")) {
      positional.push(arg);
    }
  }
  const target = positional[0] ?? DEFAULT_PERMISSION_PATH;
  const markdown = await readFile(path.resolve(process.cwd(), target), "utf8");
  const result = evaluateReleasePermission(markdown, { action });
  if (!result.ok) {
    console.error("release permission gate failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    return 1;
  }
  const basisSummary = result.basis === OWNER_ATTESTATION_BASIS
    ? `the owner attestation is recorded (no reference number, date or scope) and the release review clears '${action}'`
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
  runWrittenVariantRowSelfTest();
  runWrittenPlaceholderSelfTest();
  runCliSelfTest();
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

const ACCEPTED_ATTESTATION = ACCEPTED_OWNER_ATTESTATIONS[0];
const VALID_ATTESTATION_STATEMENT = ACCEPTED_ATTESTATION.statement;
const VALID_OWNER_ATTESTATION = expectedAttestationCell(ACCEPTED_ATTESTATION);
const VALID_ATTESTATION_STATUS = ACCEPTED_ATTESTATION.requestStatus;
// Fixture-only: the live record is never cleared by this self-test.
const VALID_ATTESTATION_REVIEW = "Cleared on 2027-01-15 for: web-deploy";

// Rows of a valid owner-attestation record; `overrides` replace a row's value, `omit` drops rows,
// `extraRows` append (possibly duplicate) rows.
function attestationRecord({ overrides = {}, omit = [], extraRows = [] } = {}) {
  const rows = [
    ["Permission holder", "Owner / project maintainer"],
    ["Permission basis", OWNER_ATTESTATION_BASIS],
    ["Owner attestation", VALID_OWNER_ATTESTATION],
    ["Request status", VALID_ATTESTATION_STATUS],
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

  // The review uses strict syntax: a real date and named, distinct, known approved actions. Only a
  // review that names the action being checked (web-deploy by default) opens that gate.
  for (const review of [
    "Cleared on 2027-01-15 for: web-deploy, repository-public",
    "Cleared on 2028-02-29 for: app-store-submission, external-testflight, web-deploy",
  ]) {
    assert.equal(checkReleasePermission(attestationRecord({ overrides: { "Release review status": review } })).ok, true, review);
  }
  for (const review of [
    "Blocked until the release-candidate pass and explicit owner release approval",
    "Pending",
    "Not cleared",
    "Uncleared",
    "Cleared",
    "Cleared-ish",
    "Cleared on 2027-01-15",
    "Cleared on 2027-01-15 against the recorded scope",
    "Cleared on 2027-01-15 for: web-deploy; except for the Mac build",
    "Cleared on 2027-01-15 for: web-deploy, never approved",
    "Cleared on 2027-01-15 for: web-deploy unless the owner objects",
    "Cleared on 2027-01-15 for: web-deploy only",
    "Cleared on 2027-01-15 for: web-deploy, web-deploy",
    "Cleared on 2027-01-15 for: web-deploy,repository-public",
    "Cleared on 2027-01-15 for: everything",
    "Cleared on 2027-01-15 for: web-deploy, everything",
    "Cleared on 2027-02-30 for: web-deploy",
    "Cleared on 2027-13-01 for: web-deploy",
    "Cleared on 2027-1-5 for: web-deploy",
    "cleared on 2027-01-15 for: web-deploy",
    "Cleared on 2027-01-15 for: web-deploy (withdrawn)",
    " Cleared on 2027-01-15 for: Web-Deploy",
    "",
  ]) {
    assert.deepEqual(
      checkReleasePermission(attestationRecord({ overrides: { "Release review status": review } })),
      { ok: false, errors: [ATTESTATION_REVIEW_ERROR] },
      `attested record with review '${review}' should fail`,
    );
  }
  assert.deepEqual(
    checkReleasePermission(attestationRecord({ omit: ["Release review status"] })),
    { ok: false, errors: [ATTESTATION_REVIEW_ERROR] },
  );

  // Action binding: a review cleared for one action does not clear another.
  const storeOnly = attestationRecord({ overrides: { "Release review status": "Cleared on 2027-01-15 for: app-store-submission" } });
  assert.deepEqual(checkReleasePermission(storeOnly), {
    ok: false,
    errors: ["Release review status does not clear the 'web-deploy' action (cleared: app-store-submission)."],
  });
  assert.deepEqual(checkReleasePermission(storeOnly, { action: "app-store-submission" }), { ok: true, errors: [] });
  assert.equal(checkReleasePermission(storeOnly, { action: "repository-public" }).ok, false);
  assert.deepEqual(checkReleasePermission(attestationRecord(), { action: "everything" }), {
    ok: false,
    errors: [`Unknown release action 'everything'; use one of: ${RELEASE_ACTIONS.join(", ")}.`],
  });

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
    ["Request status", VALID_ATTESTATION_STATUS],
    ["Permission date", ATTESTATION_NOT_SUPPLIED],
    ["Release review status", VALID_ATTESTATION_REVIEW],
  ]) {
    const result = checkReleasePermission(attestationRecord({ extraRows: [duplicate] }));
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), new RegExp(`duplicate '${duplicate[0]}' row`, "u"));
  }

  // Unknown rows and near-duplicate (case, spacing, lookalike) rows fail in attestation mode.
  for (const [name, value] of [
    ["Additional scope", "all artifacts and the reference sheet"],
    ["Permission scope notes", "see attached"],
    ["permission basis", OWNER_ATTESTATION_BASIS],
    ["Permission  basis", OWNER_ATTESTATION_BASIS],
    ["owner attestation", VALID_OWNER_ATTESTATION],
    ["release review status", VALID_ATTESTATION_REVIEW],
    ["Release review status ", VALID_ATTESTATION_REVIEW],
    ["Pеrmission date", "2026-10-02"],
  ]) {
    const result = checkReleasePermission(attestationRecord({ extraRows: [[name, value]] }));
    assert.equal(result.ok, false, `extra row '${name}' should fail`);
    assert.ok(
      result.errors.some((error) => error.startsWith("Unexpected row") || error.includes("duplicate")),
      `extra row '${name}' should be reported: ${result.errors.join(" | ")}`,
    );
  }

  // The owner attestation cell is pinned exactly: reworded, extended, conditional, negated, lookalike
  // and invented-metadata statements all fail, as do wrong owner, decision or date.
  const EXACT_ERROR = `Owner attestation must exactly match an accepted owner attestation: '${VALID_OWNER_ATTESTATION}'.`;
  const withStatement = (statement) => `attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: ${statement}`;
  const attestationVariants = [
    ["a different holder", VALID_OWNER_ATTESTATION.replace("attested by: Owner / project maintainer", "attested by: Someone Else")],
    ["a blank owner", VALID_OWNER_ATTESTATION.replace("attested by: Owner / project maintainer", "attested by: ")],
    ["an unknown decision", VALID_OWNER_ATTESTATION.replace("decision: decision-1", "decision: decision-9")],
    ["a wrong date", VALID_OWNER_ATTESTATION.replace("2026-12-13", "2026-10-02")],
    ["an invalid date", VALID_OWNER_ATTESTATION.replace("2026-12-13", "2026-02-30")],
    ["a missing date", VALID_OWNER_ATTESTATION.replace(" decision date: 2026-12-13;", "")],
    ["a missing statement", "attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13"],
    ["an empty statement", withStatement("")],
    ["a bare magic phrase", "Owner attestation accepted (decision-1) 2026-12-13"],
    ["reordered parts", `decision: decision-1; attested by: Owner / project maintainer; decision date: 2026-12-13; statement: ${VALID_ATTESTATION_STATEMENT}`],
    ["a duplicate key", `${VALID_OWNER_ATTESTATION} decision: decision-2`],
    ["a negated statement", withStatement("The owner attests that ISED permission was not obtained.")],
    ["a never statement", withStatement("The owner never attests that ISED permission was obtained.")],
    ["a conditional if", withStatement(`${VALID_ATTESTATION_STATEMENT.slice(0, -1)} if ISED confirms.`)],
    ["a conditional unless", withStatement(`${VALID_ATTESTATION_STATEMENT.slice(0, -1)} unless ISED objects.`)],
    ["a subject-to statement", withStatement("The owner attests that ISED permission was obtained, subject to ISED confirmation.")],
    ["an only statement", withStatement("The owner attests that ISED permission was obtained only for internal builds.")],
    ["a statement with an invented reference", withStatement(`${VALID_ATTESTATION_STATEMENT.slice(0, -1)} under reference ISED-12345.`)],
    ["a statement with invented scope", withStatement(`${VALID_ATTESTATION_STATEMENT.slice(0, -1)}, covering the official reference sheet and public release.`)],
    ["a statement with a permission date", withStatement(`${VALID_ATTESTATION_STATEMENT.slice(0, -1)} on 2026-10-02.`)],
    ["a homoglyph statement", withStatement(VALID_ATTESTATION_STATEMENT.replace("attests", "attеsts"))],
    ["a homoglyph negation", withStatement(VALID_ATTESTATION_STATEMENT.replace("accepted", "nоt accepted"))],
    ["a lowercase statement", withStatement(VALID_ATTESTATION_STATEMENT.toLowerCase())],
    ["trailing text", `${VALID_OWNER_ATTESTATION} Also covers the Advanced bank.`],
  ];
  for (const [name, value] of attestationVariants) {
    assert.deepEqual(
      checkReleasePermission(attestationRecord({ overrides: { "Owner attestation": value } })),
      { ok: false, errors: [EXACT_ERROR] },
      `attestation with ${name} should fail`,
    );
  }
  assert.equal(
    checkReleasePermission(attestationRecord({ overrides: { "Permission holder": "Someone Else" } })).ok,
    false,
  );
  assert.deepEqual(
    checkReleasePermission(attestationRecord({ overrides: { "Permission holder": "Someone Else" } })).errors,
    ["'Permission holder' must be exactly 'Owner / project maintainer' for the accepted owner attestation."],
  );
  assert.equal(checkReleasePermission(attestationRecord({ omit: ["Permission holder"] })).ok, false);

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

  // The request status is pinned exactly: no written grant, no other decision, no appended text.
  const STATUS_ERROR = "Request status must be exactly the accepted owner attestation status for the attested decision and must not record a written grant.";
  for (const status of [
    "Granted: yes",
    "Granted: 2026-12-13",
    `${VALID_ATTESTATION_STATUS} granted: yes`,
    `${VALID_ATTESTATION_STATUS} Written ISED permission granted 2026-11-01, ref ISED-123, covers reference sheet`,
    `${VALID_ATTESTATION_STATUS}; granted: yes`,
    `${VALID_ATTESTATION_STATUS} History: request sent 2026-10-02.`,
    VALID_ATTESTATION_STATUS.replace("decision-1", "decision-2"),
    VALID_ATTESTATION_STATUS.replace("Owner attestation accepted (decision-1); ", ""),
    "Owner attestation accepted (decision-1)",
    "Owner attestation accepted",
    "Owner attestation pending (decision-1)",
    "Drafted; sent: 2026-10-02; granted: pending",
    VALID_ATTESTATION_STATUS.toLowerCase(),
    "",
  ]) {
    assert.deepEqual(
      checkReleasePermission(attestationRecord({ overrides: { "Request status": status } })),
      { ok: false, errors: [STATUS_ERROR] },
      `status '${status}' should fail`,
    );
  }
  assert.equal(checkReleasePermission(attestationRecord({ omit: ["Request status"] })).ok, false);

  // Several faults are all reported.
  const partial = checkReleasePermission(attestationRecord({
    overrides: {
      "Request status": "pending",
      "Permission date": "Pending",
      "Release review status": "Blocked",
    },
  }));
  assert.deepEqual(partial.errors, [STATUS_ERROR, unsuppliedError("Permission date"), ATTESTATION_REVIEW_ERROR]);
}

// Regression (PR 1458 review): the owner-attestation sentinels are placeholders, not concrete values.
// Turning a valid attestation record into a written-permission record by dropping the attestation
// rows and adding a grant, valid date, app-data yes and a cleared review must still fail on every
// required field that stays a placeholder.
function runWrittenPlaceholderSelfTest() {
  const CONCRETE = {
    "ISED reference number": VALID_REFERENCE,
    "Permission scope": "Reproduce the ISED Basic question-bank text verbatim (EN/FR) as structured app data",
    "Covered source artifacts": "Basic 2025 question bank TXT and PDF",
    "Storage location for permission evidence": "Owner's private records",
  };
  const MESSAGES = {
    "ISED reference number": "ISED reference number must be recorded.",
    "Permission scope": "Permission scope must be recorded.",
    "Covered source artifacts": "Covered source artifacts must be recorded.",
    "Storage location for permission evidence": "Storage location for permission evidence must be recorded.",
  };
  const asWritten = (overrides, { explicitBasis = false } = {}) => attestationRecord({
    omit: explicitBasis ? ["Owner attestation"] : ["Owner attestation", "Permission basis"],
    overrides: {
      ...(explicitBasis ? { "Permission basis": WRITTEN_PERMISSION_BASIS } : {}),
      "Request status": "Granted: yes (written permission received)",
      "Permission date": VALID_PERMISSION_DATE,
      "Covers verbatim question text as app data": "yes",
      "Release review status": "Cleared on 2026-10-03 against the recorded scope",
      ...overrides,
    },
  });

  // Untouched, the converted record still carries four attestation placeholders and must fail on all four.
  assert.deepEqual(checkReleasePermission(asWritten({})), { ok: false, errors: Object.values(MESSAGES) });
  // With every placeholder replaced by genuine values the same record passes (positive control).
  assert.deepEqual(checkReleasePermission(asWritten(CONCRETE)), { ok: true, errors: [] });
  // Same conversion with an explicit written-permission basis row instead of a missing basis row.
  assert.deepEqual(checkReleasePermission(asWritten({}, { explicitBasis: true })), { ok: false, errors: Object.values(MESSAGES) });
  assert.deepEqual(checkReleasePermission(asWritten(CONCRETE, { explicitBasis: true })), { ok: true, errors: [] });
  for (const field of Object.keys(CONCRETE)) {
    assert.deepEqual(
      checkReleasePermission(asWritten({ ...CONCRETE, [field]: ATTESTATION_NOT_SUPPLIED }, { explicitBasis: true })),
      { ok: false, errors: [MESSAGES[field]] },
    );
  }

  const placeholders = [
    ATTESTATION_NOT_SUPPLIED,
    ATTESTATION_NOT_ESTABLISHED,
    "NOT SUPPLIED BY OWNER",
    "not supplied by owner",
    "Not  supplied\tby   owner",
    "Not\u00a0supplied by owner",
    "Not\u200b supplied by owner",
    "Not supplied by owner.",
    "Not supplied by owner (see decision-1)",
    "NOT ESTABLISHED BY ATTESTATION",
    "Not  established by attestation",
    "Not established by attestation (decision-1)",
    "Not provided",
    "Not available",
    "Not specified",
    "Not yet supplied",
    "Unknown",
    "unspecified",
    "Unestablished",
    "To be determined",
    "N/A",
    "n/a",
    "None",
    "nil",
    "-",
    "—",
    "attestation",
    "Owner attestation",
    "Unsupplied",
    "UNESTABLISHED",
    "Undetermined",
    "Unspecified by the owner",
    "Not_supplied_by_owner",
    // Invisible characters at word boundaries, inside words and around the other placeholder phrases.
    "Not\u200bsupplied by owner",
    "Not\ufeffsupplied by owner",
    "Not\u200b supplied by owner",
    "Not sup\u200bplied by owner",
    "Not supplied\u2060by owner",
    "Not\u00adsupplied by owner",
    "Not\u200dsupplied by owner",
    "not\u200brecorded",
    "not\ufeffrecorded",
    "fill\u200bin",
    "fill\ufeffin",
    "fi\u200bll in",
    "p\u200bending",
    "T\u200bBD",
  ];
  for (const field of Object.keys(CONCRETE)) {
    for (const placeholder of placeholders) {
      assert.deepEqual(
        checkReleasePermission(asWritten({ ...CONCRETE, [field]: placeholder })),
        { ok: false, errors: [MESSAGES[field]] },
        `${field} = '${placeholder}' must not satisfy a written-permission record`,
      );
    }
  }

  // Ordinary words that the placeholder filter must not reject without a "not"/"un" prefix.
  for (const [field, value] of [
    ["Permission scope", "Reproduction as specified in the ISED clearance letter"],
    ["Storage location for permission evidence", "Letter supplied by ISED, stored in the owner's private records"],
    ["Covered source artifacts", "Basic 2025 question bank, as established by the ISED letter"],
    ["Permission scope", "Scope determined by ISED in its letter of 2026-10-02"],
    ["ISED reference number", "ISED-ABC-12345 (supplied by ISED)"],
    // Visible text: EN/FR letters with accents, precomposed and decomposed, ordinary and no-break spaces, tabs.
    ["Permission scope", "Reproduction autorisée de la banque de questions de base (français et anglais), œuvre d'ISDE – précisée dans la lettre"],
    ["Permission scope", "Re\u0301production autorise\u0301e de la banque de questions, a\u0300 l'e\u0301chelle nationale"],
    ["ISED reference number", "Réf.\u00a0ISDE-2026-0042"],
    ["Storage location for permission evidence", "Dossiers privés du propriétaire\t(lettre au dossier)"],
    ["Covered source artifacts", "Banque de questions de base 2025 (TXT et PDF), Basic 2025 question bank (TXT and PDF)"],
  ]) {
    assert.deepEqual(checkReleasePermission(asWritten({ ...CONCRETE, [field]: value })), { ok: true, errors: [] }, `${field} = '${value}'`);
  }

  // Hidden and control characters: the whole value is rejected before any word matching, whatever the
  // placement. Exact reported mixed placements first, in every required field.
  const reported = [
    "Not\u200bsup\u200bplied by owner",
    "Not sup\u200bplied\u2060by owner",
  ];
  for (const field of Object.keys(CONCRETE)) {
    for (const value of reported) {
      assert.deepEqual(
        checkReleasePermission(asWritten({ ...CONCRETE, [field]: value })),
        { ok: false, errors: [MESSAGES[field]] },
        `${field} = ${JSON.stringify(value)}`,
      );
    }
  }
  // The same hidden characters inside otherwise genuine text are rejected too: no cleaning, no authentication.
  const hiddenCharacters = [
    "\u200b", "\u200c", "\u200d", "\u2060", "\ufeff", "\u00ad", "\u180e", "\u034f", "\ufe0f", "\u3164",
    "\u115f", "\u202e", "\u2066", "\u2028", "\u2029", "\u0007", "\u0000", "\u007f", "\u0085", "\ue000",
    "\u0378", "\ud800", "\u{e0041}", "\u{1d173}",
  ];
  for (const hidden of hiddenCharacters) {
    for (const value of [`Owner's private records${hidden}`, `${hidden}Owner's private records`, `Owner's${hidden}private records`, `Réf.${hidden}ISDE-2026-0042`]) {
      assert.equal(isConcreteValue(value), false, `${JSON.stringify(value)} must be rejected`);
    }
    assert.deepEqual(
      checkReleasePermission(asWritten({ ...CONCRETE, "Covered source artifacts": `Basic 2025 question bank${hidden}TXT` })),
      { ok: false, errors: [MESSAGES["Covered source artifacts"]] },
      `hidden ${JSON.stringify(hidden)} in genuine text`,
    );
  }
  // Systematic multi-placement: two hidden characters (any pair) at any two positions of each sentinel.
  const sentinels = [ATTESTATION_NOT_SUPPLIED, ATTESTATION_NOT_ESTABLISHED, "not recorded", "fill in", "pending", "tbd"];
  const invisibles = ["\u200b", "\u2060", "\ufeff", "\u00ad", "\u3164"];
  for (const sentinel of sentinels) {
    for (const first of invisibles) {
      for (const second of invisibles) {
        for (let i = 0; i <= sentinel.length; i += 1) {
          for (let j = i; j <= sentinel.length; j += 1) {
            const value = `${sentinel.slice(0, i)}${first}${sentinel.slice(i, j)}${second}${sentinel.slice(j)}`;
            assert.equal(isConcreteValue(value), false, JSON.stringify(value));
          }
        }
      }
    }
  }
  // Visible controls of the contract: plain text with ordinary whitespace stays concrete.
  for (const value of ["ISED-ABC-12345", "Owner's private records", "A\tB", "Basic\u00a02025", "Écrit à Ottawa"]) {
    assert.equal(isConcreteValue(value), true, JSON.stringify(value));
  }

  // Genuine values that merely contain a marker word still count as concrete.
  assert.deepEqual(checkReleasePermission(asWritten({
    ...CONCRETE,
    "Permission scope": "Verbatim EN/FR question text as app data; none of the reference sheets, no commercial use",
    "Storage location for permission evidence": "Owner's private records (letter on file, not committed)",
  })), { ok: true, errors: [] });
}

// Case or spacing variants of recognised field names are rejected in written-permission records too.
function runWrittenVariantRowSelfTest() {
  const written = { status: "Granted: yes", reference: VALID_REFERENCE, date: VALID_PERMISSION_DATE };
  for (const name of ["permission basis", "Owner Attestation", "release review status", "Request Status"]) {
    const result = checkReleasePermission(permissionRecord({ ...written, extraRows: [[name, "owner-attestation"]] }));
    assert.deepEqual(result, {
      ok: false,
      errors: [`Row '${name}' is a case or spacing variant of a recognised field; use the exact field name.`],
    });
  }
  // Unrelated extra rows keep working for written-permission records (compatibility).
  assert.equal(checkReleasePermission(permissionRecord({ ...written, extraRows: [["Notes", "anything"]] })).ok, true);
}

// The CLI exit code is the contract deploy-web.yml relies on: run the script on temporary records.
function runCliSelfTest() {
  const directory = mkdtempSync(path.join(tmpdir(), "release-permission-"));
  try {
    const run = (markdown, extraArgs = []) => {
      const file = path.join(directory, "record.md");
      writeFileSync(file, markdown);
      const result = spawnSync(process.execPath, [fileURLToPath(import.meta.url), file, ...extraArgs], { encoding: "utf8" });
      return { status: result.status, stdout: result.stdout, stderr: result.stderr };
    };

    const passed = run(attestationRecord());
    assert.equal(passed.status, 0, passed.stderr);
    assert.match(passed.stdout, /clears 'web-deploy'.*does not authorize/u);
    assert.equal(run(attestationRecord({ overrides: { "Release review status": "Blocked" } })).status, 1);
    assert.equal(run(attestationRecord({ overrides: { "Release review status": "Cleared on 2027-01-15 for: app-store-submission" } })).status, 1);
    assert.equal(run(attestationRecord({ overrides: { "Release review status": "Cleared on 2027-01-15 for: app-store-submission" } }), ["--action", "app-store-submission"]).status, 0);
    assert.equal(run(attestationRecord(), ["--action=everything"]).status, 1);
    assert.equal(run(attestationRecord({ extraRows: [["Additional scope", "everything"]] })).status, 1);
    assert.equal(run(attestationRecord({ overrides: { "Request status": `${VALID_ATTESTATION_STATUS} granted: yes` } })).status, 1);
    assert.equal(run(permissionRecord({ status: "Granted: yes", reference: VALID_REFERENCE, date: VALID_PERMISSION_DATE })).status, 0);
    assert.equal(run(permissionRecord({ status: "Granted: pending", reference: VALID_REFERENCE, date: VALID_PERMISSION_DATE })).status, 1);
    assert.equal(run("# no permission record\n").status, 1);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

// The live record in docs/content-licensing.md: its owner-attestation basis must be well formed, and
// the only thing that may stop the real gate is the release review status, which stays Blocked until
// the release-candidate pass and the owner's explicit approval of the specific action.
function runLiveRecordSelfTest() {
  const livePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", DEFAULT_PERMISSION_PATH);
  const live = readFileSync(livePath, "utf8");
  const result = evaluateReleasePermission(live);
  assert.equal(result.basis, OWNER_ATTESTATION_BASIS, "the live permission record must use the owner-attestation basis");
  assert.deepEqual(
    result.errors.filter((error) => error !== ATTESTATION_REVIEW_ERROR),
    [],
    "the live permission record may only fail on its release review status",
  );

  // The live record passes once, and only once, a cleared review naming the action is substituted.
  const reviewRow = /^\|\s*Release review status\s*\|.*$/mu;
  assert.match(live, reviewRow);
  const cleared = live.replace(reviewRow, `| Release review status | ${VALID_ATTESTATION_REVIEW} |`);
  assert.deepEqual(evaluateReleasePermission(cleared), { ok: true, errors: [], basis: OWNER_ATTESTATION_BASIS });
  const blocked = live.replace(reviewRow, "| Release review status | Blocked |");
  assert.deepEqual(checkReleasePermission(blocked), { ok: false, errors: [ATTESTATION_REVIEW_ERROR] });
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
