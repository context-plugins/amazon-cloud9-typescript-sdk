import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEnvironmentsResult = {
  /**
   * If there are more than 25 items in the list, only the first 25 items are returned, along with a
   * unique string called a next token. To get the next batch of items in the list, call this
   * operation again, adding the next token to the call.
   */
  nextToken?: string;
  /** The list of environment identifiers. */
  environmentIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentsResultSchema: Schema<ListEnvironmentsResult> = s.object<ListEnvironmentsResult>(
  {
    nextToken: s.optional(s.string()),
    environmentIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
