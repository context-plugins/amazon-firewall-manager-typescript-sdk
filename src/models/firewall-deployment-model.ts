import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the deployment model to use for the firewall policy. To use a distributed model, set
 * PolicyOption to NULL.
 */
export const FirewallDeploymentModel = {
  Centralized: "CENTRALIZED",
  Distributed: "DISTRIBUTED",
} as const;
export type FirewallDeploymentModel =
  | (typeof FirewallDeploymentModel)[keyof typeof FirewallDeploymentModel]
  | (string & {});

export const firewallDeploymentModelSchema: EnumSchema<FirewallDeploymentModel> =
  s.enumOf<FirewallDeploymentModel>(FirewallDeploymentModel);
