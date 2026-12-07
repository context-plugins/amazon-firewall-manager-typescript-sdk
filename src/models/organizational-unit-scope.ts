import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationalUnitScope = {
  /**
   * The list of OUs within the organization that the specified Firewall Manager administrator
   * either can or cannot apply policies to, based on the value of
   * OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits. If
   * OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits is set to true, then the Firewall
   * Manager administrator can apply policies to all OUs in the organization except for the OUs in
   * this list. If OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits is set to false, then
   * the Firewall Manager administrator can only apply policies to the OUs in this list.
   */
  organizationalUnits?: string[];
  /**
   * A boolean value that indicates if the administrator can apply policies to all OUs within an
   * organization. If true, the administrator can manage all OUs within the organization. You can
   * either enable management of all OUs through this operation, or you can specify OUs to manage in
   * OrganizationalUnitScope$OrganizationalUnits. You cannot specify both.
   */
  allOrganizationalUnitsEnabled?: boolean;
  /**
   * A boolean value that excludes the OUs in OrganizationalUnitScope$OrganizationalUnits from the
   * administrator's scope. If true, the Firewall Manager administrator can apply policies to all
   * OUs in the organization except for the OUs listed in
   * OrganizationalUnitScope$OrganizationalUnits. You can either specify a list of OUs to exclude by
   * OrganizationalUnitScope$OrganizationalUnits, or you can enable management of all OUs by
   * OrganizationalUnitScope$AllOrganizationalUnitsEnabled. You cannot specify both.
   */
  excludeSpecifiedOrganizationalUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationalUnitScopeSchema: Schema<OrganizationalUnitScope> =
  s.object<OrganizationalUnitScope>(
    {
      organizationalUnits: s.optional(s.array(s.string())),
      allOrganizationalUnitsEnabled: s.optional(s.boolean()),
      excludeSpecifiedOrganizationalUnits: s.optional(s.boolean()),
      _keysMap: {
        organizationalUnits: "OrganizationalUnits",
        allOrganizationalUnitsEnabled: "AllOrganizationalUnitsEnabled",
        excludeSpecifiedOrganizationalUnits: "ExcludeSpecifiedOrganizationalUnits",
      },
    },
    { additionalProperties: s.json() },
  );
