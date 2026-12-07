import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchAssociateResourceRequest = {
  /** A unique identifier for the resource set, used in a request to refer to the resource set. */
  resourceSetIdentifier: string;
  /**
   * The uniform resource identifiers (URIs) of resources that should be associated to the resource
   * set. The URIs must be Amazon Resource Names (ARNs).
   */
  items: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateResourceRequestSchema: Schema<BatchAssociateResourceRequest> =
  s.object<BatchAssociateResourceRequest>(
    {
      resourceSetIdentifier: s.string(),
      items: s.array(s.string()),
      _keysMap: {
        resourceSetIdentifier: "ResourceSetIdentifier",
        items: "Items",
      },
    },
    { additionalProperties: s.json() },
  );
