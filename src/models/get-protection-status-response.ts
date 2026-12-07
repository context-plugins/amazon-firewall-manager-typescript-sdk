import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceTypeSchema, type ServiceType } from "./service-type.js";

export type GetProtectionStatusResponse = {
  /** The ID of the Firewall Manager administrator account for this policy. */
  adminAccountId?: string;
  /**
   * The service type that is protected by the policy. Currently, this is always SHIELD_ADVANCED.
   */
  serviceType?: ServiceType;
  /**
   * Details about the attack, including the following: Attack type Account ID ARN of the resource
   * attacked Start time of the attack End time of the attack (ongoing attacks will not have an end
   * time) The details are in JSON format.
   */
  data?: string;
  /**
   * If you have more objects than the number that you specified for MaxResults in the request, the
   * response includes a NextToken value. To list more objects, submit another GetProtectionStatus
   * request, and specify the NextToken value from the response in the NextToken value in the next
   * request. Amazon Web Services SDKs provide auto-pagination that identify NextToken in a response
   * and make subsequent request calls automatically on your behalf. However, this feature is not
   * supported by GetProtectionStatus. You must submit subsequent requests with NextToken using your
   * own processes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProtectionStatusResponseSchema: Schema<GetProtectionStatusResponse> =
  s.object<GetProtectionStatusResponse>(
    {
      adminAccountId: s.optional(s.string()),
      serviceType: s.optional(s.lazy(() => serviceTypeSchema)),
      data: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        adminAccountId: "AdminAccountId",
        serviceType: "ServiceType",
        data: "Data",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
