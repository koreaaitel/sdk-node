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
 * 통화 하나의 전사를 만듭니다. 바로 끝나지 않으므로 응답은 전사의 현재 상태입니다.
전사는 통화마다 하나이고 요금도 한 번만 나옵니다. 이미 처리 중이거나 끝난 통화를 다시 요청하면 새로 만들지 않고 `200` 과 현재 상태를 줍니다.
 * @param {KoreaaitelApi.CreateTranscriptsRequest} request
 * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.TranscriptV3>} - 이미 처리 중이거나 끝난 전사입니다. 새로 만들지 않았습니다.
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
   * 통화 하나의 전사 상태와 내용을 조회합니다. 전사를 요청한 적이 없으면 `404 transcript_not_found` 입니다.
   * @param {KoreaaitelApi.GetTranscriptsRequest} request
   * @param {TranscriptsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<KoreaaitelApi.TranscriptDetailV3>} - 전사의 상태와 내용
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
