import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appsListDataSchema, type AppsListData } from "./apps-list-data.js";

export type PutAppsListResponse = {
  appsList?: AppsListData;
  /** The Amazon Resource Name (ARN) of the applications list. */
  appsListArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAppsListResponseSchema: Schema<PutAppsListResponse> = s.object<PutAppsListResponse>(
  {
    appsList: s.optional(s.lazy(() => appsListDataSchema)),
    appsListArn: s.optional(s.string()),
    _keysMap: {
      appsList: "AppsList",
      appsListArn: "AppsListArn",
    },
  },
  { additionalProperties: s.json() },
);
