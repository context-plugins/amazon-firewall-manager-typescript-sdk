import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirewallSubnetMissingVpcEndpointViolation = {
  /** The ID of the firewall that this VPC endpoint is associated with. */
  firewallSubnetId?: string;
  /** The resource ID of the VPC associated with the deleted VPC subnet. */
  vpcId?: string;
  /** The name of the Availability Zone of the deleted VPC subnet. */
  subnetAvailabilityZone?: string;
  /** The ID of the Availability Zone of the deleted VPC subnet. */
  subnetAvailabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallSubnetMissingVpcEndpointViolationSchema: Schema<FirewallSubnetMissingVpcEndpointViolation> =
  s.object<FirewallSubnetMissingVpcEndpointViolation>(
    {
      firewallSubnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      subnetAvailabilityZone: s.optional(s.string()),
      subnetAvailabilityZoneId: s.optional(s.string()),
      _keysMap: {
        firewallSubnetId: "FirewallSubnetId",
        vpcId: "VpcId",
        subnetAvailabilityZone: "SubnetAvailabilityZone",
        subnetAvailabilityZoneId: "SubnetAvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
