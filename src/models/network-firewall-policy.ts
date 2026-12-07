import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallDeploymentModelSchema, type FirewallDeploymentModel } from "./firewall-deployment-model.js";

export type NetworkFirewallPolicy = {
  /**
   * Defines the deployment model to use for the firewall policy. To use a distributed model, set
   * PolicyOption to NULL.
   */
  firewallDeploymentModel?: FirewallDeploymentModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallPolicySchema: Schema<NetworkFirewallPolicy> = s.object<NetworkFirewallPolicy>(
  {
    firewallDeploymentModel: s.optional(s.lazy(() => firewallDeploymentModelSchema)),
    _keysMap: {
      firewallDeploymentModel: "FirewallDeploymentModel",
    },
  },
  { additionalProperties: s.json() },
);
