import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The replacement type of environment member permissions you want to associate with this
 * environment member. Available values include: read-only: Has read-only access to the environment.
 * read-write: Has read-write access to the environment.
 */
export const PermissionsUpdateEnvironmentMembershipRequest = {
  ReadWrite: "read-write",
  ReadOnly: "read-only",
} as const;
export type PermissionsUpdateEnvironmentMembershipRequest =
  | (typeof PermissionsUpdateEnvironmentMembershipRequest)[keyof typeof PermissionsUpdateEnvironmentMembershipRequest]
  | (string & {});

export const permissionsUpdateEnvironmentMembershipRequestSchema: EnumSchema<PermissionsUpdateEnvironmentMembershipRequest> =
  s.enumOf<PermissionsUpdateEnvironmentMembershipRequest>(PermissionsUpdateEnvironmentMembershipRequest);
