import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2ReplaceRouteAction = {
  /** A description of the ReplaceRoute action in Amazon EC2. */
  description?: string;
  /**
   * Information about the IPv4 CIDR address block used for the destination match. The value that
   * you provide must match the CIDR of an existing route in the table.
   */
  destinationCidrBlock?: string;
  /** Information about the ID of the prefix list for the route. */
  destinationPrefixListId?: string;
  /**
   * Information about the IPv6 CIDR address block used for the destination match. The value that
   * you provide must match the CIDR of an existing route in the table.
   */
  destinationIpv6CidrBlock?: string;
  gatewayId?: ActionTarget;
  routeTableId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ReplaceRouteActionSchema: Schema<Ec2ReplaceRouteAction> = s.object<Ec2ReplaceRouteAction>(
  {
    description: s.optional(s.string()),
    destinationCidrBlock: s.optional(s.string()),
    destinationPrefixListId: s.optional(s.string()),
    destinationIpv6CidrBlock: s.optional(s.string()),
    gatewayId: s.optional(s.lazy(() => actionTargetSchema)),
    routeTableId: actionTargetSchema,
    _keysMap: {
      description: "Description",
      destinationCidrBlock: "DestinationCidrBlock",
      destinationPrefixListId: "DestinationPrefixListId",
      destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
      gatewayId: "GatewayId",
      routeTableId: "RouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
