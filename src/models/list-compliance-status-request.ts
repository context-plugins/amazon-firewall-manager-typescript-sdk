import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListComplianceStatusRequest = {
  /** The ID of the Firewall Manager policy that you want the details for. */
  policyId: string;
  /**
   * If you specify a value for MaxResults and you have more PolicyComplianceStatus objects than the
   * number that you specify for MaxResults, Firewall Manager returns a NextToken value in the
   * response that allows you to list another group of PolicyComplianceStatus objects. For the
   * second and subsequent ListComplianceStatus requests, specify the value of NextToken from the
   * previous response to get information about another batch of PolicyComplianceStatus objects.
   */
  nextToken?: string;
  /**
   * Specifies the number of PolicyComplianceStatus objects that you want Firewall Manager to return
   * for this request. If you have more PolicyComplianceStatus objects than the number that you
   * specify for MaxResults, the response includes a NextToken value that you can use to get another
   * batch of PolicyComplianceStatus objects.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComplianceStatusRequestSchema: Schema<ListComplianceStatusRequest> =
  s.object<ListComplianceStatusRequest>(
    {
      policyId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        policyId: "PolicyId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
