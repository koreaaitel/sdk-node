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
import { CreateCallsRequest, GetCallsRequest, ListCallsRequest } from './requests';
import { createCallsRequestRequest } from '../types/CreateCallsRequest';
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

  protected createConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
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
 * 통화 목록을 최신순으로 조회합니다. 통화 기록은 12개월 동안 보관합니다.
**필터**
- 여러 필터를 함께 쓰면 모두 만족하는 통화만 조회합니다. 예: `status=completed&direction=outbound`
- 같은 필터에 값을 여러 개 넣으면 그중 하나라도 맞는 통화를 조회합니다. 예: `status=busy&status=no_answer`

**다음 페이지**
- 응답의 `nextCursor` 값을 `cursor`에 넣어 다시 요청하세요. 필터는 그대로 두어야 합니다.
- `nextCursor`가 `null`이면 마지막 페이지입니다.

**주기적으로 받아 갈 때**
- 지난번 조회한 시각보다 4시간 앞선 시각을 `startedAfter`에 넣으세요. 끝난 뒤에야 목록에 나오는 통화가 있습니다.
- `callId`를 기준으로 저장하면 중복되지 않습니다.
- 진행 중이던 통화는 `callId`로 다시 조회하세요.

통화 번호를 지정한 API 키는 그 번호의 통화만 받습니다. 모든 통화가 필요하면 번호를 지정하지 않은 키를 쓰세요.
 * @param {KoreaaitelApi.ListCallsRequest} request
 * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<KoreaaitelApi.CallV3, KoreaaitelApi.CallListV3>} - 통화 목록입니다. 조건에 맞는 통화가 없으면 `data`가 빈 배열입니다.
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
 * 전화를 한 통 겁니다.
두 가지를 정하세요.
- 어떤 번호로 걸지: `from`. 내 번호가 아니면 `callerIdMode`도 넣으세요.
- 상대가 받으면 무엇이 통화를 처리할지: `handler`

`201`은 통화를 만들었다는 뜻입니다. 상대가 받았는지는 `GET /v3/calls/{callId}`나 `statusCallback`으로 확인하세요.

**두 번 걸지 않으려면**
- 통화마다 새 `Idempotency-Key`를 넣으세요. 응답이 없거나 `5xx`면 같은 키로 다시 요청하세요.
- 키는 24시간 동안 유지됩니다. 그 뒤에 같은 키로 요청하면 새로 겁니다.
- 키 없이 요청했다면 1분쯤 기다린 뒤 통화 목록에서 확인하세요. 받는 번호와 시작 시각으로 찾습니다.
- `customer_mobile`은 키를 꼭 넣으세요. 고객을 기다리는 통화는 목록에 나오지 않습니다.
 * @param {KoreaaitelApi.CreateCallsRequest} request
 * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.CallDetailV3>} - 통화를 만들었습니다. 상대가 받았다는 뜻은 아닙니다.
걸지 못한 통화도 `201`일 수 있습니다. 이때 `status`는 `failed`이고 이유는 `failureCode`에 있습니다.

이유를 해결하고 다시 걸 때는 새 `Idempotency-Key`를 넣으세요. 같은 키로는 처음 응답을 다시 받습니다.
 *
 * @throws {@link KoreaaitelApi.BadRequestError}
 * @throws {@link KoreaaitelApi.UnauthorizedError}
 * @throws {@link KoreaaitelApi.PaymentRequiredError}
 * @throws {@link KoreaaitelApi.ForbiddenError}
 * @throws {@link KoreaaitelApi.NotFoundError}
 * @throws {@link KoreaaitelApi.ConflictError}
 * @throws {@link KoreaaitelApi.UnprocessableEntityError}
 * @throws {@link KoreaaitelApi.TooManyRequestsError}
 * @throws {@link KoreaaitelApi.InternalServerError}
 * @throws {@link KoreaaitelApi.ServiceUnavailableError}
 * @throws {@link errors.KoreaaitelApiError}
 * @throws {@link errors.KoreaaitelApiTimeoutError}
 *
 * @example
 *     await client.calls.create({
 *         to: "to",
 *         handler: {
 *             type: "voiceml"
 *         }
 *     })
 */
  create(
    request: KoreaaitelApi.CreateCallsRequest,
    requestOptions?: CallsClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.CallDetailV3> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: KoreaaitelApi.CreateCallsRequest,
    requestOptions?: CallsClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.CallDetailV3>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v3/calls')
      .setRequestSchema(createCallsRequestRequest)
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
        status: 201,
      })
      .setIdempotencyKeyHeaders(['Idempotency-Key'])
      .addHeaderParam({
        key: 'Idempotency-Key',
        value: request['Idempotency-Key'],
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        to: request.to,
        from: request.from,
        callerIdMode: request.callerIdMode,
        callToken: request.callToken,
        handler: request.handler,
        ringTimeoutSeconds: request.ringTimeoutSeconds,
        maxDurationSeconds: request.maxDurationSeconds,
        sendDigits: request.sendDigits,
        record: request.record,
        machineDetection: request.machineDetection,
        metadata: request.metadata,
        statusCallback: request.statusCallback,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.CallDetailV3>(_request);
  }

  /**
 * 통화 하나를 조회합니다.
목록에 없는 네 가지를 더 줍니다.
- `transfers`: 전환을 시도한 기록 전체
- `callerAccess`: 발신자가 먼저 걸어야 하는 통화의 접속번호
- `failureCode`: 통화를 만들었지만 걸지 못한 이유
- `metadata`: 통화를 걸 때 붙인 값
 * @param {KoreaaitelApi.GetCallsRequest} request
 * @param {CallsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.CallDetailV3>} - 통화 정보입니다.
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
