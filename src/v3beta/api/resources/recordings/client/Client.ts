import * as core from '../../../../core';
import type * as KoreaaitelApi from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  BinaryResponse,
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
import { RecordingV3, recordingV3Response } from '../../../types/RecordingV3';
import { ErrorV3 } from '../../../types/ErrorV3';
import { DownloadRecordingsRequest, GetRecordingsRequest } from './requests';

export declare namespace RecordingsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Recordings operations.
 * Provides methods to interact with Recordings-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RecordingsClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  protected downloadConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for download.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDownloadConfig(config: Partial<BaseClientOptions>): this {
    this.downloadConfig = config;
    return this;
  }

  /**
 * 통화 녹음의 상태를 조회합니다. 파일은 `GET /v3/recordings/{callId}/content`로 받습니다.
저장 중인 녹음도 `200`입니다. `status`로 구분하세요.
- `pending`: 통화 중이면 끝난 뒤에 조회하세요. 끝난 통화는 대부분 1초 안에 받을 수 있습니다.
- `completed`: 파일을 받을 수 있습니다.

통화가 끝난 뒤 녹음이 없으면 `404 recording_not_found`로 바뀝니다. 그때는 더 조회하지 마세요.

녹음 파일은 90일 동안 보관합니다. 콘솔에서 보관 기간을 12개월로 늘리거나 더 짧게 줄일 수 있습니다.
 * @param {KoreaaitelApi.GetRecordingsRequest} request
 * @param {RecordingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<KoreaaitelApi.RecordingV3>} - 녹음의 상태입니다.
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
 *     await client.recordings.get({
 *         callId: "callId"
 *     })
 */
  get(
    request: KoreaaitelApi.GetRecordingsRequest,
    requestOptions?: RecordingsClient.RequestOptions,
  ): HttpResponsePromise<KoreaaitelApi.RecordingV3> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: KoreaaitelApi.GetRecordingsRequest,
    requestOptions?: RecordingsClient.RequestOptions,
  ): Promise<WithRawResponse<KoreaaitelApi.RecordingV3>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/recordings/{callId}')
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
        schema: recordingV3Response,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 429, 500, 503])
      .addPathParam({
        key: 'callId',
        value: request.callId,
      })
      .build();
    return this.client.callWithRawResponse<KoreaaitelApi.RecordingV3>(_request);
  }

  /**
 * 통화 녹음 파일(WAV)을 받습니다. SDK가 파일 주소로 이동해 파일 내용을 돌려줍니다.
녹음을 저장하고 있으면 `409 recording_not_ready` 오류가 납니다. `recordings.get`의 `status`로 먼저 확인할 수 있습니다.
 * @param {KoreaaitelApi.DownloadRecordingsRequest} request
 * @param {RecordingsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<BinaryResponse>} - 녹음 파일(WAV)입니다.
 *
 * @throws {@link KoreaaitelApi.BadRequestError}
 * @throws {@link KoreaaitelApi.UnauthorizedError}
 * @throws {@link KoreaaitelApi.ForbiddenError}
 * @throws {@link KoreaaitelApi.NotFoundError}
 * @throws {@link KoreaaitelApi.ConflictError}
 * @throws {@link KoreaaitelApi.TooManyRequestsError}
 * @throws {@link KoreaaitelApi.InternalServerError}
 * @throws {@link KoreaaitelApi.ServiceUnavailableError}
 * @throws {@link errors.KoreaaitelApiError}
 * @throws {@link errors.KoreaaitelApiTimeoutError}
 *
 * @example
 *     await client.recordings.download({
 *         callId: "callId"
 *     })
 */
  download(
    request: KoreaaitelApi.DownloadRecordingsRequest,
    requestOptions?: RecordingsClient.RequestOptions,
  ): HttpResponsePromise<BinaryResponse> {
    return HttpResponsePromise.fromPromise(this.__download(request, requestOptions));
  }
  private async __download(
    request: KoreaaitelApi.DownloadRecordingsRequest,
    requestOptions?: RecordingsClient.RequestOptions,
  ): Promise<WithRawResponse<BinaryResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.downloadConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v3/recordings/{callId}/content')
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
        schema: core.cast.identity<unknown>(),
        contentType: ContentType.Binary,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 429, 500, 503])
      .addPathParam({
        key: 'callId',
        value: request.callId,
      })
      .build();
    return this.client.callWithRawResponse<BinaryResponse>(_request);
  }
}
