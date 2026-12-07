<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 13 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateThirdPartyFirewall

- **Signature**: `associateThirdPartyFirewall(request: Operations.AssociateThirdPartyFirewallRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateThirdPartyFirewallError>`
- **Wire**: `POST /#AssociateThirdPartyFirewall`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.AssociateThirdPartyFirewallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateThirdPartyFirewallRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceOperationsApi` | `xAmzTargetFirewallManagementServiceOperationsApiSchema` | `src/models/xamz-target-firewall-management-service-operations-api.ts` |

### deleteResourceSet

- **Signature**: `deleteResourceSet(request: Operations.DeleteResourceSetRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteResourceSetError>`
- **Wire**: `POST /#DeleteResourceSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.DeleteResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteResourceSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourceSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourceSet` | `xAmzTargetDeleteResourceSetSchema` | `src/models/xamz-target-delete-resource-set.ts` |

### disassociateThirdPartyFirewall

- **Signature**: `disassociateThirdPartyFirewall(request: Operations.DisassociateThirdPartyFirewallRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateThirdPartyFirewallError>`
- **Wire**: `POST /#DisassociateThirdPartyFirewall`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.DisassociateThirdPartyFirewallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateThirdPartyFirewallRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateThirdPartyFirewall` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateThirdPartyFirewall` | `xAmzTargetDisassociateThirdPartyFirewallSchema` | `src/models/xamz-target-disassociate-third-party-firewall.ts` |

### getAdminScope

- **Signature**: `getAdminScope(request: Operations.GetAdminScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAdminScopeError>`
- **Wire**: `POST /#GetAdminScope`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.GetAdminScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAdminScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAdminScope` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAdminScope` | `xAmzTargetGetAdminScopeSchema` | `src/models/xamz-target-get-admin-scope.ts` |

### getProtectionStatus

- **Signature**: `getProtectionStatus(request: Operations.GetProtectionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetProtectionStatusError>`
- **Wire**: `POST /#GetProtectionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.GetProtectionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProtectionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProtectionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProtectionStatus` | `xAmzTargetGetProtectionStatusSchema` | `src/models/xamz-target-get-protection-status.ts` |

### getResourceSet

- **Signature**: `getResourceSet(request: Operations.GetResourceSetRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetResourceSetError>`
- **Wire**: `POST /#GetResourceSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.GetResourceSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourceSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourceSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourceSet` | `xAmzTargetGetResourceSetSchema` | `src/models/xamz-target-get-resource-set.ts` |

### getThirdPartyFirewallAssociationStatus

- **Signature**: `getThirdPartyFirewallAssociationStatus(request: Operations.GetThirdPartyFirewallAssociationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetThirdPartyFirewallAssociationStatusError>`
- **Wire**: `POST /#GetThirdPartyFirewallAssociationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.GetThirdPartyFirewallAssociationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetThirdPartyFirewallAssociationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetThirdPartyFirewallAssociationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetThirdPartyFirewallAssociationStatus` | `xAmzTargetGetThirdPartyFirewallAssociationStatusSchema` | `src/models/xamz-target-get-third-party-firewall-association-status.ts` |

### getViolationDetails

- **Signature**: `getViolationDetails(request: Operations.GetViolationDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetViolationDetailsError>`
- **Wire**: `POST /#GetViolationDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.GetViolationDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetViolationDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetViolationDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetViolationDetails` | `xAmzTargetGetViolationDetailsSchema` | `src/models/xamz-target-get-violation-details.ts` |

### listAdminsManagingAccount

- **Signature**: `listAdminsManagingAccount(request: Operations.ListAdminsManagingAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAdminsManagingAccountError>`
- **Wire**: `POST /#ListAdminsManagingAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.ListAdminsManagingAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAdminsManagingAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAdminsManagingAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAdminsManagingAccount` | `xAmzTargetListAdminsManagingAccountSchema` | `src/models/xamz-target-list-admins-managing-account.ts` |

### listComplianceStatus

- **Signature**: `listComplianceStatus(request: Operations.ListComplianceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListComplianceStatusError>`
- **Wire**: `POST /#ListComplianceStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.ListComplianceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListComplianceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListComplianceStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListComplianceStatus` | `xAmzTargetListComplianceStatusSchema` | `src/models/xamz-target-list-compliance-status.ts` |

### listDiscoveredResources

- **Signature**: `listDiscoveredResources(request: Operations.ListDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListDiscoveredResourcesError>`
- **Wire**: `POST /#ListDiscoveredResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.ListDiscoveredResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDiscoveredResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDiscoveredResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDiscoveredResources` | `xAmzTargetListDiscoveredResourcesSchema` | `src/models/xamz-target-list-discovered-resources.ts` |

### listResourceSetResources

- **Signature**: `listResourceSetResources(request: Operations.ListResourceSetResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListResourceSetResourcesError>`
- **Wire**: `POST /#ListResourceSetResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.ListResourceSetResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourceSetResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResourceSetResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResourceSetResources` | `xAmzTargetListResourceSetResourcesSchema` | `src/models/xamz-target-list-resource-set-resources.ts` |

### listThirdPartyFirewallFirewallPolicies

- **Signature**: `listThirdPartyFirewallFirewallPolicies(request: Operations.ListThirdPartyFirewallFirewallPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListThirdPartyFirewallFirewallPoliciesError>`
- **Wire**: `POST /#ListThirdPartyFirewallFirewallPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Operations.ListThirdPartyFirewallFirewallPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListThirdPartyFirewallFirewallPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListThirdPartyFirewallFirewallPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListThirdPartyFirewallFirewallPolicies` | `xAmzTargetListThirdPartyFirewallFirewallPoliciesSchema` | `src/models/xamz-target-list-third-party-firewall-firewall-policies.ts` |

