import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { violationReasonSchema, type ViolationReason } from "./violation-reason.js";

export type ComplianceViolator = {
  /** The resource ID. */
  resourceId?: string;
  /** The reason that the resource is not protected by the policy. */
  violationReason?: ViolationReason;
  /**
   * The resource type. This is in the format shown in the Amazon Web Services Resource Types
   * Reference. For example: AWS::ElasticLoadBalancingV2::LoadBalancer,
   * AWS::CloudFront::Distribution, or AWS::NetworkFirewall::FirewallPolicy.
   */
  resourceType?: string;
  /** Metadata about the resource that doesn't comply with the policy scope. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceViolatorSchema: Schema<ComplianceViolator> = s.object<ComplianceViolator>(
  {
    resourceId: s.optional(s.string()),
    violationReason: s.optional(s.lazy(() => violationReasonSchema)),
    resourceType: s.optional(s.string()),
    metadata: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      resourceId: "ResourceId",
      violationReason: "ViolationReason",
      resourceType: "ResourceType",
      metadata: "Metadata",
    },
  },
  { additionalProperties: s.json() },
);
