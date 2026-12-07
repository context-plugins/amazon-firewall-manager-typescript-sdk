import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type AppsListDataSummary = {
  /** The Amazon Resource Name (ARN) of the applications list. */
  listArn?: string;
  /** The ID of the applications list. */
  listId?: string;
  /** The name of the applications list. */
  listName?: string;
  /** An array of App objects in the Firewall Manager applications list. */
  appsList?: App[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsListDataSummarySchema: Schema<AppsListDataSummary> = s.object<AppsListDataSummary>(
  {
    listArn: s.optional(s.string()),
    listId: s.optional(s.string()),
    listName: s.optional(s.string()),
    appsList: s.optional(s.array(s.lazy(() => appSchema))),
    _keysMap: {
      listArn: "ListArn",
      listId: "ListId",
      listName: "ListName",
      appsList: "AppsList",
    },
  },
  { additionalProperties: s.json() },
);
