import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thirdPartyFirewallSchema, type ThirdPartyFirewall } from "./third-party-firewall.js";

export type ListThirdPartyFirewallFirewallPoliciesRequest = {
  /** The name of the third-party firewall vendor. */
  thirdPartyFirewall: ThirdPartyFirewall;
  /**
   * If the previous response included a NextToken element, the specified third-party firewall
   * vendor is associated with more third-party firewall policies. To get more third-party firewall
   * policies, submit another ListThirdPartyFirewallFirewallPoliciesRequest request. For the value
   * of NextToken, specify the value of NextToken from the previous response. If the previous
   * response didn't include a NextToken element, there are no more third-party firewall policies to
   * get.
   */
  nextToken?: string;
  /**
   * The maximum number of third-party firewall policies that you want Firewall Manager to return.
   * If the specified third-party firewall vendor is associated with more than MaxResults firewall
   * policies, the response includes a NextToken element. NextToken contains an encrypted token that
   * identifies the first third-party firewall policies that Firewall Manager will return if you
   * submit another request.
   */
  maxResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThirdPartyFirewallFirewallPoliciesRequestSchema: Schema<ListThirdPartyFirewallFirewallPoliciesRequest> =
  s.object<ListThirdPartyFirewallFirewallPoliciesRequest>(
    {
      thirdPartyFirewall: thirdPartyFirewallSchema,
      nextToken: s.optional(s.string()),
      maxResults: s.int(),
      _keysMap: {
        thirdPartyFirewall: "ThirdPartyFirewall",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
