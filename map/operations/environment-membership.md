<!-- Generated file — do not edit; regenerated with the SDK. -->

# EnvironmentMembership — operations

Accessor: `client.environmentMembership` · Source: `src/resources/environment-membership.ts` · 4 operations · Request and error types: namespace `EnvironmentMembership`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud9`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnvironmentMembership

- **Signature**: `createEnvironmentMembership(request: EnvironmentMembership.CreateEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, EnvironmentMembership.CreateEnvironmentMembershipError>`
- **Wire**: `POST /#CreateEnvironmentMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `EnvironmentMembership.CreateEnvironmentMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentMembership.CreateEnvironmentMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteEnvironmentMembership

- **Signature**: `deleteEnvironmentMembership(request: EnvironmentMembership.DeleteEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, EnvironmentMembership.DeleteEnvironmentMembershipError>`
- **Wire**: `POST /#DeleteEnvironmentMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `EnvironmentMembership.DeleteEnvironmentMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentMembership.DeleteEnvironmentMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEnvironmentMembership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEnvironmentMembership` | `xAmzTargetDeleteEnvironmentMembershipSchema` | `src/models/xamz-target-delete-environment-membership.ts` |

### describeEnvironmentMemberships

- **Signature**: `describeEnvironmentMemberships(request: EnvironmentMembership.DescribeEnvironmentMembershipsRequestParams, options?: RequestOptions): ApiPromise<undefined, EnvironmentMembership.DescribeEnvironmentMembershipsError>`
- **Wire**: `POST /#DescribeEnvironmentMemberships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `EnvironmentMembership.DescribeEnvironmentMembershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentMembership.DescribeEnvironmentMembershipsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEnvironmentMemberships` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEnvironmentMemberships` | `xAmzTargetDescribeEnvironmentMembershipsSchema` | `src/models/xamz-target-describe-environment-memberships.ts` |

### updateEnvironmentMembership

- **Signature**: `updateEnvironmentMembership(request: EnvironmentMembership.UpdateEnvironmentMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, EnvironmentMembership.UpdateEnvironmentMembershipError>`
- **Wire**: `POST /#UpdateEnvironmentMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloud9Error` with `kind: "api"`, an instance of `EnvironmentMembership.UpdateEnvironmentMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnvironmentMembership.UpdateEnvironmentMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEnvironmentMembership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEnvironmentMembership` | `xAmzTargetUpdateEnvironmentMembershipSchema` | `src/models/xamz-target-update-environment-membership.ts` |

