import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThirdPartyFirewallMissingSubnetViolation = {
  /** The ID of the third-party firewall or VPC resource that's causing the violation. */
  violationTarget?: string;
  /** The resource ID of the VPC associated with a subnet that's causing the violation. */
  vpc?: string;
  /** The Availability Zone of a subnet that's causing the violation. */
  availabilityZone?: string;
  /** The reason the resource is causing the violation, if a reason is available. */
  targetViolationReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thirdPartyFirewallMissingSubnetViolationSchema: Schema<ThirdPartyFirewallMissingSubnetViolation> =
  s.object<ThirdPartyFirewallMissingSubnetViolation>(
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
