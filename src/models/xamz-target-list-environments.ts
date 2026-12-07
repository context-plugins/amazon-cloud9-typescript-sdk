import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEnvironments = {
  AwsCloud9WorkspaceManagementServiceListEnvironments: "AWSCloud9WorkspaceManagementService.ListEnvironments",
} as const;
export type XAmzTargetListEnvironments =
  | (typeof XAmzTargetListEnvironments)[keyof typeof XAmzTargetListEnvironments]
  | (string & {});

export const xAmzTargetListEnvironmentsSchema: EnumSchema<XAmzTargetListEnvironments> =
  s.enumOf<XAmzTargetListEnvironments>(XAmzTargetListEnvironments);
