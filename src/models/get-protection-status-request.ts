import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProtectionStatusRequest = {
  /** The ID of the policy for which you want to get the attack information. */
  policyId: string;
  /**
   * The Amazon Web Services account that is in scope of the policy that you want to get the details
   * for.
   */
  memberAccountId?: string;
  /**
   * The start of the time period to query for the attacks. This is a timestamp type. The request
   * syntax listing indicates a number type because the default used by Firewall Manager is Unix
   * time in seconds. However, any valid timestamp format is allowed.
   */
  startTime?: Date;
  /**
   * The end of the time period to query for the attacks. This is a timestamp type. The request
   * syntax listing indicates a number type because the default used by Firewall Manager is Unix
   * time in seconds. However, any valid timestamp format is allowed.
   */
  endTime?: Date;
  /**
   * If you specify a value for MaxResults and you have more objects than the number that you
   * specify for MaxResults, Firewall Manager returns a NextToken value in the response, which you
   * can use to retrieve another group of objects. For the second and subsequent GetProtectionStatus
   * requests, specify the value of NextToken from the previous response to get information about
   * another batch of objects.
   */
  nextToken?: string;
  /**
   * Specifies the number of objects that you want Firewall Manager to return for this request. If
   * you have more objects than the number that you specify for MaxResults, the response includes a
   * NextToken value that you can use to get another batch of objects.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProtectionStatusRequestSchema: Schema<GetProtectionStatusRequest> =
  s.object<GetProtectionStatusRequest>(
    {
      policyId: s.string(),
      memberAccountId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        policyId: "PolicyId",
        memberAccountId: "MemberAccountId",
        startTime: "StartTime",
        endTime: "EndTime",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
