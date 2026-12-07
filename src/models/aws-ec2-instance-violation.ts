import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsEc2NetworkInterfaceViolationSchema,
  type AwsEc2NetworkInterfaceViolation,
} from "./aws-ec2-network-interface-violation.js";

export type AwsEc2InstanceViolation = {
  /** The resource ID of the EC2 instance. */
  violationTarget?: string;
  /** Violation detail for network interfaces associated with the EC2 instance. */
  awsEc2NetworkInterfaceViolations?: AwsEc2NetworkInterfaceViolation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEc2InstanceViolationSchema: Schema<AwsEc2InstanceViolation> =
  s.object<AwsEc2InstanceViolation>(
    {
      violationTarget: s.optional(s.string()),
      awsEc2NetworkInterfaceViolations: s.optional(
        s.array(s.lazy(() => awsEc2NetworkInterfaceViolationSchema)),
      ),
      _keysMap: {
        violationTarget: "ViolationTarget",
        awsEc2NetworkInterfaceViolations: "AwsEc2NetworkInterfaceViolations",
      },
    },
    { additionalProperties: s.json() },
  );
