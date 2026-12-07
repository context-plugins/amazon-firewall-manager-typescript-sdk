import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketplaceOnboardingStatusSchema,
  type MarketplaceOnboardingStatus,
} from "./marketplace-onboarding-status.js";
import {
  thirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponseSchema,
  type ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse,
} from "./third-party-firewall-status-get-third-party-firewall-association-status-response.js";

export type GetThirdPartyFirewallAssociationStatusResponse = {
  /**
   * The current status for setting a Firewall Manager policy administrators account as an
   * administrator of the third-party firewall tenant. ONBOARDING - The Firewall Manager policy
   * administrator is being designated as a tenant administrator. ONBOARD_COMPLETE - The Firewall
   * Manager policy administrator is designated as a tenant administrator. OFFBOARDING - The
   * Firewall Manager policy administrator is being removed as a tenant administrator.
   * OFFBOARD_COMPLETE - The Firewall Manager policy administrator has been removed as a tenant
   * administrator. NOT_EXIST - The Firewall Manager policy administrator
   */
  thirdPartyFirewallStatus?: ThirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponse;
  /**
   * The status for subscribing to the third-party firewall vendor in the Amazon Web Services
   * Marketplace. NO_SUBSCRIPTION - The Firewall Manager policy administrator isn't subscribed to
   * the third-party firewall service in the Amazon Web Services Marketplace. NOT_COMPLETE - The
   * Firewall Manager policy administrator is in the process of subscribing to the third-party
   * firewall service in the Amazon Web Services Marketplace, but doesn't yet have an active
   * subscription. COMPLETE - The Firewall Manager policy administrator has an active subscription
   * to the third-party firewall service in the Amazon Web
   */
  marketplaceOnboardingStatus?: MarketplaceOnboardingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getThirdPartyFirewallAssociationStatusResponseSchema: Schema<GetThirdPartyFirewallAssociationStatusResponse> =
  s.object<GetThirdPartyFirewallAssociationStatusResponse>(
    {
      thirdPartyFirewallStatus: s.optional(
        s.lazy(() => thirdPartyFirewallStatusGetThirdPartyFirewallAssociationStatusResponseSchema),
      ),
      marketplaceOnboardingStatus: s.optional(s.lazy(() => marketplaceOnboardingStatusSchema)),
      _keysMap: {
        thirdPartyFirewallStatus: "ThirdPartyFirewallStatus",
        marketplaceOnboardingStatus: "MarketplaceOnboardingStatus",
      },
    },
    { additionalProperties: s.json() },
  );
