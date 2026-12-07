<!-- Generated file — do not edit; regenerated with the SDK. -->

# AdminAccounts — operations

Accessor: `client.adminAccounts` · Source: `src/resources/admin-accounts.ts` · 5 operations · Request and error types: namespace `AdminAccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAdminAccount

- **Signature**: `associateAdminAccount(request: AdminAccounts.AssociateAdminAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, AdminAccounts.AssociateAdminAccountError>`
- **Wire**: `POST /#AssociateAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AdminAccounts.AssociateAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdminAccounts.AssociateAdminAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### disassociateAdminAccount

- **Signature**: `disassociateAdminAccount(request: AdminAccounts.DisassociateAdminAccountRequest, options?: RequestOptions): ApiPromise<undefined, AdminAccounts.DisassociateAdminAccountError>`
- **Wire**: `POST /#DisassociateAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AdminAccounts.DisassociateAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdminAccounts.DisassociateAdminAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateAdminAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateAdminAccount` | `xAmzTargetDisassociateAdminAccountSchema` | `src/models/xamz-target-disassociate-admin-account.ts` |

### getAdminAccount

- **Signature**: `getAdminAccount(request: AdminAccounts.GetAdminAccountRequest, options?: RequestOptions): ApiPromise<undefined, AdminAccounts.GetAdminAccountError>`
- **Wire**: `POST /#GetAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AdminAccounts.GetAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdminAccounts.GetAdminAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAdminAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAdminAccount` | `xAmzTargetGetAdminAccountSchema` | `src/models/xamz-target-get-admin-account.ts` |

### listAdminAccountsForOrganization

- **Signature**: `listAdminAccountsForOrganization(request: AdminAccounts.ListAdminAccountsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AdminAccounts.ListAdminAccountsForOrganizationError>`
- **Wire**: `POST /#ListAdminAccountsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AdminAccounts.ListAdminAccountsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdminAccounts.ListAdminAccountsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAdminAccountsForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAdminAccountsForOrganization` | `xAmzTargetListAdminAccountsForOrganizationSchema` | `src/models/xamz-target-list-admin-accounts-for-organization.ts` |

### putAdminAccount

- **Signature**: `putAdminAccount(request: AdminAccounts.PutAdminAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, AdminAccounts.PutAdminAccountError>`
- **Wire**: `POST /#PutAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `AdminAccounts.PutAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdminAccounts.PutAdminAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAdminAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAdminAccount` | `xAmzTargetPutAdminAccountSchema` | `src/models/xamz-target-put-admin-account.ts` |

