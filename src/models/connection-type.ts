import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The connection type used for connecting to an Amazon EC2 environment. Valid values are
 * CONNECT_SSH (default) and CONNECT_SSM (connected through Amazon EC2 Systems Manager). For more
 * information, see Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager in the Cloud9
 * User Guide.
 */
export const ConnectionType = {
  ConnectSsh: "CONNECT_SSH",
  ConnectSsm: "CONNECT_SSM",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
