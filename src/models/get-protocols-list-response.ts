import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolsListDataSchema, type ProtocolsListData } from "./protocols-list-data.js";

export type GetProtocolsListResponse = {
  protocolsList?: ProtocolsListData;
  /** The Amazon Resource Name (ARN) of the specified protocols list. */
  protocolsListArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProtocolsListResponseSchema: Schema<GetProtocolsListResponse> =
  s.object<GetProtocolsListResponse>(
    {
      protocolsList: s.optional(s.lazy(() => protocolsListDataSchema)),
      protocolsListArn: s.optional(s.string()),
      _keysMap: {
        protocolsList: "ProtocolsList",
        protocolsListArn: "ProtocolsListArn",
      },
    },
    { additionalProperties: s.json() },
  );
