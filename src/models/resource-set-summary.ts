import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSetStatusSchema, type ResourceSetStatus } from "./resource-set-status.js";

export type ResourceSetSummary = {
  /**
   * A unique identifier for the resource set. This ID is returned in the responses to create and
   * list commands. You provide it to operations like update and delete.
   */
  id?: string;
  /**
   * The descriptive name of the resource set. You can't change the name of a resource set after you
   * create it.
   */
  name?: string;
  /** A description of the resource set. */
  description?: string;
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

export const resourceSetSummarySchema: Schema<ResourceSetSummary> = s.object<ResourceSetSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    lastUpdateTime: s.optional(s.dateTime()),
    resourceSetStatus: s.optional(s.lazy(() => resourceSetStatusSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      description: "Description",
      lastUpdateTime: "LastUpdateTime",
      resourceSetStatus: "ResourceSetStatus",
    },
  },
  { additionalProperties: s.json() },
);
