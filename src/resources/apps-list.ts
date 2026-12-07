import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServiceAppsListApiSchema,
  type XAmzTargetFirewallManagementServiceAppsListApi,
} from "../models/xamz-target-firewall-management-service-apps-list-api.js";
import {
  xAmzTargetGetAppsListSchema,
  type XAmzTargetGetAppsList,
} from "../models/xamz-target-get-apps-list.js";
import {
  xAmzTargetListAppsListsSchema,
  type XAmzTargetListAppsLists,
} from "../models/xamz-target-list-apps-lists.js";
import {
  xAmzTargetPutAppsListSchema,
  type XAmzTargetPutAppsList,
} from "../models/xamz-target-put-apps-list.js";
import type { Servers } from "../servers.js";

export class AppsList {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Apps List
   *
   * @remarks
   * Permanently deletes an Firewall Manager applications list.
   *
   * @returns Success
   *
   * @throws {@link AppsList.DeleteAppsListError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAppsList(
    request: AppsList.DeleteAppsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AppsList.DeleteAppsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAppsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceAppsListApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AppsList.DeleteAppsListError,
      },
      options,
    );
  }

  /**
   * Get Apps List
   *
   * @remarks
   * Returns information about the specified Firewall Manager applications list.
   *
   * @returns Success
   *
   * @throws {@link AppsList.GetAppsListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAppsList(
    request: AppsList.GetAppsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AppsList.GetAppsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAppsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAppsListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AppsList.GetAppsListError,
      },
      options,
    );
  }

  /**
   * List Apps Lists
   *
   * @remarks
   * Returns an array of AppsListDataSummary objects.
   *
   * @returns Success
   *
   * @throws {@link AppsList.ListAppsListsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAppsLists(
    request: AppsList.ListAppsListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AppsList.ListAppsListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAppsLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAppsListsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AppsList.ListAppsListsError,
      },
      options,
    );
  }

  /**
   * Put Apps List
   *
   * @remarks
   * Creates an Firewall Manager applications list.
   *
   * @returns Success
   *
   * @throws {@link AppsList.PutAppsListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAppsList(
    request: AppsList.PutAppsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AppsList.PutAppsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAppsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAppsListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AppsList.PutAppsListError,
      },
      options,
    );
  }
}

export namespace AppsList {
  export type DeleteAppsListRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceAppsListApi;
  };

  export class DeleteAppsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAppsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAppsListRequestParams = {
    xAmzTarget: XAmzTargetGetAppsList;
  };

  export class GetAppsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAppsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAppsListsRequestParams = {
    xAmzTarget: XAmzTargetListAppsLists;
  };

  export class ListAppsListsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAppsListsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAppsListRequestParams = {
    xAmzTarget: XAmzTargetPutAppsList;
  };

  export class PutAppsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAppsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
