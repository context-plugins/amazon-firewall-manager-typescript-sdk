import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAdminAccountRequest = {
  /**
   * The Amazon Web Services account ID to associate with Firewall Manager as the Firewall Manager
   * default administrator account. This account must be a member account of the organization in
   * Organizations whose resources you want to protect. For more information about Organizations,
   * see Managing the Amazon Web Services Accounts in Your Organization.
   */
  adminAccount: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAdminAccountRequestSchema: Schema<AssociateAdminAccountRequest> =
  s.object<AssociateAdminAccountRequest>(
    {
      adminAccount: s.string(),
      _keysMap: {
        adminAccount: "AdminAccount",
      },
    },
    { additionalProperties: s.json() },
  );
