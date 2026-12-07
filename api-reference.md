# Reference

> Source: [AmazonFirewallManagerClient](src/client.ts)

## AdminAccounts

> Source: [AdminAccounts](src/resources/admin-accounts.ts)

<details>
<summary><code>associateAdminAccount(request: AdminAccounts.AssociateAdminAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdminAccounts.AssociateAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect. For information about working with Firewall Manager administrator accounts, see Managing Firewall Manager administrators in the Firewall Manager Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adminAccounts.associateAdminAccount({
    xAmzTarget: XAmzTarget.Awsfms20180101AssociateAdminAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdminAccounts.AssociateAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adminAccounts
  .associateAdminAccount({ xAmzTarget: XAmzTarget.Awsfms20180101AssociateAdminAccount })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adminAccounts.associateAdminAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdminAccounts.AssociateAdminAccountError](src/resources/admin-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adminAccounts.associateAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdminAccounts.AssociateAdminAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAdminAccount(request: AdminAccounts.DisassociateAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;undefined, AdminAccounts.DisassociateAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a PutAdminAccount request. To set an account as a default administrator account, you must submit an AssociateAdminAccount request. Disassociation of the default administrator account follows the first in, last out principle. If you are the default administrator, all Firewall Manager administrators within the organization must first disassociate their accounts before you can disassociate your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adminAccounts.disassociateAdminAccount({
    xAmzTarget: XAmzTargetDisassociateAdminAccount.Awsfms20180101DisassociateAdminAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdminAccounts.DisassociateAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adminAccounts
  .disassociateAdminAccount({
    xAmzTarget: XAmzTargetDisassociateAdminAccount.Awsfms20180101DisassociateAdminAccount,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateAdminAccount](src/models/xamz-target-disassociate-admin-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adminAccounts.disassociateAdminAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdminAccounts.DisassociateAdminAccountError](src/resources/admin-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adminAccounts.disassociateAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdminAccounts.DisassociateAdminAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdminAccount(request: AdminAccounts.GetAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;undefined, AdminAccounts.GetAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adminAccounts.getAdminAccount({
    xAmzTarget: XAmzTargetGetAdminAccount.Awsfms20180101GetAdminAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdminAccounts.GetAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adminAccounts
  .getAdminAccount({ xAmzTarget: XAmzTargetGetAdminAccount.Awsfms20180101GetAdminAccount })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAdminAccount](src/models/xamz-target-get-admin-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adminAccounts.getAdminAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdminAccounts.GetAdminAccountError](src/resources/admin-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adminAccounts.getAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdminAccounts.GetAdminAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAdminAccountsForOrganization(request: AdminAccounts.ListAdminAccountsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdminAccounts.ListAdminAccountsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a AdminAccounts object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by AssociateAdminAccount. This operation can be called only from the organization's management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adminAccounts.listAdminAccountsForOrganization({
    xAmzTarget: XAmzTargetListAdminAccountsForOrganization.Awsfms20180101ListAdminAccountsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdminAccounts.ListAdminAccountsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adminAccounts
  .listAdminAccountsForOrganization({
    xAmzTarget: XAmzTargetListAdminAccountsForOrganization.Awsfms20180101ListAdminAccountsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAdminAccountsForOrganization](src/models/xamz-target-list-admin-accounts-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adminAccounts.listAdminAccountsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdminAccounts.ListAdminAccountsForOrganizationError](src/resources/admin-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adminAccounts.listAdminAccountsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdminAccounts.ListAdminAccountsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAdminAccount(request: AdminAccounts.PutAdminAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdminAccounts.PutAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by AssociateAdminAccount. Only the organization's management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn't a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see Managing the Amazon Web Services Accounts in Your Organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adminAccounts.putAdminAccount({
    xAmzTarget: XAmzTargetPutAdminAccount.Awsfms20180101PutAdminAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdminAccounts.PutAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adminAccounts
  .putAdminAccount({ xAmzTarget: XAmzTargetPutAdminAccount.Awsfms20180101PutAdminAccount })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAdminAccount](src/models/xamz-target-put-admin-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adminAccounts.putAdminAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdminAccounts.PutAdminAccountError](src/resources/admin-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adminAccounts.putAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdminAccounts.PutAdminAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AppsList

> Source: [AppsList](src/resources/apps-list.ts)

<details>
<summary><code>deleteAppsList(request: AppsList.DeleteAppsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AppsList.DeleteAppsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes an Firewall Manager applications list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.appsList.deleteAppsList({
    xAmzTarget: XAmzTargetFirewallManagementServiceAppsListApi.Awsfms20180101DeleteAppsList,
  });
} catch (err) {
  // TODO: Handle 'err' of type AppsList.DeleteAppsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appsList
  .deleteAppsList({ xAmzTarget: XAmzTargetFirewallManagementServiceAppsListApi.Awsfms20180101DeleteAppsList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceAppsListApi](src/models/xamz-target-firewall-management-service-apps-list-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appsList.deleteAppsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AppsList.DeleteAppsListError](src/resources/apps-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appsList.deleteAppsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AppsList.DeleteAppsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAppsList(request: AppsList.GetAppsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AppsList.GetAppsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified Firewall Manager applications list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.appsList.getAppsList({ xAmzTarget: XAmzTargetGetAppsList.Awsfms20180101GetAppsList });
} catch (err) {
  // TODO: Handle 'err' of type AppsList.GetAppsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appsList
  .getAppsList({ xAmzTarget: XAmzTargetGetAppsList.Awsfms20180101GetAppsList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAppsList](src/models/xamz-target-get-apps-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appsList.getAppsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AppsList.GetAppsListError](src/resources/apps-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appsList.getAppsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AppsList.GetAppsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAppsLists(request: AppsList.ListAppsListsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AppsList.ListAppsListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of AppsListDataSummary objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.appsList.listAppsLists({ xAmzTarget: XAmzTargetListAppsLists.Awsfms20180101ListAppsLists });
} catch (err) {
  // TODO: Handle 'err' of type AppsList.ListAppsListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appsList
  .listAppsLists({ xAmzTarget: XAmzTargetListAppsLists.Awsfms20180101ListAppsLists })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAppsLists](src/models/xamz-target-list-apps-lists.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appsList.listAppsLists(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AppsList.ListAppsListsError](src/resources/apps-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appsList.listAppsLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AppsList.ListAppsListsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAppsList(request: AppsList.PutAppsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AppsList.PutAppsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Firewall Manager applications list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.appsList.putAppsList({ xAmzTarget: XAmzTargetPutAppsList.Awsfms20180101PutAppsList });
} catch (err) {
  // TODO: Handle 'err' of type AppsList.PutAppsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appsList
  .putAppsList({ xAmzTarget: XAmzTargetPutAppsList.Awsfms20180101PutAppsList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAppsList](src/models/xamz-target-put-apps-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appsList.putAppsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AppsList.PutAppsListError](src/resources/apps-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appsList.putAppsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AppsList.PutAppsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Compliance

> Source: [Compliance](src/resources/compliance.ts)

<details>
<summary><code>getComplianceDetail(request: Compliance.GetComplianceDetailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Compliance.GetComplianceDetailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. The reasons for resources being considered compliant depend on the Firewall Manager policy type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.compliance.getComplianceDetail({
    xAmzTarget: XAmzTargetFirewallManagementServiceComplianceApi.Awsfms20180101GetComplianceDetail,
  });
} catch (err) {
  // TODO: Handle 'err' of type Compliance.GetComplianceDetailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance
  .getComplianceDetail({
    xAmzTarget: XAmzTargetFirewallManagementServiceComplianceApi.Awsfms20180101GetComplianceDetail,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceComplianceApi](src/models/xamz-target-firewall-management-service-compliance-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.getComplianceDetail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Compliance.GetComplianceDetailError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.getComplianceDetail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Compliance.GetComplianceDetailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MemberAccounts

> Source: [MemberAccounts](src/resources/member-accounts.ts)

<details>
<summary><code>listMemberAccounts(request: MemberAccounts.ListMemberAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MemberAccounts.ListMemberAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a MemberAccounts object that lists the member accounts in the administrator's Amazon Web Services organization. Either an Firewall Manager administrator or the organization's management account can make this request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.memberAccounts.listMemberAccounts({
    xAmzTarget: XAmzTargetFirewallManagementServiceMemberAccountsApi.Awsfms20180101ListMemberAccounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type MemberAccounts.ListMemberAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberAccounts
  .listMemberAccounts({
    xAmzTarget: XAmzTargetFirewallManagementServiceMemberAccountsApi.Awsfms20180101ListMemberAccounts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceMemberAccountsApi](src/models/xamz-target-firewall-management-service-member-accounts-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberAccounts.listMemberAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MemberAccounts.ListMemberAccountsError](src/resources/member-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberAccounts.listMemberAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MemberAccounts.ListMemberAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NotificationChannel

> Source: [NotificationChannel](src/resources/notification-channel.ts)

<details>
<summary><code>deleteNotificationChannel(request: NotificationChannel.DeleteNotificationChannelRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotificationChannel.DeleteNotificationChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationChannel.deleteNotificationChannel({
    xAmzTarget:
      XAmzTargetFirewallManagementServiceNotificationChannelApi.Awsfms20180101DeleteNotificationChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotificationChannel.DeleteNotificationChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationChannel
  .deleteNotificationChannel({
    xAmzTarget:
      XAmzTargetFirewallManagementServiceNotificationChannelApi.Awsfms20180101DeleteNotificationChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceNotificationChannelApi](src/models/xamz-target-firewall-management-service-notification-channel-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationChannel.deleteNotificationChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationChannel.DeleteNotificationChannelError](src/resources/notification-channel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationChannel.deleteNotificationChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationChannel.DeleteNotificationChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNotificationChannel(request: NotificationChannel.GetNotificationChannelRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotificationChannel.GetNotificationChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationChannel.getNotificationChannel({
    xAmzTarget: XAmzTargetGetNotificationChannel.Awsfms20180101GetNotificationChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotificationChannel.GetNotificationChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationChannel
  .getNotificationChannel({
    xAmzTarget: XAmzTargetGetNotificationChannel.Awsfms20180101GetNotificationChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetNotificationChannel](src/models/xamz-target-get-notification-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationChannel.getNotificationChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationChannel.GetNotificationChannelError](src/resources/notification-channel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationChannel.getNotificationChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationChannel.GetNotificationChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putNotificationChannel(request: NotificationChannel.PutNotificationChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, NotificationChannel.PutNotificationChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs. To perform this action outside of the console, you must first configure the SNS topic's access policy to allow the SnsRoleName to publish SNS logs. If the SnsRoleName provided is a role other than the AWSServiceRoleForFMS service-linked role, this role must have a trust relationship configured to allow the Firewall Manager service principal fms.amazonaws.com to assume this role. For information about configuring an SNS access policy, see Service roles for Firewall Manager in the Firewall Manager Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationChannel.putNotificationChannel({
    xAmzTarget: XAmzTargetPutNotificationChannel.Awsfms20180101PutNotificationChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotificationChannel.PutNotificationChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationChannel
  .putNotificationChannel({
    xAmzTarget: XAmzTargetPutNotificationChannel.Awsfms20180101PutNotificationChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutNotificationChannel](src/models/xamz-target-put-notification-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationChannel.putNotificationChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationChannel.PutNotificationChannelError](src/resources/notification-channel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationChannel.putNotificationChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationChannel.PutNotificationChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateThirdPartyFirewall(request: Operations.AssociateThirdPartyFirewallRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociateThirdPartyFirewallError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associateThirdPartyFirewall({
    xAmzTarget: XAmzTargetFirewallManagementServiceOperationsApi.Awsfms20180101AssociateThirdPartyFirewall,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateThirdPartyFirewallError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateThirdPartyFirewall({
    xAmzTarget: XAmzTargetFirewallManagementServiceOperationsApi.Awsfms20180101AssociateThirdPartyFirewall,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceOperationsApi](src/models/xamz-target-firewall-management-service-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateThirdPartyFirewall(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociateThirdPartyFirewallError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateThirdPartyFirewall(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociateThirdPartyFirewallError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourceSet(request: Operations.DeleteResourceSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified ResourceSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteResourceSet({
    xAmzTarget: XAmzTargetDeleteResourceSet.Awsfms20180101DeleteResourceSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteResourceSet({ xAmzTarget: XAmzTargetDeleteResourceSet.Awsfms20180101DeleteResourceSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteResourceSet](src/models/xamz-target-delete-resource-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteResourceSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteResourceSetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteResourceSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateThirdPartyFirewall(request: Operations.DisassociateThirdPartyFirewallRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociateThirdPartyFirewallError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call DisassociateThirdPartyFirewall, the third-party firewall vendor deletes all of the firewalls that are associated with the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociateThirdPartyFirewall({
    xAmzTarget: XAmzTargetDisassociateThirdPartyFirewall.Awsfms20180101DisassociateThirdPartyFirewall,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateThirdPartyFirewallError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateThirdPartyFirewall({
    xAmzTarget: XAmzTargetDisassociateThirdPartyFirewall.Awsfms20180101DisassociateThirdPartyFirewall,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateThirdPartyFirewall](src/models/xamz-target-disassociate-third-party-firewall.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateThirdPartyFirewall(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociateThirdPartyFirewallError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateThirdPartyFirewall(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociateThirdPartyFirewallError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdminScope(request: Operations.GetAdminScopeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAdminScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified account's administrative scope. The administrative scope defines the resources that an Firewall Manager administrator can manage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAdminScope({ xAmzTarget: XAmzTargetGetAdminScope.Awsfms20180101GetAdminScope });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAdminScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAdminScope({ xAmzTarget: XAmzTargetGetAdminScope.Awsfms20180101GetAdminScope })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAdminScope](src/models/xamz-target-get-admin-scope.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAdminScope(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAdminScopeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAdminScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAdminScopeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProtectionStatus(request: Operations.GetProtectionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetProtectionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getProtectionStatus({
    xAmzTarget: XAmzTargetGetProtectionStatus.Awsfms20180101GetProtectionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetProtectionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getProtectionStatus({ xAmzTarget: XAmzTargetGetProtectionStatus.Awsfms20180101GetProtectionStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProtectionStatus](src/models/xamz-target-get-protection-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getProtectionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetProtectionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getProtectionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetProtectionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceSet(request: Operations.GetResourceSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specific resource set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getResourceSet({
    xAmzTarget: XAmzTargetGetResourceSet.Awsfms20180101GetResourceSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getResourceSet({ xAmzTarget: XAmzTargetGetResourceSet.Awsfms20180101GetResourceSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourceSet](src/models/xamz-target-get-resource-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getResourceSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetResourceSetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetResourceSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThirdPartyFirewallAssociationStatus(request: Operations.GetThirdPartyFirewallAssociationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetThirdPartyFirewallAssociationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getThirdPartyFirewallAssociationStatus({
    xAmzTarget:
      XAmzTargetGetThirdPartyFirewallAssociationStatus.Awsfms20180101GetThirdPartyFirewallAssociationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetThirdPartyFirewallAssociationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getThirdPartyFirewallAssociationStatus({
    xAmzTarget:
      XAmzTargetGetThirdPartyFirewallAssociationStatus.Awsfms20180101GetThirdPartyFirewallAssociationStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetThirdPartyFirewallAssociationStatus](src/models/xamz-target-get-third-party-firewall-association-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getThirdPartyFirewallAssociationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetThirdPartyFirewallAssociationStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getThirdPartyFirewallAssociationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetThirdPartyFirewallAssociationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getViolationDetails(request: Operations.GetViolationDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetViolationDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getViolationDetails({
    xAmzTarget: XAmzTargetGetViolationDetails.Awsfms20180101GetViolationDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetViolationDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getViolationDetails({ xAmzTarget: XAmzTargetGetViolationDetails.Awsfms20180101GetViolationDetails })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetViolationDetails](src/models/xamz-target-get-violation-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getViolationDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetViolationDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getViolationDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetViolationDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAdminsManagingAccount(request: Operations.ListAdminsManagingAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAdminsManagingAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their AdminScope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAdminsManagingAccount({
    xAmzTarget: XAmzTargetListAdminsManagingAccount.Awsfms20180101ListAdminsManagingAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAdminsManagingAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAdminsManagingAccount({
    xAmzTarget: XAmzTargetListAdminsManagingAccount.Awsfms20180101ListAdminsManagingAccount,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAdminsManagingAccount](src/models/xamz-target-list-admins-managing-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAdminsManagingAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAdminsManagingAccountError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAdminsManagingAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAdminsManagingAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComplianceStatus(request: Operations.ListComplianceStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListComplianceStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of PolicyComplianceStatus objects. Use PolicyComplianceStatus to get a summary of which member accounts are protected by the specified policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listComplianceStatus({
    xAmzTarget: XAmzTargetListComplianceStatus.Awsfms20180101ListComplianceStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListComplianceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listComplianceStatus({ xAmzTarget: XAmzTargetListComplianceStatus.Awsfms20180101ListComplianceStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListComplianceStatus](src/models/xamz-target-list-compliance-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listComplianceStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListComplianceStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listComplianceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListComplianceStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDiscoveredResources(request: Operations.ListDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListDiscoveredResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of resources in the organization's accounts that are available to be associated with a resource set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listDiscoveredResources({
    xAmzTarget: XAmzTargetListDiscoveredResources.Awsfms20180101ListDiscoveredResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDiscoveredResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDiscoveredResources({
    xAmzTarget: XAmzTargetListDiscoveredResources.Awsfms20180101ListDiscoveredResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDiscoveredResources](src/models/xamz-target-list-discovered-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDiscoveredResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListDiscoveredResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDiscoveredResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListDiscoveredResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceSetResources(request: Operations.ListResourceSetResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListResourceSetResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of resources that are currently associated to a resource set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listResourceSetResources({
    xAmzTarget: XAmzTargetListResourceSetResources.Awsfms20180101ListResourceSetResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourceSetResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listResourceSetResources({
    xAmzTarget: XAmzTargetListResourceSetResources.Awsfms20180101ListResourceSetResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceSetResources](src/models/xamz-target-list-resource-set-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourceSetResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListResourceSetResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourceSetResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListResourceSetResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThirdPartyFirewallFirewallPolicies(request: Operations.ListThirdPartyFirewallFirewallPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListThirdPartyFirewallFirewallPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listThirdPartyFirewallFirewallPolicies({
    xAmzTarget:
      XAmzTargetListThirdPartyFirewallFirewallPolicies.Awsfms20180101ListThirdPartyFirewallFirewallPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListThirdPartyFirewallFirewallPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listThirdPartyFirewallFirewallPolicies({
    xAmzTarget:
      XAmzTargetListThirdPartyFirewallFirewallPolicies.Awsfms20180101ListThirdPartyFirewallFirewallPolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListThirdPartyFirewallFirewallPolicies](src/models/xamz-target-list-third-party-firewall-firewall-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listThirdPartyFirewallFirewallPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListThirdPartyFirewallFirewallPoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listThirdPartyFirewallFirewallPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListThirdPartyFirewallFirewallPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policies

> Source: [Policies](src/resources/policies.ts)

<details>
<summary><code>deletePolicy(request: Policies.DeletePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DeletePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes an Firewall Manager policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.deletePolicy({
    xAmzTarget: XAmzTargetFirewallManagementServicePoliciesApi.Awsfms20180101DeletePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DeletePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .deletePolicy({ xAmzTarget: XAmzTargetFirewallManagementServicePoliciesApi.Awsfms20180101DeletePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServicePoliciesApi](src/models/xamz-target-firewall-management-service-policies-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.deletePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DeletePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.deletePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DeletePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(request: Policies.GetPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified Firewall Manager policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.getPolicy({ xAmzTarget: XAmzTargetGetPolicy.Awsfms20180101GetPolicy });
} catch (err) {
  // TODO: Handle 'err' of type Policies.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .getPolicy({ xAmzTarget: XAmzTargetGetPolicy.Awsfms20180101GetPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPolicy](src/models/xamz-target-get-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.getPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.GetPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.getPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.GetPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicies(request: Policies.ListPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.ListPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of PolicySummary objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.listPolicies({ xAmzTarget: XAmzTargetListPolicies.Awsfms20180101ListPolicies });
} catch (err) {
  // TODO: Handle 'err' of type Policies.ListPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .listPolicies({ xAmzTarget: XAmzTargetListPolicies.Awsfms20180101ListPolicies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPolicies](src/models/xamz-target-list-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.listPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.ListPoliciesError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.listPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.ListPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPolicy(request: Policies.PutPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.PutPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Firewall Manager policy. A Firewall Manager policy is specific to the individual policy type. If you want to enforce multiple policy types across accounts, you can create multiple policies. You can create more than one policy for each type. If you add a new account to an organization that you created with Organizations, Firewall Manager automatically applies the policy to the resources in that account that are within scope of the policy. Firewall Manager provides the following types of policies: WAF policy - This policy applies WAF web ACL protections to specified accounts and resources. Shield Advanced policy - This policy applies Shield Advanced protection to specified accounts and resources. Security Groups policy - This type of policy gives you control over security groups that are in use throughout your organization in Organizations and lets you enforce a baseline set of rules across your organization. Network ACL policy - This type of policy gives you control over the network ACLs that are in use throughout your organization in Organizations and lets you enforce a baseline set of first and last network ACL rules across your organization. Network Firewall policy - T

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.putPolicy({ xAmzTarget: XAmzTargetPutPolicy.Awsfms20180101PutPolicy });
} catch (err) {
  // TODO: Handle 'err' of type Policies.PutPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .putPolicy({ xAmzTarget: XAmzTargetPutPolicy.Awsfms20180101PutPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPolicy](src/models/xamz-target-put-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.putPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.PutPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.putPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.PutPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProtocolsList

> Source: [ProtocolsList](src/resources/protocols-list.ts)

<details>
<summary><code>deleteProtocolsList(request: ProtocolsList.DeleteProtocolsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProtocolsList.DeleteProtocolsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes an Firewall Manager protocols list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.protocolsList.deleteProtocolsList({
    xAmzTarget: XAmzTargetFirewallManagementServiceProtocolsListApi.Awsfms20180101DeleteProtocolsList,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProtocolsList.DeleteProtocolsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protocolsList
  .deleteProtocolsList({
    xAmzTarget: XAmzTargetFirewallManagementServiceProtocolsListApi.Awsfms20180101DeleteProtocolsList,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceProtocolsListApi](src/models/xamz-target-firewall-management-service-protocols-list-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protocolsList.deleteProtocolsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProtocolsList.DeleteProtocolsListError](src/resources/protocols-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protocolsList.deleteProtocolsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProtocolsList.DeleteProtocolsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProtocolsList(request: ProtocolsList.GetProtocolsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProtocolsList.GetProtocolsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified Firewall Manager protocols list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.protocolsList.getProtocolsList({
    xAmzTarget: XAmzTargetGetProtocolsList.Awsfms20180101GetProtocolsList,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProtocolsList.GetProtocolsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protocolsList
  .getProtocolsList({ xAmzTarget: XAmzTargetGetProtocolsList.Awsfms20180101GetProtocolsList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProtocolsList](src/models/xamz-target-get-protocols-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protocolsList.getProtocolsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProtocolsList.GetProtocolsListError](src/resources/protocols-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protocolsList.getProtocolsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProtocolsList.GetProtocolsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProtocolsLists(request: ProtocolsList.ListProtocolsListsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProtocolsList.ListProtocolsListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of ProtocolsListDataSummary objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.protocolsList.listProtocolsLists({
    xAmzTarget: XAmzTargetListProtocolsLists.Awsfms20180101ListProtocolsLists,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProtocolsList.ListProtocolsListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protocolsList
  .listProtocolsLists({ xAmzTarget: XAmzTargetListProtocolsLists.Awsfms20180101ListProtocolsLists })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProtocolsLists](src/models/xamz-target-list-protocols-lists.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protocolsList.listProtocolsLists(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProtocolsList.ListProtocolsListsError](src/resources/protocols-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protocolsList.listProtocolsLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProtocolsList.ListProtocolsListsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putProtocolsList(request: ProtocolsList.PutProtocolsListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProtocolsList.PutProtocolsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Firewall Manager protocols list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.protocolsList.putProtocolsList({
    xAmzTarget: XAmzTargetPutProtocolsList.Awsfms20180101PutProtocolsList,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProtocolsList.PutProtocolsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protocolsList
  .putProtocolsList({ xAmzTarget: XAmzTargetPutProtocolsList.Awsfms20180101PutProtocolsList })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutProtocolsList](src/models/xamz-target-put-protocols-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protocolsList.putProtocolsList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProtocolsList.PutProtocolsListError](src/resources/protocols-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protocolsList.putProtocolsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProtocolsList.PutProtocolsListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Resources

> Source: [Resources](src/resources/resources.ts)

<details>
<summary><code>batchAssociateResource(request: Resources.BatchAssociateResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.BatchAssociateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associate resources to a Firewall Manager resource set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.batchAssociateResource({
    xAmzTarget: XAmzTargetFirewallManagementServiceResourcesApi.Awsfms20180101BatchAssociateResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Resources.BatchAssociateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .batchAssociateResource({
    xAmzTarget: XAmzTargetFirewallManagementServiceResourcesApi.Awsfms20180101BatchAssociateResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetFirewallManagementServiceResourcesApi](src/models/xamz-target-firewall-management-service-resources-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.batchAssociateResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.BatchAssociateResourceError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.batchAssociateResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.BatchAssociateResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateResource(request: Resources.BatchDisassociateResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.BatchDisassociateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates resources from a Firewall Manager resource set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.batchDisassociateResource({
    xAmzTarget: XAmzTargetBatchDisassociateResource.Awsfms20180101BatchDisassociateResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Resources.BatchDisassociateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .batchDisassociateResource({
    xAmzTarget: XAmzTargetBatchDisassociateResource.Awsfms20180101BatchDisassociateResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDisassociateResource](src/models/xamz-target-batch-disassociate-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.batchDisassociateResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.BatchDisassociateResourceError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.batchDisassociateResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.BatchDisassociateResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceSets(request: Resources.ListResourceSetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.ListResourceSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of ResourceSetSummary objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.listResourceSets({
    xAmzTarget: XAmzTargetListResourceSets.Awsfms20180101ListResourceSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type Resources.ListResourceSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .listResourceSets({ xAmzTarget: XAmzTargetListResourceSets.Awsfms20180101ListResourceSets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceSets](src/models/xamz-target-list-resource-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.listResourceSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.ListResourceSetsError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.listResourceSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.ListResourceSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Resources.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of tags for the specified Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.Awsfms20180101ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Resources.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.Awsfms20180101ListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.ListTagsForResourceError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourceSet(request: Resources.PutResourceSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.PutResourceSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the resource set. An Firewall Manager resource set defines the resources to import into an Firewall Manager policy from another Amazon Web Services service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.putResourceSet({
    xAmzTarget: XAmzTargetPutResourceSet.Awsfms20180101PutResourceSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type Resources.PutResourceSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .putResourceSet({ xAmzTarget: XAmzTargetPutResourceSet.Awsfms20180101PutResourceSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourceSet](src/models/xamz-target-put-resource-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.putResourceSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.PutResourceSetError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.putResourceSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.PutResourceSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Resources.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.tagResource({ xAmzTarget: XAmzTargetTagResource.Awsfms20180101TagResource });
} catch (err) {
  // TODO: Handle 'err' of type Resources.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .tagResource({ xAmzTarget: XAmzTargetTagResource.Awsfms20180101TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.TagResourceError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Resources.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Resources.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from an Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.untagResource({ xAmzTarget: XAmzTargetUntagResource.Awsfms20180101UntagResource });
} catch (err) {
  // TODO: Handle 'err' of type Resources.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.Awsfms20180101UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Resources.UntagResourceError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Resources.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFirewallManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

