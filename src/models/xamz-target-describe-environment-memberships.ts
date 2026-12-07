import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEnvironmentMemberships = {
  AwsCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships:
    "AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships",
} as const;
export type XAmzTargetDescribeEnvironmentMemberships =
  | (typeof XAmzTargetDescribeEnvironmentMemberships)[keyof typeof XAmzTargetDescribeEnvironmentMemberships]
  | (string & {});

export const xAmzTargetDescribeEnvironmentMembershipsSchema: EnumSchema<XAmzTargetDescribeEnvironmentMemberships> =
  s.enumOf<XAmzTargetDescribeEnvironmentMemberships>(XAmzTargetDescribeEnvironmentMemberships);
