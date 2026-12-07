import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thirdPartyFirewallFirewallPolicySchema,
  type ThirdPartyFirewallFirewallPolicy,
} from "./third-party-firewall-firewall-policy.js";

export type ListThirdPartyFirewallFirewallPoliciesResponse = {
  /**
   * A list that contains one ThirdPartyFirewallFirewallPolicies element for each third-party
   * firewall policies that the specified third-party firewall vendor is associated with. Each
   * ThirdPartyFirewallFirewallPolicies element contains the firewall policy name and ID.
   */
  thirdPartyFirewallFirewallPolicies?: ThirdPartyFirewallFirewallPolicy[];
  /**
   * The value that you will use for NextToken in the next ListThirdPartyFirewallFirewallPolicies
   * request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThirdPartyFirewallFirewallPoliciesResponseSchema: Schema<ListThirdPartyFirewallFirewallPoliciesResponse> =
  s.object<ListThirdPartyFirewallFirewallPoliciesResponse>(
    {
      thirdPartyFirewallFirewallPolicies: s.optional(
        s.array(s.lazy(() => thirdPartyFirewallFirewallPolicySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        thirdPartyFirewallFirewallPolicies: "ThirdPartyFirewallFirewallPolicies",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
