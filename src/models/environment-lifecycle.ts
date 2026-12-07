import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type EnvironmentLifecycle = {
  /**
   * The current creation or deletion lifecycle state of the environment. CREATING: The environment
   * is in the process of being created. CREATED: The environment was successfully created.
   * CREATE_FAILED: The environment failed to be created. DELETING: The environment is in the
   * process of being deleted. DELETE_FAILED: The environment failed to delete.
   */
  status?: Status;
  /** Any informational message about the lifecycle state of the environment. */
  reason?: string;
  /**
   * If the environment failed to delete, the Amazon Resource Name (ARN) of the related Amazon Web
   * Services resource.
   */
  failureResource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentLifecycleSchema: Schema<EnvironmentLifecycle> = s.object<EnvironmentLifecycle>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
    reason: s.optional(s.string()),
    failureResource: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
