<!-- Generated file — do not edit; regenerated with the SDK. -->

# Environments — operations

Accessor: `client.environments` · Source: `src/resources/environments.ts` · 5 operations · Request and error types: namespace `Environments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud9`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnvironmentEc2

- **Signature**: `createEnvironmentEc2(request: Environments.CreateEnvironmentEc2RequestParams, options?: RequestOptions): ApiPromise<undefined, Environments.CreateEnvironmentEc2Error>`
- **Wire**: `POST /#CreateEnvironmentEC2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `Environments.CreateEnvironmentEc2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.CreateEnvironmentEc2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEnvironmentEc2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEnvironmentEc2` | `xAmzTargetCreateEnvironmentEc2Schema` | `src/models/xamz-target-create-environment-ec2.ts` |

### deleteEnvironment

- **Signature**: `deleteEnvironment(request: Environments.DeleteEnvironmentRequestParams, options?: RequestOptions): ApiPromise<undefined, Environments.DeleteEnvironmentError>`
- **Wire**: `POST /#DeleteEnvironment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `Environments.DeleteEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.DeleteEnvironmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloud9EnvironmentsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloud9EnvironmentsApi` | `xAmzTargetAwsCloud9EnvironmentsApiSchema` | `src/models/xamz-target-aws-cloud9-environments-api.ts` |

### describeEnvironments

- **Signature**: `describeEnvironments(request: Environments.DescribeEnvironmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Environments.DescribeEnvironmentsError>`
- **Wire**: `POST /#DescribeEnvironments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `Environments.DescribeEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.DescribeEnvironmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEnvironments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEnvironments` | `xAmzTargetDescribeEnvironmentsSchema` | `src/models/xamz-target-describe-environments.ts` |

### listEnvironments

- **Signature**: `listEnvironments(request: Environments.ListEnvironmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Environments.ListEnvironmentsError>`
- **Wire**: `POST /#ListEnvironments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `Environments.ListEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.ListEnvironmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEnvironments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEnvironments` | `xAmzTargetListEnvironmentsSchema` | `src/models/xamz-target-list-environments.ts` |

### updateEnvironment

- **Signature**: `updateEnvironment(request: Environments.UpdateEnvironmentRequestParams, options?: RequestOptions): ApiPromise<undefined, Environments.UpdateEnvironmentError>`
- **Wire**: `POST /#UpdateEnvironment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `Environments.UpdateEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.UpdateEnvironmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEnvironment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEnvironment` | `xAmzTargetUpdateEnvironmentSchema` | `src/models/xamz-target-update-environment.ts` |

