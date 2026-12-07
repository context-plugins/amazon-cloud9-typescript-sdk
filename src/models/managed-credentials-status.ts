import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the status of Amazon Web Services managed temporary credentials for the Cloud9
 * environment. Available values are: ENABLED_ON_CREATE ENABLED_BY_OWNER DISABLED_BY_DEFAULT
 * DISABLED_BY_OWNER DISABLED_BY_COLLABORATOR PENDING_REMOVAL_BY_COLLABORATOR
 * PENDING_REMOVAL_BY_OWNER FAILED_REMOVAL_BY_COLLABORATOR ENABLED_BY_OWNER DISABLED_BY_DEFAULT
 */
export const ManagedCredentialsStatus = {
  EnabledOnCreate: "ENABLED_ON_CREATE",
  EnabledByOwner: "ENABLED_BY_OWNER",
  DisabledByDefault: "DISABLED_BY_DEFAULT",
  DisabledByOwner: "DISABLED_BY_OWNER",
  DisabledByCollaborator: "DISABLED_BY_COLLABORATOR",
  PendingRemovalByCollaborator: "PENDING_REMOVAL_BY_COLLABORATOR",
  PendingStartRemovalByCollaborator: "PENDING_START_REMOVAL_BY_COLLABORATOR",
  PendingRemovalByOwner: "PENDING_REMOVAL_BY_OWNER",
  PendingStartRemovalByOwner: "PENDING_START_REMOVAL_BY_OWNER",
  FailedRemovalByCollaborator: "FAILED_REMOVAL_BY_COLLABORATOR",
  FailedRemovalByOwner: "FAILED_REMOVAL_BY_OWNER",
} as const;
export type ManagedCredentialsStatus =
  | (typeof ManagedCredentialsStatus)[keyof typeof ManagedCredentialsStatus]
  | (string & {});

export const managedCredentialsStatusSchema: EnumSchema<ManagedCredentialsStatus> =
  s.enumOf<ManagedCredentialsStatus>(ManagedCredentialsStatus);
