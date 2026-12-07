import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The remediation action that will be performed. */
export const RemediationActionType = {
  Remove: "REMOVE",
  Modify: "MODIFY",
} as const;
export type RemediationActionType =
  | (typeof RemediationActionType)[keyof typeof RemediationActionType]
  | (string & {});

export const remediationActionTypeSchema: EnumSchema<RemediationActionType> =
  s.enumOf<RemediationActionType>(RemediationActionType);
