import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyStatusSchema, type PolicyStatus } from "./policy-status.js";
import {
  resourceTagLogicalOperatorSchema,
  type ResourceTagLogicalOperator,
} from "./resource-tag-logical-operator.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";
import {
  securityServicePolicyDataSchema,
  type SecurityServicePolicyData,
} from "./security-service-policy-data.js";

export type Policy = {
  /** The ID of the Firewall Manager policy. */
  policyId?: string;
  /** The name of the Firewall Manager policy. */
  policyName: string;
  /**
   * A unique identifier for each update to the policy. When issuing a PutPolicy request, the
   * PolicyUpdateToken in the request must match the PolicyUpdateToken of the current policy
   * version. To get the PolicyUpdateToken of the current policy version, use a GetPolicy request.
   */
  policyUpdateToken?: string;
  securityServicePolicyData: SecurityServicePolicyData;
  /**
   * The type of resource protected by or in scope of the policy. This is in the format shown in the
   * Amazon Web Services Resource Types Reference. To apply this policy to multiple resource types,
   * specify a resource type of ResourceTypeList and then specify the resource types in a
   * ResourceTypeList. The following are valid resource types for each Firewall Manager policy type:
   * Amazon Web Services WAF Classic - AWS::ApiGateway::Stage, AWS::CloudFront::Distribution, and
   * AWS::ElasticLoadBalancingV2::LoadBalancer. WAF - AWS::ApiGateway::Stage,
   * AWS::ElasticLoadBalancingV2::LoadBalancer, and AWS::CloudFront
   */
  resourceType: string;
  /**
   * An array of ResourceType objects. Use this only to specify multiple resource types. To specify
   * a single resource type, use ResourceType.
   */
  resourceTypeList?: string[];
  /** An array of ResourceTag objects. */
  resourceTags?: ResourceTag[];
  /**
   * If set to True, resources with the tags that are specified in the ResourceTag array are not in
   * scope of the policy. If set to False, and the ResourceTag array is not null, only resources
   * with the specified tags are in scope of the policy.
   */
  excludeResourceTags: boolean;
  /** Indicates if the policy should be automatically applied to new resources. */
  remediationEnabled: boolean;
  /**
   * Indicates whether Firewall Manager should automatically remove protections from resources that
   * leave the policy scope and clean up resources that Firewall Manager is managing for accounts
   * when those accounts leave policy scope. For example, Firewall Manager will disassociate a
   * Firewall Manager managed web ACL from a protected customer resource when the customer resource
   * leaves policy scope. By default, Firewall Manager doesn't remove protections or delete Firewall
   * Manager managed resources. This option is not available for Shield Advanced or WAF Classic
   * policies.
   */
  deleteUnusedFmManagedResources?: boolean;
  /**
   * Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to
   * include in the policy. Specifying an OU is the equivalent of specifying all accounts in the OU
   * and in any of its child OUs, including any child OUs and accounts that are added at a later
   * time. You can specify inclusions or exclusions, but not both. If you specify an IncludeMap,
   * Firewall Manager applies the policy to all accounts specified by the IncludeMap, and does not
   * evaluate any ExcludeMap specifications. If you do not specify an IncludeMap, then Firewall
   * Manager applies the policy to all accounts
   */
  includeMap?: Record<string, unknown>;
  /**
   * Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to
   * exclude from the policy. Specifying an OU is the equivalent of specifying all accounts in the
   * OU and in any of its child OUs, including any child OUs and accounts that are added at a later
   * time. You can specify inclusions or exclusions, but not both. If you specify an IncludeMap,
   * Firewall Manager applies the policy to all accounts specified by the IncludeMap, and does not
   * evaluate any ExcludeMap specifications. If you do not specify an IncludeMap, then Firewall
   * Manager applies the policy to all accoun
   */
  excludeMap?: Record<string, unknown>;
  /** The unique identifiers of the resource sets used by the policy. */
  resourceSetIds?: string[];
  /** Your description of the Firewall Manager policy. */
  policyDescription?: string;
  /**
   * Indicates whether the policy is in or out of an admin's policy or Region scope. ACTIVE - The
   * administrator can manage and delete the policy. OUT_OF_ADMIN_SCOPE - The administrator can view
   * the policy, but they can't edit or delete the policy. Existing policy protections stay in
   * place. Any new resources that come into scope of the policy won't be protected.
   */
  policyStatus?: PolicyStatus;
  /**
   * Specifies whether to combine multiple resource tags with AND, so that a resource must have all
   * tags to be included or excluded, or OR, so that a resource must have at least one tag. Default:
   * AND
   */
  resourceTagLogicalOperator?: ResourceTagLogicalOperator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
  {
    policyId: s.optional(s.string()),
    policyName: s.string(),
    policyUpdateToken: s.optional(s.string()),
    securityServicePolicyData: securityServicePolicyDataSchema,
    resourceType: s.string(),
    resourceTypeList: s.optional(s.array(s.string())),
    resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
    excludeResourceTags: s.boolean(),
    remediationEnabled: s.boolean(),
    deleteUnusedFmManagedResources: s.optional(s.boolean()),
    includeMap: s.optional(s.record(s.string(), s.unknown())),
    excludeMap: s.optional(s.record(s.string(), s.unknown())),
    resourceSetIds: s.optional(s.array(s.string())),
    policyDescription: s.optional(s.string()),
    policyStatus: s.optional(s.lazy(() => policyStatusSchema)),
    resourceTagLogicalOperator: s.optional(s.lazy(() => resourceTagLogicalOperatorSchema)),
    _keysMap: {
      policyId: "PolicyId",
      policyName: "PolicyName",
      policyUpdateToken: "PolicyUpdateToken",
      securityServicePolicyData: "SecurityServicePolicyData",
      resourceType: "ResourceType",
      resourceTypeList: "ResourceTypeList",
      resourceTags: "ResourceTags",
      excludeResourceTags: "ExcludeResourceTags",
      remediationEnabled: "RemediationEnabled",
      deleteUnusedFmManagedResources: "DeleteUnusedFMManagedResources",
      includeMap: "IncludeMap",
      excludeMap: "ExcludeMap",
      resourceSetIds: "ResourceSetIds",
      policyDescription: "PolicyDescription",
      policyStatus: "PolicyStatus",
      resourceTagLogicalOperator: "ResourceTagLogicalOperator",
    },
  },
  { additionalProperties: s.json() },
);
