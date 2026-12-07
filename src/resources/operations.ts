import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteResourceSetSchema,
  type XAmzTargetDeleteResourceSet,
} from "../models/xamz-target-delete-resource-set.js";
import {
  xAmzTargetDisassociateThirdPartyFirewallSchema,
  type XAmzTargetDisassociateThirdPartyFirewall,
} from "../models/xamz-target-disassociate-third-party-firewall.js";
import {
  xAmzTargetFirewallManagementServiceOperationsApiSchema,
  type XAmzTargetFirewallManagementServiceOperationsApi,
} from "../models/xamz-target-firewall-management-service-operations-api.js";
import {
  xAmzTargetGetAdminScopeSchema,
  type XAmzTargetGetAdminScope,
} from "../models/xamz-target-get-admin-scope.js";
import {
  xAmzTargetGetProtectionStatusSchema,
  type XAmzTargetGetProtectionStatus,
} from "../models/xamz-target-get-protection-status.js";
import {
  xAmzTargetGetResourceSetSchema,
  type XAmzTargetGetResourceSet,
} from "../models/xamz-target-get-resource-set.js";
import {
  xAmzTargetGetThirdPartyFirewallAssociationStatusSchema,
  type XAmzTargetGetThirdPartyFirewallAssociationStatus,
} from "../models/xamz-target-get-third-party-firewall-association-status.js";
import {
  xAmzTargetGetViolationDetailsSchema,
  type XAmzTargetGetViolationDetails,
} from "../models/xamz-target-get-violation-details.js";
import {
  xAmzTargetListAdminsManagingAccountSchema,
  type XAmzTargetListAdminsManagingAccount,
} from "../models/xamz-target-list-admins-managing-account.js";
import {
  xAmzTargetListComplianceStatusSchema,
  type XAmzTargetListComplianceStatus,
} from "../models/xamz-target-list-compliance-status.js";
import {
  xAmzTargetListDiscoveredResourcesSchema,
  type XAmzTargetListDiscoveredResources,
} from "../models/xamz-target-list-discovered-resources.js";
import {
  xAmzTargetListResourceSetResourcesSchema,
  type XAmzTargetListResourceSetResources,
} from "../models/xamz-target-list-resource-set-resources.js";
import {
  xAmzTargetListThirdPartyFirewallFirewallPoliciesSchema,
  type XAmzTargetListThirdPartyFirewallFirewallPolicies,
} from "../models/xamz-target-list-third-party-firewall-firewall-policies.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Third Party Firewall
   *
   * @remarks
   * Sets the Firewall Manager policy administrator as a tenant administrator of a third-party
   * firewall service. A tenant is an instance of the third-party firewall service that's associated
   * with your Amazon Web Services customer account.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateThirdPartyFirewallError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateThirdPartyFirewall(
    request: Operations.AssociateThirdPartyFirewallRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociateThirdPartyFirewallError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateThirdPartyFirewall"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociateThirdPartyFirewallError,
      },
      options,
    );
  }

  /**
   * Delete Resource Set
   *
   * @remarks
   * Deletes the specified ResourceSet.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourceSet(
    request: Operations.DeleteResourceSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourceSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteResourceSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteResourceSetError,
      },
      options,
    );
  }

  /**
   * Disassociate Third Party Firewall
   *
   * @remarks
   * Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When
   * you call DisassociateThirdPartyFirewall, the third-party firewall vendor deletes all of the
   * firewalls that are associated with the account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateThirdPartyFirewallError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateThirdPartyFirewall(
    request: Operations.DisassociateThirdPartyFirewallRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociateThirdPartyFirewallError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateThirdPartyFirewall"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateThirdPartyFirewallSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociateThirdPartyFirewallError,
      },
      options,
    );
  }

  /**
   * Get Admin Scope
   *
   * @remarks
   * Returns information about the specified account's administrative scope. The administrative
   * scope defines the resources that an Firewall Manager administrator can manage.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAdminScopeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAdminScope(
    request: Operations.GetAdminScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAdminScopeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAdminScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAdminScopeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAdminScopeError,
      },
      options,
    );
  }

  /**
   * Get Protection Status
   *
   * @remarks
   * If you created a Shield Advanced policy, returns policy-level attack summary information in the
   * event of a potential DDoS attack. Other policy types are currently unsupported.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProtectionStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProtectionStatus(
    request: Operations.GetProtectionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetProtectionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetProtectionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProtectionStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetProtectionStatusError,
      },
      options,
    );
  }

  /**
   * Get Resource Set
   *
   * @remarks
   * Gets information about a specific resource set.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourceSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourceSet(
    request: Operations.GetResourceSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetResourceSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourceSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourceSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetResourceSetError,
      },
      options,
    );
  }

  /**
   * Get Third Party Firewall Association Status
   *
   * @remarks
   * The onboarding status of a Firewall Manager admin account to third-party firewall vendor
   * tenant.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetThirdPartyFirewallAssociationStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThirdPartyFirewallAssociationStatus(
    request: Operations.GetThirdPartyFirewallAssociationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetThirdPartyFirewallAssociationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetThirdPartyFirewallAssociationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetThirdPartyFirewallAssociationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetThirdPartyFirewallAssociationStatusError,
      },
      options,
    );
  }

  /**
   * Get Violation Details
   *
   * @remarks
   * Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon
   * Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetViolationDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getViolationDetails(
    request: Operations.GetViolationDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetViolationDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetViolationDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetViolationDetailsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetViolationDetailsError,
      },
      options,
    );
  }

  /**
   * List Admins Managing Account
   *
   * @remarks
   * Lists the accounts that are managing the specified Organizations member account. This is useful
   * for any member account so that they can view the accounts who are managing their account. This
   * operation only returns the managing administrators that have the requested account within their
   * AdminScope.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAdminsManagingAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAdminsManagingAccount(
    request: Operations.ListAdminsManagingAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAdminsManagingAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAdminsManagingAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAdminsManagingAccountSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAdminsManagingAccountError,
      },
      options,
    );
  }

  /**
   * List Compliance Status
   *
   * @remarks
   * Returns an array of PolicyComplianceStatus objects. Use PolicyComplianceStatus to get a summary
   * of which member accounts are protected by the specified policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListComplianceStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComplianceStatus(
    request: Operations.ListComplianceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListComplianceStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListComplianceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListComplianceStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListComplianceStatusError,
      },
      options,
    );
  }

  /**
   * List Discovered Resources
   *
   * @remarks
   * Returns an array of resources in the organization's accounts that are available to be
   * associated with a resource set.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDiscoveredResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDiscoveredResources(
    request: Operations.ListDiscoveredResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListDiscoveredResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDiscoveredResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDiscoveredResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListDiscoveredResourcesError,
      },
      options,
    );
  }

  /**
   * List Resource Set Resources
   *
   * @remarks
   * Returns an array of resources that are currently associated to a resource set.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourceSetResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceSetResources(
    request: Operations.ListResourceSetResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListResourceSetResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListResourceSetResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListResourceSetResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListResourceSetResourcesError,
      },
      options,
    );
  }

  /**
   * List Third Party Firewall Firewall Policies
   *
   * @remarks
   * Retrieves a list of all of the third-party firewall policies that are associated with the
   * third-party firewall administrator's account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListThirdPartyFirewallFirewallPoliciesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThirdPartyFirewallFirewallPolicies(
    request: Operations.ListThirdPartyFirewallFirewallPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListThirdPartyFirewallFirewallPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListThirdPartyFirewallFirewallPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListThirdPartyFirewallFirewallPoliciesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListThirdPartyFirewallFirewallPoliciesError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateThirdPartyFirewallRequestParams = {
    xAmzTarget: XAmzTargetFirewallManagementServiceOperationsApi;
  };

  export class AssociateThirdPartyFirewallError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateThirdPartyFirewallError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourceSetRequestParams = {
    xAmzTarget: XAmzTargetDeleteResourceSet;
  };

  export class DeleteResourceSetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateThirdPartyFirewallRequestParams = {
    xAmzTarget: XAmzTargetDisassociateThirdPartyFirewall;
  };

  export class DisassociateThirdPartyFirewallError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateThirdPartyFirewallError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAdminScopeRequestParams = {
    xAmzTarget: XAmzTargetGetAdminScope;
  };

  export class GetAdminScopeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAdminScopeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetProtectionStatusRequestParams = {
    xAmzTarget: XAmzTargetGetProtectionStatus;
  };

  export class GetProtectionStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetProtectionStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceSetRequestParams = {
    xAmzTarget: XAmzTargetGetResourceSet;
  };

  export class GetResourceSetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetThirdPartyFirewallAssociationStatusRequestParams = {
    xAmzTarget: XAmzTargetGetThirdPartyFirewallAssociationStatus;
  };

  export class GetThirdPartyFirewallAssociationStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetThirdPartyFirewallAssociationStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetViolationDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetViolationDetails;
  };

  export class GetViolationDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetViolationDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAdminsManagingAccountRequestParams = {
    xAmzTarget: XAmzTargetListAdminsManagingAccount;
  };

  export class ListAdminsManagingAccountError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAdminsManagingAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListComplianceStatusRequestParams = {
    xAmzTarget: XAmzTargetListComplianceStatus;
  };

  export class ListComplianceStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListComplianceStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDiscoveredResourcesRequestParams = {
    xAmzTarget: XAmzTargetListDiscoveredResources;
  };

  export class ListDiscoveredResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDiscoveredResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceSetResourcesRequestParams = {
    xAmzTarget: XAmzTargetListResourceSetResources;
  };

  export class ListResourceSetResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceSetResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListThirdPartyFirewallFirewallPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListThirdPartyFirewallFirewallPolicies;
  };

  export class ListThirdPartyFirewallFirewallPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListThirdPartyFirewallFirewallPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
