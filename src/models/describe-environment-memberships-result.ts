import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentMemberSchema, type EnvironmentMember } from "./environment-member.js";

export type DescribeEnvironmentMembershipsResult = {
  /** Information about the environment members for the environment. */
  memberships?: EnvironmentMember[];
  /**
   * If there are more than 25 items in the list, only the first 25 items are returned, along with a
   * unique string called a next token. To get the next batch of items in the list, call this
   * operation again, adding the next token to the call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEnvironmentMembershipsResultSchema: Schema<DescribeEnvironmentMembershipsResult> =
  s.object<DescribeEnvironmentMembershipsResult>(
    {
      memberships: s.optional(s.array(s.lazy(() => environmentMemberSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
