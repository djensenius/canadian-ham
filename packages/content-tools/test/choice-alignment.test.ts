import assert from "node:assert/strict";
import test from "node:test";

import {
  CHOICE_ALIGNMENT_BANK_IDS,
  checkChoiceAlignment,
  loadGeneratedQuestions,
  validateChoiceAlignment,
  type AlignmentBankQuestion,
} from "../src/choice-alignment.ts";

test("content/choice-alignment.json is valid against the generated Basic and Advanced banks", async () => {
  assert.deepEqual(await checkChoiceAlignment(), []);
});

test("generated banks are unchanged by S1: French pairing is still positional and keyed at index 0", async () => {
  for (const bankId of CHOICE_ALIGNMENT_BANK_IDS) {
    for (const question of await loadGeneratedQuestions(bankId)) {
      assert.deepEqual(question.answers.map((answer) => [answer.sourceIndex, answer.isCorrect]), [[0, true], [1, false], [2, false], [3, false]], question.id);
    }
  }
});

const bank = (id: string): AlignmentBankQuestion => ({
  id,
  answers: [0, 1, 2, 3].map((sourceIndex) => ({ sourceIndex, isCorrect: sourceIndex === 0 })),
});
const banks = new Map<string, readonly AlignmentBankQuestion[]>([
  ["basic-2025-07-15", [bank("B-001-001-001"), bank("B-001-001-002")]],
  ["advanced-2025-02-04", [bank("A-001-001-001")]],
]);
const table = (basicQuestions: unknown[], extra: Record<string, unknown> = {}) => ({
  schemaVersion: 1,
  banks: [
    { bankId: "basic-2025-07-15", revisions: [{ revision: 1, questions: basicQuestions }] },
    { bankId: "advanced-2025-02-04", revisions: [{ revision: 1, questions: [] }] },
  ],
  ...extra,
});
const entry = (questionId: string, frenchSourceIndexByEnglishSourceIndex: unknown[]) => ({ questionId, frenchSourceIndexByEnglishSourceIndex });

function assertProblem(data: unknown, expected: string): void {
  const errors = validateChoiceAlignment(data, banks);
  assert(errors.some((error) => error.includes(expected)), `expected ${JSON.stringify(expected)} in ${JSON.stringify(errors)}`);
}

test("synthetic valid alignment passes", () => {
  assert.deepEqual(validateChoiceAlignment(table([entry("B-001-001-001", [0, 2, 1, 3]), entry("B-001-001-002", [0, 3, 1, 2])]), banks), []);
});

test("rejects unknown, wrong-bank and unsorted or duplicate question IDs", () => {
  assertProblem(table([entry("B-001-001-999", [0, 2, 1, 3])]), "B-001-001-999 is not in the generated basic-2025-07-15 bank");
  assertProblem(table([entry("A-001-001-001", [0, 2, 1, 3])]), "A-001-001-001 is not in the generated basic-2025-07-15 bank");
  assertProblem(table([entry("B-001-001-002", [0, 2, 1, 3]), entry("B-001-001-001", [0, 2, 1, 3])]), "must be sorted after B-001-001-002");
  assertProblem(table([entry("B-001-001-001", [0, 2, 1, 3]), entry("B-001-001-001", [0, 2, 1, 3])]), "must be sorted after B-001-001-001");
});

test("rejects maps that are not permutations, move the keyed answer, or are identity", () => {
  for (const map of [[0, 1, 2], [0, 1, 2, 3, 4], [0, 1, 1, 3], [0, 1, 2, 4], [0, -1, 2, 3], [0, 1.5, 2, 3], [0, "1", 2, 3]]) {
    assertProblem(table([entry("B-001-001-001", map)]), "must be a permutation of 0..3");
  }
  assertProblem(table([entry("B-001-001-001", [1, 0, 2, 3])]), "must keep the keyed answer at source index 0");
  assertProblem(table([entry("B-001-001-001", [0, 1, 2, 3])]), "identity map is redundant");
});

test("rejects bad bank and revision structure", () => {
  assertProblem({ schemaVersion: 2, banks: [] }, "schemaVersion 1");
  assertProblem({ schemaVersion: 1, banks: [table([]).banks[0]] }, "advanced-2025-02-04: missing from choice alignment");
  assertProblem({ schemaVersion: 1, banks: [...table([]).banks, table([]).banks[0]] }, "basic-2025-07-15: listed more than once");
  assertProblem({ schemaVersion: 1, banks: [...table([]).banks, { bankId: "basic-2026-09-30", revisions: [{ revision: 1, questions: [] }] }] }, "basic-2026-09-30: not a known bank");
  assertProblem({ schemaVersion: 1, banks: [{ bankId: "basic-2025-07-15", revisions: [] }, table([]).banks[1]] }, "needs at least revision 1");
  assertProblem({ schemaVersion: 1, banks: [{ bankId: "basic-2025-07-15", revisions: [{ revision: 2, questions: [] }] }, table([]).banks[1]] }, "revisions must be numbered 1, 2");
});

test("rejects generated questions whose keyed answer is not source index 0", () => {
  const shuffled: AlignmentBankQuestion = { id: "B-001-001-001", answers: [{ sourceIndex: 0, isCorrect: false }, { sourceIndex: 1, isCorrect: true }, { sourceIndex: 2, isCorrect: false }, { sourceIndex: 3, isCorrect: false }] };
  const errors = validateChoiceAlignment(table([entry("B-001-001-001", [0, 2, 1, 3])]), new Map([...banks, ["basic-2025-07-15", [shuffled]]]));
  assert(errors.some((error) => error.includes("keyed answer at 0")), JSON.stringify(errors));
});
