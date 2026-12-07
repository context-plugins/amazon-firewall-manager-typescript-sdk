import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutNotificationChannel = {
  Awsfms20180101PutNotificationChannel: "AWSFMS_20180101.PutNotificationChannel",
} as const;
export type XAmzTargetPutNotificationChannel =
  | (typeof XAmzTargetPutNotificationChannel)[keyof typeof XAmzTargetPutNotificationChannel]
  | (string & {});

export const xAmzTargetPutNotificationChannelSchema: EnumSchema<XAmzTargetPutNotificationChannel> =
  s.enumOf<XAmzTargetPutNotificationChannel>(XAmzTargetPutNotificationChannel);
