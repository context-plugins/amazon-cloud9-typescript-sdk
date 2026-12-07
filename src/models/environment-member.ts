import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionsEnvironmentMemberSchema,
  type PermissionsEnvironmentMember,
} from "./permissions-environment-member.js";

export type EnvironmentMember = {
  /**
   * The type of environment member permissions associated with this environment member. Available
   * values include: owner: Owns the environment. read-only: Has read-only access to the
   * environment. read-write: Has read-write access to the environment.
   */
  permissions: PermissionsEnvironmentMember;
  /** The user ID in Identity and Access Management (IAM) of the environment member. */
  userId: string;
  /** The Amazon Resource Name (ARN) of the environment member. */
  userArn: string;
  /** The ID of the environment for the environment member. */
  environmentId: string;
  /**
   * The time, expressed in epoch time format, when the environment member last opened the
   * environment.
   */
  lastAccess?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentMemberSchema: Schema<EnvironmentMember> = s.object<EnvironmentMember>(
  {
    permissions: permissionsEnvironmentMemberSchema,
    userId: s.string(),
    userArn: s.string(),
    environmentId: s.string(),
    lastAccess: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
