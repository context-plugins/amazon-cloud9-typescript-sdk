import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current creation or deletion lifecycle state of the environment. CREATING: The environment is
 * in the process of being created. CREATED: The environment was successfully created.
 * CREATE_FAILED: The environment failed to be created. DELETING: The environment is in the process
 * of being deleted. DELETE_FAILED: The environment failed to delete.
 */
export const Status = {
  Creating: "CREATING",
  Created: "CREATED",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
