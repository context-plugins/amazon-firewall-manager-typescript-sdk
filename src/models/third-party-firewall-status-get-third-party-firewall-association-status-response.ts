import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status for setting a Firewall Manager policy administrators account as an
 * administrator of the third-party firewall tenant. ONBOARDING - The Firewall Manager policy
 * administrator is being designated as a tenant administrator. ONBOARD_COMPLETE - The Firewall
 * Manager policy administrator is designated as a tenant administrator. OFFBOARDING - The Firewall
 * Manager policy administrator is being removed as a tenant administrator. OFFBOARD_COMPLETE - The
 * Firewall Manager policy administrator has been removed as a tenant administrator. NOT_EXIST - The
 * Firewall Manager policy administrator
 */
export const ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse = {
  Onboarding: "ONBOARDING",
  OnboardComplete: "ONBOARD_COMPLETE",
  Offboarding: "OFFBOARDING",
  OffboardComplete: "OFFBOARD_COMPLETE",
  NotExist: "NOT_EXIST",
} as const;
export type ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse =
  | (typeof ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse)[keyof typeof ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse]
  | (string & {});

export const thirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponseSchema: EnumSchema<ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse> =
  s.enumOf<ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse>(
    ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse,
  );
