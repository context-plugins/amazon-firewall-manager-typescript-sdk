import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminScopeSchema, type AdminScope } from "./admin-scope.js";
import { statusSchema, type Status } from "./status.js";

export type GetAdminScopeResponse = {
  adminScope?: AdminScope;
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

export const getAdminScopeResponseSchema: Schema<GetAdminScopeResponse> = s.object<GetAdminScopeResponse>(
  {
    adminScope: s.optional(s.lazy(() => adminScopeSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    _keysMap: {
      adminScope: "AdminScope",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
