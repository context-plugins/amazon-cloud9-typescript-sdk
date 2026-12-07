import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentMemberSchema, type EnvironmentMember } from "./environment-member.js";

export type UpdateEnvironmentMembershipResult = {
  membership?: EnvironmentMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentMembershipResultSchema: Schema<UpdateEnvironmentMembershipResult> =
  s.object<UpdateEnvironmentMembershipResult>(
    {
      membership: s.optional(s.lazy(() => environmentMemberSchema)),
    },
    { additionalProperties: s.json() },
  );
