import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedRouteSchema, type ExpectedRoute } from "./expected-route.js";
import { routeSchema, type Route } from "./route.js";

export type NetworkFirewallInternetTrafficNotInspectedViolation = {
  /** The subnet ID. */
  subnetId?: string;
  /** The subnet Availability Zone. */
  subnetAvailabilityZone?: string;
  /** Information about the route table ID. */
  routeTableId?: string;
  /** The route or routes that are in violation. */
  violatingRoutes?: Route[];
  /** Information about whether the route table is used in another Availability Zone. */
  isRouteTableUsedInDifferentAz?: boolean;
  /** Information about the subnet route table for the current firewall. */
  currentFirewallSubnetRouteTable?: string;
  /** The expected endpoint for the current firewall. */
  expectedFirewallEndpoint?: string;
  /** The firewall subnet ID. */
  firewallSubnetId?: string;
  /** The firewall subnet routes that are expected. */
  expectedFirewallSubnetRoutes?: ExpectedRoute[];
  /** The actual firewall subnet routes. */
  actualFirewallSubnetRoutes?: Route[];
  /** The internet gateway ID. */
  internetGatewayId?: string;
  /** The current route table for the internet gateway. */
  currentInternetGatewayRouteTable?: string;
  /** The internet gateway routes that are expected. */
  expectedInternetGatewayRoutes?: ExpectedRoute[];
  /** The actual internet gateway routes. */
  actualInternetGatewayRoutes?: Route[];
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallInternetTrafficNotInspectedViolationSchema: Schema<NetworkFirewallInternetTrafficNotInspectedViolation> =
  s.object<NetworkFirewallInternetTrafficNotInspectedViolation>(
    {
      subnetId: s.optional(s.string()),
      subnetAvailabilityZone: s.optional(s.string()),
      routeTableId: s.optional(s.string()),
      violatingRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      isRouteTableUsedInDifferentAz: s.optional(s.boolean()),
      currentFirewallSubnetRouteTable: s.optional(s.string()),
      expectedFirewallEndpoint: s.optional(s.string()),
      firewallSubnetId: s.optional(s.string()),
      expectedFirewallSubnetRoutes: s.optional(s.array(s.lazy(() => expectedRouteSchema))),
      actualFirewallSubnetRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      internetGatewayId: s.optional(s.string()),
      currentInternetGatewayRouteTable: s.optional(s.string()),
      expectedInternetGatewayRoutes: s.optional(s.array(s.lazy(() => expectedRouteSchema))),
      actualInternetGatewayRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      vpcId: s.optional(s.string()),
      _keysMap: {
        subnetId: "SubnetId",
        subnetAvailabilityZone: "SubnetAvailabilityZone",
        routeTableId: "RouteTableId",
        violatingRoutes: "ViolatingRoutes",
        isRouteTableUsedInDifferentAz: "IsRouteTableUsedInDifferentAZ",
        currentFirewallSubnetRouteTable: "CurrentFirewallSubnetRouteTable",
        expectedFirewallEndpoint: "ExpectedFirewallEndpoint",
        firewallSubnetId: "FirewallSubnetId",
        expectedFirewallSubnetRoutes: "ExpectedFirewallSubnetRoutes",
        actualFirewallSubnetRoutes: "ActualFirewallSubnetRoutes",
        internetGatewayId: "InternetGatewayId",
        currentInternetGatewayRouteTable: "CurrentInternetGatewayRouteTable",
        expectedInternetGatewayRoutes: "ExpectedInternetGatewayRoutes",
        actualInternetGatewayRoutes: "ActualInternetGatewayRoutes",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
