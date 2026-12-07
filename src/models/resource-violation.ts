import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsEc2InstanceViolationSchema, type AwsEc2InstanceViolation } from "./aws-ec2-instance-violation.js";
import {
  awsEc2NetworkInterfaceViolationSchema,
  type AwsEc2NetworkInterfaceViolation,
} from "./aws-ec2-network-interface-violation.js";
import {
  awsVpcSecurityGroupViolationSchema,
  type AwsVpcSecurityGroupViolation,
} from "./aws-vpc-security-group-violation.js";
import {
  dnsDuplicateRuleGroupViolationSchema,
  type DnsDuplicateRuleGroupViolation,
} from "./dns-duplicate-rule-group-violation.js";
import {
  dnsRuleGroupLimitExceededViolationSchema,
  type DnsRuleGroupLimitExceededViolation,
} from "./dns-rule-group-limit-exceeded-violation.js";
import {
  dnsRuleGroupPriorityConflictViolationSchema,
  type DnsRuleGroupPriorityConflictViolation,
} from "./dns-rule-group-priority-conflict-violation.js";
import {
  firewallSubnetIsOutOfScopeViolationSchema,
  type FirewallSubnetIsOutOfScopeViolation,
} from "./firewall-subnet-is-out-of-scope-violation.js";
import {
  firewallSubnetMissingVpcEndpointViolationSchema,
  type FirewallSubnetMissingVpcEndpointViolation,
} from "./firewall-subnet-missing-vpc-endpoint-violation.js";
import {
  invalidNetworkAclEntriesViolationSchema,
  type InvalidNetworkAclEntriesViolation,
} from "./invalid-network-acl-entries-violation.js";
import {
  networkFirewallBlackHoleRouteDetectedViolationSchema,
  type NetworkFirewallBlackHoleRouteDetectedViolation,
} from "./network-firewall-black-hole-route-detected-violation.js";
import {
  networkFirewallInternetTrafficNotInspectedViolationSchema,
  type NetworkFirewallInternetTrafficNotInspectedViolation,
} from "./network-firewall-internet-traffic-not-inspected-violation.js";
import {
  networkFirewallInvalidRouteConfigurationViolationSchema,
  type NetworkFirewallInvalidRouteConfigurationViolation,
} from "./network-firewall-invalid-route-configuration-violation.js";
import {
  networkFirewallMissingExpectedRoutesViolationSchema,
  type NetworkFirewallMissingExpectedRoutesViolation,
} from "./network-firewall-missing-expected-routes-violation.js";
import {
  networkFirewallMissingExpectedRtViolationSchema,
  type NetworkFirewallMissingExpectedRtViolation,
} from "./network-firewall-missing-expected-rt-violation.js";
import {
  networkFirewallMissingFirewallViolationSchema,
  type NetworkFirewallMissingFirewallViolation,
} from "./network-firewall-missing-firewall-violation.js";
import {
  networkFirewallMissingSubnetViolationSchema,
  type NetworkFirewallMissingSubnetViolation,
} from "./network-firewall-missing-subnet-violation.js";
import {
  networkFirewallPolicyModifiedViolationSchema,
  type NetworkFirewallPolicyModifiedViolation,
} from "./network-firewall-policy-modified-violation.js";
import {
  networkFirewallUnexpectedFirewallRoutesViolationSchema,
  type NetworkFirewallUnexpectedFirewallRoutesViolation,
} from "./network-firewall-unexpected-firewall-routes-violation.js";
import {
  networkFirewallUnexpectedGatewayRoutesViolationSchema,
  type NetworkFirewallUnexpectedGatewayRoutesViolation,
} from "./network-firewall-unexpected-gateway-routes-violation.js";
import {
  possibleRemediationActionsSchema,
  type PossibleRemediationActions,
} from "./possible-remediation-actions.js";
import {
  routeHasOutOfScopeEndpointViolationSchema,
  type RouteHasOutOfScopeEndpointViolation,
} from "./route-has-out-of-scope-endpoint-violation.js";
import {
  thirdPartyFirewallMissingExpectedRouteTableViolationSchema,
  type ThirdPartyFirewallMissingExpectedRouteTableViolation,
} from "./third-party-firewall-missing-expected-route-table-violation.js";
import {
  thirdPartyFirewallMissingFirewallViolationSchema,
  type ThirdPartyFirewallMissingFirewallViolation,
} from "./third-party-firewall-missing-firewall-violation.js";
import {
  thirdPartyFirewallMissingSubnetViolationSchema,
  type ThirdPartyFirewallMissingSubnetViolation,
} from "./third-party-firewall-missing-subnet-violation.js";
import {
  webAclHasIncompatibleConfigurationViolationSchema,
  type WebAclHasIncompatibleConfigurationViolation,
} from "./web-acl-has-incompatible-configuration-violation.js";
import {
  webAclHasOutOfScopeResourcesViolationSchema,
  type WebAclHasOutOfScopeResourcesViolation,
} from "./web-acl-has-out-of-scope-resources-violation.js";

export type ResourceViolation = {
  awsVpcSecurityGroupViolation?: AwsVpcSecurityGroupViolation;
  awsEc2NetworkInterfaceViolation?: AwsEc2NetworkInterfaceViolation;
  awsEc2InstanceViolation?: AwsEc2InstanceViolation;
  networkFirewallMissingFirewallViolation?: NetworkFirewallMissingFirewallViolation;
  networkFirewallMissingSubnetViolation?: NetworkFirewallMissingSubnetViolation;
  networkFirewallMissingExpectedRtViolation?: NetworkFirewallMissingExpectedRtViolation;
  networkFirewallPolicyModifiedViolation?: NetworkFirewallPolicyModifiedViolation;
  networkFirewallInternetTrafficNotInspectedViolation?: NetworkFirewallInternetTrafficNotInspectedViolation;
  networkFirewallInvalidRouteConfigurationViolation?: NetworkFirewallInvalidRouteConfigurationViolation;
  networkFirewallBlackHoleRouteDetectedViolation?: NetworkFirewallBlackHoleRouteDetectedViolation;
  networkFirewallUnexpectedFirewallRoutesViolation?: NetworkFirewallUnexpectedFirewallRoutesViolation;
  networkFirewallUnexpectedGatewayRoutesViolation?: NetworkFirewallUnexpectedGatewayRoutesViolation;
  networkFirewallMissingExpectedRoutesViolation?: NetworkFirewallMissingExpectedRoutesViolation;
  dnsRuleGroupPriorityConflictViolation?: DnsRuleGroupPriorityConflictViolation;
  dnsDuplicateRuleGroupViolation?: DnsDuplicateRuleGroupViolation;
  dnsRuleGroupLimitExceededViolation?: DnsRuleGroupLimitExceededViolation;
  firewallSubnetIsOutOfScopeViolation?: FirewallSubnetIsOutOfScopeViolation;
  routeHasOutOfScopeEndpointViolation?: RouteHasOutOfScopeEndpointViolation;
  thirdPartyFirewallMissingFirewallViolation?: ThirdPartyFirewallMissingFirewallViolation;
  thirdPartyFirewallMissingSubnetViolation?: ThirdPartyFirewallMissingSubnetViolation;
  thirdPartyFirewallMissingExpectedRouteTableViolation?: ThirdPartyFirewallMissingExpectedRouteTableViolation;
  firewallSubnetMissingVpcEndpointViolation?: FirewallSubnetMissingVpcEndpointViolation;
  invalidNetworkAclEntriesViolation?: InvalidNetworkAclEntriesViolation;
  possibleRemediationActions?: PossibleRemediationActions;
  webAclHasIncompatibleConfigurationViolation?: WebAclHasIncompatibleConfigurationViolation;
  webAclHasOutOfScopeResourcesViolation?: WebAclHasOutOfScopeResourcesViolation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceViolationSchema: Schema<ResourceViolation> = s.object<ResourceViolation>(
  {
    awsVpcSecurityGroupViolation: s.optional(s.lazy(() => awsVpcSecurityGroupViolationSchema)),
    awsEc2NetworkInterfaceViolation: s.optional(s.lazy(() => awsEc2NetworkInterfaceViolationSchema)),
    awsEc2InstanceViolation: s.optional(s.lazy(() => awsEc2InstanceViolationSchema)),
    networkFirewallMissingFirewallViolation: s.optional(
      s.lazy(() => networkFirewallMissingFirewallViolationSchema),
    ),
    networkFirewallMissingSubnetViolation: s.optional(
      s.lazy(() => networkFirewallMissingSubnetViolationSchema),
    ),
    networkFirewallMissingExpectedRtViolation: s.optional(
      s.lazy(() => networkFirewallMissingExpectedRtViolationSchema),
    ),
    networkFirewallPolicyModifiedViolation: s.optional(
      s.lazy(() => networkFirewallPolicyModifiedViolationSchema),
    ),
    networkFirewallInternetTrafficNotInspectedViolation: s.optional(
      s.lazy(() => networkFirewallInternetTrafficNotInspectedViolationSchema),
    ),
    networkFirewallInvalidRouteConfigurationViolation: s.optional(
      s.lazy(() => networkFirewallInvalidRouteConfigurationViolationSchema),
    ),
    networkFirewallBlackHoleRouteDetectedViolation: s.optional(
      s.lazy(() => networkFirewallBlackHoleRouteDetectedViolationSchema),
    ),
    networkFirewallUnexpectedFirewallRoutesViolation: s.optional(
      s.lazy(() => networkFirewallUnexpectedFirewallRoutesViolationSchema),
    ),
    networkFirewallUnexpectedGatewayRoutesViolation: s.optional(
      s.lazy(() => networkFirewallUnexpectedGatewayRoutesViolationSchema),
    ),
    networkFirewallMissingExpectedRoutesViolation: s.optional(
      s.lazy(() => networkFirewallMissingExpectedRoutesViolationSchema),
    ),
    dnsRuleGroupPriorityConflictViolation: s.optional(
      s.lazy(() => dnsRuleGroupPriorityConflictViolationSchema),
    ),
    dnsDuplicateRuleGroupViolation: s.optional(s.lazy(() => dnsDuplicateRuleGroupViolationSchema)),
    dnsRuleGroupLimitExceededViolation: s.optional(s.lazy(() => dnsRuleGroupLimitExceededViolationSchema)),
    firewallSubnetIsOutOfScopeViolation: s.optional(s.lazy(() => firewallSubnetIsOutOfScopeViolationSchema)),
    routeHasOutOfScopeEndpointViolation: s.optional(s.lazy(() => routeHasOutOfScopeEndpointViolationSchema)),
    thirdPartyFirewallMissingFirewallViolation: s.optional(
      s.lazy(() => thirdPartyFirewallMissingFirewallViolationSchema),
    ),
    thirdPartyFirewallMissingSubnetViolation: s.optional(
      s.lazy(() => thirdPartyFirewallMissingSubnetViolationSchema),
    ),
    thirdPartyFirewallMissingExpectedRouteTableViolation: s.optional(
      s.lazy(() => thirdPartyFirewallMissingExpectedRouteTableViolationSchema),
    ),
    firewallSubnetMissingVpcEndpointViolation: s.optional(
      s.lazy(() => firewallSubnetMissingVpcEndpointViolationSchema),
    ),
    invalidNetworkAclEntriesViolation: s.optional(s.lazy(() => invalidNetworkAclEntriesViolationSchema)),
    possibleRemediationActions: s.optional(s.lazy(() => possibleRemediationActionsSchema)),
    webAclHasIncompatibleConfigurationViolation: s.optional(
      s.lazy(() => webAclHasIncompatibleConfigurationViolationSchema),
    ),
    webAclHasOutOfScopeResourcesViolation: s.optional(
      s.lazy(() => webAclHasOutOfScopeResourcesViolationSchema),
    ),
    _keysMap: {
      awsVpcSecurityGroupViolation: "AwsVPCSecurityGroupViolation",
      awsEc2NetworkInterfaceViolation: "AwsEc2NetworkInterfaceViolation",
      awsEc2InstanceViolation: "AwsEc2InstanceViolation",
      networkFirewallMissingFirewallViolation: "NetworkFirewallMissingFirewallViolation",
      networkFirewallMissingSubnetViolation: "NetworkFirewallMissingSubnetViolation",
      networkFirewallMissingExpectedRtViolation: "NetworkFirewallMissingExpectedRTViolation",
      networkFirewallPolicyModifiedViolation: "NetworkFirewallPolicyModifiedViolation",
      networkFirewallInternetTrafficNotInspectedViolation:
        "NetworkFirewallInternetTrafficNotInspectedViolation",
      networkFirewallInvalidRouteConfigurationViolation: "NetworkFirewallInvalidRouteConfigurationViolation",
      networkFirewallBlackHoleRouteDetectedViolation: "NetworkFirewallBlackHoleRouteDetectedViolation",
      networkFirewallUnexpectedFirewallRoutesViolation: "NetworkFirewallUnexpectedFirewallRoutesViolation",
      networkFirewallUnexpectedGatewayRoutesViolation: "NetworkFirewallUnexpectedGatewayRoutesViolation",
      networkFirewallMissingExpectedRoutesViolation: "NetworkFirewallMissingExpectedRoutesViolation",
      dnsRuleGroupPriorityConflictViolation: "DnsRuleGroupPriorityConflictViolation",
      dnsDuplicateRuleGroupViolation: "DnsDuplicateRuleGroupViolation",
      dnsRuleGroupLimitExceededViolation: "DnsRuleGroupLimitExceededViolation",
      firewallSubnetIsOutOfScopeViolation: "FirewallSubnetIsOutOfScopeViolation",
      routeHasOutOfScopeEndpointViolation: "RouteHasOutOfScopeEndpointViolation",
      thirdPartyFirewallMissingFirewallViolation: "ThirdPartyFirewallMissingFirewallViolation",
      thirdPartyFirewallMissingSubnetViolation: "ThirdPartyFirewallMissingSubnetViolation",
      thirdPartyFirewallMissingExpectedRouteTableViolation:
        "ThirdPartyFirewallMissingExpectedRouteTableViolation",
      firewallSubnetMissingVpcEndpointViolation: "FirewallSubnetMissingVPCEndpointViolation",
      invalidNetworkAclEntriesViolation: "InvalidNetworkAclEntriesViolation",
      possibleRemediationActions: "PossibleRemediationActions",
      webAclHasIncompatibleConfigurationViolation: "WebACLHasIncompatibleConfigurationViolation",
      webAclHasOutOfScopeResourcesViolation: "WebACLHasOutOfScopeResourcesViolation",
    },
  },
  { additionalProperties: s.json() },
);
