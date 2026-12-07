import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirewallSubnetIsOutOfScopeViolation = {
  /** The ID of the firewall subnet that violates the policy scope. */
  firewallSubnetId?: string;
  /** The VPC ID of the firewall subnet that violates the policy scope. */
  vpcId?: string;
  /** The Availability Zone of the firewall subnet that violates the policy scope. */
  subnetAvailabilityZone?: string;
  /** The Availability Zone ID of the firewall subnet that violates the policy scope. */
  subnetAvailabilityZoneId?: string;
  /** The VPC endpoint ID of the firewall subnet that violates the policy scope. */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallSubnetIsOutOfScopeViolationSchema: Schema<FirewallSubnetIsOutOfScopeViolation> =
  s.object<FirewallSubnetIsOutOfScopeViolation>(
    {
      firewallSubnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      subnetAvailabilityZone: s.optional(s.string()),
      subnetAvailabilityZoneId: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      _keysMap: {
        firewallSubnetId: "FirewallSubnetId",
        vpcId: "VpcId",
        subnetAvailabilityZone: "SubnetAvailabilityZone",
        subnetAvailabilityZoneId: "SubnetAvailabilityZoneId",
        vpcEndpointId: "VpcEndpointId",
      },
    },
    { additionalProperties: s.json() },
  );
