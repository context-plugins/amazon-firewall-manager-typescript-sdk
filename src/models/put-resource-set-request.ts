import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSetSchema, type ResourceSet } from "./resource-set.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutResourceSetRequest = {
  resourceSet: ResourceSet;
  /**
   * Retrieves the tags associated with the specified resource set. Tags are key:value pairs that
   * you can use to categorize and manage your resources, for purposes like billing. For example,
   * you might set the tag key to "customer" and the value to the customer name or ID. You can
   * specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a
   * resource.
   */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourceSetRequestSchema: Schema<PutResourceSetRequest> = s.object<PutResourceSetRequest>(
  {
    resourceSet: resourceSetSchema,
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      resourceSet: "ResourceSet",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
