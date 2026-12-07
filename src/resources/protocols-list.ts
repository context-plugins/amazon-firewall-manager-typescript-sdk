import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServiceProtocolsListApiSchema,
  type XAmzTargetFirewallManagementServiceProtocolsListApi,
} from "../models/xamz-target-firewall-management-service-protocols-list-api.js";
import {
  xAmzTargetGetProtocolsListSchema,
  type XAmzTargetGetProtocolsList,
} from "../models/xamz-target-get-protocols-list.js";
import {
  xAmzTargetListProtocolsListsSchema,
  type XAmzTargetListProtocolsLists,
} from "../models/xamz-target-list-protocols-lists.js";
import {
  xAmzTargetPutProtocolsListSchema,
  type XAmzTargetPutProtocolsList,
} from "../models/xamz-target-put-protocols-list.js";
import type { Servers } from "../servers.js";

export class ProtocolsList {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Protocols List
   *
   * @remarks
   * Permanently deletes an Firewall Manager protocols list.
   *
   * @returns Success
   *
   * @throws {@link ProtocolsList.DeleteProtocolsListError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProtocolsList(
    request: ProtocolsList.DeleteProtocolsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProtocolsList.DeleteProtocolsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteProtocolsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceProtocolsListApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProtocolsList.DeleteProtocolsListError,
      },
      options,
    );
  }

  /**
   * Get Protocols List
   *
   * @remarks
   * Returns information about the specified Firewall Manager protocols list.
   *
   * @returns Success
   *
   * @throws {@link ProtocolsList.GetProtocolsListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProtocolsList(
    request: ProtocolsList.GetProtocolsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProtocolsList.GetProtocolsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetProtocolsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProtocolsListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProtocolsList.GetProtocolsListError,
      },
      options,
    );
  }

  /**
   * List Protocols Lists
   *
   * @remarks
   * Returns an array of ProtocolsListDataSummary objects.
   *
   * @returns Success
   *
   * @throws {@link ProtocolsList.ListProtocolsListsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProtocolsLists(
    request: ProtocolsList.ListProtocolsListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProtocolsList.ListProtocolsListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListProtocolsLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProtocolsListsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProtocolsList.ListProtocolsListsError,
      },
      options,
    );
  }

  /**
   * Put Protocols List
   *
   * @remarks
   * Creates an Firewall Manager protocols list.
   *
   * @returns Success
   *
   * @throws {@link ProtocolsList.PutProtocolsListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putProtocolsList(
    request: ProtocolsList.PutProtocolsListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProtocolsList.PutProtocolsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutProtocolsList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutProtocolsListSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProtocolsList.PutProtocolsListError,
      },
      options,
    );
  }
}

export namespace ProtocolsList {
  export type DeleteProtocolsListRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceProtocolsListApi;
  };

  export class DeleteProtocolsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProtocolsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetProtocolsListRequestParams = {
    xAmzTarget: XAmzTargetGetProtocolsList;
  };

  export class GetProtocolsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetProtocolsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProtocolsListsRequestParams = {
    xAmzTarget: XAmzTargetListProtocolsLists;
  };

  export class ListProtocolsListsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListProtocolsListsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutProtocolsListRequestParams = {
    xAmzTarget: XAmzTargetPutProtocolsList;
  };

  export class PutProtocolsListError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutProtocolsListError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
