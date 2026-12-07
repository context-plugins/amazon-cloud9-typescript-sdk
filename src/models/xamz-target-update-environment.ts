import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEnvironment = {
  AwsCloud9WorkspaceManagementServiceUpdateEnvironment:
    "AWSCloud9WorkspaceManagementService.UpdateEnvironment",
} as const;
export type XAmzTargetUpdateEnvironment =
  | (typeof XAmzTargetUpdateEnvironment)[keyof typeof XAmzTargetUpdateEnvironment]
  | (string & {});

export const xAmzTargetUpdateEnvironmentSchema: EnumSchema<XAmzTargetUpdateEnvironment> =
  s.enumOf<XAmzTargetUpdateEnvironment>(XAmzTargetUpdateEnvironment);
