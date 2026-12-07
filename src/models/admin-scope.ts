import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountScopeSchema, type AccountScope } from "./account-scope.js";
import { organizationalUnitScopeSchema, type OrganizationalUnitScope } from "./organizational-unit-scope.js";
import { policyTypeScopeSchema, type PolicyTypeScope } from "./policy-type-scope.js";
import { regionScopeSchema, type RegionScope } from "./region-scope.js";

export type AdminScope = {
  accountScope?: AccountScope;
  organizationalUnitScope?: OrganizationalUnitScope;
  regionScope?: RegionScope;
  policyTypeScope?: PolicyTypeScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminScopeSchema: Schema<AdminScope> = s.object<AdminScope>(
  {
    accountScope: s.optional(s.lazy(() => accountScopeSchema)),
    organizationalUnitScope: s.optional(s.lazy(() => organizationalUnitScopeSchema)),
    regionScope: s.optional(s.lazy(() => regionScopeSchema)),
    policyTypeScope: s.optional(s.lazy(() => policyTypeScopeSchema)),
    _keysMap: {
      accountScope: "AccountScope",
      organizationalUnitScope: "OrganizationalUnitScope",
      regionScope: "RegionScope",
      policyTypeScope: "PolicyTypeScope",
    },
  },
  { additionalProperties: s.json() },
);
