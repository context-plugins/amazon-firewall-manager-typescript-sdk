<!-- Generated file — do not edit; regenerated with the SDK. -->

# MemberAccounts — operations

Accessor: `client.memberAccounts` · Source: `src/resources/member-accounts.ts` · 1 operation · Request and error types: namespace `MemberAccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listMemberAccounts

- **Signature**: `listMemberAccounts(request: MemberAccounts.ListMemberAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, MemberAccounts.ListMemberAccountsError>`
- **Wire**: `POST /#ListMemberAccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `MemberAccounts.ListMemberAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MemberAccounts.ListMemberAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceMemberAccountsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceMemberAccountsApi` | `xAmzTargetFirewallManagementServiceMemberAccountsApiSchema` | `src/models/xamz-target-firewall-management-service-member-accounts-api.ts` |

