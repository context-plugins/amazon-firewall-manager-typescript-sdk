import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedRouteSchema, type ExpectedRoute } from "./expected-route.js";

export type NetworkFirewallMissingExpectedRoutesViolation = {
  /** The target of the violation. */
  violationTarget?: string;
  /** The expected routes. */
  expectedRoutes?: ExpectedRoute[];
  /** Information about the VPC ID. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallMissingExpectedRoutesViolationSchema: Schema<NetworkFirewallMissingExpectedRoutesViolation> =
  s.object<NetworkFirewallMissingExpectedRoutesViolation>(
    {
      violationTarget: s.optional(s.string()),
      expectedRoutes: s.optional(s.array(s.lazy(() => expectedRouteSchema))),
      vpcId: s.optional(s.string()),
      _keysMap: {
        violationTarget: "ViolationTarget",
        expectedRoutes: "ExpectedRoutes",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
