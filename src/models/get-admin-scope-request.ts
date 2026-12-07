import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAdminScopeRequest = {
  /** The administrator account that you want to get the details for. */
  adminAccount: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdminScopeRequestSchema: Schema<GetAdminScopeRequest> = s.object<GetAdminScopeRequest>(
  {
    adminAccount: s.string(),
    _keysMap: {
      adminAccount: "AdminAccount",
    },
  },
  { additionalProperties: s.json() },
);
