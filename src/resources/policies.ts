import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServicePoliciesApiSchema,
  type XAmzTargetFirewallManagementServicePoliciesApi,
} from "../models/xamz-target-firewall-management-service-policies-api.js";
import { xAmzTargetGetPolicySchema, type XAmzTargetGetPolicy } from "../models/xamz-target-get-policy.js";
import {
  xAmzTargetListPoliciesSchema,
  type XAmzTargetListPolicies,
} from "../models/xamz-target-list-policies.js";
import { xAmzTargetPutPolicySchema, type XAmzTargetPutPolicy } from "../models/xamz-target-put-policy.js";
import type { Servers } from "../servers.js";

export class Policies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Policy
   *
   * @remarks
   * Permanently deletes an Firewall Manager policy.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePolicy(
    request: Policies.DeletePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServicePoliciesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.DeletePolicyError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Returns information about the specified Firewall Manager policy.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * List Policies
   *
   * @remarks
   * Returns an array of PolicySummary objects.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPolicies(
    request: Policies.ListPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.ListPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.ListPoliciesError,
      },
      options,
    );
  }

  /**
   * Put Policy
   *
   * @remarks
   * Creates an Firewall Manager policy. A Firewall Manager policy is specific to the individual
   * policy type. If you want to enforce multiple policy types across accounts, you can create
   * multiple policies. You can create more than one policy for each type. If you add a new account
   * to an organization that you created with Organizations, Firewall Manager automatically applies
   * the policy to the resources in that account that are within scope of the policy. Firewall
   * Manager provides the following types of policies: WAF policy - This policy applies WAF web ACL
   * protections to specified accounts and resources. Shield Advanced policy - This policy applies
   * Shield Advanced protection to specified accounts and resources. Security Groups policy - This
   * type of policy gives you control over security groups that are in use throughout your
   * organization in Organizations and lets you enforce a baseline set of rules across your
   * organization. Network ACL policy - This type of policy gives you control over the network ACLs
   * that are in use throughout your organization in Organizations and lets you enforce a baseline
   * set of first and last network ACL rules across your organization. Network Firewall policy - T
   *
   * @returns Success
   *
   * @throws {@link Policies.PutPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPolicy(
    request: Policies.PutPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.PutPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.PutPolicyError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type DeletePolicyRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServicePoliciesApi;
  };

  export class DeletePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetPolicy;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListPolicies;
  };

  export class ListPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutPolicy;
  };

  export class PutPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
