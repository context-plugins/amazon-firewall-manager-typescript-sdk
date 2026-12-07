import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleStatusSchema, type RoleStatus } from "./role-status.js";

export type GetAdminAccountResponse = {
  /** The account that is set as the Firewall Manager default administrator. */
  adminAccount?: string;
  /** The status of the account that you set as the Firewall Manager default administrator. */
  roleStatus?: RoleStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdminAccountResponseSchema: Schema<GetAdminAccountResponse> =
  s.object<GetAdminAccountResponse>(
    {
      adminAccount: s.optional(s.string()),
      roleStatus: s.optional(s.lazy(() => roleStatusSchema)),
      _keysMap: {
        adminAccount: "AdminAccount",
        roleStatus: "RoleStatus",
      },
    },
    { additionalProperties: s.json() },
  );
