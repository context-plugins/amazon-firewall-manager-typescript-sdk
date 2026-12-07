import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the resource set is in or out of an admin's Region scope. ACTIVE - The
 * administrator can manage and delete the resource set. OUT_OF_ADMIN_SCOPE - The administrator can
 * view the resource set, but they can't edit or delete the resource set. Existing protections stay
 * in place. Any new resource that come into scope of the resource set won't be protected.
 */
export const ResourceSetStatus = {
  Active: "ACTIVE",
  OutOfAdminScope: "OUT_OF_ADMIN_SCOPE",
} as const;
export type ResourceSetStatus = (typeof ResourceSetStatus)[keyof typeof ResourceSetStatus] | (string & {});

export const resourceSetStatusSchema: EnumSchema<ResourceSetStatus> =
  s.enumOf<ResourceSetStatus>(ResourceSetStatus);
