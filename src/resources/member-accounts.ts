import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServiceMemberAccountsApiSchema,
  type XAmzTargetFirewallManagementServiceMemberAccountsApi,
} from "../models/xamz-target-firewall-management-service-member-accounts-api.js";
import type { Servers } from "../servers.js";

export class MemberAccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Member Accounts
   *
   * @remarks
   * Returns a MemberAccounts object that lists the member accounts in the administrator's Amazon
   * Web Services organization. Either an Firewall Manager administrator or the organization's
   * management account can make this request.
   *
   * @returns Success
   *
   * @throws {@link MemberAccounts.ListMemberAccountsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMemberAccounts(
    request: MemberAccounts.ListMemberAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MemberAccounts.ListMemberAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListMemberAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceMemberAccountsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MemberAccounts.ListMemberAccountsError,
      },
      options,
    );
  }
}

export namespace MemberAccounts {
  export type ListMemberAccountsRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceMemberAccountsApi;
  };

  export class ListMemberAccountsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListMemberAccountsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
