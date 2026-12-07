import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetFirewallManagementServiceNotificationChannelApiSchema,
  type XAmzTargetFirewallManagementServiceNotificationChannelApi,
} from "../models/xamz-target-firewall-management-service-notification-channel-api.js";
import {
  xAmzTargetGetNotificationChannelSchema,
  type XAmzTargetGetNotificationChannel,
} from "../models/xamz-target-get-notification-channel.js";
import {
  xAmzTargetPutNotificationChannelSchema,
  type XAmzTargetPutNotificationChannel,
} from "../models/xamz-target-put-notification-channel.js";
import type { Servers } from "../servers.js";

export class NotificationChannel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Notification Channel
   *
   * @remarks
   * Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification
   * Service (SNS) topic that is used to record Firewall Manager SNS logs.
   *
   * @returns Success
   *
   * @throws {@link NotificationChannel.DeleteNotificationChannelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteNotificationChannel(
    request: NotificationChannel.DeleteNotificationChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationChannel.DeleteNotificationChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNotificationChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetFirewallManagementServiceNotificationChannelApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationChannel.DeleteNotificationChannelError,
      },
      options,
    );
  }

  /**
   * Get Notification Channel
   *
   * @remarks
   * Information about the Amazon Simple Notification Service (SNS) topic that is used to record
   * Firewall Manager SNS logs.
   *
   * @returns Success
   *
   * @throws {@link NotificationChannel.GetNotificationChannelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getNotificationChannel(
    request: NotificationChannel.GetNotificationChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationChannel.GetNotificationChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetNotificationChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetNotificationChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationChannel.GetNotificationChannelError,
      },
      options,
    );
  }

  /**
   * Put Notification Channel
   *
   * @remarks
   * Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall
   * Manager uses to record SNS logs. To perform this action outside of the console, you must first
   * configure the SNS topic's access policy to allow the SnsRoleName to publish SNS logs. If the
   * SnsRoleName provided is a role other than the AWSServiceRoleForFMS service-linked role, this
   * role must have a trust relationship configured to allow the Firewall Manager service principal
   * fms.amazonaws.com to assume this role. For information about configuring an SNS access policy,
   * see Service roles for Firewall Manager in the Firewall Manager Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link NotificationChannel.PutNotificationChannelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFirewallManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putNotificationChannel(
    request: NotificationChannel.PutNotificationChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationChannel.PutNotificationChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutNotificationChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutNotificationChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationChannel.PutNotificationChannelError,
      },
      options,
    );
  }
}

export namespace NotificationChannel {
  export type DeleteNotificationChannelRequest = {
    xAmzTarget: XAmzTargetFirewallManagementServiceNotificationChannelApi;
  };

  export class DeleteNotificationChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotificationChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetNotificationChannelRequest = {
    xAmzTarget: XAmzTargetGetNotificationChannel;
  };

  export class GetNotificationChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetNotificationChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutNotificationChannelRequestParams = {
    xAmzTarget: XAmzTargetPutNotificationChannel;
  };

  export class PutNotificationChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutNotificationChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
