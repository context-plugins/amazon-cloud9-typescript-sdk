import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedCredentialsActionSchema,
  type ManagedCredentialsAction,
} from "./managed-credentials-action.js";

export type UpdateEnvironmentRequest = {
  /** The ID of the environment to change settings. */
  environmentId: string;
  /** A replacement name for the environment. */
  name?: string;
  /** Any new or replacement description for the environment. */
  description?: string;
  /**
   * Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary
   * credentials for an Cloud9 environment by using one of the following values: ENABLE DISABLE Only
   * the environment owner can change the status of managed temporary credentials. An
   * AccessDeniedException is thrown if an attempt to turn on or turn off managed temporary
   * credentials is made by an account that's not the environment owner.
   */
  managedCredentialsAction?: ManagedCredentialsAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentRequestSchema: Schema<UpdateEnvironmentRequest> =
  s.object<UpdateEnvironmentRequest>(
    {
      environmentId: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      managedCredentialsAction: s.optional(s.lazy(() => managedCredentialsActionSchema)),
    },
    { additionalProperties: s.json() },
  );
