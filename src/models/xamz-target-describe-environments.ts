import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEnvironments = {
  AwsCloud9WorkspaceManagementServiceDescribeEnvironments:
    "AWSCloud9WorkspaceManagementService.DescribeEnvironments",
} as const;
export type XAmzTargetDescribeEnvironments =
  | (typeof XAmzTargetDescribeEnvironments)[keyof typeof XAmzTargetDescribeEnvironments]
  | (string & {});

export const xAmzTargetDescribeEnvironmentsSchema: EnumSchema<XAmzTargetDescribeEnvironments> =
  s.enumOf<XAmzTargetDescribeEnvironments>(XAmzTargetDescribeEnvironments);
