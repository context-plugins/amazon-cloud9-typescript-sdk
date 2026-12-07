import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCloud9OperationsApiSchema,
  type StatusAwsCloud9OperationsApi,
} from "./status-aws-cloud9-operations-api.js";

export type DescribeEnvironmentStatusResult = {
  /**
   * The status of the environment. Available values include: connecting: The environment is
   * connecting. creating: The environment is being created. deleting: The environment is being
   * deleted. error: The environment is in an error state. ready: The environment is ready. stopped:
   * The environment is stopped. stopping: The environment is stopping.
   */
  status: StatusAwsCloud9OperationsApi;
  /** Any informational message about the status of the environment. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEnvironmentStatusResultSchema: Schema<DescribeEnvironmentStatusResult> =
  s.object<DescribeEnvironmentStatusResult>(
    {
      status: statusAwsCloud9OperationsApiSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
