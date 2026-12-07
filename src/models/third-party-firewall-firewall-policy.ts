import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThirdPartyFirewallFirewallPolicy = {
  /** The ID of the specified firewall policy. */
  firewallPolicyId?: string;
  /** The name of the specified firewall policy. */
  firewallPolicyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyFirewallFirewallPolicySchema: Schema<ThirdPartyFirewallFirewallPolicy> =
  s.object<ThirdPartyFirewallFirewallPolicy>(
    {
      firewallPolicyId: s.optional(s.string()),
      firewallPolicyName: s.optional(s.string()),
      _keysMap: {
        firewallPolicyId: "FirewallPolicyId",
        firewallPolicyName: "FirewallPolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
