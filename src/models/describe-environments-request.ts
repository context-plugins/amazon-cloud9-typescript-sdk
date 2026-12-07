import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEnvironmentsRequest = {
  /** The IDs of individual environments to get information about. */
  environmentIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEnvironmentsRequestSchema: Schema<DescribeEnvironmentsRequest> =
  s.object<DescribeEnvironmentsRequest>(
    {
      environmentIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
