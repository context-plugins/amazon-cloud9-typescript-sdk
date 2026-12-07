import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEnvironmentMembership = {
  AwsCloud9WorkspaceManagementServiceDeleteEnvironmentMembership:
    "AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership",
} as const;
export type XAmzTargetDeleteEnvironmentMembership =
  | (typeof XAmzTargetDeleteEnvironmentMembership)[keyof typeof XAmzTargetDeleteEnvironmentMembership]
  | (string & {});

export const xAmzTargetDeleteEnvironmentMembershipSchema: EnumSchema<XAmzTargetDeleteEnvironmentMembership> =
  s.enumOf<XAmzTargetDeleteEnvironmentMembership>(XAmzTargetDeleteEnvironmentMembership);
