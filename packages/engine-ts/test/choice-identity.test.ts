import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  formatChoiceIdentity,
  isSelectionUnrecoverable,
  legacyUnrecoverableSourceIndices,
  parseChoiceIdentity,
  type BankChoiceAlignment,
} from "../src/index.ts";

const readJson = (relative: string) => JSON.parse(readFileSync(new URL(relative, import.meta.url), "utf8"));
const fixture = readJson("../../../fixtures/choice-identity.json");
const alignments = fixture.alignments as Record<string, BankChoiceAlignment>;

test("choice-identity fixture alignments match content/choice-alignment.json", () => {
  const content = readJson("../../../content/choice-alignment.json");
  assert.equal(content.schemaVersion, 1);
  const byBank = new Map(content.banks.map((bank: BankChoiceAlignment) => [bank.bankId, bank]));
  assert.deepEqual(byBank.get("basic-2025-07-15"), alignments["basic-current"]);
  assert.deepEqual(byBank.get("advanced-2025-02-04"), alignments["advanced-current"]);
});

for (const item of fixture.identities) {
  test(`choice identity parse: ${JSON.stringify(item.value)}`, () => {
    assert.deepEqual(parseChoiceIdentity(item.value), item.expected);
    if (item.expected !== null) assert.equal(formatChoiceIdentity(item.expected), item.value);
  });
}

test("formatChoiceIdentity refuses values that would not parse", () => {
  assert.throws(() => formatChoiceIdentity({ bankId: "basic-2025-07-15", revision: 0 }));
  assert.throws(() => formatChoiceIdentity({ bankId: "general", revision: 1 }));
  assert.throws(() => formatChoiceIdentity({ bankId: "basic-2025-07-15", revision: 1.5 }));
});

for (const item of fixture.legacyUnrecoverableSourceIndices) {
  test(`legacy unrecoverable indices: ${item.alignment} active ${item.activeRevision} ${item.questionId}`, () => {
    assert.deepEqual(legacyUnrecoverableSourceIndices(alignments[item.alignment]!, item.activeRevision, item.questionId, item.answerCount), item.expected);
  });
}

for (const item of fixture.selections) {
  test(`selection recoverability: ${item.id}`, () => {
    assert.equal(
      isSelectionUnrecoverable(alignments[item.alignment]!, item.activeRevision, item.questionId, item.selectedSourceIndex, item.recordIdentity),
      item.unrecoverable,
    );
  });
}

test("an alignment without revisions never claims a wrong selection is identified", () => {
  const empty: BankChoiceAlignment = { bankId: "basic-2025-07-15", revisions: [] };
  assert.equal(isSelectionUnrecoverable(empty, 1, "B-001-001-001", 1), true);
  assert.equal(isSelectionUnrecoverable(empty, 1, "B-001-001-001", 0), false);
});

test("the active revision, not the highest table revision, defines the current pairing", () => {
  const staged = alignments["synthetic-two-revisions"]!;
  assert.deepEqual(legacyUnrecoverableSourceIndices(staged, 1, "B-001-001-001", 4), [1, 2]);
  assert.deepEqual(legacyUnrecoverableSourceIndices(staged, 2, "B-001-001-001", 4), [1, 2, 3]);
  for (const activeRevision of [Number.NaN, 1.5, -1]) {
    assert.equal(isSelectionUnrecoverable(staged, activeRevision, "B-001-001-002", 1), true, String(activeRevision));
  }
});
