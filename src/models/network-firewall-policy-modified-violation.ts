import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkFirewallPolicyDescriptionSchema,
  type NetworkFirewallPolicyDescription,
} from "./network-firewall-policy-description.js";

export type NetworkFirewallPolicyModifiedViolation = {
  /** The ID of the Network Firewall or VPC resource that's in violation. */
  violationTarget?: string;
  currentPolicyDescription?: NetworkFirewallPolicyDescription;
  expectedPolicyDescription?: NetworkFirewallPolicyDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFirewallPolicyModifiedViolationSchema: Schema<NetworkFirewallPolicyModifiedViolation> =
  s.object<NetworkFirewallPolicyModifiedViolation>(
    {
      violationTarget: s.optional(s.string()),
      currentPolicyDescription: s.optional(s.lazy(() => networkFirewallPolicyDescriptionSchema)),
      expectedPolicyDescription: s.optional(s.lazy(() => networkFirewallPolicyDescriptionSchema)),
      _keysMap: {
        violationTarget: "ViolationTarget",
        currentPolicyDescription: "CurrentPolicyDescription",
        expectedPolicyDescription: "ExpectedPolicyDescription",
      },
    },
    { additionalProperties: s.json() },
  );
