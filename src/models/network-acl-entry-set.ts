import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclEntrySchema, type NetworkAclEntry } from "./network-acl-entry.js";

export type NetworkAclEntrySet = {
  /**
   * The rules that you want to run first in the Firewall Manager managed network ACLs. Provide
   * these in the order in which you want them to run. Firewall Manager will assign the specific
   * rule numbers for you, in the network ACLs that it creates. You must specify at least one first
   * entry or one last entry in any network ACL policy.
   */
  firstEntries?: NetworkAclEntry[];
  /**
   * Applies only when remediation is enabled for the policy as a whole. Firewall Manager uses this
   * setting when it finds policy violations that involve conflicts between the custom entries and
   * the policy entries. If forced remediation is disabled, Firewall Manager marks the network ACL
   * as noncompliant and does not try to remediate. For more information about the remediation
   * behavior, see Remediation for managed network ACLs in the Firewall Manager Developer Guide.
   */
  forceRemediateForFirstEntries: boolean;
  /**
   * The rules that you want to run last in the Firewall Manager managed network ACLs. Provide these
   * in the order in which you want them to run. Firewall Manager will assign the specific rule
   * numbers for you, in the network ACLs that it creates. You must specify at least one first entry
   * or one last entry in any network ACL policy.
   */
  lastEntries?: NetworkAclEntry[];
  /**
   * Applies only when remediation is enabled for the policy as a whole. Firewall Manager uses this
   * setting when it finds policy violations that involve conflicts between the custom entries and
   * the policy entries. If forced remediation is disabled, Firewall Manager marks the network ACL
   * as noncompliant and does not try to remediate. For more information about the remediation
   * behavior, see Remediation for managed network ACLs in the Firewall Manager Developer Guide.
   */
  forceRemediateForLastEntries: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclEntrySetSchema: Schema<NetworkAclEntrySet> = s.object<NetworkAclEntrySet>(
  {
    firstEntries: s.optional(s.array(s.lazy(() => networkAclEntrySchema))),
    forceRemediateForFirstEntries: s.boolean(),
    lastEntries: s.optional(s.array(s.lazy(() => networkAclEntrySchema))),
    forceRemediateForLastEntries: s.boolean(),
    _keysMap: {
      firstEntries: "FirstEntries",
      forceRemediateForFirstEntries: "ForceRemediateForFirstEntries",
      lastEntries: "LastEntries",
      forceRemediateForLastEntries: "ForceRemediateForLastEntries",
    },
  },
  { additionalProperties: s.json() },
);
