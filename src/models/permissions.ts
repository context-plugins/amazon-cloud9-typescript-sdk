import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of environment member permissions you want to associate with this environment member.
 * Available values include: read-only: Has read-only access to the environment. read-write: Has
 * read-write access to the environment.
 */
export const Permissions = {
  ReadWrite: "read-write",
  ReadOnly: "read-only",
} as const;
export type Permissions = (typeof Permissions)[keyof typeof Permissions] | (string & {});

export const permissionsSchema: EnumSchema<Permissions> = s.enumOf<Permissions>(Permissions);
