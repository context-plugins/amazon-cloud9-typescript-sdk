import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentSchema, type Environment } from "./environment.js";

export type DescribeEnvironmentsResult = {
  /** Information about the environments that are returned. */
  environments?: Environment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEnvironmentsResultSchema: Schema<DescribeEnvironmentsResult> =
  s.object<DescribeEnvironmentsResult>(
    {
      environments: s.optional(s.array(s.lazy(() => environmentSchema))),
    },
    { additionalProperties: s.json() },
  );
