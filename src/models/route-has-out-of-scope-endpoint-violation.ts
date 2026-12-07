import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeSchema, type Route } from "./route.js";

export type RouteHasOutOfScopeEndpointViolation = {
  /** The ID of the subnet associated with the route that violates the policy scope. */
  subnetId?: string;
  /** The VPC ID of the route that violates the policy scope. */
  vpcId?: string;
  /** The ID of the route table. */
  routeTableId?: string;
  /** The list of routes that violate the route table. */
  violatingRoutes?: Route[];
  /** The subnet's Availability Zone. */
  subnetAvailabilityZone?: string;
  /** The ID of the subnet's Availability Zone. */
  subnetAvailabilityZoneId?: string;
  /** The route table associated with the current firewall subnet. */
  currentFirewallSubnetRouteTable?: string;
  /** The ID of the firewall subnet. */
  firewallSubnetId?: string;
  /** The list of firewall subnet routes. */
  firewallSubnetRoutes?: Route[];
  /** The ID of the Internet Gateway. */
  internetGatewayId?: string;
  /** The current route table associated with the Internet Gateway. */
  currentInternetGatewayRouteTable?: string;
  /** The routes in the route table associated with the Internet Gateway. */
  internetGatewayRoutes?: Route[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeHasOutOfScopeEndpointViolationSchema: Schema<RouteHasOutOfScopeEndpointViolation> =
  s.object<RouteHasOutOfScopeEndpointViolation>(
    {
      subnetId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      routeTableId: s.optional(s.string()),
      violatingRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      subnetAvailabilityZone: s.optional(s.string()),
      subnetAvailabilityZoneId: s.optional(s.string()),
      currentFirewallSubnetRouteTable: s.optional(s.string()),
      firewallSubnetId: s.optional(s.string()),
      firewallSubnetRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      internetGatewayId: s.optional(s.string()),
      currentInternetGatewayRouteTable: s.optional(s.string()),
      internetGatewayRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      _keysMap: {
        subnetId: "SubnetId",
        vpcId: "VpcId",
        routeTableId: "RouteTableId",
        violatingRoutes: "ViolatingRoutes",
        subnetAvailabilityZone: "SubnetAvailabilityZone",
        subnetAvailabilityZoneId: "SubnetAvailabilityZoneId",
        currentFirewallSubnetRouteTable: "CurrentFirewallSubnetRouteTable",
        firewallSubnetId: "FirewallSubnetId",
        firewallSubnetRoutes: "FirewallSubnetRoutes",
        internetGatewayId: "InternetGatewayId",
        currentInternetGatewayRouteTable: "CurrentInternetGatewayRouteTable",
        internetGatewayRoutes: "InternetGatewayRoutes",
      },
    },
    { additionalProperties: s.json() },
  );
