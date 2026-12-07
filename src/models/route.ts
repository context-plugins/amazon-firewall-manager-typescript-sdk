import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type Route = {
  /** The type of destination for the route. */
  destinationType?: DestinationType;
  /** The type of target for the route. */
  targetType?: TargetType;
  /** The destination of the route. */
  destination?: string;
  /** The route's target. */
  target?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeSchema: Schema<Route> = s.object<Route>(
  {
    destinationType: s.optional(s.lazy(() => destinationTypeSchema)),
    targetType: s.optional(s.lazy(() => targetTypeSchema)),
    destination: s.optional(s.string()),
    target: s.optional(s.string()),
    _keysMap: {
      destinationType: "DestinationType",
      targetType: "TargetType",
      destination: "Destination",
      target: "Target",
    },
  },
  { additionalProperties: s.json() },
);
