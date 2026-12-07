import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FmsPolicyUpdateFirewallCreationConfigAction = {
  /** Describes the remedial action. */
  description?: string;
  /**
   * A FirewallCreationConfig that you can copy into your current policy's SecurityServiceData in
   * order to remedy scope violations.
   */
  firewallCreationConfig?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fmsPolicyUpdateFirewallCreationConfigActionSchema: Schema<FmsPolicyUpdateFirewallCreationConfigAction> =
  s.object<FmsPolicyUpdateFirewallCreationConfigAction>(
    {
      description: s.optional(s.string()),
      firewallCreationConfig: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        firewallCreationConfig: "FirewallCreationConfig",
      },
    },
    { additionalProperties: s.json() },
  );
