import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkFirewallMissingFirewallViolation = {
  /** The ID of the Network Firewall or VPC resource that's in violation. */
  violationTarget?: string;
  /** The resource ID of the VPC associated with a violating subnet. */
  vpc?: string;
  /** The Availability Zone of a violating subnet. */
  availabilityZone?: string;
  /** The reason the resource has this violation, if one is available. */
  targetViolationReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallMissingFirewallViolationSchema: Schema<NetworkFirewallMissingFirewallViolation> =
  s.object<NetworkFirewallMissingFirewallViolation>(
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
