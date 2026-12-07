import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeSchema, type Route } from "./route.js";

export type NetworkFirewallUnexpectedFirewallRoutesViolation = {
  /** The subnet ID for the firewall. */
  firewallSubnetId?: string;
  /** The routes that are in violation. */
  violatingRoutes?: Route[];
  /** The ID of the route table. */
  routeTableId?: string;
  /** The endpoint of the firewall. */
  firewallEndpoint?: string;
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallUnexpectedFirewallRoutesViolationSchema: Schema<NetworkFirewallUnexpectedFirewallRoutesViolation> =
  s.object<NetworkFirewallUnexpectedFirewallRoutesViolation>(
    {
      firewallSubnetId: s.optional(s.string()),
      violatingRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      routeTableId: s.optional(s.string()),
      firewallEndpoint: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      _keysMap: {
        firewallSubnetId: "FirewallSubnetId",
        violatingRoutes: "ViolatingRoutes",
        routeTableId: "RouteTableId",
        firewallEndpoint: "FirewallEndpoint",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
