import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2DeleteRouteAction = {
  /** A description of the DeleteRoute action. */
  description?: string;
  /**
   * Information about the IPv4 CIDR range for the route. The value you specify must match the CIDR
   * for the route exactly.
   */
  destinationCidrBlock?: string;
  /** Information about the ID of the prefix list for the route. */
  destinationPrefixListId?: string;
  /**
   * Information about the IPv6 CIDR range for the route. The value you specify must match the CIDR
   * for the route exactly.
   */
  destinationIpv6CidrBlock?: string;
  routeTableId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2DeleteRouteActionSchema: Schema<Ec2DeleteRouteAction> = s.object<Ec2DeleteRouteAction>(
  {
    description: s.optional(s.string()),
    destinationCidrBlock: s.optional(s.string()),
    destinationPrefixListId: s.optional(s.string()),
    destinationIpv6CidrBlock: s.optional(s.string()),
    routeTableId: actionTargetSchema,
    _keysMap: {
      description: "Description",
      destinationCidrBlock: "DestinationCidrBlock",
      destinationPrefixListId: "DestinationPrefixListId",
      destinationIpv6CidrBlock: "DestinationIpv6CidrBlock",
      routeTableId: "RouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
