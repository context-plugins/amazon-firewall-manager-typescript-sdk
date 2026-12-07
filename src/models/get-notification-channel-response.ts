import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetNotificationChannelResponse = {
  /** The SNS topic that records Firewall Manager activity. */
  snsTopicArn?: string;
  /** The IAM role that is used by Firewall Manager to record activity to SNS. */
  snsRoleName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNotificationChannelResponseSchema: Schema<GetNotificationChannelResponse> =
  s.object<GetNotificationChannelResponse>(
    {
      snsTopicArn: s.optional(s.string()),
      snsRoleName: s.optional(s.string()),
      _keysMap: {
        snsTopicArn: "SnsTopicArn",
        snsRoleName: "SnsRoleName",
      },
    },
    { additionalProperties: s.json() },
  );
