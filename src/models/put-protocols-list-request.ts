import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolsListDataSchema, type ProtocolsListData } from "./protocols-list-data.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutProtocolsListRequest = {
  protocolsList: ProtocolsListData;
  /** The tags associated with the resource. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putProtocolsListRequestSchema: Schema<PutProtocolsListRequest> =
  s.object<PutProtocolsListRequest>(
    {
      protocolsList: protocolsListDataSchema,
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        protocolsList: "ProtocolsList",
        tagList: "TagList",
      },
    },
    { additionalProperties: s.json() },
  );
