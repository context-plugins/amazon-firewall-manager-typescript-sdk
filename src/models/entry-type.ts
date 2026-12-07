import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the entry is managed by Firewall Manager or by a user, and, for Firewall
 * Manager-managed entries, specifies whether the entry is among those that run first in the network
 * ACL or those that run last.
 */
export const EntryType = {
  FmsManagedFirstEntry: "FMS_MANAGED_FIRST_ENTRY",
  FmsManagedLastEntry: "FMS_MANAGED_LAST_ENTRY",
  CustomEntry: "CUSTOM_ENTRY",
} as const;
export type EntryType = (typeof EntryType)[keyof typeof EntryType] | (string & {});

export const entryTypeSchema: EnumSchema<EntryType> = s.enumOf<EntryType>(EntryType);
