import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thirdPartyFirewallSchema, type ThirdPartyFirewall } from "./third-party-firewall.js";

export type DisassociateThirdPartyFirewallRequest = {
  /** The name of the third-party firewall vendor. */
  thirdPartyFirewall: ThirdPartyFirewall;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateThirdPartyFirewallRequestSchema: Schema<DisassociateThirdPartyFirewallRequest> =
  s.object<DisassociateThirdPartyFirewallRequest>(
    {
      thirdPartyFirewall: thirdPartyFirewallSchema,
      _keysMap: {
        thirdPartyFirewall: "ThirdPartyFirewall",
      },
    },
    { additionalProperties: s.json() },
  );
