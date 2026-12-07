import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PermissionsDescribeEnvironmentMembershipsRequest = {
  Owner: "owner",
  ReadWrite: "read-write",
  ReadOnly: "read-only",
} as const;
export type PermissionsDescribeEnvironmentMembershipsRequest =
  | (typeof PermissionsDescribeEnvironmentMembershipsRequest)[keyof typeof PermissionsDescribeEnvironmentMembershipsRequest]
  | (string & {});

export const permissionsDescribeEnvironmentMembershipsRequestSchema: EnumSchema<PermissionsDescribeEnvironmentMembershipsRequest> =
  s.enumOf<PermissionsDescribeEnvironmentMembershipsRequest>(
    PermissionsDescribeEnvironmentMembershipsRequest,
  );
