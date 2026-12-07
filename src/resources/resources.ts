import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetBatchDisassociateResourceSchema,
  type XAmzTargetBatchDisassociateResource,
} from "../models/xamz-target-batch-disassociate-resource.js";
import {
  xAmzTargetFirewallManagementServiceResourcesApiSchema,
  type XAmzTargetFirewallManagementServiceResourcesApi,
} from "../models/xamz-target-firewall-management-service-resources-api.js";
import {
  xAmzTargetListResourceSetsSchema,
  type XAmzTargetListResourceSets,
} from "../models/xamz-target-list-resource-sets.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutResourceSetSchema,
  type XAmzTargetPutResourceSet,
} from "../models/xamz-target-put-resource-set.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Resources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Associate Resource
   *
   * @remarks
   * Associate resources to a Firewall Manager resource set.
   *
   * @returns Success
   *
   * @throws {@link Resources.BatchAssociateResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateResource(
    request: Resources.BatchAssociateResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.BatchAssociateResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchAssociateResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceResourcesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.BatchAssociateResourceError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Resource
   *
   * @remarks
   * Disassociates resources from a Firewall Manager resource set.
   *
   * @returns Success
   *
   * @throws {@link Resources.BatchDisassociateResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateResource(
    request: Resources.BatchDisassociateResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.BatchDisassociateResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDisassociateResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDisassociateResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.BatchDisassociateResourceError,
      },
      options,
    );
  }

  /**
   * List Resource Sets
   *
   * @remarks
   * Returns an array of ResourceSetSummary objects.
   *
   * @returns Success
   *
   * @throws {@link Resources.ListResourceSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceSets(
    request: Resources.ListResourceSetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.ListResourceSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListResourceSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListResourceSetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.ListResourceSetsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Retrieves the list of tags for the specified Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Resources.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Resources.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Resource Set
   *
   * @remarks
   * Creates the resource set. An Firewall Manager resource set defines the resources to import into
   * an Firewall Manager policy from another Amazon Web Services service.
   *
   * @returns Success
   *
   * @throws {@link Resources.PutResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourceSet(
    request: Resources.PutResourceSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.PutResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourceSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourceSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.PutResourceSetError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds one or more tags to an Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Resources.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Resources.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from an Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Resources.UntagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Resources.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Resources.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Resources.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Resources {
  export type BatchAssociateResourceRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceResourcesApi;
  };

  export class BatchAssociateResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchDisassociateResourceRequestParams = {
    xAmzTarget: XAmzTargetBatchDisassociateResource;
  };

  export class BatchDisassociateResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceSetsRequestParams = {
    xAmzTarget: XAmzTargetListResourceSets;
  };

  export class ListResourceSetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceSetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutResourceSetRequestParams = {
    xAmzTarget: XAmzTargetPutResourceSet;
  };

  export class PutResourceSetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
