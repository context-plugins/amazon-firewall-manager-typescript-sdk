import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2AssociateRouteTableAction = {
  /** A description of the EC2 route table that is associated with the remediation action. */
  description?: string;
  routeTableId: ActionTarget;
  subnetId?: ActionTarget;
  gatewayId?: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2AssociateRouteTableActionSchema: Schema<Ec2AssociateRouteTableAction> =
  s.object<Ec2AssociateRouteTableAction>(
    {
      description: s.optional(s.string()),
      routeTableId: actionTargetSchema,
      subnetId: s.optional(s.lazy(() => actionTargetSchema)),
      gatewayId: s.optional(s.lazy(() => actionTargetSchema)),
      _keysMap: {
        description: "Description",
        routeTableId: "RouteTableId",
        subnetId: "SubnetId",
        gatewayId: "GatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
