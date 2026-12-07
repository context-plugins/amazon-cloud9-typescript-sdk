import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServerErrorExceptionError = {
  message?: string;
  className?: string;
  code?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerErrorExceptionErrorSchema: Schema<InternalServerErrorExceptionError> =
  s.object<InternalServerErrorExceptionError>(
    {
      message: s.optional(s.string()),
      className: s.optional(s.string()),
      code: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
