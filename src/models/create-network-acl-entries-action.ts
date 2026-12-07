import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";
import { entryDescriptionSchema, type EntryDescription } from "./entry-description.js";

export type CreateNetworkAclEntriesAction = {
  /** Brief description of this remediation action. */
  description?: string;
  networkAclId?: ActionTarget;
  /** Lists the entries that the remediation action would create. */
  networkAclEntriesToBeCreated?: EntryDescription[];
  /**
   * Indicates whether it is possible for Firewall Manager to perform this remediation action. A
   * false value indicates that auto remediation is disabled or Firewall Manager is unable to
   * perform the action due to a conflict of some kind.
   */
  fmsCanRemediate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkAclEntriesActionSchema: Schema<CreateNetworkAclEntriesAction> =
  s.object<CreateNetworkAclEntriesAction>(
    {
      description: s.optional(s.string()),
      networkAclId: s.optional(s.lazy(() => actionTargetSchema)),
      networkAclEntriesToBeCreated: s.optional(s.array(s.lazy(() => entryDescriptionSchema))),
      fmsCanRemediate: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        networkAclId: "NetworkAclId",
        networkAclEntriesToBeCreated: "NetworkAclEntriesToBeCreated",
        fmsCanRemediate: "FMSCanRemediate",
      },
    },
    { additionalProperties: s.json() },
  );
