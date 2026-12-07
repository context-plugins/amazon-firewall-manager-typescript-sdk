import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeSchema, type Route } from "./route.js";

export type NetworkFirewallBlackHoleRouteDetectedViolation = {
  /** The subnet that has an inactive state. */
  violationTarget?: string;
  /** Information about the route table ID. */
  routeTableId?: string;
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Information about the route or routes that are in violation. */
  violatingRoutes?: Route[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallBlackHoleRouteDetectedViolationSchema: Schema<NetworkFirewallBlackHoleRouteDetectedViolation> =
  s.object<NetworkFirewallBlackHoleRouteDetectedViolation>(
    {
      violationTarget: s.optional(s.string()),
      routeTableId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      violatingRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      _keysMap: {
        violationTarget: "ViolationTarget",
        routeTableId: "RouteTableId",
        vpcId: "VpcId",
        violatingRoutes: "ViolatingRoutes",
      },
    },
    { additionalProperties: s.json() },
  );
