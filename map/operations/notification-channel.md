<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotificationChannel — operations

Accessor: `client.notificationChannel` · Source: `src/resources/notification-channel.ts` · 3 operations · Request and error types: namespace `NotificationChannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-firewall-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteNotificationChannel

- **Signature**: `deleteNotificationChannel(request: NotificationChannel.DeleteNotificationChannelRequest, options?: RequestOptions): ApiPromise<undefined, NotificationChannel.DeleteNotificationChannelError>`
- **Wire**: `POST /#DeleteNotificationChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `NotificationChannel.DeleteNotificationChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationChannel.DeleteNotificationChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetFirewallManagementServiceNotificationChannelApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetFirewallManagementServiceNotificationChannelApi` | `xAmzTargetFirewallManagementServiceNotificationChannelApiSchema` | `src/models/xamz-target-firewall-management-service-notification-channel-api.ts` |

### getNotificationChannel

- **Signature**: `getNotificationChannel(request: NotificationChannel.GetNotificationChannelRequest, options?: RequestOptions): ApiPromise<undefined, NotificationChannel.GetNotificationChannelError>`
- **Wire**: `POST /#GetNotificationChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `NotificationChannel.GetNotificationChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationChannel.GetNotificationChannelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetNotificationChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetNotificationChannel` | `xAmzTargetGetNotificationChannelSchema` | `src/models/xamz-target-get-notification-channel.ts` |

### putNotificationChannel

- **Signature**: `putNotificationChannel(request: NotificationChannel.PutNotificationChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, NotificationChannel.PutNotificationChannelError>`
- **Wire**: `POST /#PutNotificationChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonFirewallManagerError` with `kind: "api"`, an instance of `NotificationChannel.PutNotificationChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationChannel.PutNotificationChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutNotificationChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutNotificationChannel` | `xAmzTargetPutNotificationChannelSchema` | `src/models/xamz-target-put-notification-channel.ts` |

