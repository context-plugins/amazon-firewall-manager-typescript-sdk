import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type AppsListData = {
  /** The ID of the Firewall Manager applications list. */
  listId?: string;
  /** The name of the Firewall Manager applications list. */
  listName: string;
  /**
   * A unique identifier for each update to the list. When you update the list, the update token
   * must match the token of the current version of the application list. You can retrieve the
   * update token by getting the list.
   */
  listUpdateToken?: string;
  /** The time that the Firewall Manager applications list was created. */
  createTime?: Date;
  /** The time that the Firewall Manager applications list was last updated. */
  lastUpdateTime?: Date;
  /** An array of applications in the Firewall Manager applications list. */
  appsList: App[];
  /** A map of previous version numbers to their corresponding App object arrays. */
  previousAppsList?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsListDataSchema: Schema<AppsListData> = s.object<AppsListData>(
  {
    listId: s.optional(s.string()),
    listName: s.string(),
    listUpdateToken: s.optional(s.string()),
    createTime: s.optional(s.dateTime()),
    lastUpdateTime: s.optional(s.dateTime()),
    appsList: s.array(s.lazy(() => appSchema)),
    previousAppsList: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      listId: "ListId",
      listName: "ListName",
      listUpdateToken: "ListUpdateToken",
      createTime: "CreateTime",
      lastUpdateTime: "LastUpdateTime",
      appsList: "AppsList",
      previousAppsList: "PreviousAppsList",
    },
  },
  { additionalProperties: s.json() },
);
