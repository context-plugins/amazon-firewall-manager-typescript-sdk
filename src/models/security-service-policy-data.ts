import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyOptionSchema, type PolicyOption } from "./policy-option.js";
import { typeSchema, type Type } from "./type.js";

export type SecurityServicePolicyData = {
  /**
   * The service that the policy is using to protect the resources. This specifies the type of
   * policy that is created, either an WAF policy, a Shield Advanced policy, or a security group
   * policy. For security group policies, Firewall Manager supports one security group for each
   * common policy and for each content audit policy. This is an adjustable limit that you can
   * increase by contacting Amazon Web Services Support.
   */
  type: Type;
  /**
   * Details about the service that are specific to the service type, in JSON format. Example:
   * DNS_FIREWALL
   * "{\"type\":\"DNS_FIREWALL\",\"preProcessRuleGroups\":[{\"ruleGroupId\":\"rslvr-frg-1\",\"priority\":10}],\"postProcessRuleGroups\":[{\"ruleGroupId\":\"rslvr-frg-2\",\"priority\":9911}]}"
   * Valid values for preProcessRuleGroups are between 1 and 99. Valid values for
   * postProcessRuleGroups are between 9901 and 10000. Example: IMPORT_NETWORK_FIREWALL
   * "{\"type\":\"IMPORT_NETWORK_FIREWALL\",\"awsNetworkFirewallConfig\":{\"networkFirewallStatelessRuleGroupReferences\":[{\"resourceARN\":\"arn:aws:netwo
   */
  managedServiceData?: string;
  policyOption?: PolicyOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityServicePolicyDataSchema: Schema<SecurityServicePolicyData> =
  s.object<SecurityServicePolicyData>(
    {
      type: typeSchema,
      managedServiceData: s.optional(s.string()),
      policyOption: s.optional(s.lazy(() => policyOptionSchema)),
      _keysMap: {
        type: "Type",
        managedServiceData: "ManagedServiceData",
        policyOption: "PolicyOption",
      },
    },
    { additionalProperties: s.json() },
  );
