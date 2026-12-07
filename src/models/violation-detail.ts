import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceViolationSchema, type ResourceViolation } from "./resource-violation.js";
import { tagSchema, type Tag } from "./tag.js";

export type ViolationDetail = {
  /** The ID of the Firewall Manager policy that the violation details were requested for. */
  policyId: string;
  /** The Amazon Web Services account that the violation details were requested for. */
  memberAccount: string;
  /** The resource ID that the violation details were requested for. */
  resourceId: string;
  /** The resource type that the violation details were requested for. */
  resourceType: string;
  /** List of violations for the requested resource. */
  resourceViolations: ResourceViolation[];
  /** The ResourceTag objects associated with the resource. */
  resourceTags?: Tag[];
  /** Brief description for the requested resource. */
  resourceDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationDetailSchema: Schema<ViolationDetail> = s.object<ViolationDetail>(
  {
    policyId: s.string(),
    memberAccount: s.string(),
    resourceId: s.string(),
    resourceType: s.string(),
    resourceViolations: s.array(s.lazy(() => resourceViolationSchema)),
    resourceTags: s.optional(s.array(s.lazy(() => tagSchema))),
    resourceDescription: s.optional(s.string()),
    _keysMap: {
      policyId: "PolicyId",
      memberAccount: "MemberAccount",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      resourceViolations: "ResourceViolations",
      resourceTags: "ResourceTags",
      resourceDescription: "ResourceDescription",
    },
  },
  { additionalProperties: s.json() },
);
