import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEnvironmentsRequest = {
  /**
   * During a previous call, if there are more than 25 items in the list, only the first 25 items
   * are returned, along with a unique string called a next token. To get the next batch of items in
   * the list, call this operation again, adding the next token to the call. To get all of the items
   * in the list, keep calling this operation with each subsequent next token that is returned,
   * until no more next tokens are returned.
   */
  nextToken?: string;
  /** The maximum number of environments to get identifiers for. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentsRequestSchema: Schema<ListEnvironmentsRequest> =
  s.object<ListEnvironmentsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
