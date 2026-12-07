import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedItemSchema, type FailedItem } from "./failed-item.js";

export type BatchAssociateResourceResponse = {
  /** A unique identifier for the resource set, used in a request to refer to the resource set. */
  resourceSetIdentifier: string;
  /** The resources that failed to associate to the resource set. */
  failedItems: FailedItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateResourceResponseSchema: Schema<BatchAssociateResourceResponse> =
  s.object<BatchAssociateResourceResponse>(
    {
      resourceSetIdentifier: s.string(),
      failedItems: s.array(s.lazy(() => failedItemSchema)),
      _keysMap: {
        resourceSetIdentifier: "ResourceSetIdentifier",
        failedItems: "FailedItems",
      },
    },
    { additionalProperties: s.json() },
  );
