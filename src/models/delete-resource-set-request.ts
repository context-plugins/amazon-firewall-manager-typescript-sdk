import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourceSetRequest = {
  /** A unique identifier for the resource set, used in a request to refer to the resource set. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourceSetRequestSchema: Schema<DeleteResourceSetRequest> =
  s.object<DeleteResourceSetRequest>(
    {
      identifier: s.string(),
      _keysMap: {
        identifier: "Identifier",
      },
    },
    { additionalProperties: s.json() },
  );
