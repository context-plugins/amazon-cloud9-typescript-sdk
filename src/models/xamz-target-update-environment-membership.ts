import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEnvironmentMembership = {
  AwsCloud9WorkspaceManagementServiceUpdateEnvironmentMembership:
    "AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership",
} as const;
export type XAmzTargetUpdateEnvironmentMembership =
  | (typeof XAmzTargetUpdateEnvironmentMembership)[keyof typeof XAmzTargetUpdateEnvironmentMembership]
  | (string & {});

export const xAmzTargetUpdateEnvironmentMembershipSchema: EnumSchema<XAmzTargetUpdateEnvironmentMembership> =
  s.enumOf<XAmzTargetUpdateEnvironmentMembership>(XAmzTargetUpdateEnvironmentMembership);
