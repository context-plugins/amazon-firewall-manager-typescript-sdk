import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclCommonPolicySchema, type NetworkAclCommonPolicy } from "./network-acl-common-policy.js";
import { networkFirewallPolicySchema, type NetworkFirewallPolicy } from "./network-firewall-policy.js";
import {
  thirdPartyFirewallPolicySchema,
  type ThirdPartyFirewallPolicy,
} from "./third-party-firewall-policy.js";

export type PolicyOption = {
  networkFirewallPolicy?: NetworkFirewallPolicy;
  thirdPartyFirewallPolicy?: ThirdPartyFirewallPolicy;
  networkAclCommonPolicy?: NetworkAclCommonPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyOptionSchema: Schema<PolicyOption> = s.object<PolicyOption>(
  {
    networkFirewallPolicy: s.optional(s.lazy(() => networkFirewallPolicySchema)),
    thirdPartyFirewallPolicy: s.optional(s.lazy(() => thirdPartyFirewallPolicySchema)),
    networkAclCommonPolicy: s.optional(s.lazy(() => networkAclCommonPolicySchema)),
    _keysMap: {
      networkFirewallPolicy: "NetworkFirewallPolicy",
      thirdPartyFirewallPolicy: "ThirdPartyFirewallPolicy",
      networkAclCommonPolicy: "NetworkAclCommonPolicy",
    },
  },
  { additionalProperties: s.json() },
);
