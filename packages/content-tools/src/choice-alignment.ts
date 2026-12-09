import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ADVANCED_BANK_ID, BASIC_BANK_ID } from "./banks.ts";
import { isMainModule } from "./cli.ts";

/**
 * TASK-96.20 S1: structural validation of the project-authored EN/FR answer-choice alignment.
 * The table holds question IDs and EN->FR source-position maps only, never official text.
 * Each entry records a manual bilingual review finding; this check cannot prove semantics,
 * only that every entry is well formed against the generated banks.
 */

const REPO_ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const CHOICE_ALIGNMENT_PATH = path.join(REPO_ROOT, "content/choice-alignment.json");
export const CHOICE_ALIGNMENT_BANK_IDS = [BASIC_BANK_ID, ADVANCED_BANK_ID] as const;

export interface AlignmentBankQuestion {
  readonly id: string;
  readonly answers: readonly { readonly sourceIndex: number; readonly isCorrect: boolean }[];
}

export async function loadGeneratedQuestions(bankId: string, repoRoot: string = REPO_ROOT): Promise<AlignmentBankQuestion[]> {
  return JSON.parse(await readFile(path.join(repoRoot, "content/generated", bankId, "questions.json"), "utf8"));
}

/** Returns human-readable problems; an empty array means the table is valid for these banks. */
export function validateChoiceAlignment(
  table: unknown,
  questionsByBank: ReadonlyMap<string, readonly AlignmentBankQuestion[]>,
  expectedBankIds: readonly string[] = CHOICE_ALIGNMENT_BANK_IDS,
): string[] {
  const errors: string[] = [];
  if (!isRecord(table) || table.schemaVersion !== 1 || !Array.isArray(table.banks)) {
    return ["choice alignment must be an object with schemaVersion 1 and a banks array"];
  }
  const seenBanks = new Set<string>();
  for (const [bankPosition, bank] of table.banks.entries()) {
    if (!isRecord(bank) || typeof bank.bankId !== "string" || !Array.isArray(bank.revisions)) {
      errors.push(`banks[${bankPosition}] must have a bankId and revisions`);
      continue;
    }
    const bankId = bank.bankId;
    if (seenBanks.has(bankId)) errors.push(`${bankId}: listed more than once`);
    seenBanks.add(bankId);
    if (!expectedBankIds.includes(bankId)) {
      errors.push(`${bankId}: not a known bank (expected ${expectedBankIds.join(", ")})`);
      continue;
    }
    const questions = questionsByBank.get(bankId);
    if (questions === undefined) {
      errors.push(`${bankId}: generated questions not loaded`);
      continue;
    }
    const questionsById = new Map(questions.map((question) => [question.id, question]));
    if (bank.revisions.length === 0) errors.push(`${bankId}: needs at least revision 1`);
    for (const [revisionPosition, revision] of bank.revisions.entries()) {
      if (!isRecord(revision) || revision.revision !== revisionPosition + 1 || !Array.isArray(revision.questions)) {
        errors.push(`${bankId}: revisions must be numbered 1, 2, ... in order with a questions array (position ${revisionPosition})`);
        continue;
      }
      let previousId: string | null = null;
      for (const entry of revision.questions) {
        const label = `${bankId} revision ${revision.revision}`;
        if (!isRecord(entry) || typeof entry.questionId !== "string" || !Array.isArray(entry.frenchSourceIndexByEnglishSourceIndex)) {
          errors.push(`${label}: each entry needs questionId and frenchSourceIndexByEnglishSourceIndex`);
          continue;
        }
        const { questionId } = entry;
        const map = entry.frenchSourceIndexByEnglishSourceIndex as unknown[];
        if (previousId !== null && !(previousId < questionId)) {
          errors.push(`${label}: ${questionId} must be sorted after ${previousId} with no duplicates`);
        }
        previousId = questionId;
        const question = questionsById.get(questionId);
        if (question === undefined) {
          errors.push(`${label}: ${questionId} is not in the generated ${bankId} bank`);
          continue;
        }
        const answerCount = question.answers.length;
        const keyedAtZero = question.answers.every((answer, index) => answer.sourceIndex === index && answer.isCorrect === (index === 0));
        if (!keyedAtZero) errors.push(`${label}: ${questionId} generated answers are not source-ordered with the keyed answer at 0`);
        const isPermutation = map.length === answerCount
          && map.every((value) => Number.isInteger(value))
          && new Set(map).size === answerCount
          && map.every((value) => (value as number) >= 0 && (value as number) < answerCount);
        if (!isPermutation) {
          errors.push(`${label}: ${questionId} map must be a permutation of 0..${answerCount - 1}`);
          continue;
        }
        if (map[0] !== 0) errors.push(`${label}: ${questionId} must keep the keyed answer at source index 0`);
        if (map.every((value, index) => value === index)) {
          errors.push(`${label}: ${questionId} identity map is redundant; omit positionally aligned questions`);
        }
      }
    }
  }
  for (const bankId of expectedBankIds) {
    if (!seenBanks.has(bankId)) errors.push(`${bankId}: missing from choice alignment`);
  }
  return errors;
}

export async function checkChoiceAlignment(repoRoot: string = REPO_ROOT): Promise<string[]> {
  const table = JSON.parse(await readFile(path.join(repoRoot, "content/choice-alignment.json"), "utf8"));
  const questionsByBank = new Map<string, AlignmentBankQuestion[]>();
  for (const bankId of CHOICE_ALIGNMENT_BANK_IDS) {
    questionsByBank.set(bankId, await loadGeneratedQuestions(bankId, repoRoot));
  }
  return validateChoiceAlignment(table, questionsByBank);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

if (isMainModule(import.meta)) {
  const errors = await checkChoiceAlignment();
  if (errors.length > 0) {
    console.error(`Choice alignment check failed with ${errors.length} problem(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log("Choice alignment check passed.");
  }
}
