import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateEnvironmentEc2 = {
  AwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2:
    "AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2",
} as const;
export type XAmzTargetCreateEnvironmentEc2 =
  | (typeof XAmzTargetCreateEnvironmentEc2)[keyof typeof XAmzTargetCreateEnvironmentEc2]
  | (string & {});

export const xAmzTargetCreateEnvironmentEc2Schema: EnumSchema<XAmzTargetCreateEnvironmentEc2> =
  s.enumOf<XAmzTargetCreateEnvironmentEc2>(XAmzTargetCreateEnvironmentEc2);
