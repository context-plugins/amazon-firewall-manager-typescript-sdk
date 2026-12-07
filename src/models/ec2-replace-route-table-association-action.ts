import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Ec2ReplaceRouteTableAssociationAction = {
  /** A description of the ReplaceRouteTableAssociation action in Amazon EC2. */
  description?: string;
  associationId: ActionTarget;
  routeTableId: ActionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ReplaceRouteTableAssociationActionSchema: Schema<Ec2ReplaceRouteTableAssociationAction> =
  s.object<Ec2ReplaceRouteTableAssociationAction>(
    {
      description: s.optional(s.string()),
      associationId: actionTargetSchema,
      routeTableId: actionTargetSchema,
      _keysMap: {
        description: "Description",
        associationId: "AssociationId",
        routeTableId: "RouteTableId",
      },
    },
    { additionalProperties: s.json() },
  );
