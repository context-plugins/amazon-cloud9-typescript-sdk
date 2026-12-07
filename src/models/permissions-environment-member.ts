import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of environment member permissions associated with this environment member. Available
 * values include: owner: Owns the environment. read-only: Has read-only access to the environment.
 * read-write: Has read-write access to the environment.
 */
export const PermissionsEnvironmentMember = {
  Owner: "owner",
  ReadWrite: "read-write",
  ReadOnly: "read-only",
} as const;
export type PermissionsEnvironmentMember =
  | (typeof PermissionsEnvironmentMember)[keyof typeof PermissionsEnvironmentMember]
  | (string & {});

export const permissionsEnvironmentMemberSchema: EnumSchema<PermissionsEnvironmentMember> =
  s.enumOf<PermissionsEnvironmentMember>(PermissionsEnvironmentMember);
