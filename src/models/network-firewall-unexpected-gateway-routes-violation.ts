import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeSchema, type Route } from "./route.js";

export type NetworkFirewallUnexpectedGatewayRoutesViolation = {
  /** Information about the gateway ID. */
  gatewayId?: string;
  /** The routes that are in violation. */
  violatingRoutes?: Route[];
  /** Information about the route table. */
  routeTableId?: string;
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallUnexpectedGatewayRoutesViolationSchema: Schema<NetworkFirewallUnexpectedGatewayRoutesViolation> =
  s.object<NetworkFirewallUnexpectedGatewayRoutesViolation>(
    {
      gatewayId: s.optional(s.string()),
      violatingRoutes: s.optional(s.array(s.lazy(() => routeSchema))),
      routeTableId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      _keysMap: {
        gatewayId: "GatewayId",
        violatingRoutes: "ViolatingRoutes",
        routeTableId: "RouteTableId",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
