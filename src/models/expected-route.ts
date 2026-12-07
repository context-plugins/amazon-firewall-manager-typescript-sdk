import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpectedRoute = {
  /** Information about the IPv4 CIDR block. */
  ipV4Cidr?: string;
  /** Information about the ID of the prefix list for the route. */
  prefixListId?: string;
  /** Information about the IPv6 CIDR block. */
  ipV6Cidr?: string;
  /** Information about the contributing subnets. */
  contributingSubnets?: string[];
  /** Information about the allowed targets. */
  allowedTargets?: string[];
  /** Information about the route table ID. */
  routeTableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expectedRouteSchema: Schema<ExpectedRoute> = s.object<ExpectedRoute>(
  {
    ipV4Cidr: s.optional(s.string()),
    prefixListId: s.optional(s.string()),
    ipV6Cidr: s.optional(s.string()),
    contributingSubnets: s.optional(s.array(s.string())),
    allowedTargets: s.optional(s.array(s.string())),
    routeTableId: s.optional(s.string()),
    _keysMap: {
      ipV4Cidr: "IpV4Cidr",
      prefixListId: "PrefixListId",
      ipV6Cidr: "IpV6Cidr",
      contributingSubnets: "ContributingSubnets",
      allowedTargets: "AllowedTargets",
      routeTableId: "RouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
