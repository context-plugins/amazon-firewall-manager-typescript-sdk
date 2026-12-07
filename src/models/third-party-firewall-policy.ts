import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  firewallDeploymentModelThirdPartyFirewallPolicySchema,
  type FirewallDeploymentModelThirdPartyFirewallPolicy,
} from "./firewall-deployment-model-third-party-firewall-policy.js";

export type ThirdPartyFirewallPolicy = {
  /** Defines the deployment model to use for the third-party firewall policy. */
  firewallDeploymentModel?: FirewallDeploymentModelThirdPartyFirewallPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyFirewallPolicySchema: Schema<ThirdPartyFirewallPolicy> =
  s.object<ThirdPartyFirewallPolicy>(
    {
      firewallDeploymentModel: s.optional(
        s.lazy(() => firewallDeploymentModelThirdPartyFirewallPolicySchema),
      ),
      _keysMap: {
        firewallDeploymentModel: "FirewallDeploymentModel",
      },
    },
    { additionalProperties: s.json() },
  );
