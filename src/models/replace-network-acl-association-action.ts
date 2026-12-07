import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type ReplaceNetworkAclAssociationAction = {
  /** Brief description of this remediation action. */
  description?: string;
  associationId?: ActionTarget;
  networkAclId?: ActionTarget;
  /**
   * Indicates whether it is possible for Firewall Manager to perform this remediation action. A
   * false value indicates that auto remediation is disabled or Firewall Manager is unable to
   * perform the action due to a conflict of some kind.
   */
  fmsCanRemediate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceNetworkAclAssociationActionSchema: Schema<ReplaceNetworkAclAssociationAction> =
  s.object<ReplaceNetworkAclAssociationAction>(
    {
      description: s.optional(s.string()),
      associationId: s.optional(s.lazy(() => actionTargetSchema)),
      networkAclId: s.optional(s.lazy(() => actionTargetSchema)),
      fmsCanRemediate: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        associationId: "AssociationId",
        networkAclId: "NetworkAclId",
        fmsCanRemediate: "FMSCanRemediate",
      },
    },
    { additionalProperties: s.json() },
  );
