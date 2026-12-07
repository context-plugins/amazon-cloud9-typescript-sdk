export { AmazonCloud9Client } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { EnvironmentMembership } from "./resources/environment-membership.js";
export { Environments } from "./resources/environments.js";
export { Operations } from "./resources/operations.js";

export { badRequestExceptionSchema, type BadRequestException } from "./models/bad-request-exception.js";
export {
  badRequestExceptionErrorSchema,
  type BadRequestExceptionError,
} from "./models/bad-request-exception-error.js";
export { ConnectionType, connectionTypeSchema } from "./models/connection-type.js";
export {
  ConnectionTypeEnvironment,
  connectionTypeEnvironmentSchema,
} from "./models/connection-type-environment.js";
export {
  createEnvironmentEc2RequestSchema,
  type CreateEnvironmentEc2Request,
} from "./models/create-environment-ec2-request.js";
export {
  createEnvironmentEc2ResultSchema,
  type CreateEnvironmentEc2Result,
} from "./models/create-environment-ec2-result.js";
export {
  createEnvironmentMembershipRequestSchema,
  type CreateEnvironmentMembershipRequest,
} from "./models/create-environment-membership-request.js";
export {
  createEnvironmentMembershipResultSchema,
  type CreateEnvironmentMembershipResult,
} from "./models/create-environment-membership-result.js";
export {
  deleteEnvironmentMembershipRequestSchema,
  type DeleteEnvironmentMembershipRequest,
} from "./models/delete-environment-membership-request.js";
export {
  deleteEnvironmentRequestSchema,
  type DeleteEnvironmentRequest,
} from "./models/delete-environment-request.js";
export {
  describeEnvironmentMembershipsRequestSchema,
  type DescribeEnvironmentMembershipsRequest,
} from "./models/describe-environment-memberships-request.js";
export {
  describeEnvironmentMembershipsResultSchema,
  type DescribeEnvironmentMembershipsResult,
} from "./models/describe-environment-memberships-result.js";
export {
  describeEnvironmentStatusRequestSchema,
  type DescribeEnvironmentStatusRequest,
} from "./models/describe-environment-status-request.js";
export {
  describeEnvironmentStatusResultSchema,
  type DescribeEnvironmentStatusResult,
} from "./models/describe-environment-status-result.js";
export {
  describeEnvironmentsRequestSchema,
  type DescribeEnvironmentsRequest,
} from "./models/describe-environments-request.js";
export {
  describeEnvironmentsResultSchema,
  type DescribeEnvironmentsResult,
} from "./models/describe-environments-result.js";
export { environmentSchema, type Environment } from "./models/environment.js";
export { environmentLifecycleSchema, type EnvironmentLifecycle } from "./models/environment-lifecycle.js";
export { environmentMemberSchema, type EnvironmentMember } from "./models/environment-member.js";
export {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "./models/internal-server-error-exception.js";
export {
  internalServerErrorExceptionErrorSchema,
  type InternalServerErrorExceptionError,
} from "./models/internal-server-error-exception-error.js";
export {
  listEnvironmentsRequestSchema,
  type ListEnvironmentsRequest,
} from "./models/list-environments-request.js";
export {
  listEnvironmentsResultSchema,
  type ListEnvironmentsResult,
} from "./models/list-environments-result.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  ManagedCredentialsAction,
  managedCredentialsActionSchema,
} from "./models/managed-credentials-action.js";
export {
  ManagedCredentialsStatus,
  managedCredentialsStatusSchema,
} from "./models/managed-credentials-status.js";
export { Permissions, permissionsSchema } from "./models/permissions.js";
export {
  PermissionsDescribeEnvironmentMembershipsRequest,
  permissionsDescribeEnvironmentMembershipsRequestSchema,
} from "./models/permissions-describe-environment-memberships-request.js";
export {
  PermissionsEnvironmentMember,
  permissionsEnvironmentMemberSchema,
} from "./models/permissions-environment-member.js";
export {
  PermissionsUpdateEnvironmentMembershipRequest,
  permissionsUpdateEnvironmentMembershipRequestSchema,
} from "./models/permissions-update-environment-membership-request.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAwsCloud9OperationsApi,
  statusAwsCloud9OperationsApiSchema,
} from "./models/status-aws-cloud9-operations-api.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateEnvironmentMembershipRequestSchema,
  type UpdateEnvironmentMembershipRequest,
} from "./models/update-environment-membership-request.js";
export {
  updateEnvironmentMembershipResultSchema,
  type UpdateEnvironmentMembershipResult,
} from "./models/update-environment-membership-result.js";
export {
  updateEnvironmentRequestSchema,
  type UpdateEnvironmentRequest,
} from "./models/update-environment-request.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsCloud9EnvironmentsApi,
  xAmzTargetAwsCloud9EnvironmentsApiSchema,
} from "./models/xamz-target-aws-cloud9-environments-api.js";
export {
  XAmzTargetCreateEnvironmentEc2,
  xAmzTargetCreateEnvironmentEc2Schema,
} from "./models/xamz-target-create-environment-ec2.js";
export {
  XAmzTargetDeleteEnvironmentMembership,
  xAmzTargetDeleteEnvironmentMembershipSchema,
} from "./models/xamz-target-delete-environment-membership.js";
export {
  XAmzTargetDescribeEnvironmentMemberships,
  xAmzTargetDescribeEnvironmentMembershipsSchema,
} from "./models/xamz-target-describe-environment-memberships.js";
export {
  XAmzTargetDescribeEnvironmentStatus,
  xAmzTargetDescribeEnvironmentStatusSchema,
} from "./models/xamz-target-describe-environment-status.js";
export {
  XAmzTargetDescribeEnvironments,
  xAmzTargetDescribeEnvironmentsSchema,
} from "./models/xamz-target-describe-environments.js";
export {
  XAmzTargetListEnvironments,
  xAmzTargetListEnvironmentsSchema,
} from "./models/xamz-target-list-environments.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateEnvironment,
  xAmzTargetUpdateEnvironmentSchema,
} from "./models/xamz-target-update-environment.js";
export {
  XAmzTargetUpdateEnvironmentMembership,
  xAmzTargetUpdateEnvironmentMembershipSchema,
} from "./models/xamz-target-update-environment-membership.js";

export {
  CoreError as AmazonCloud9Error,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
