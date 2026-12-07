import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAppsListRequest = {
  /** The ID of the Firewall Manager applications list that you want the details for. */
  listId: string;
  /** Specifies whether the list to retrieve is a default list owned by Firewall Manager. */
  defaultList?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAppsListRequestSchema: Schema<GetAppsListRequest> = s.object<GetAppsListRequest>(
  {
    listId: s.string(),
    defaultList: s.optional(s.boolean()),
    _keysMap: {
      listId: "ListId",
      defaultList: "DefaultList",
    },
  },
  { additionalProperties: s.json() },
);
