import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloud9EnvironmentsApi = {
  AwsCloud9WorkspaceManagementServiceDeleteEnvironment:
    "AWSCloud9WorkspaceManagementService.DeleteEnvironment",
} as const;
export type XAmzTargetAwsCloud9EnvironmentsApi =
  | (typeof XAmzTargetAwsCloud9EnvironmentsApi)[keyof typeof XAmzTargetAwsCloud9EnvironmentsApi]
  | (string & {});

export const xAmzTargetAwsCloud9EnvironmentsApiSchema: EnumSchema<XAmzTargetAwsCloud9EnvironmentsApi> =
  s.enumOf<XAmzTargetAwsCloud9EnvironmentsApi>(XAmzTargetAwsCloud9EnvironmentsApi);
