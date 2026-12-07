import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProtocolsListRequest = {
  /**
   * The ID of the protocols list that you want to delete. You can retrieve this ID from
   * PutProtocolsList, ListProtocolsLists, and GetProtocolsLost.
   */
  listId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProtocolsListRequestSchema: Schema<DeleteProtocolsListRequest> =
  s.object<DeleteProtocolsListRequest>(
    {
      listId: s.string(),
      _keysMap: {
        listId: "ListId",
      },
    },
    { additionalProperties: s.json() },
  );
