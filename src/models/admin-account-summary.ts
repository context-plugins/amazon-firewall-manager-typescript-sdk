import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AdminAccountSummary = {
  /** The Amazon Web Services account ID of the Firewall Manager administrator's account. */
  adminAccount?: string;
  /**
   * A boolean value that indicates if the administrator is the default administrator. If true, then
   * this is the default administrator account. The default administrator can manage third-party
   * firewalls and has full administrative scope. There is only one default administrator account
   * per organization. For information about Firewall Manager default administrator accounts, see
   * Managing Firewall Manager administrators in the Firewall Manager Developer Guide.
   */
  defaultAdmin?: boolean;
  /**
   * The current status of the request to onboard a member account as an Firewall Manager
   * administrator. ONBOARDING - The account is onboarding to Firewall Manager as an administrator.
   * ONBOARDING_COMPLETE - Firewall Manager The account is onboarded to Firewall Manager as an
   * administrator, and can perform actions on the resources defined in their AdminScope.
   * OFFBOARDING - The account is being removed as an Firewall Manager administrator.
   * OFFBOARDING_COMPLETE - The account has been removed as an Firewall Manager administrator.
   */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminAccountSummarySchema: Schema<AdminAccountSummary> = s.object<AdminAccountSummary>(
  {
    adminAccount: s.optional(s.string()),
    defaultAdmin: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusSchema)),
    _keysMap: {
      adminAccount: "AdminAccount",
      defaultAdmin: "DefaultAdmin",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
