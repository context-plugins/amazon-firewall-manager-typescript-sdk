import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2CreateRouteTableAction = {
  /** A description of the CreateRouteTable action. */
  description?: string;
  vpcId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2CreateRouteTableActionSchema: Schema<Ec2CreateRouteTableAction> =
  s.object<Ec2CreateRouteTableAction>(
    {
      description: s.optional(s.string()),
      vpcId: actionTargetSchema,
      _keysMap: {
        description: "Description",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
