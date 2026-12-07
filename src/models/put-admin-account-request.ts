import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminScopeSchema, type AdminScope } from "./admin-scope.js";

export type PutAdminAccountRequest = {
  /**
   * The Amazon Web Services account ID to add as an Firewall Manager administrator account. The
   * account must be a member of the organization that was onboarded to Firewall Manager by
   * AssociateAdminAccount. For more information about Organizations, see Managing the Amazon Web
   * Services Accounts in Your Organization.
   */
  adminAccount: string;
  adminScope?: AdminScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAdminAccountRequestSchema: Schema<PutAdminAccountRequest> = s.object<PutAdminAccountRequest>(
  {
    adminAccount: s.string(),
    adminScope: s.optional(s.lazy(() => adminScopeSchema)),
    _keysMap: {
      adminAccount: "AdminAccount",
      adminScope: "AdminScope",
    },
  },
  { additionalProperties: s.json() },
);
