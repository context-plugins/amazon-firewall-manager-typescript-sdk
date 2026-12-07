import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createNetworkAclActionSchema, type CreateNetworkAclAction } from "./create-network-acl-action.js";
import {
  createNetworkAclEntriesActionSchema,
  type CreateNetworkAclEntriesAction,
} from "./create-network-acl-entries-action.js";
import {
  deleteNetworkAclEntriesActionSchema,
  type DeleteNetworkAclEntriesAction,
} from "./delete-network-acl-entries-action.js";
import {
  ec2AssociateRouteTableActionSchema,
  type Ec2AssociateRouteTableAction,
} from "./ec2-associate-route-table-action.js";
import {
  ec2CopyRouteTableActionSchema,
  type Ec2CopyRouteTableAction,
} from "./ec2-copy-route-table-action.js";
import { ec2CreateRouteActionSchema, type Ec2CreateRouteAction } from "./ec2-create-route-action.js";
import {
  ec2CreateRouteTableActionSchema,
  type Ec2CreateRouteTableAction,
} from "./ec2-create-route-table-action.js";
import { ec2DeleteRouteActionSchema, type Ec2DeleteRouteAction } from "./ec2-delete-route-action.js";
import { ec2ReplaceRouteActionSchema, type Ec2ReplaceRouteAction } from "./ec2-replace-route-action.js";
import {
  ec2ReplaceRouteTableAssociationActionSchema,
  type Ec2ReplaceRouteTableAssociationAction,
} from "./ec2-replace-route-table-association-action.js";
import {
  fmsPolicyUpdateFirewallCreationConfigActionSchema,
  type FmsPolicyUpdateFirewallCreationConfigAction,
} from "./fms-policy-update-firewall-creation-config-action.js";
import {
  replaceNetworkAclAssociationActionSchema,
  type ReplaceNetworkAclAssociationAction,
} from "./replace-network-acl-association-action.js";

export type RemediationAction = {
  /** A description of a remediation action. */
  description?: string;
  ec2CreateRouteAction?: Ec2CreateRouteAction;
  ec2ReplaceRouteAction?: Ec2ReplaceRouteAction;
  ec2DeleteRouteAction?: Ec2DeleteRouteAction;
  ec2CopyRouteTableAction?: Ec2CopyRouteTableAction;
  ec2ReplaceRouteTableAssociationAction?: Ec2ReplaceRouteTableAssociationAction;
  ec2AssociateRouteTableAction?: Ec2AssociateRouteTableAction;
  ec2CreateRouteTableAction?: Ec2CreateRouteTableAction;
  fmsPolicyUpdateFirewallCreationConfigAction?: FmsPolicyUpdateFirewallCreationConfigAction;
  createNetworkAclAction?: CreateNetworkAclAction;
  replaceNetworkAclAssociationAction?: ReplaceNetworkAclAssociationAction;
  createNetworkAclEntriesAction?: CreateNetworkAclEntriesAction;
  deleteNetworkAclEntriesAction?: DeleteNetworkAclEntriesAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationActionSchema: Schema<RemediationAction> = s.object<RemediationAction>(
  {
    description: s.optional(s.string()),
    ec2CreateRouteAction: s.optional(s.lazy(() => ec2CreateRouteActionSchema)),
    ec2ReplaceRouteAction: s.optional(s.lazy(() => ec2ReplaceRouteActionSchema)),
    ec2DeleteRouteAction: s.optional(s.lazy(() => ec2DeleteRouteActionSchema)),
    ec2CopyRouteTableAction: s.optional(s.lazy(() => ec2CopyRouteTableActionSchema)),
    ec2ReplaceRouteTableAssociationAction: s.optional(
      s.lazy(() => ec2ReplaceRouteTableAssociationActionSchema),
    ),
    ec2AssociateRouteTableAction: s.optional(s.lazy(() => ec2AssociateRouteTableActionSchema)),
    ec2CreateRouteTableAction: s.optional(s.lazy(() => ec2CreateRouteTableActionSchema)),
    fmsPolicyUpdateFirewallCreationConfigAction: s.optional(
      s.lazy(() => fmsPolicyUpdateFirewallCreationConfigActionSchema),
    ),
    createNetworkAclAction: s.optional(s.lazy(() => createNetworkAclActionSchema)),
    replaceNetworkAclAssociationAction: s.optional(s.lazy(() => replaceNetworkAclAssociationActionSchema)),
    createNetworkAclEntriesAction: s.optional(s.lazy(() => createNetworkAclEntriesActionSchema)),
    deleteNetworkAclEntriesAction: s.optional(s.lazy(() => deleteNetworkAclEntriesActionSchema)),
    _keysMap: {
      description: "Description",
      ec2CreateRouteAction: "EC2CreateRouteAction",
      ec2ReplaceRouteAction: "EC2ReplaceRouteAction",
      ec2DeleteRouteAction: "EC2DeleteRouteAction",
      ec2CopyRouteTableAction: "EC2CopyRouteTableAction",
      ec2ReplaceRouteTableAssociationAction: "EC2ReplaceRouteTableAssociationAction",
      ec2AssociateRouteTableAction: "EC2AssociateRouteTableAction",
      ec2CreateRouteTableAction: "EC2CreateRouteTableAction",
      fmsPolicyUpdateFirewallCreationConfigAction: "FMSPolicyUpdateFirewallCreationConfigAction",
      createNetworkAclAction: "CreateNetworkAclAction",
      replaceNetworkAclAssociationAction: "ReplaceNetworkAclAssociationAction",
      createNetworkAclEntriesAction: "CreateNetworkAclEntriesAction",
      deleteNetworkAclEntriesAction: "DeleteNetworkAclEntriesAction",
    },
  },
  { additionalProperties: s.json() },
);
