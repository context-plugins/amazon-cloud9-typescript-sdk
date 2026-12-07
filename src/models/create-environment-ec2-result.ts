import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEnvironmentEc2Result = {
  /** The ID of the environment that was created. */
  environmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentEc2ResultSchema: Schema<CreateEnvironmentEc2Result> =
  s.object<CreateEnvironmentEc2Result>(
    {
      environmentId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
