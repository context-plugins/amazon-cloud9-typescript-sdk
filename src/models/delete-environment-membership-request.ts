import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEnvironmentMembershipRequest = {
  /** The ID of the environment to delete the environment member from. */
  environmentId: string;
  /** The Amazon Resource Name (ARN) of the environment member to delete from the environment. */
  userArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEnvironmentMembershipRequestSchema: Schema<DeleteEnvironmentMembershipRequest> =
  s.object<DeleteEnvironmentMembershipRequest>(
    {
      environmentId: s.string(),
      userArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
