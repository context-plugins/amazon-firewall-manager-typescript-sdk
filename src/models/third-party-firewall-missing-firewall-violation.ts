import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThirdPartyFirewallMissingFirewallViolation = {
  /** The ID of the third-party firewall that's causing the violation. */
  violationTarget?: string;
  /** The resource ID of the VPC associated with a third-party firewall. */
  vpc?: string;
  /** The Availability Zone of the third-party firewall that's causing the violation. */
  availabilityZone?: string;
  /** The reason the resource is causing this violation, if a reason is available. */
  targetViolationReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyFirewallMissingFirewallViolationSchema: Schema<ThirdPartyFirewallMissingFirewallViolation> =
  s.object<ThirdPartyFirewallMissingFirewallViolation>(
    {
      violationTarget: s.optional(s.string()),
      vpc: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      targetViolationReason: s.optional(s.string()),
      _keysMap: {
        violationTarget: "ViolationTarget",
        vpc: "VPC",
        availabilityZone: "AvailabilityZone",
        targetViolationReason: "TargetViolationReason",
      },
    },
    { additionalProperties: s.json() },
  );
