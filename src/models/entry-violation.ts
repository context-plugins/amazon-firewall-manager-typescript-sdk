import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryDescriptionSchema, type EntryDescription } from "./entry-description.js";
import { entryViolationReasonSchema, type EntryViolationReason } from "./entry-violation-reason.js";

export type EntryViolation = {
  expectedEntry?: EntryDescription;
  /**
   * The evaluation location within the ordered list of entries where the ExpectedEntry should be,
   * according to the network ACL policy specifications.
   */
  expectedEvaluationOrder?: string;
  /**
   * The evaluation location within the ordered list of entries where the ExpectedEntry is currently
   * located.
   */
  actualEvaluationOrder?: string;
  entryAtExpectedEvaluationOrder?: EntryDescription;
  /** The list of entries that are in conflict with ExpectedEntry. */
  entriesWithConflicts?: EntryDescription[];
  /** Descriptions of the violations that Firewall Manager found for these entries. */
  entryViolationReasons?: EntryViolationReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryViolationSchema: Schema<EntryViolation> = s.object<EntryViolation>(
  {
    expectedEntry: s.optional(s.lazy(() => entryDescriptionSchema)),
    expectedEvaluationOrder: s.optional(s.string()),
    actualEvaluationOrder: s.optional(s.string()),
    entryAtExpectedEvaluationOrder: s.optional(s.lazy(() => entryDescriptionSchema)),
    entriesWithConflicts: s.optional(s.array(s.lazy(() => entryDescriptionSchema))),
    entryViolationReasons: s.optional(s.array(s.lazy(() => entryViolationReasonSchema))),
    _keysMap: {
      expectedEntry: "ExpectedEntry",
      expectedEvaluationOrder: "ExpectedEvaluationOrder",
      actualEvaluationOrder: "ActualEvaluationOrder",
      entryAtExpectedEvaluationOrder: "EntryAtExpectedEvaluationOrder",
      entriesWithConflicts: "EntriesWithConflicts",
      entryViolationReasons: "EntryViolationReasons",
    },
  },
  { additionalProperties: s.json() },
);
