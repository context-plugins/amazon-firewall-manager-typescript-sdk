import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtocolsListDataSummary = {
  /** The Amazon Resource Name (ARN) of the specified protocols list. */
  listArn?: string;
  /** The ID of the specified protocols list. */
  listId?: string;
  /** The name of the specified protocols list. */
  listName?: string;
  /** An array of protocols in the Firewall Manager protocols list. */
  protocolsList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protocolsListDataSummarySchema: Schema<ProtocolsListDataSummary> =
  s.object<ProtocolsListDataSummary>(
    {
      listArn: s.optional(s.string()),
      listId: s.optional(s.string()),
      listName: s.optional(s.string()),
      protocolsList: s.optional(s.array(s.string())),
      _keysMap: {
        listArn: "ListArn",
        listId: "ListId",
        listName: "ListName",
        protocolsList: "ProtocolsList",
      },
    },
    { additionalProperties: s.json() },
  );
