import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutNotificationChannelRequest = {
  /**
   * The Amazon Resource Name (ARN) of the SNS topic that collects notifications from Firewall
   * Manager.
   */
  snsTopicArn: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that allows Amazon SNS to record Firewall
   * Manager activity.
   */
  snsRoleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putNotificationChannelRequestSchema: Schema<PutNotificationChannelRequest> =
  s.object<PutNotificationChannelRequest>(
    {
      snsTopicArn: s.string(),
      snsRoleName: s.string(),
      _keysMap: {
        snsTopicArn: "SnsTopicArn",
        snsRoleName: "SnsRoleName",
      },
    },
    { additionalProperties: s.json() },
  );
