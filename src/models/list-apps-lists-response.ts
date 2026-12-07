import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appsListDataSummarySchema, type AppsListDataSummary } from "./apps-list-data-summary.js";

export type ListAppsListsResponse = {
  /** An array of AppsListDataSummary objects. */
  appsLists?: AppsListDataSummary[];
  /**
   * If you specify a value for MaxResults in your list request, and you have more objects than the
   * maximum, Firewall Manager returns this token in the response. You can use this token in
   * subsequent requests to retrieve the next batch of objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAppsListsResponseSchema: Schema<ListAppsListsResponse> = s.object<ListAppsListsResponse>(
  {
    appsLists: s.optional(s.array(s.lazy(() => appsListDataSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      appsLists: "AppsLists",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
