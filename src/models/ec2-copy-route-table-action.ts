import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2CopyRouteTableAction = {
  /** A description of the copied EC2 route table that is associated with the remediation action. */
  description?: string;
  vpcId: ActionTarget;
  routeTableId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2CopyRouteTableActionSchema: Schema<Ec2CopyRouteTableAction> =
  s.object<Ec2CopyRouteTableAction>(
    {
      description: s.optional(s.string()),
      vpcId: actionTargetSchema,
      routeTableId: actionTargetSchema,
      _keysMap: {
        description: "Description",
        vpcId: "VpcId",
        routeTableId: "RouteTableId",
      },
    },
    { additionalProperties: s.json() },
  );
