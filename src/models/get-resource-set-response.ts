import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSetSchema, type ResourceSet } from "./resource-set.js";

export type GetResourceSetResponse = {
  resourceSet: ResourceSet;
  /** The Amazon Resource Name (ARN) of the resource set. */
  resourceSetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceSetResponseSchema: Schema<GetResourceSetResponse> = s.object<GetResourceSetResponse>(
  {
    resourceSet: resourceSetSchema,
    resourceSetArn: s.string(),
    _keysMap: {
      resourceSet: "ResourceSet",
      resourceSetArn: "ResourceSetArn",
    },
  },
  { additionalProperties: s.json() },
);
