import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The connection type used for connecting to an Amazon EC2 environment. CONNECT_SSH is selected by
 * default.
 */
export const ConnectionTypeEnvironment = {
  ConnectSsh: "CONNECT_SSH",
  ConnectSsm: "CONNECT_SSM",
} as const;
export type ConnectionTypeEnvironment =
  | (typeof ConnectionTypeEnvironment)[keyof typeof ConnectionTypeEnvironment]
  | (string & {});

export const connectionTypeEnvironmentSchema: EnumSchema<ConnectionTypeEnvironment> =
  s.enumOf<ConnectionTypeEnvironment>(ConnectionTypeEnvironment);
