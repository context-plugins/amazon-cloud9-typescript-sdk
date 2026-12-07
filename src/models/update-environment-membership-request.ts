import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionsUpdateEnvironmentMembershipRequestSchema,
  type PermissionsUpdateEnvironmentMembershipRequest,
} from "./permissions-update-environment-membership-request.js";

export type UpdateEnvironmentMembershipRequest = {
  /** The ID of the environment for the environment member whose settings you want to change. */
  environmentId: string;
  /** The Amazon Resource Name (ARN) of the environment member whose settings you want to change. */
  userArn: string;
  /**
   * The replacement type of environment member permissions you want to associate with this
   * environment member. Available values include: read-only: Has read-only access to the
   * environment. read-write: Has read-write access to the environment.
   */
  permissions: PermissionsUpdateEnvironmentMembershipRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentMembershipRequestSchema: Schema<UpdateEnvironmentMembershipRequest> =
  s.object<UpdateEnvironmentMembershipRequest>(
    {
      environmentId: s.string(),
      userArn: s.string(),
      permissions: permissionsUpdateEnvironmentMembershipRequestSchema,
    },
    { additionalProperties: s.json() },
  );
