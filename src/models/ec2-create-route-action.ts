import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2CreateRouteAction = {
  /** A description of CreateRoute action in Amazon EC2. */
  description?: string;
  /** Information about the IPv4 CIDR address block used for the destination match. */
  destinationCidrBlock?: string;
  /** Information about the ID of a prefix list used for the destination match. */
  destinationPrefixListId?: string;
  /** Information about the IPv6 CIDR block destination. */
  destinationIpv6CidrBlock?: string;
  vpcEndpointId?: ActionTarget;
  gatewayId?: ActionTarget;
  routeTableId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2CreateRouteActionSchema: Schema<Ec2CreateRouteAction> = s.object<Ec2CreateRouteAction>(
  {
    description: s.optional(s.string()),
    destinationCidrBlock: s.optional(s.string()),
    destinationPrefixListId: s.optional(s.string()),
    destinationIpv6CidrBlock: s.optional(s.string()),
    vpcEndpointId: s.optional(s.lazy(() => actionTargetSchema)),
    gatewayId: s.optional(s.lazy(() => actionTargetSchema)),
    routeTableId: actionTargetSchema,
    _keysMap: {
      description: "Description",
      destinationCidrBlock: "DestinationCidrBlock",
      destinationPrefixListId: "DestinationPrefixListId",
      destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
      vpcEndpointId: "VpcEndpointId",
      gatewayId: "GatewayId",
      routeTableId: "RouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
