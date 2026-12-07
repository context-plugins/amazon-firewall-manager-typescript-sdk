import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtocolsListData = {
  /** The ID of the Firewall Manager protocols list. */
  listId?: string;
  /** The name of the Firewall Manager protocols list. */
  listName: string;
  /**
   * A unique identifier for each update to the list. When you update the list, the update token
   * must match the token of the current version of the application list. You can retrieve the
   * update token by getting the list.
   */
  listUpdateToken?: string;
  /** The time that the Firewall Manager protocols list was created. */
  createTime?: Date;
  /** The time that the Firewall Manager protocols list was last updated. */
  lastUpdateTime?: Date;
  /** An array of protocols in the Firewall Manager protocols list. */
  protocolsList: string[];
  /** A map of previous version numbers to their corresponding protocol arrays. */
  previousProtocolsList?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protocolsListDataSchema: Schema<ProtocolsListData> = s.object<ProtocolsListData>(
  {
    listId: s.optional(s.string()),
    listName: s.string(),
    listUpdateToken: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    lastUpdateTime: s.optional(s.dateTime()),
    protocolsList: s.array(s.string()),
    previousProtocolsList: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      listId: "ListId",
      listName: "ListName",
      listUpdateToken: "ListUpdateToken",
      createTime: "CreateTime",
      lastUpdateTime: "LastUpdateTime",
      protocolsList: "ProtocolsList",
      previousProtocolsList: "PreviousProtocolsList",
    },
  },
  { additionalProperties: s.json() },
);
