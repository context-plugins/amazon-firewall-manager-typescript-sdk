import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thirdPartyFirewallStatusSchema,
  type ThirdPartyFirewallStatus,
} from "./third-party-firewall-status.js";

export type AssociateThirdPartyFirewallResponse = {
  /**
   * The current status for setting a Firewall Manager policy administrator's account as an
   * administrator of the third-party firewall tenant. ONBOARDING - The Firewall Manager policy
   * administrator is being designated as a tenant administrator. ONBOARD_COMPLETE - The Firewall
   * Manager policy administrator is designated as a tenant administrator. OFFBOARDING - The
   * Firewall Manager policy administrator is being removed as a tenant administrator.
   * OFFBOARD_COMPLETE - The Firewall Manager policy administrator has been removed as a tenant
   * administrator. NOT_EXIST - The Firewall Manager policy administrator
   */
  thirdPartyFirewallStatus?: ThirdPartyFirewallStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateThirdPartyFirewallResponseSchema: Schema<AssociateThirdPartyFirewallResponse> =
  s.object<AssociateThirdPartyFirewallResponse>(
    {
      thirdPartyFirewallStatus: s.optional(s.lazy(() => thirdPartyFirewallStatusSchema)),
      _keysMap: {
        thirdPartyFirewallStatus: "ThirdPartyFirewallStatus",
      },
    },
    { additionalProperties: s.json() },
  );
