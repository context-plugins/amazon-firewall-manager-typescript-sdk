import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thirdPartyFirewallStatusDisassociateThirdPartyFirewallResponseSchema,
  type ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse,
} from "./third-party-firewall-status-disassociate-third-party-firewall-response.js";

export type DisassociateThirdPartyFirewallResponse = {
  /**
   * The current status for the disassociation of a Firewall Manager administrators account with a
   * third-party firewall.
   */
  thirdPartyFirewallStatus?: ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateThirdPartyFirewallResponseSchema: Schema<DisassociateThirdPartyFirewallResponse> =
  s.object<DisassociateThirdPartyFirewallResponse>(
    {
      thirdPartyFirewallStatus: s.optional(
        s.lazy(() => thirdPartyFirewallStatusDisassociateThirdPartyFirewallResponseSchema),
      ),
      _keysMap: {
        thirdPartyFirewallStatus: "ThirdPartyFirewallStatus",
      },
    },
    { additionalProperties: s.json() },
  );
