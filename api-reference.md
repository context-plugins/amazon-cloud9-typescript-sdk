# Reference

> Source: [AmazonCloud9Client](src/client.ts)

## EnvironmentMembership

> Source: [EnvironmentMembership](src/resources/environment-membership.ts)

<details>
<summary><code>createEnvironmentMembership(request: EnvironmentMembership.CreateEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EnvironmentMembership.CreateEnvironmentMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an environment member to an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environmentMembership.createEnvironmentMembership({
    xAmzTarget: XAmzTarget.AwsCloud9WorkspaceManagementServiceCreateEnvironmentMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentMembership.CreateEnvironmentMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentMembership
  .createEnvironmentMembership({
    xAmzTarget: XAmzTarget.AwsCloud9WorkspaceManagementServiceCreateEnvironmentMembership,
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
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentMembership.createEnvironmentMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EnvironmentMembership.CreateEnvironmentMembershipError](src/resources/environment-membership.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentMembership.createEnvironmentMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EnvironmentMembership.CreateEnvironmentMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironmentMembership(request: EnvironmentMembership.DeleteEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EnvironmentMembership.DeleteEnvironmentMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an environment member from a development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environmentMembership.deleteEnvironmentMembership({
    xAmzTarget:
      XAmzTargetDeleteEnvironmentMembership.AwsCloud9WorkspaceManagementServiceDeleteEnvironmentMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentMembership.DeleteEnvironmentMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentMembership
  .deleteEnvironmentMembership({
    xAmzTarget:
      XAmzTargetDeleteEnvironmentMembership.AwsCloud9WorkspaceManagementServiceDeleteEnvironmentMembership,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEnvironmentMembership](src/models/xamz-target-delete-environment-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentMembership.deleteEnvironmentMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EnvironmentMembership.DeleteEnvironmentMembershipError](src/resources/environment-membership.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentMembership.deleteEnvironmentMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EnvironmentMembership.DeleteEnvironmentMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEnvironmentMemberships(request: EnvironmentMembership.DescribeEnvironmentMembershipsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EnvironmentMembership.DescribeEnvironmentMembershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about environment members for an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environmentMembership.describeEnvironmentMemberships({
    xAmzTarget:
      XAmzTargetDescribeEnvironmentMemberships.AwsCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships,
  });
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentMembership.DescribeEnvironmentMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentMembership
  .describeEnvironmentMemberships({
    xAmzTarget:
      XAmzTargetDescribeEnvironmentMemberships.AwsCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEnvironmentMemberships](src/models/xamz-target-describe-environment-memberships.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentMembership.describeEnvironmentMemberships(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EnvironmentMembership.DescribeEnvironmentMembershipsError](src/resources/environment-membership.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentMembership.describeEnvironmentMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EnvironmentMembership.DescribeEnvironmentMembershipsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironmentMembership(request: EnvironmentMembership.UpdateEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EnvironmentMembership.UpdateEnvironmentMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the settings of an existing environment member for an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environmentMembership.updateEnvironmentMembership({
    xAmzTarget:
      XAmzTargetUpdateEnvironmentMembership.AwsCloud9WorkspaceManagementServiceUpdateEnvironmentMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type EnvironmentMembership.UpdateEnvironmentMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environmentMembership
  .updateEnvironmentMembership({
    xAmzTarget:
      XAmzTargetUpdateEnvironmentMembership.AwsCloud9WorkspaceManagementServiceUpdateEnvironmentMembership,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEnvironmentMembership](src/models/xamz-target-update-environment-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environmentMembership.updateEnvironmentMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EnvironmentMembership.UpdateEnvironmentMembershipError](src/resources/environment-membership.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environmentMembership.updateEnvironmentMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EnvironmentMembership.UpdateEnvironmentMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Environments

> Source: [Environments](src/resources/environments.ts)

<details>
<summary><code>createEnvironmentEc2(request: Environments.CreateEnvironmentEc2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Environments.CreateEnvironmentEc2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environments.createEnvironmentEc2({
    xAmzTarget: XAmzTargetCreateEnvironmentEc2.AwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2,
  });
} catch (err) {
  // TODO: Handle 'err' of type Environments.CreateEnvironmentEc2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .createEnvironmentEc2({
    xAmzTarget: XAmzTargetCreateEnvironmentEc2.AwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEnvironmentEc2](src/models/xamz-target-create-environment-ec2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.createEnvironmentEc2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Environments.CreateEnvironmentEc2Error](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.createEnvironmentEc2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Environments.CreateEnvironmentEc2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironment(request: Environments.DeleteEnvironmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Environments.DeleteEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environments.deleteEnvironment({
    xAmzTarget: XAmzTargetAwsCloud9EnvironmentsApi.AwsCloud9WorkspaceManagementServiceDeleteEnvironment,
  });
} catch (err) {
  // TODO: Handle 'err' of type Environments.DeleteEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .deleteEnvironment({
    xAmzTarget: XAmzTargetAwsCloud9EnvironmentsApi.AwsCloud9WorkspaceManagementServiceDeleteEnvironment,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloud9EnvironmentsApi](src/models/xamz-target-aws-cloud9-environments-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.deleteEnvironment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Environments.DeleteEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.deleteEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Environments.DeleteEnvironmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEnvironments(request: Environments.DescribeEnvironmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Environments.DescribeEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about Cloud9 development environments. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environments.describeEnvironments({
    xAmzTarget: XAmzTargetDescribeEnvironments.AwsCloud9WorkspaceManagementServiceDescribeEnvironments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Environments.DescribeEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .describeEnvironments({
    xAmzTarget: XAmzTargetDescribeEnvironments.AwsCloud9WorkspaceManagementServiceDescribeEnvironments,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEnvironments](src/models/xamz-target-describe-environments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.describeEnvironments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Environments.DescribeEnvironmentsError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.describeEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Environments.DescribeEnvironmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironments(request: Environments.ListEnvironmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Environments.ListEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of Cloud9 development environment identifiers. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more" Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environments.listEnvironments({
    xAmzTarget: XAmzTargetListEnvironments.AwsCloud9WorkspaceManagementServiceListEnvironments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Environments.ListEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .listEnvironments({
    xAmzTarget: XAmzTargetListEnvironments.AwsCloud9WorkspaceManagementServiceListEnvironments,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListEnvironments](src/models/xamz-target-list-environments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.listEnvironments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Environments.ListEnvironmentsError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.listEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Environments.ListEnvironmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironment(request: Environments.UpdateEnvironmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Environments.UpdateEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the settings of an existing Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.environments.updateEnvironment({
    xAmzTarget: XAmzTargetUpdateEnvironment.AwsCloud9WorkspaceManagementServiceUpdateEnvironment,
  });
} catch (err) {
  // TODO: Handle 'err' of type Environments.UpdateEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .updateEnvironment({
    xAmzTarget: XAmzTargetUpdateEnvironment.AwsCloud9WorkspaceManagementServiceUpdateEnvironment,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEnvironment](src/models/xamz-target-update-environment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.updateEnvironment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Environments.UpdateEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.updateEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Environments.UpdateEnvironmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createEnvironmentEc22(request: Operations.CreateEnvironmentEc22Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateEnvironmentEc22Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createEnvironmentEc22({
    xAmzTarget: XAmzTargetCreateEnvironmentEc2.AwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateEnvironmentEc22Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createEnvironmentEc22({
    xAmzTarget: XAmzTargetCreateEnvironmentEc2.AwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEnvironmentEc2](src/models/xamz-target-create-environment-ec2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createEnvironmentEc22(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateEnvironmentEc22Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createEnvironmentEc22(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateEnvironmentEc22Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEnvironmentStatus(request: Operations.DescribeEnvironmentStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeEnvironmentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets status information for an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEnvironmentStatus({
    xAmzTarget:
      XAmzTargetDescribeEnvironmentStatus.AwsCloud9WorkspaceManagementServiceDescribeEnvironmentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeEnvironmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEnvironmentStatus({
    xAmzTarget:
      XAmzTargetDescribeEnvironmentStatus.AwsCloud9WorkspaceManagementServiceDescribeEnvironmentStatus,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEnvironmentStatus](src/models/xamz-target-describe-environment-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEnvironmentStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeEnvironmentStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeEnvironmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeEnvironmentStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of the tags associated with an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCloud9WorkspaceManagementServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsCloud9WorkspaceManagementServiceListTagsForResource,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more" Tags that you add to an Cloud9 environment by using this method will NOT be automatically propagated to underlying resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.AwsCloud9WorkspaceManagementServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsCloud9WorkspaceManagementServiceTagResource })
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

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from an Cloud9 development environment. Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AwsCloud9WorkspaceManagementServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsCloud9WorkspaceManagementServiceUntagResource })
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

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloud9Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

