import type { RoutingType } from './number.js';

export interface NumberCreateParams {
  /** 수신 전화 처리용 Webhook URL. */
  webhookUrl?: string;
  /** Webhook 호출 HTTP 메서드. */
  webhookMethod?: 'POST' | 'GET';
  /** Webhook 호출 시 덧붙일 헤더. 키는 'X-' 로 시작해야 한다. */
  webhookHeaders?: Record<string, string>;
  /** 수신(inbound) 통화 상태 통지 URL. */
  statusCallback?: string;
  /** 구독할 상태 이벤트(공백 구분). 미지정 시 'initiated ringing answered completed'. */
  statusCallbackEvents?: string;
  /**
   * 발급과 함께 SIP 로 연결할 착신 주소. 주면 요청 한 번으로 SIP 엔드포인트·라우트를 만들고(같은 주소의
   * 엔드포인트가 있으면 재사용) 번호를 연결한다. webhookUrl·webhookHeaders 와 함께 줄 수 없다.
   */
  sip?: NumberCreateSipTarget;
  /**
   * 발급과 함께 받는 방식을 `stream` 으로 둘 WebSocket 주소(`wss://` 만). 주면 이 번호로 걸려 온 전화가
   * 웹훅·VoiceML 없이 그 WebSocket 에 Stream 프로토콜로 바로 연결된다.
   * webhookUrl·webhookHeaders·sip 와 함께 줄 수 없다.
   */
  streamUrl?: string;
  /**
   * stream 연결 업그레이드 요청에 `Authorization: Bearer <토큰>` 으로 실을 토큰. `streamUrl` 과 함께만 줄 수 있다.
   * 영문·숫자·`-._~+/`(끝에 `=` 허용)만 받으며, 응답에는 끝 4자리(`streamAuthTokenHint`)만 돌아온다.
   */
  streamAuthToken?: string;
  /** 직접 고른 070 번호(`numbers.available()` 결과). 없으면 자동 배정. 그사이 다른 계정이 가져가면 409 NUMBER_UNAVAILABLE. */
  number?: string;
}

export interface NumberAvailableParams {
  /** 번호에 포함될 숫자 2~8자리. 예: '1234' */
  contains?: string;
  /** 돌려줄 최대 개수(1~20). */
  limit?: number;
}

export interface NumberCreateSipTarget {
  /** 착신을 보낼 SIP 주소. 예: 'sip:proj_abc@sip.api.openai.com;transport=tls' */
  uri: string;
  /** 시그널링 전송 방식. 기본 'udp'. */
  transport?: 'udp' | 'tls';
  /** 음성 암호화. 'sdes' 는 transport='tls' 일 때만. 기본 'rtp'. */
  mediaCrypto?: 'rtp' | 'sdes';
  /** 새로 만들 엔드포인트 이름. 없으면 「070 <번호>」. */
  endpointName?: string;
}

export interface NumberUpdateParams {
  /** 착신 라우팅 모드. */
  routingType?: RoutingType;
  /** routingType='agent' 일 때 필수. 같은 계정의 에이전트 id. */
  agentId?: string | null;
  /** routingType='callflow' 일 때 필수. 같은 계정의 콜 플로우 id. */
  callFlowId?: string | null;
  /** routingType='forward' 일 때 필수. 같은 계정이 보유한 번호. */
  forwardTo?: string | null;
  /** routingType='sip' 일 때 필수. SipEndpoint id. */
  sipEndpointId?: string | null;
  /** routingType='softphone' 일 때 필수. 등록 단말의 SIP credential id. */
  sipCredentialId?: string | null;
  /**
   * routingType='stream' 일 때 연결할 WebSocket 주소(`wss://` 만). 이미 저장돼 있으면 routingType 만 바꿔도 된다.
   * 빈 문자열 = 지움(routingType='stream' 인 번호에서는 지울 수 없음).
   */
  streamUrl?: string | null;
  /** stream 연결 요청에 `Authorization: Bearer` 로 실을 토큰. 빈 문자열 = 지움. */
  streamAuthToken?: string | null;
  /** 수신 전화 처리용 Webhook URL. */
  webhookUrl?: string;
  /** Webhook 호출 HTTP 메서드. */
  webhookMethod?: 'POST' | 'GET';
  /** Webhook 호출 시 덧붙일 헤더. */
  webhookHeaders?: Record<string, string> | null;
  /** routingType='agent' 에서 통화별 컨텍스트를 조회할 endpoint. */
  callContextUrl?: string | null;
  /** 수신(inbound) 통화 상태 통지 URL. */
  statusCallback?: string | null;
  /** 구독할 상태 이벤트(공백 구분). */
  statusCallbackEvents?: string | null;
  /** 이 번호의 통화 전사에 적용할 받아쓰기 사전 id. */
  dictionaryId?: string | null;
  /** 이 번호로 팩스도 받을지. 070·지역번호·대표번호를 agent·callflow·webhook·stream 으로 받을 때 동작한다. */
  faxEnabled?: boolean;
}
