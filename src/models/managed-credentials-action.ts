import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary
 * credentials for an Cloud9 environment by using one of the following values: ENABLE DISABLE Only
 * the environment owner can change the status of managed temporary credentials. An
 * AccessDeniedException is thrown if an attempt to turn on or turn off managed temporary
 * credentials is made by an account that's not the environment owner.
 */
export const ManagedCredentialsAction = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type ManagedCredentialsAction =
  | (typeof ManagedCredentialsAction)[keyof typeof ManagedCredentialsAction]
  | (string & {});

export const managedCredentialsActionSchema: EnumSchema<ManagedCredentialsAction> =
  s.enumOf<ManagedCredentialsAction>(ManagedCredentialsAction);
