import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSetStatusSchema, type ResourceSetStatus } from "./resource-set-status.js";

export type ResourceSet = {
  /**
   * A unique identifier for the resource set. This ID is returned in the responses to create and
   * list commands. You provide it to operations like update and delete.
   */
  id?: string;
  /**
   * The descriptive name of the resource set. You can't change the name of a resource set after you
   * create it.
   */
  name: string;
  /** A description of the resource set. */
  description?: string;
  /**
   * An optional token that you can use for optimistic locking. Firewall Manager returns a token to
   * your requests that access the resource set. The token marks the state of the resource set
   * resource at the time of the request. Update tokens are not allowed when creating a resource
   * set. After creation, each subsequent update call to the resource set requires the update token.
   * To make an unconditional change to the resource set, omit the token in your update request.
   * Without the token, Firewall Manager performs your updates regardless of whether the resource
   * set has changed since you last retrieved i
   */
  updateToken?: string;
  /**
   * Determines the resources that can be associated to the resource set. Depending on your setting
   * for max results and the number of resource sets, a single call might not return the full list.
   */
  resourceTypeList: string[];
  /** The last time that the resource set was changed. */
  lastUpdateTime?: Date;
  /**
   * Indicates whether the resource set is in or out of an admin's Region scope. ACTIVE - The
   * administrator can manage and delete the resource set. OUT_OF_ADMIN_SCOPE - The administrator
   * can view the resource set, but they can't edit or delete the resource set. Existing protections
   * stay in place. Any new resource that come into scope of the resource set won't be protected.
   */
  resourceSetStatus?: ResourceSetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSetSchema: Schema<ResourceSet> = s.object<ResourceSet>(
  {
    id: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    updateToken: s.optional(s.string()),
    resourceTypeList: s.array(s.string()),
    lastUpdateTime: s.optional(s.dateTime()),
    resourceSetStatus: s.optional(s.lazy(() => resourceSetStatusSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      description: "Description",
      updateToken: "UpdateToken",
      resourceTypeList: "ResourceTypeList",
      lastUpdateTime: "LastUpdateTime",
      resourceSetStatus: "ResourceSetStatus",
    },
  },
  { additionalProperties: s.json() },
);
