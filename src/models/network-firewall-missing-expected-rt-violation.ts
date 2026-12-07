import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkFirewallMissingExpectedRtViolation = {
  /** The ID of the Network Firewall or VPC resource that's in violation. */
  violationTarget?: string;
  /** The resource ID of the VPC associated with a violating subnet. */
  vpc?: string;
  /** The Availability Zone of a violating subnet. */
  availabilityZone?: string;
  /**
   * The resource ID of the current route table that's associated with the subnet, if one is
   * available.
   */
  currentRouteTable?: string;
  /** The resource ID of the route table that should be associated with the subnet. */
  expectedRouteTable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallMissingExpectedRtViolationSchema: Schema<NetworkFirewallMissingExpectedRtViolation> =
  s.object<NetworkFirewallMissingExpectedRtViolation>(
    {
      violationTarget: s.optional(s.string()),
      vpc: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      currentRouteTable: s.optional(s.string()),
      expectedRouteTable: s.optional(s.string()),
      _keysMap: {
        violationTarget: "ViolationTarget",
        vpc: "VPC",
        availabilityZone: "AvailabilityZone",
        currentRouteTable: "CurrentRouteTable",
        expectedRouteTable: "ExpectedRouteTable",
      },
    },
    { additionalProperties: s.json() },
  );
