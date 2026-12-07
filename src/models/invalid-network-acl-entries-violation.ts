import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryViolationSchema, type EntryViolation } from "./entry-violation.js";

export type InvalidNetworkAclEntriesViolation = {
  /** The VPC where the violation was found. */
  vpc?: string;
  /** The subnet that's associated with the network ACL. */
  subnet?: string;
  /** The Availability Zone where the network ACL is in use. */
  subnetAvailabilityZone?: string;
  /** The network ACL containing the entry violations. */
  currentAssociatedNetworkAcl?: string;
  /** Detailed information about the entry violations in the network ACL. */
  entryViolations?: EntryViolation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidNetworkAclEntriesViolationSchema: Schema<InvalidNetworkAclEntriesViolation> =
  s.object<InvalidNetworkAclEntriesViolation>(
    {
      vpc: s.optional(s.string()),
      subnet: s.optional(s.string()),
      subnetAvailabilityZone: s.optional(s.string()),
      currentAssociatedNetworkAcl: s.optional(s.string()),
      entryViolations: s.optional(s.array(s.lazy(() => entryViolationSchema))),
      _keysMap: {
        vpc: "Vpc",
        subnet: "Subnet",
        subnetAvailabilityZone: "SubnetAvailabilityZone",
        currentAssociatedNetworkAcl: "CurrentAssociatedNetworkAcl",
        entryViolations: "EntryViolations",
      },
    },
    { additionalProperties: s.json() },
  );
