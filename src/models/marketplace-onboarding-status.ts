import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status for subscribing to the third-party firewall vendor in the Amazon Web Services
 * Marketplace. NO_SUBSCRIPTION - The Firewall Manager policy administrator isn't subscribed to the
 * third-party firewall service in the Amazon Web Services Marketplace. NOT_COMPLETE - The Firewall
 * Manager policy administrator is in the process of subscribing to the third-party firewall service
 * in the Amazon Web Services Marketplace, but doesn't yet have an active subscription. COMPLETE -
 * The Firewall Manager policy administrator has an active subscription to the third-party firewall
 * service in the Amazon Web
 */
export const MarketplaceOnboardingStatus = {
  NoSubscription: "NO_SUBSCRIPTION",
  NotComplete: "NOT_COMPLETE",
  Complete: "COMPLETE",
} as const;
export type MarketplaceOnboardingStatus =
  | (typeof MarketplaceOnboardingStatus)[keyof typeof MarketplaceOnboardingStatus]
  | (string & {});

export const marketplaceOnboardingStatusSchema: EnumSchema<MarketplaceOnboardingStatus> =
  s.enumOf<MarketplaceOnboardingStatus>(MarketplaceOnboardingStatus);
