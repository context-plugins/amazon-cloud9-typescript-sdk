import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionsSchema, type Permissions } from "./permissions.js";

export type CreateEnvironmentMembershipRequest = {
  /** The ID of the environment that contains the environment member you want to add. */
  environmentId: string;
  /** The Amazon Resource Name (ARN) of the environment member you want to add. */
  userArn: string;
  /**
   * The type of environment member permissions you want to associate with this environment member.
   * Available values include: read-only: Has read-only access to the environment. read-write: Has
   * read-write access to the environment.
   */
  permissions: Permissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentMembershipRequestSchema: Schema<CreateEnvironmentMembershipRequest> =
  s.object<CreateEnvironmentMembershipRequest>(
    {
      environmentId: s.string(),
      userArn: s.string(),
      permissions: permissionsSchema,
    },
    { additionalProperties: s.json() },
  );
