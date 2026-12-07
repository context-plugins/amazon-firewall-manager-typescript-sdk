import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";
import { entryDescriptionSchema, type EntryDescription } from "./entry-description.js";

export type DeleteNetworkAclEntriesAction = {
  /** Brief description of this remediation action. */
  description?: string;
  networkAclId?: ActionTarget;
  /** Lists the entries that the remediation action would delete. */
  networkAclEntriesToBeDeleted?: EntryDescription[];
  /**
   * Indicates whether it is possible for Firewall Manager to perform this remediation action. A
   * false value indicates that auto remediation is disabled or Firewall Manager is unable to
   * perform the action due to a conflict of some kind.
   */
  fmsCanRemediate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkAclEntriesActionSchema: Schema<DeleteNetworkAclEntriesAction> =
  s.object<DeleteNetworkAclEntriesAction>(
    {
      description: s.optional(s.string()),
      networkAclId: s.optional(s.lazy(() => actionTargetSchema)),
      networkAclEntriesToBeDeleted: s.optional(s.array(s.lazy(() => entryDescriptionSchema))),
      fmsCanRemediate: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        networkAclId: "NetworkAclId",
        networkAclEntriesToBeDeleted: "NetworkAclEntriesToBeDeleted",
        fmsCanRemediate: "FMSCanRemediate",
      },
    },
    { additionalProperties: s.json() },
  );
