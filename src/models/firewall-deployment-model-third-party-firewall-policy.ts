import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines the deployment model to use for the third-party firewall policy. */
export const FirewallDeploymentModelThirdPartyFirewallPolicy = {
  Centralized: "CENTRALIZED",
  Distributed: "DISTRIBUTED",
} as const;
export type FirewallDeploymentModelThirdPartyFirewallPolicy =
  | (typeof FirewallDeploymentModelThirdPartyFirewallPolicy)[keyof typeof FirewallDeploymentModelThirdPartyFirewallPolicy]
  | (string & {});

export const firewallDeploymentModelThirdPartyFirewallPolicySchema: EnumSchema<FirewallDeploymentModelThirdPartyFirewallPolicy> =
  s.enumOf<FirewallDeploymentModelThirdPartyFirewallPolicy>(FirewallDeploymentModelThirdPartyFirewallPolicy);
