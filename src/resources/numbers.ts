import { z } from 'zod';
import { APIResource } from '../resource.js';
import { stripNotGiven } from '../util.js';
import { PhoneNumberSchema, ProvisionedPhoneNumberSchema } from '../types/number.js';
import type {
  PhoneNumber,
  NumberListItem,
  NumberUpdateResponse,
  ProvisionedPhoneNumber,
} from '../types/number.js';
import type { NumberAvailableParams, NumberCreateParams, NumberUpdateParams } from '../types/number-params.js';

interface RequestOptions {
  extraHeaders?: Record<string, string>;
  extraQuery?: Record<string, unknown>;
  timeout?: number;
}

export class Numbers extends APIResource {
  /**
   * 번호를 발급합니다. 번호 풀에서 자동으로 배정되며 어떤 번호가 나올지는 지정할 수 없습니다.
   *
   * 웹훅으로 받으려면 `webhookUrl` 을, SIP 로 받으려면 `sip` 을 줍니다. `sip` 을 주면 요청 한 번으로 SIP
   * 엔드포인트·라우트를 만들고(같은 주소의 엔드포인트가 있으면 재사용) 번호를 연결합니다.
   * 웹훅 서버 없이 WebSocket 으로 바로 받으려면 `streamUrl`(`wss://`)을 줍니다(`routingType: "stream"`).
   * 셋 다 주지 않으면 `routingType: "webhook"` 이고 `webhookUrl` 이 비어 있어, 이어서 `update()` 로 착신 라우팅을 지정하세요.
   *
   * 회선 수 한도 안이면 문자 발신번호로도 자동 등록되며, 결과는 `smsSender` 에 실립니다.
   * `smsSender.registered` 가 `false` 여도 발급은 성공입니다 — 그 번호로 문자를 보내려면
   * `reason` 을 해결한 뒤 `senderNumbers.create()` 로 등록하세요.
   */
  async create(
    params: NumberCreateParams = {},
    options: RequestOptions = {},
  ): Promise<ProvisionedPhoneNumber> {
    const body = stripNotGiven({
      webhookUrl: params.webhookUrl,
      webhookMethod: params.webhookMethod,
      webhookHeaders: params.webhookHeaders,
      statusCallback: params.statusCallback,
      statusCallbackEvents: params.statusCallbackEvents,
      sip: params.sip ? stripNotGiven({ ...params.sip }) : undefined,
      streamUrl: params.streamUrl,
      streamAuthToken: params.streamAuthToken,
      number: params.number,
    });
    return this._client._post(`${this._basePath}/numbers`, {
      body: Object.keys(body).length ? body : undefined,
      castTo: ProvisionedPhoneNumberSchema,
      ...options,
    });
  }

  /**
   * 지금 골라서 발급할 수 있는 070 번호 후보를 조회합니다(최대 20개, 가장 오래 쉰 번호부터).
   * 고른 번호는 `create({ number })` 로 발급합니다. 후보를 잡아 두지 않으므로 그사이 다른 계정이 가져갈 수
   * 있습니다. 최근 30일 안에 다른 계정이 반납한 번호는 나오지 않습니다.
   */
  async available(params: NumberAvailableParams = {}, options: RequestOptions = {}): Promise<string[]> {
    const query = stripNotGiven({ contains: params.contains, limit: params.limit });
    const schema = z.object({ data: z.array(z.object({ number: z.string() }).passthrough()) }).passthrough();
    const result = await this._client._get(`${this._basePath}/numbers/available`, {
      castTo: schema,
      query: Object.keys(query).length ? query : undefined,
      ...options,
    });
    return result.data.map((item) => item.number);
  }

  /**
   * 등록된 번호 목록을 조회합니다. 페이지네이션과 필터가 없으며 보유한 번호가 한 번에 전부
   * 반환됩니다.
   */
  async list(options: RequestOptions = {}): Promise<NumberListItem[]> {
    const schema = z.object({ data: z.array(PhoneNumberSchema) }).passthrough();
    const result = await this._client._get(`${this._basePath}/numbers`, {
      castTo: schema,
      ...options,
    });
    return result.data;
  }

  /**
   * 번호 설정을 수정합니다. 착신 라우팅(webhook/agent/callflow/forward/sip/softphone/stream)과
   * webhook, 상태 통지, 받아쓰기 사전을 변경할 수 있습니다. 보낸 필드만 반영되고 생략한
   * 필드는 유지됩니다.
   *
   * 라우팅을 바꾸면 다른 라우팅 필드는 서버에서 자동으로 비워집니다. `agent` 에서
   * `webhook` 으로 되돌리면 `agentId` 가 null 이 되므로, 다시 `agent` 로 돌아갈 때
   * `agentId` 를 새로 지정해야 합니다.
   */
  async update(
    number: string,
    params: NumberUpdateParams = {},
    options: RequestOptions = {},
  ): Promise<NumberUpdateResponse> {
    const body = stripNotGiven({
      routingType: params.routingType,
      agentId: params.agentId,
      callFlowId: params.callFlowId,
      forwardTo: params.forwardTo,
      sipEndpointId: params.sipEndpointId,
      sipCredentialId: params.sipCredentialId,
      streamUrl: params.streamUrl,
      streamAuthToken: params.streamAuthToken,
      webhookUrl: params.webhookUrl,
      webhookMethod: params.webhookMethod,
      webhookHeaders: params.webhookHeaders,
      callContextUrl: params.callContextUrl,
      statusCallback: params.statusCallback,
      statusCallbackEvents: params.statusCallbackEvents,
      dictionaryId: params.dictionaryId,
      faxEnabled: params.faxEnabled,
    });
    return this._client._put(`${this._basePath}/numbers/${number}`, {
      body,
      castTo: PhoneNumberSchema,
      ...options,
    });
  }

  /**
   * 번호를 반납합니다. 번호는 풀로 복귀하며 되돌릴 수 없습니다. 같은 번호를 다시
   * 발급받는다는 보장이 없습니다.
   */
  async delete(
    number: string,
    options: { extraHeaders?: Record<string, string>; timeout?: number } = {},
  ): Promise<void> {
    await this._client._delete(`${this._basePath}/numbers/${number}`, options);
  }
}
