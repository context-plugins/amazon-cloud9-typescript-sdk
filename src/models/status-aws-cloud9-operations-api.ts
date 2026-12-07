import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the environment. Available values include: connecting: The environment is
 * connecting. creating: The environment is being created. deleting: The environment is being
 * deleted. error: The environment is in an error state. ready: The environment is ready. stopped:
 * The environment is stopped. stopping: The environment is stopping.
 */
export const StatusAwsCloud9OperationsApi = {
  Error: "error",
  Creating: "creating",
  Connecting: "connecting",
  Ready: "ready",
  Stopping: "stopping",
  Stopped: "stopped",
  Deleting: "deleting",
} as const;
export type StatusAwsCloud9OperationsApi =
  | (typeof StatusAwsCloud9OperationsApi)[keyof typeof StatusAwsCloud9OperationsApi]
  | (string & {});

export const statusAwsCloud9OperationsApiSchema: EnumSchema<StatusAwsCloud9OperationsApi> =
  s.enumOf<StatusAwsCloud9OperationsApi>(StatusAwsCloud9OperationsApi);
