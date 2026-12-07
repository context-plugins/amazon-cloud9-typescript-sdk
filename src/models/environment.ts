import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionTypeEnvironmentSchema,
  type ConnectionTypeEnvironment,
} from "./connection-type-environment.js";
import { environmentLifecycleSchema, type EnvironmentLifecycle } from "./environment-lifecycle.js";
import {
  managedCredentialsStatusSchema,
  type ManagedCredentialsStatus,
} from "./managed-credentials-status.js";
import { typeSchema, type Type } from "./type.js";

export type Environment = {
  /** The ID of the environment. */
  id?: string;
  /** The name of the environment. */
  name?: string;
  /** The description for the environment. */
  description?: string;
  /**
   * The type of environment. Valid values include the following: ec2: An Amazon Elastic Compute
   * Cloud (Amazon EC2) instance connects to the environment. ssh: Your own server connects to the
   * environment.
   */
  type: Type;
  /**
   * The connection type used for connecting to an Amazon EC2 environment. CONNECT_SSH is selected
   * by default.
   */
  connectionType?: ConnectionTypeEnvironment;
  /** The Amazon Resource Name (ARN) of the environment. */
  arn: string;
  /** The Amazon Resource Name (ARN) of the environment owner. */
  ownerArn: string;
  lifecycle?: EnvironmentLifecycle;
  /**
   * Describes the status of Amazon Web Services managed temporary credentials for the Cloud9
   * environment. Available values are: ENABLED_ON_CREATE ENABLED_BY_OWNER DISABLED_BY_DEFAULT
   * DISABLED_BY_OWNER DISABLED_BY_COLLABORATOR PENDING_REMOVAL_BY_COLLABORATOR
   * PENDING_REMOVAL_BY_OWNER FAILED_REMOVAL_BY_COLLABORATOR ENABLED_BY_OWNER DISABLED_BY_DEFAULT
   */
  managedCredentialsStatus?: ManagedCredentialsStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentSchema: Schema<Environment> = s.object<Environment>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    type: typeSchema,
    connectionType: s.optional(s.lazy(() => connectionTypeEnvironmentSchema)),
    arn: s.string(),
    ownerArn: s.string(),
    lifecycle: s.optional(s.lazy(() => environmentLifecycleSchema)),
    managedCredentialsStatus: s.optional(s.lazy(() => managedCredentialsStatusSchema)),
  },
  { additionalProperties: s.json() },
);
