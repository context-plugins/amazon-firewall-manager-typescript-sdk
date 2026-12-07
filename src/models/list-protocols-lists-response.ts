import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolsListDataSummarySchema,
  type ProtocolsListDataSummary,
} from "./protocols-list-data-summary.js";

export type ListProtocolsListsResponse = {
  /** An array of ProtocolsListDataSummary objects. */
  protocolsLists?: ProtocolsListDataSummary[];
  /**
   * If you specify a value for MaxResults in your list request, and you have more objects than the
   * maximum, Firewall Manager returns this token in the response. You can use this token in
   * subsequent requests to retrieve the next batch of objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProtocolsListsResponseSchema: Schema<ListProtocolsListsResponse> =
  s.object<ListProtocolsListsResponse>(
    {
      protocolsLists: s.optional(s.array(s.lazy(() => protocolsListDataSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        protocolsLists: "ProtocolsLists",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
