import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes an Amazon Web Services account's compliance with the Firewall Manager policy. */
export const ComplianceStatus = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
} as const;
export type ComplianceStatus = (typeof ComplianceStatus)[keyof typeof ComplianceStatus] | (string & {});

export const complianceStatusSchema: EnumSchema<ComplianceStatus> =
  s.enumOf<ComplianceStatus>(ComplianceStatus);
