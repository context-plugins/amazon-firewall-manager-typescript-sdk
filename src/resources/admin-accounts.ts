import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDisassociateAdminAccountSchema,
  type XAmzTargetDisassociateAdminAccount,
} from "../models/xamz-target-disassociate-admin-account.js";
import {
  xAmzTargetGetAdminAccountSchema,
  type XAmzTargetGetAdminAccount,
} from "../models/xamz-target-get-admin-account.js";
import {
  xAmzTargetListAdminAccountsForOrganizationSchema,
  type XAmzTargetListAdminAccountsForOrganization,
} from "../models/xamz-target-list-admin-accounts-for-organization.js";
import {
  xAmzTargetPutAdminAccountSchema,
  type XAmzTargetPutAdminAccount,
} from "../models/xamz-target-put-admin-account.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AdminAccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Admin Account
   *
   * @remarks
   * Sets a Firewall Manager default administrator account. The Firewall Manager default
   * administrator account can manage third-party firewalls and has full administrative scope that
   * allows administration of all policy types, accounts, organizational units, and Regions. This
   * account must be a member account of the organization in Organizations whose resources you want
   * to protect. For information about working with Firewall Manager administrator accounts, see
   * Managing Firewall Manager administrators in the Firewall Manager Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AdminAccounts.AssociateAdminAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateAdminAccount(
    request: AdminAccounts.AssociateAdminAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdminAccounts.AssociateAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdminAccounts.AssociateAdminAccountError,
      },
      options,
    );
  }

  /**
   * Disassociate Admin Account
   *
   * @remarks
   * Disassociates an Firewall Manager administrator account. To set a different account as an
   * Firewall Manager administrator, submit a PutAdminAccount request. To set an account as a
   * default administrator account, you must submit an AssociateAdminAccount request. Disassociation
   * of the default administrator account follows the first in, last out principle. If you are the
   * default administrator, all Firewall Manager administrators within the organization must first
   * disassociate their accounts before you can disassociate your account.
   *
   * @returns Success
   *
   * @throws {@link AdminAccounts.DisassociateAdminAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateAdminAccount(
    request: AdminAccounts.DisassociateAdminAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdminAccounts.DisassociateAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateAdminAccountSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdminAccounts.DisassociateAdminAccountError,
      },
      options,
    );
  }

  /**
   * Get Admin Account
   *
   * @remarks
   * Returns the Organizations account that is associated with Firewall Manager as the Firewall
   * Manager default administrator.
   *
   * @returns Success
   *
   * @throws {@link AdminAccounts.GetAdminAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAdminAccount(
    request: AdminAccounts.GetAdminAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdminAccounts.GetAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAdminAccountSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdminAccounts.GetAdminAccountError,
      },
      options,
    );
  }

  /**
   * List Admin Accounts For Organization
   *
   * @remarks
   * Returns a AdminAccounts object that lists the Firewall Manager administrators within the
   * organization that are onboarded to Firewall Manager by AssociateAdminAccount. This operation
   * can be called only from the organization's management account.
   *
   * @returns Success
   *
   * @throws {@link AdminAccounts.ListAdminAccountsForOrganizationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAdminAccountsForOrganization(
    request: AdminAccounts.ListAdminAccountsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdminAccounts.ListAdminAccountsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAdminAccountsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAdminAccountsForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdminAccounts.ListAdminAccountsForOrganizationError,
      },
      options,
    );
  }

  /**
   * Put Admin Account
   *
   * @remarks
   * Creates or updates an Firewall Manager administrator account. The account must be a member of
   * the organization that was onboarded to Firewall Manager by AssociateAdminAccount. Only the
   * organization's management account can create an Firewall Manager administrator account. When
   * you create an Firewall Manager administrator account, the service checks to see if the account
   * is already a delegated administrator within Organizations. If the account isn't a delegated
   * administrator, Firewall Manager calls Organizations to delegate the account within
   * Organizations. For more information about administrator accounts within Organizations, see
   * Managing the Amazon Web Services Accounts in Your Organization.
   *
   * @returns Success
   *
   * @throws {@link AdminAccounts.PutAdminAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAdminAccount(
    request: AdminAccounts.PutAdminAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdminAccounts.PutAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAdminAccountSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdminAccounts.PutAdminAccountError,
      },
      options,
    );
  }
}

export namespace AdminAccounts {
  export type AssociateAdminAccountRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class AssociateAdminAccountError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAdminAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateAdminAccountRequest = {
    xAmzTarget: XAmzTargetDisassociateAdminAccount;
  };

  export class DisassociateAdminAccountError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAdminAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAdminAccountRequest = {
    xAmzTarget: XAmzTargetGetAdminAccount;
  };

  export class GetAdminAccountError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAdminAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAdminAccountsForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetListAdminAccountsForOrganization;
  };

  export class ListAdminAccountsForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAdminAccountsForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAdminAccountRequestParams = {
    xAmzTarget: XAmzTargetPutAdminAccount;
  };

  export class PutAdminAccountError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAdminAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
