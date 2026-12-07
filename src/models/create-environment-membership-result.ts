import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentMemberSchema, type EnvironmentMember } from "./environment-member.js";

export type CreateEnvironmentMembershipResult = {
  membership: EnvironmentMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentMembershipResultSchema: Schema<CreateEnvironmentMembershipResult> =
  s.object<CreateEnvironmentMembershipResult>(
    {
      membership: environmentMemberSchema,
    },
    { additionalProperties: s.json() },
  );
