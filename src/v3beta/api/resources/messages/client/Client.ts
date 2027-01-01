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
import { MessageListV3, messageListV3Response } from '../../../types/MessageListV3';
import { ErrorV3 } from '../../../types/ErrorV3';
import { MessageV3, messageV3, messageV3Response } from '../../../types/MessageV3';
import { CreateMessagesRequest, GetMessagesRequest, ListMessagesRequest } from './requests';
import { createMessagesRequestRequest } from '../types/CreateMessagesRequest';

export declare namespace MessagesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Messages operations.
 * Provides methods to interact with Messages-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MessagesClient extends BaseService {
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
 * 보내고 받은 메시지 목록을 최신순으로 조회합니다. 문자, 알림톡, 브랜드 메시지가 모두 나옵니다.
메시지 기록은 12개월 동안 보관합니다. 통화 번호를 지정한 API 키로 요청하면 `403 insufficient_scope`를 받습니다.

**필터**
- 여러 필터를 함께 쓰면 모두 만족하는 메시지만 조회합니다. 예: `status=failed&direction=outbound`
- 같은 필터에 값을 여러 개 넣으면 그중 하나라도 맞는 메시지를 조회합니다. 예: `type=text&type=alimtalk`

**다음 페이지**
- 응답의 `nextCursor` 값을 `cursor`에 넣어 다시 요청하세요. 필터는 그대로 두어야 합니다.
- `nextCursor`가 `null`이면 마지막 페이지입니다.

**주기적으로 받아 갈 때**
- 지난번 조회한 시각보다 30분 앞선 시각을 `createdAfter`에 넣으세요. 받은 문자가 늦게 들어올 수 있습니다.
- `messageId`를 기준으로 저장하면 중복되지 않습니다.
- `queued`였던 메시지는 `messageId`로 다시 조회하세요.
 * @param {KoreaaitelApi.ListMessagesRequest} request
 * @param {MessagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<KoreaaitelApi.MessageV3, KoreaaitelApi.MessageListV3>} - 메시지 목록입니다. 조건에 맞는 메시지가 없으면 `data`가 빈 배열입니다.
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
 *     await client.messages.list()
 */
  public async list(
    request: KoreaaitelApi.ListMessagesRequest = {},
    requestOptions?: MessagesClient.RequestOptions,
  ): Promise<Page<KoreaaitelApi.MessageV3, KoreaaitelApi.MessageListV3>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<MessageV3[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/messages')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(messageV3),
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
        schema: messageListV3Response,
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
        key: 'type',
        value: request.type,
      })
      .addQueryParam({
        key: 'textFormat',
        value: request.textFormat,
      })
      .addQueryParam({
        key: 'direction',
        value: request.direction,
      })
      .addQueryParam({
        key: 'createdAfter',
        value: request.createdAfter,
      })
      .addQueryParam({
        key: 'createdBefore',
        value: request.createdBefore,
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
    return this.client.loadCursorPaginated<KoreaaitelApi.MessageListV3, KoreaaitelApi.MessageV3>(
      _request,
    );
  }

  /**
 * 문자나 카카오 알림톡을 한 사람에게 보냅니다.
`type`에 종류를 넣고, 같은 이름의 필드에 내용을 넣으세요.
- `text`: 문자
- `alimtalk`: 카카오 알림톡

`201`은 보내기로 기록했다는 뜻입니다. 상대가 받았는지는 `GET /v3/messages/{messageId}`로 확인하세요.

**두 번 보내지 않으려면**
- 메시지마다 새 `Idempotency-Key`를 넣으세요. 응답이 없거나 `5xx`면 같은 키로 다시 보내세요.
- 키는 24시간 동안 유지됩니다. 그 뒤에 같은 키로 보내면 새 메시지로 보냅니다.
- 키 없이 보냈다면 1분쯤 기다린 뒤 메시지 목록에서 보냈는지 확인하세요.
 * @param {KoreaaitelApi.CreateMessagesRequest} request
 * @param {MessagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.MessageV3>} - 메시지를 보내기로 기록했습니다.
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
 *     await client.messages.create({
 *         from: "from",
 *         to: "to",
 *         type: "text"
 *     })
 */
  create(
    request: KoreaaitelApi.CreateMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.MessageV3> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: KoreaaitelApi.CreateMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.MessageV3>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v3/messages')
      .setRequestSchema(createMessagesRequestRequest)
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
        schema: messageV3Response,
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
        from: request.from,
        to: request.to,
        type: request.type,
        text: request.text,
        alimtalk: request.alimtalk,
        fallback: request.fallback,
        managedNumber: request.managedNumber,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.MessageV3>(_request);
  }

  /**
   * 메시지 하나를 조회합니다. 응답은 목록의 메시지와 같은 모양입니다. 통화 번호를 지정한 API 키로 요청하면 `403 insufficient_scope`를 받습니다.
   * @param {KoreaaitelApi.GetMessagesRequest} request
   * @param {MessagesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<KoreaaitelApi.MessageV3>} - 메시지 정보입니다.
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
   *     await client.messages.get({
   *         messageId: "messageId"
   *     })
   */
  get(
    request: KoreaaitelApi.GetMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.MessageV3> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: KoreaaitelApi.GetMessagesRequest,
    requestOptions?: MessagesClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.MessageV3>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/messages/{messageId}')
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
        schema: messageV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 429, 500, 503])
      .addPathParam({
        key: 'messageId',
        value: request.messageId,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.MessageV3>(_request);
  }
}
