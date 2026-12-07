import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEc2NetworkInterfaceViolation = {
  /** The resource ID of the network interface. */
  violationTarget?: string;
  /**
   * List of security groups that violate the rules specified in the primary security group of the
   * Firewall Manager policy.
   */
  violatingSecurityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEc2NetworkInterfaceViolationSchema: Schema<AwsEc2NetworkInterfaceViolation> =
  s.object<AwsEc2NetworkInterfaceViolation>(
    {
      violationTarget: s.optional(s.string()),
      violatingSecurityGroups: s.optional(s.array(s.string())),
      _keysMap: {
        violationTarget: "ViolationTarget",
        violatingSecurityGroups: "ViolatingSecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
