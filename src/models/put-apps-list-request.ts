import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appsListDataSchema, type AppsListData } from "./apps-list-data.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutAppsListRequest = {
  appsList: AppsListData;
  /** The tags associated with the resource. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAppsListRequestSchema: Schema<PutAppsListRequest> = s.object<PutAppsListRequest>(
  {
    appsList: appsListDataSchema,
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      appsList: "AppsList",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
