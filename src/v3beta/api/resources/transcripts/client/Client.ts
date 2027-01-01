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
import { requireCredential, resolveAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { KoreaaitelApiEnvironment } from '../../../../http/environment';
import { createTranscriptsRequestRequest } from '../types/CreateTranscriptsRequest';
import { TranscriptV3, transcriptV3Response } from '../../../types/TranscriptV3';
import { ErrorV3 } from '../../../types/ErrorV3';
import { CreateTranscriptsRequest, GetTranscriptsRequest } from './requests';
import { TranscriptDetailV3, transcriptDetailV3Response } from '../../../types/TranscriptDetailV3';

export declare namespace TranscriptsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Transcripts operations.
 * Provides methods to interact with Transcripts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TranscriptsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
 * 통화 녹음을 글로 옮기는 작업(전사)을 시작합니다.
시간이 걸리는 작업이라 응답에는 통화 내용이 없고 현재 상태만 있습니다. 결과는 `GET /v3/transcripts/{callId}`로 확인하세요.

**같은 통화를 다시 요청하면**
- 처리 중이거나 이미 끝난 전사는 새로 시작하지 않습니다. `200`과 현재 상태를 줍니다.
- 처리하다 실패한 전사(`transcription_failed`)는 다시 시작하고 `201`을 줍니다. 더 시도할 수 없으면 `409 retry_limit_exceeded`입니다.
- 녹음이 없거나 소리가 없어 실패한 전사는 `422`입니다.

**요금**
- 통화마다 전사가 끝났을 때 한 번만 나옵니다. 여러 번 요청해도 다시 나오지 않습니다.
- 실패한 전사와 말소리가 없는 통화는 요금이 나오지 않습니다.
 * @param {KoreaaitelApi.CreateTranscriptsRequest} request
 * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.TranscriptV3>} - 이미 처리 중이거나 끝난 전사입니다. 새로 시작하지 않았습니다.
 *
 * @throws {@link KoreaaitelApi.BadRequestError}
 * @throws {@link KoreaaitelApi.UnauthorizedError}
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
 *     await client.transcripts.create({
 *         callId: "callId"
 *     })
 */
  create(
    request: KoreaaitelApi.CreateTranscriptsRequest,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.TranscriptV3> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: KoreaaitelApi.CreateTranscriptsRequest,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.TranscriptV3>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v3/transcripts')
      .setRequestSchema(createTranscriptsRequestRequest)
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
        schema: transcriptV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: transcriptV3Response,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 422, 429, 500, 503])
      .setIdempotencyKeyHeaders(['Idempotency-Key'])
      .addHeaderParam({
        key: 'Idempotency-Key',
        value: request['Idempotency-Key'],
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ callId: request.callId })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.TranscriptV3>(_request);
  }

  /**
 * 통화 전사의 상태와 내용을 조회합니다.
처리 중이거나 실패한 전사도 `200`입니다. `status`로 구분하세요.
- `pending`: 처리 중입니다. 몇 초 간격으로 다시 조회하세요. 대부분 1분 안에 끝납니다.
- `completed`: 끝났습니다. 내용은 `segments`에 있습니다.
- `failed`: 실패했습니다. 이유는 `failureCode`에 있습니다.
 * @param {KoreaaitelApi.GetTranscriptsRequest} request
 * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.TranscriptDetailV3>} - 전사의 상태와 내용입니다.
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
 *     await client.transcripts.get({
 *         callId: "callId"
 *     })
 */
  get(
    request: KoreaaitelApi.GetTranscriptsRequest,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.TranscriptDetailV3> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: KoreaaitelApi.GetTranscriptsRequest,
    requestOptions?: TranscriptsClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.TranscriptDetailV3>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/transcripts/{callId}')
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
        schema: transcriptDetailV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 429, 500, 503])
      .addPathParam({
        key: 'callId',
        value: request.callId,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.TranscriptDetailV3>(_request);
  }
}
