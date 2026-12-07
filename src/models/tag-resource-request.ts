import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager
   * resources that support tagging are policies, applications lists, and protocols lists.
   */
  resourceArn: string;
  /** The tags to add to the resource. */
  tagList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tagList: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArn: "ResourceArn",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
