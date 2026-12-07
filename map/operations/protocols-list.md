<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProtocolsList — operations

Accessor: `client.protocolsList` · Source: `src/resources/protocols-list.ts` · 4 operations · Request and error types: namespace `ProtocolsList`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteProtocolsList

- **Signature**: `deleteProtocolsList(request: ProtocolsList.DeleteProtocolsListRequestParams, options?: RequestOptions): ApiPromise<undefined, ProtocolsList.DeleteProtocolsListError>`
- **Wire**: `POST /#DeleteProtocolsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `ProtocolsList.DeleteProtocolsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtocolsList.DeleteProtocolsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceProtocolsListApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceProtocolsListApi` | `xAmzTargetFirewallManagementServiceProtocolsListApiSchema` | `src/models/xamz-target-firewall-management-service-protocols-list-api.ts` |

### getProtocolsList

- **Signature**: `getProtocolsList(request: ProtocolsList.GetProtocolsListRequestParams, options?: RequestOptions): ApiPromise<undefined, ProtocolsList.GetProtocolsListError>`
- **Wire**: `POST /#GetProtocolsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `ProtocolsList.GetProtocolsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtocolsList.GetProtocolsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProtocolsList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProtocolsList` | `xAmzTargetGetProtocolsListSchema` | `src/models/xamz-target-get-protocols-list.ts` |

### listProtocolsLists

- **Signature**: `listProtocolsLists(request: ProtocolsList.ListProtocolsListsRequestParams, options?: RequestOptions): ApiPromise<undefined, ProtocolsList.ListProtocolsListsError>`
- **Wire**: `POST /#ListProtocolsLists`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `ProtocolsList.ListProtocolsListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtocolsList.ListProtocolsListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProtocolsLists` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProtocolsLists` | `xAmzTargetListProtocolsListsSchema` | `src/models/xamz-target-list-protocols-lists.ts` |

### putProtocolsList

- **Signature**: `putProtocolsList(request: ProtocolsList.PutProtocolsListRequestParams, options?: RequestOptions): ApiPromise<undefined, ProtocolsList.PutProtocolsListError>`
- **Wire**: `POST /#PutProtocolsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `ProtocolsList.PutProtocolsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtocolsList.PutProtocolsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutProtocolsList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutProtocolsList` | `xAmzTargetPutProtocolsListSchema` | `src/models/xamz-target-put-protocols-list.ts` |

