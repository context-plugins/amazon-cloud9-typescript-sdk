import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEnvironmentStatus = {
  AwsCloud9WorkspaceManagementServiceDescribeEnvironmentStatus:
    "AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus",
} as const;
export type XAmzTargetDescribeEnvironmentStatus =
  | (typeof XAmzTargetDescribeEnvironmentStatus)[keyof typeof XAmzTargetDescribeEnvironmentStatus]
  | (string & {});

export const xAmzTargetDescribeEnvironmentStatusSchema: EnumSchema<XAmzTargetDescribeEnvironmentStatus> =
  s.enumOf<XAmzTargetDescribeEnvironmentStatus>(XAmzTargetDescribeEnvironmentStatus);
