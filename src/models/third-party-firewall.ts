import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the third-party firewall vendor. */
export const ThirdPartyFirewall = {
  PaloAltoNetworksCloudNgfw: "PALO_ALTO_NETWORKS_CLOUD_NGFW",
  FortigateCloudNativeFirewall: "FORTIGATE_CLOUD_NATIVE_FIREWALL",
} as const;
export type ThirdPartyFirewall = (typeof ThirdPartyFirewall)[keyof typeof ThirdPartyFirewall] | (string & {});

export const thirdPartyFirewallSchema: EnumSchema<ThirdPartyFirewall> =
  s.enumOf<ThirdPartyFirewall>(ThirdPartyFirewall);
