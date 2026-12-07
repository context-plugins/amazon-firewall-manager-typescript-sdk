import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the request to onboard a member account as an Firewall Manager
 * administrator. ONBOARDING - The account is onboarding to Firewall Manager as an administrator.
 * ONBOARDING_COMPLETE - Firewall Manager The account is onboarded to Firewall Manager as an
 * administrator, and can perform actions on the resources defined in their AdminScope. OFFBOARDING
 * - The account is being removed as an Firewall Manager administrator. OFFBOARDING_COMPLETE - The
 * account has been removed as an Firewall Manager administrator.
 */
export const Status = {
  Onboarding: "ONBOARDING",
  OnboardingComplete: "ONBOARDING_COMPLETE",
  Offboarding: "OFFBOARDING",
  OffboardingComplete: "OFFBOARDING_COMPLETE",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
