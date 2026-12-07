<!-- Generated file — do not edit; regenerated with the SDK. -->

# AppsList — operations

Accessor: `client.appsList` · Source: `src/resources/apps-list.ts` · 4 operations · Request and error types: namespace `AppsList`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAppsList

- **Signature**: `deleteAppsList(request: AppsList.DeleteAppsListRequestParams, options?: RequestOptions): ApiPromise<undefined, AppsList.DeleteAppsListError>`
- **Wire**: `POST /#DeleteAppsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AppsList.DeleteAppsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppsList.DeleteAppsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceAppsListApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceAppsListApi` | `xAmzTargetFirewallManagementServiceAppsListApiSchema` | `src/models/xamz-target-firewall-management-service-apps-list-api.ts` |

### getAppsList

- **Signature**: `getAppsList(request: AppsList.GetAppsListRequestParams, options?: RequestOptions): ApiPromise<undefined, AppsList.GetAppsListError>`
- **Wire**: `POST /#GetAppsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AppsList.GetAppsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppsList.GetAppsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAppsList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAppsList` | `xAmzTargetGetAppsListSchema` | `src/models/xamz-target-get-apps-list.ts` |

### listAppsLists

- **Signature**: `listAppsLists(request: AppsList.ListAppsListsRequestParams, options?: RequestOptions): ApiPromise<undefined, AppsList.ListAppsListsError>`
- **Wire**: `POST /#ListAppsLists`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AppsList.ListAppsListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppsList.ListAppsListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAppsLists` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAppsLists` | `xAmzTargetListAppsListsSchema` | `src/models/xamz-target-list-apps-lists.ts` |

### putAppsList

- **Signature**: `putAppsList(request: AppsList.PutAppsListRequestParams, options?: RequestOptions): ApiPromise<undefined, AppsList.PutAppsListError>`
- **Wire**: `POST /#PutAppsList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AppsList.PutAppsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppsList.PutAppsListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAppsList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAppsList` | `xAmzTargetPutAppsListSchema` | `src/models/xamz-target-put-apps-list.ts` |

