import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteEnvironmentMembershipSchema,
  type XAmzTargetDeleteEnvironmentMembership,
} from "../models/xamz-target-delete-environment-membership.js";
import {
  xAmzTargetDescribeEnvironmentMembershipsSchema,
  type XAmzTargetDescribeEnvironmentMemberships,
} from "../models/xamz-target-describe-environment-memberships.js";
import {
  xAmzTargetUpdateEnvironmentMembershipSchema,
  type XAmzTargetUpdateEnvironmentMembership,
} from "../models/xamz-target-update-environment-membership.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class EnvironmentMembership {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment Membership
   *
   * @remarks
   * Adds an environment member to an Cloud9 development environment. Cloud9 is no longer available
   * to new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn
   * more"
   *
   * @returns Success
   *
   * @throws {@link EnvironmentMembership.CreateEnvironmentMembershipError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironmentMembership(
    request: EnvironmentMembership.CreateEnvironmentMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EnvironmentMembership.CreateEnvironmentMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEnvironmentMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EnvironmentMembership.CreateEnvironmentMembershipError,
      },
      options,
    );
  }

  /**
   * Delete Environment Membership
   *
   * @remarks
   * Deletes an environment member from a development environment. Cloud9 is no longer available to
   * new customers. Existing customers of Cloud9 can continue to use the service as normal. Learn
   * more"
   *
   * @returns Success
   *
   * @throws {@link EnvironmentMembership.DeleteEnvironmentMembershipError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironmentMembership(
    request: EnvironmentMembership.DeleteEnvironmentMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EnvironmentMembership.DeleteEnvironmentMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEnvironmentMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteEnvironmentMembershipSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EnvironmentMembership.DeleteEnvironmentMembershipError,
      },
      options,
    );
  }

  /**
   * Describe Environment Memberships
   *
   * @remarks
   * Gets information about environment members for an Cloud9 development environment. Cloud9 is no
   * longer available to new customers. Existing customers of Cloud9 can continue to use the service
   * as normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link EnvironmentMembership.DescribeEnvironmentMembershipsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEnvironmentMemberships(
    request: EnvironmentMembership.DescribeEnvironmentMembershipsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EnvironmentMembership.DescribeEnvironmentMembershipsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEnvironmentMemberships"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEnvironmentMembershipsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EnvironmentMembership.DescribeEnvironmentMembershipsError,
      },
      options,
    );
  }

  /**
   * Update Environment Membership
   *
   * @remarks
   * Changes the settings of an existing environment member for an Cloud9 development environment.
   * Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to
   * use the service as normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link EnvironmentMembership.UpdateEnvironmentMembershipError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironmentMembership(
    request: EnvironmentMembership.UpdateEnvironmentMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EnvironmentMembership.UpdateEnvironmentMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEnvironmentMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateEnvironmentMembershipSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EnvironmentMembership.UpdateEnvironmentMembershipError,
      },
      options,
    );
  }
}

export namespace EnvironmentMembership {
  export type CreateEnvironmentMembershipRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateEnvironmentMembershipError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnvironmentMembershipError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEnvironmentMembershipRequestParams = {
    xAmzTarget: XAmzTargetDeleteEnvironmentMembership;
  };

  export class DeleteEnvironmentMembershipError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentMembershipError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEnvironmentMembershipsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEnvironmentMemberships;
  };

  export class DescribeEnvironmentMembershipsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEnvironmentMembershipsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEnvironmentMembershipRequestParams = {
    xAmzTarget: XAmzTargetUpdateEnvironmentMembership;
  };

  export class UpdateEnvironmentMembershipError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnvironmentMembershipError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
