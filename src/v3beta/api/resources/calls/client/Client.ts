import * as core from '../../../../core';
import type * as KoreaaitelApi from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { KoreaaitelApiError } from '../../../../http/errors/throwable-error';
import { Page } from '../../../../http/page';
import { requireCredential, resolveAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { KoreaaitelApiEnvironment } from '../../../../http/environment';
import { CallListV3, callListV3Response } from '../../../types/CallListV3';
import { ErrorV3 } from '../../../types/ErrorV3';
import { CallV3, callV3, callV3Response } from '../../../types/CallV3';
import { GetCallsRequest, ListCallsRequest } from './requests';
import { CallDetailV3, callDetailV3Response } from '../../../types/CallDetailV3';

export declare namespace CallsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Calls operations.
 * Provides methods to interact with Calls-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CallsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * 통화를 최근 시작한 순서로 조회합니다. 서로 다른 조건은 모두 만족해야 하고, 같은 이름을 반복한 값은 하나만 맞으면 됩니다.`nextCursor` 가 `null` 이 아니면 같은 조건에 `cursor` 로 넣어 다음 페이지를 조회합니다.
   * @param {KoreaaitelApi.ListCallsRequest} request
   * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {Page<KoreaaitelApi.CallV3, KoreaaitelApi.CallListV3>} - 통화 목록
   *
   * @throws {@link KoreaaitelApi.BadRequestError}
   * @throws {@link KoreaaitelApi.UnauthorizedError}
   * @throws {@link KoreaaitelApi.ForbiddenError}
   * @throws {@link KoreaaitelApi.TooManyRequestsError}
   * @throws {@link KoreaaitelApi.InternalServerError}
   * @throws {@link KoreaaitelApi.ServiceUnavailableError}
   * @throws {@link errors.KoreaaitelApiError}
   * @throws {@link errors.KoreaaitelApiTimeoutError}
   *
   * @example
   *     await client.calls.list()
   */
  public async list(
    request: KoreaaitelApi.ListCallsRequest = {},
    requestOptions?: CallsClient.RequestOptions,
  ): Promise<Page<KoreaaitelApi.CallV3, KoreaaitelApi.CallListV3>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<CallV3[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/calls')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(callV3),
        pagePath: ['data'],
        cursorPath: ['nextCursor'],
        cursorSchema: core.cast.identity<string>().nullable().optional(),
      })
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              await Supplier.get(resolvedConfig?.token),
              "Please provide 'token' when initializing the client",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: callListV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 429, 500, 503])
      .addQueryParam({
        key: 'from',
        value: request.from,
      })
      .addQueryParam({
        key: 'to',
        value: request.to,
      })
      .addQueryParam({
        key: 'number',
        value: request.number,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'direction',
        value: request.direction,
      })
      .addQueryParam({
        key: 'startedAfter',
        value: request.startedAfter,
      })
      .addQueryParam({
        key: 'startedBefore',
        value: request.startedBefore,
      })
      .addQueryParam({
        key: 'rootOnly',
        value: request.rootOnly,
      })
      .addQueryParam({
        key: 'batchId',
        value: request.batchId,
      })
      .addQueryParam({
        key: 'hangupCause',
        value: request.hangupCause,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
        isCursor: true,
      })
      .build();
    return this.client.loadCursorPaginated<KoreaaitelApi.CallListV3, KoreaaitelApi.CallV3>(
      _request,
    );
  }

  /**
   * 통화 하나와 전환 이력 전체를 조회합니다.
   * @param {KoreaaitelApi.GetCallsRequest} request
   * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<KoreaaitelApi.CallDetailV3>} - 통화
   *
   * @throws {@link KoreaaitelApi.BadRequestError}
   * @throws {@link KoreaaitelApi.UnauthorizedError}
   * @throws {@link KoreaaitelApi.ForbiddenError}
   * @throws {@link KoreaaitelApi.NotFoundError}
   * @throws {@link KoreaaitelApi.TooManyRequestsError}
   * @throws {@link KoreaaitelApi.InternalServerError}
   * @throws {@link KoreaaitelApi.ServiceUnavailableError}
   * @throws {@link errors.KoreaaitelApiError}
   * @throws {@link errors.KoreaaitelApiTimeoutError}
   *
   * @example
   *     await client.calls.get({
   *         callId: "callId"
   *     })
   */
  get(
    request: KoreaaitelApi.GetCallsRequest,
    requestOptions?: CallsClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.CallDetailV3> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: KoreaaitelApi.GetCallsRequest,
    requestOptions?: CallsClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.CallDetailV3>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/calls/{callId}')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              await Supplier.get(resolvedConfig?.token),
              "Please provide 'token' when initializing the client",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: callDetailV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 429, 500, 503])
      .addPathParam({
        key: 'callId',
        value: request.callId,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.CallDetailV3>(_request);
  }
}
