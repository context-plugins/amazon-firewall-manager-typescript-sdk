import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryTypeSchema, type EntryType } from "./entry-type.js";
import { networkAclEntrySchema, type NetworkAclEntry } from "./network-acl-entry.js";

export type EntryDescription = {
  entryDetail?: NetworkAclEntry;
  /**
   * The rule number for the entry. ACL entries are processed in ascending order by rule number. In
   * a Firewall Manager network ACL policy, Firewall Manager assigns rule numbers.
   */
  entryRuleNumber?: number;
  /**
   * Specifies whether the entry is managed by Firewall Manager or by a user, and, for Firewall
   * Manager-managed entries, specifies whether the entry is among those that run first in the
   * network ACL or those that run last.
   */
  entryType?: EntryType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryDescriptionSchema: Schema<EntryDescription> = s.object<EntryDescription>(
  {
    entryDetail: s.optional(s.lazy(() => networkAclEntrySchema)),
    entryRuleNumber: s.optional(s.int()),
    entryType: s.optional(s.lazy(() => entryTypeSchema)),
    _keysMap: {
      entryDetail: "EntryDetail",
      entryRuleNumber: "EntryRuleNumber",
      entryType: "EntryType",
    },
  },
  { additionalProperties: s.json() },
);
