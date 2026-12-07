import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloud9EnvironmentsApiSchema,
  type XAmzTargetAwsCloud9EnvironmentsApi,
} from "../models/xamz-target-aws-cloud9-environments-api.js";
import {
  xAmzTargetCreateEnvironmentEc2Schema,
  type XAmzTargetCreateEnvironmentEc2,
} from "../models/xamz-target-create-environment-ec2.js";
import {
  xAmzTargetDescribeEnvironmentsSchema,
  type XAmzTargetDescribeEnvironments,
} from "../models/xamz-target-describe-environments.js";
import {
  xAmzTargetListEnvironmentsSchema,
  type XAmzTargetListEnvironments,
} from "../models/xamz-target-list-environments.js";
import {
  xAmzTargetUpdateEnvironmentSchema,
  type XAmzTargetUpdateEnvironment,
} from "../models/xamz-target-update-environment.js";
import type { Servers } from "../servers.js";

export class Environments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment EC2
   *
   * @remarks
   * Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon
   * EC2) instance, and then connects from the instance to the environment. Cloud9 is no longer
   * available to new customers. Existing customers of Cloud9 can continue to use the service as
   * normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link Environments.CreateEnvironmentEc2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironmentEc2(
    request: Environments.CreateEnvironmentEc2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Environments.CreateEnvironmentEc2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEnvironmentEC2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEnvironmentEc2Schema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Environments.CreateEnvironmentEc2Error,
      },
      options,
    );
  }

  /**
   * Delete Environment
   *
   * @remarks
   * Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the
   * environment, also terminates the instance. Cloud9 is no longer available to new customers.
   * Existing customers of Cloud9 can continue to use the service as normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link Environments.DeleteEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironment(
    request: Environments.DeleteEnvironmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Environments.DeleteEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEnvironment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloud9EnvironmentsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Environments.DeleteEnvironmentError,
      },
      options,
    );
  }

  /**
   * Describe Environments
   *
   * @remarks
   * Gets information about Cloud9 development environments. Cloud9 is no longer available to new
   * customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link Environments.DescribeEnvironmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEnvironments(
    request: Environments.DescribeEnvironmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Environments.DescribeEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEnvironments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEnvironmentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Environments.DescribeEnvironmentsError,
      },
      options,
    );
  }

  /**
   * List Environments
   *
   * @remarks
   * Gets a list of Cloud9 development environment identifiers. Cloud9 is no longer available to new
   * customers. Existing customers of Cloud9 can continue to use the service as normal. Learn more"
   * Cloud9 is no longer available to new customers. Existing customers of Cloud9 can continue to
   * use the service as normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link Environments.ListEnvironmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironments(
    request: Environments.ListEnvironmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Environments.ListEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEnvironments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEnvironmentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Environments.ListEnvironmentsError,
      },
      options,
    );
  }

  /**
   * Update Environment
   *
   * @remarks
   * Changes the settings of an existing Cloud9 development environment. Cloud9 is no longer
   * available to new customers. Existing customers of Cloud9 can continue to use the service as
   * normal. Learn more"
   *
   * @returns Success
   *
   * @throws {@link Environments.UpdateEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloud9Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironment(
    request: Environments.UpdateEnvironmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Environments.UpdateEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEnvironment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEnvironmentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Environments.UpdateEnvironmentError,
      },
      options,
    );
  }
}

export namespace Environments {
  export type CreateEnvironmentEc2RequestParams = {
    xAmzTarget: XAmzTargetCreateEnvironmentEc2;
  };

  export class CreateEnvironmentEc2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnvironmentEc2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEnvironmentRequestParams = {
    xAmzTarget: XAmzTargetAwsCloud9EnvironmentsApi;
  };

  export class DeleteEnvironmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEnvironmentsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEnvironments;
  };

  export class DescribeEnvironmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEnvironmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListEnvironmentsRequestParams = {
    xAmzTarget: XAmzTargetListEnvironments;
  };

  export class ListEnvironmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEnvironmentRequestParams = {
    xAmzTarget: XAmzTargetUpdateEnvironment;
  };

  export class UpdateEnvironmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnvironmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
