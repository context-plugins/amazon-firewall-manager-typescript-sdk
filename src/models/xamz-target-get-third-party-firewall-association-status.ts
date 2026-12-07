import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetThirdPartyFirewallAssociationStatus = {
  Awsfms20180101GetThirdPartyFirewallAssociationStatus:
    "AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus",
} as const;
export type XAmzTargetGetThirdPartyFirewallAssociationStatus =
  | (typeof XAmzTargetGetThirdPartyFirewallAssociationStatus)[keyof typeof XAmzTargetGetThirdPartyFirewallAssociationStatus]
  | (string & {});

export const xAmzTargetGetThirdPartyFirewallAssociationStatusSchema: EnumSchema<XAmzTargetGetThirdPartyFirewallAssociationStatus> =
  s.enumOf<XAmzTargetGetThirdPartyFirewallAssociationStatus>(
    XAmzTargetGetThirdPartyFirewallAssociationStatus,
  );
