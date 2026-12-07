import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetViolationDetailsRequest = {
  /**
   * The ID of the Firewall Manager policy that you want the details for. You can get violation
   * details for the following policy types: WAF DNS Firewall Imported Network Firewall Network
   * Firewall Security group content audit Network ACL Third-party firewall
   */
  policyId: string;
  /** The Amazon Web Services account ID that you want the details for. */
  memberAccount: string;
  /** The ID of the resource that has violations. */
  resourceId: string;
  /**
   * The resource type. This is in the format shown in the Amazon Web Services Resource Types
   * Reference. Supported resource types are: AWS::WAFv2::WebACL, AWS::EC2::Instance,
   * AWS::EC2::NetworkInterface, AWS::EC2::SecurityGroup, AWS::NetworkFirewall::FirewallPolicy, and
   * AWS::EC2::Subnet.
   */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getViolationDetailsRequestSchema: Schema<GetViolationDetailsRequest> =
  s.object<GetViolationDetailsRequest>(
    {
      policyId: s.string(),
      memberAccount: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      _keysMap: {
        policyId: "PolicyId",
        memberAccount: "MemberAccount",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
