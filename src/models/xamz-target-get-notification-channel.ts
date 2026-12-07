import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetNotificationChannel = {
  Awsfms20180101GetNotificationChannel: "AWSFMS_20180101.GetNotificationChannel",
} as const;
export type XAmzTargetGetNotificationChannel =
  | (typeof XAmzTargetGetNotificationChannel)[keyof typeof XAmzTargetGetNotificationChannel]
  | (string & {});

export const xAmzTargetGetNotificationChannelSchema: EnumSchema<XAmzTargetGetNotificationChannel> =
  s.enumOf<XAmzTargetGetNotificationChannel>(XAmzTargetGetNotificationChannel);
