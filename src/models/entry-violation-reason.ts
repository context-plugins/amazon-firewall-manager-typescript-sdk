import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntryViolationReason = {
  MissingExpectedEntry: "MISSING_EXPECTED_ENTRY",
  IncorrectEntryOrder: "INCORRECT_ENTRY_ORDER",
  EntryConflict: "ENTRY_CONFLICT",
} as const;
export type EntryViolationReason =
  | (typeof EntryViolationReason)[keyof typeof EntryViolationReason]
  | (string & {});

export const entryViolationReasonSchema: EnumSchema<EntryViolationReason> =
  s.enumOf<EntryViolationReason>(EntryViolationReason);
