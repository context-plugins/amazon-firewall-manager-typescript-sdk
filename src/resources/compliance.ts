import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServiceComplianceApiSchema,
  type XAmzTargetFirewallManagementServiceComplianceApi,
} from "../models/xamz-target-firewall-management-service-compliance-api.js";
import type { Servers } from "../servers.js";

export class Compliance {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Compliance Detail
   *
   * @remarks
   * Returns detailed compliance information about the specified member account. Details include
   * resources that are in and out of compliance with the specified policy. The reasons for
   * resources being considered compliant depend on the Firewall Manager policy type.
   *
   * @returns Success
   *
   * @throws {@link Compliance.GetComplianceDetailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getComplianceDetail(
    request: Compliance.GetComplianceDetailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Compliance.GetComplianceDetailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComplianceDetail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceComplianceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Compliance.GetComplianceDetailError,
      },
      options,
    );
  }
}

export namespace Compliance {
  export type GetComplianceDetailRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceComplianceApi;
  };

  export class GetComplianceDetailError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComplianceDetailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
