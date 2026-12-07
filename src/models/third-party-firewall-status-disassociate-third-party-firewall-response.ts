import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status for the disassociation of a Firewall Manager administrators account with a
 * third-party firewall.
 */
export const ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse = {
  Onboarding: "ONBOARDING",
  OnboardComplete: "ONBOARD_COMPLETE",
  Offboarding: "OFFBOARDING",
  OffboardComplete: "OFFBOARD_COMPLETE",
  NotExist: "NOT_EXIST",
} as const;
export type ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse =
  | (typeof ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse)[keyof typeof ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse]
  | (string & {});

export const thirdPartyFirewallStatusDisassociateThirdPartyFirewallResponseSchema: EnumSchema<ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse> =
  s.enumOf<ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse>(
    ThirdPartyFirewallStatusDisassociateThirdPartyFirewallResponse,
  );
