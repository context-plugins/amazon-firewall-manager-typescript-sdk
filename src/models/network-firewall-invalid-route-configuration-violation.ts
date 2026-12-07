import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedRouteSchema, type ExpectedRoute } from "./expected-route.js";
import { routeSchema, type Route } from "./route.js";

export type NetworkFirewallInvalidRouteConfigurationViolation = {
  /** The subnets that are affected. */
  affectedSubnets?: string[];
  /** The route table ID. */
  routeTableId?: string;
  /** Information about whether the route table is used in another Availability Zone. */
  isRouteTableUsedInDifferentAz?: boolean;
  violatingRoute?: Route;
  /** The subnet route table for the current firewall. */
  currentFirewallSubnetRouteTable?: string;
  /** The firewall endpoint that's expected. */
  expectedFirewallEndpoint?: string;
  /** The actual firewall endpoint. */
  actualFirewallEndpoint?: string;
  /** The expected subnet ID for the firewall. */
  expectedFirewallSubnetId?: string;
  /** The actual subnet ID for the firewall. */
  actualFirewallSubnetId?: string;
  /** The firewall subnet routes that are expected. */
  expectedFirewallSubnetRoutes?: ExpectedRoute[];
  /** The actual firewall subnet routes that are expected. */
  actualFirewallSubnetRoutes?: Route[];
  /** The internet gateway ID. */
  internetGatewayId?: string;
  /** The route table for the current internet gateway. */
  currentInternetGatewayRouteTable?: string;
  /** The expected routes for the internet gateway. */
  expectedInternetGatewayRoutes?: ExpectedRoute[];
  /** The actual internet gateway routes. */
  actualInternetGatewayRoutes?: Route[];
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallInvalidRouteConfigurationViolationSchema: Schema<NetworkFirewallInvalidRouteConfigurationViolation> =
  s.object<NetworkFirewallInvalidRouteConfigurationViolation>(
    {
      affectedSubnets: s.optional(s.array(s.string())),
      routeTableId: s.optional(s.string()),
      isRouteTableUsedInDifferentAz: s.optional(s.boolean()),
      violatingRoute: s.optional(s.lazy(() => routeSchema)),
      currentFirewallSubnetRouteTable: s.optional(s.string()),
      expectedFirewallEndpoint: s.optional(s.string()),
      actualFirewallEndpoint: s.optional(s.string()),
      expectedFirewallSubnetId: s.optional(s.string()),
      actualFirewallSubnetId: s.optional(s.string()),
      expectedFirewallSubnetRoutes: s.optional(s.array(s.lazy(() => expectedRouteSchema))),
      actualFirewallSubnetRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      internetGatewayId: s.optional(s.string()),
      currentInternetGatewayRouteTable: s.optional(s.string()),
      expectedInternetGatewayRoutes: s.optional(s.array(s.lazy(() => expectedRouteSchema))),
      actualInternetGatewayRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      vpcId: s.optional(s.string()),
      _keysMap: {
        affectedSubnets: "AffectedSubnets",
        routeTableId: "RouteTableId",
        isRouteTableUsedInDifferentAz: "IsRouteTableUsedInDifferentAZ",
        violatingRoute: "ViolatingRoute",
        currentFirewallSubnetRouteTable: "CurrentFirewallSubnetRouteTable",
        expectedFirewallEndpoint: "ExpectedFirewallEndpoint",
        actualFirewallEndpoint: "ActualFirewallEndpoint",
        expectedFirewallSubnetId: "ExpectedFirewallSubnetId",
        actualFirewallSubnetId: "ActualFirewallSubnetId",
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
