import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateThirdPartyFirewall = {
  Awsfms20180101DisassociateThirdPartyFirewall: "AWSFMS_20180101.DisassociateThirdPartyFirewall",
} as const;
export type XAmzTargetDisassociateThirdPartyFirewall =
  | (typeof XAmzTargetDisassociateThirdPartyFirewall)[keyof typeof XAmzTargetDisassociateThirdPartyFirewall]
  | (string & {});

export const xAmzTargetDisassociateThirdPartyFirewallSchema: EnumSchema<XAmzTargetDisassociateThirdPartyFirewall> =
  s.enumOf<XAmzTargetDisassociateThirdPartyFirewall>(XAmzTargetDisassociateThirdPartyFirewall);
