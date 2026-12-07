<!-- Generated file — do not edit; regenerated with the SDK. -->

# Compliance — operations

Accessor: `client.compliance` · Source: `src/resources/compliance.ts` · 1 operation · Request and error types: namespace `Compliance`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getComplianceDetail

- **Signature**: `getComplianceDetail(request: Compliance.GetComplianceDetailRequestParams, options?: RequestOptions): ApiPromise<undefined, Compliance.GetComplianceDetailError>`
- **Wire**: `POST /#GetComplianceDetail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `Compliance.GetComplianceDetailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.GetComplianceDetailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceComplianceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceComplianceApi` | `xAmzTargetFirewallManagementServiceComplianceApiSchema` | `src/models/xamz-target-firewall-management-service-compliance-api.ts` |

