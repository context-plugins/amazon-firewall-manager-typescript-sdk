import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { violationDetailSchema, type ViolationDetail } from "./violation-detail.js";

export type GetViolationDetailsResponse = {
  violationDetail?: ViolationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getViolationDetailsResponseSchema: Schema<GetViolationDetailsResponse> =
  s.object<GetViolationDetailsResponse>(
    {
      violationDetail: s.optional(s.lazy(() => violationDetailSchema)),
      _keysMap: {
        violationDetail: "ViolationDetail",
      },
    },
    { additionalProperties: s.json() },
  );
