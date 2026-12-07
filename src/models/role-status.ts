import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the account that you set as the Firewall Manager default administrator. */
export const RoleStatus = {
  Ready: "READY",
  Creating: "CREATING",
  PendingDeletion: "PENDING_DELETION",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type RoleStatus = (typeof RoleStatus)[keyof typeof RoleStatus] | (string & {});

export const roleStatusSchema: EnumSchema<RoleStatus> = s.enumOf<RoleStatus>(RoleStatus);
