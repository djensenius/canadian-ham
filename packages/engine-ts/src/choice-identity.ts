/**
 * Bilingual answer-choice identity (TASK-96.20, S1 groundwork; not used at runtime yet).
 *
 * The canonical choice ID is the English source index. A choice alignment lists, per bank
 * revision, the questions whose French choices sit at different source positions:
 * `frenchSourceIndexByEnglishSourceIndex[en] = fr`. Questions not listed pair positionally.
 * The keyed answer is source index 0 in both languages, so index 0 is always fixed.
 */

export const CHOICE_IDENTITY_PATTERN = /^((?:basic|advanced)-[a-z0-9-]+):en-source:([1-9][0-9]{0,8})$/u;

export interface ChoiceIdentity {
  readonly bankId: string;
  readonly revision: number;
}

export interface ChoiceAlignmentQuestion {
  readonly questionId: string;
  readonly frenchSourceIndexByEnglishSourceIndex: readonly number[];
}

export interface ChoiceAlignmentRevision {
  readonly revision: number;
  readonly questions: readonly ChoiceAlignmentQuestion[];
}

export interface BankChoiceAlignment {
  readonly bankId: string;
  readonly revisions: readonly ChoiceAlignmentRevision[];
}

export function formatChoiceIdentity(identity: ChoiceIdentity): string {
  const value = `${identity.bankId}:en-source:${identity.revision}`;
  if (parseChoiceIdentity(value) === null) {
    throw new Error(`Invalid choice identity ${JSON.stringify(value)}`);
  }
  return value;
}

/** Returns null for anything that is not exactly `<bankId>:en-source:<positive revision>`. */
export function parseChoiceIdentity(value: unknown): ChoiceIdentity | null {
  if (typeof value !== "string") return null;
  const match = CHOICE_IDENTITY_PATTERN.exec(value);
  if (match === null) return null;
  return { bankId: match[1]!, revision: Number(match[2]) };
}

/**
 * Whether a stored selection's meaning cannot be reconstructed for display.
 *
 * - `recordIdentity` undefined/null: a legacy record (no marker). Legacy French records stored the
 *   French position under positional pairing, and the answer language was not stored.
 * - A recognised marker for this bank: the record stored the English source index under that
 *   revision's pairing; it is ambiguous only where that pairing differs from the current one.
 * - Malformed, other-bank, or unknown (for example newer) revisions are never treated as
 *   identified: every wrong selection is unrecoverable.
 *
 * Index 0 (the keyed answer) is always recoverable. Correctness is unaffected either way.
 */
export function isSelectionUnrecoverable(
  alignment: BankChoiceAlignment,
  questionId: string,
  selectedSourceIndex: number,
  recordIdentity?: string | null,
): boolean {
  if (selectedSourceIndex === 0) return false;
  const current = currentRevision(alignment);
  if (current === undefined) return true;
  let recordedPairing: ChoiceAlignmentRevision | null;
  if (recordIdentity === undefined || recordIdentity === null) {
    recordedPairing = null;
  } else {
    const parsed = parseChoiceIdentity(recordIdentity);
    if (parsed === null || parsed.bankId !== alignment.bankId) return true;
    const known = alignment.revisions.find((revision) => revision.revision === parsed.revision);
    if (known === undefined) return true;
    recordedPairing = known;
  }
  return frenchIndexFor(recordedPairing, questionId, selectedSourceIndex)
    !== frenchIndexFor(current, questionId, selectedSourceIndex);
}

/** Legacy source indices whose meaning cannot be reconstructed under the current revision. */
export function legacyUnrecoverableSourceIndices(alignment: BankChoiceAlignment, questionId: string, answerCount: number): number[] {
  const indices: number[] = [];
  for (let index = 0; index < answerCount; index += 1) {
    if (isSelectionUnrecoverable(alignment, questionId, index)) indices.push(index);
  }
  return indices;
}

function currentRevision(alignment: BankChoiceAlignment): ChoiceAlignmentRevision | undefined {
  let current: ChoiceAlignmentRevision | undefined;
  for (const revision of alignment.revisions) {
    if (current === undefined || revision.revision > current.revision) current = revision;
  }
  return current;
}

/** `null` revision means legacy positional pairing. */
function frenchIndexFor(revision: ChoiceAlignmentRevision | null, questionId: string, englishSourceIndex: number): number {
  const entry = revision?.questions.find((question) => question.questionId === questionId);
  return entry?.frenchSourceIndexByEnglishSourceIndex[englishSourceIndex] ?? englishSourceIndex;
}
