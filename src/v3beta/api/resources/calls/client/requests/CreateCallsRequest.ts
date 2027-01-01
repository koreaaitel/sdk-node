import {
  CreateCallsRequestCallerIdMode,
  createCallsRequestCallerIdMode,
} from '../../types/CreateCallsRequestCallerIdMode';
import {
  CreateCallsRequestHandler,
  createCallsRequestHandler,
} from '../../types/CreateCallsRequestHandler';
import {
  CreateCallsRequestMachineDetection,
  createCallsRequestMachineDetection,
} from '../../types/CreateCallsRequestMachineDetection';
import {
  CreateCallsRequestStatusCallback,
  createCallsRequestStatusCallback,
} from '../../types/CreateCallsRequestStatusCallback';
import { CreateCallsRequestHandlerType } from '../../types/CreateCallsRequestHandlerType';
import { CreateCallsRequestHandlerVoiceml } from '../../types/CreateCallsRequestHandlerVoiceml';
import { CreateCallsRequestHandlerAgent } from '../../types/CreateCallsRequestHandlerAgent';
import { CreateCallsRequestHandlerCallFlow } from '../../types/CreateCallsRequestHandlerCallFlow';
import { CreateCallsRequestHandlerSdkAgent } from '../../types/CreateCallsRequestHandlerSdkAgent';
import { CreateCallsRequestHandlerVoicemlMethod } from '../../types/CreateCallsRequestHandlerVoicemlMethod';
import { CreateCallsRequestHandlerVoicemlFallbackMethod } from '../../types/CreateCallsRequestHandlerVoicemlFallbackMethod';
import { CreateCallsRequestStatusCallbackEvents } from '../../../../types/CreateCallsRequestStatusCallbackEvents';
import { CreateCallsRequestStatusCallbackEventsItem } from '../../types/CreateCallsRequestStatusCallbackEventsItem';

export interface CreateCallsRequest {
  /**
   * 같은 요청이 두 번 처리되지 않게 하는 고유한 값입니다. 요청마다 새 UUID를 만들어 넣으세요.
   *
   * 응답을 받지 못했거나 `5xx`를 받아 다시 보낼 때는 같은 키를 쓰세요. 키는 24시간 동안 유지됩니다.
   *
   * `2xx`를 받은 뒤 실패한 일을 처음부터 다시 할 때는 새 키를 쓰세요. 같은 키로는 처음 응답만 다시 받습니다.
   *
   * **같은 키로 다시 보내면**
   * - 본문이 같으면 처음 응답을 그대로 줍니다. 처음 요청이 중간에 끊겼으면 지금 상태를 줄 수도 있습니다.
   * - 처음 요청을 아직 처리하고 있으면 `409 idempotency_in_progress`입니다.
   * - 본문이 다르면 `422 idempotency_key_reused`입니다.
   * - 처음 요청이 `4xx`나 `5xx`로 끝났으면 새 요청으로 처리합니다.
   *
   * **형식**
   * - 공백과 큰따옴표가 없는 영문, 숫자, 기호 1~255자입니다.
   * - 값 전체를 큰따옴표로 감싸도 됩니다.
   */
  'Idempotency-Key'?: string;
  /**
   * 전화를 받을 번호입니다.
   *
   * `+821012345678`, `01012345678`, `010-1234-5678`, `15880000` 형식을 모두 받습니다. 해외 번호는 `+`로 시작해야 합니다.
   *
   * - `from`이 국내 번호이면 해외로 걸 때 계정 승인이 필요합니다.
   * - `from`이 `+1` 번호이면 미국과 캐나다로만 걸 수 있습니다.
   */
  to: string;
  /**
   * 발신번호입니다. 형식은 `to`와 같습니다. 응답의 `from`에도 이 번호가 나옵니다.
   *
   * 보통 이 계정의 번호를 넣습니다. 다른 번호로 걸려면 `callerIdMode`를 함께 넣으세요.
   *
   * [통화 발신번호 표기](https://koreaaitel.com/docs/presentation-numbers)를 연결한 번호이면 상대에게 그 표기 번호가 보입니다. 응답에는 나오지 않습니다.
   */
  from?: string;
  /**
   * 상대에게 어떤 번호를 표시할지입니다. 생략하면 `account_number`입니다.
   *
   * - `account_number`: 이 계정의 번호. `from`을 꼭 넣으세요.
   * - `shared_010`: 공용 010 번호 중 하나. 표시된 번호는 `presentedFrom`에 있습니다. 다른 방식은 `presentedFrom`이 `null`입니다. `from`은 생략할 수 있습니다.
   * - `original_caller`: 걸려 온 통화의 발신자 번호. `from` 대신 `callToken`을 넣으세요.
   * - `customer_mobile`: 내 서비스를 쓰는 고객의 휴대전화 번호. `from`에 그 010 번호를 넣으세요.
   *
   * `account_number`가 아닌 방식은 계정마다 먼저 열어야 하고, 국내 번호로만 걸 수 있습니다.
   *
   * ``original_caller`로 걸 때`
   * - 걸려 온 통화와 따로 새 통화를 겁니다. 두 통화는 저절로 이어지지 않습니다.
   * - 두 통화의 소리를 잇는 일은 내 서버에서 해야 합니다. [CallToken](https://koreaaitel.com/docs/call-token)을 참고하세요.
   *
   * ``customer_mobile`로 걸 때`
   * 1. 응답의 `status`는 `awaiting_caller`이고 접속번호는 `callerAccess`에 있습니다.
   * 2. 접속번호를 고객에게 보여 주세요. 고객은 `from` 휴대전화로 3분 안에 접속번호로 걸어야 합니다.
   * 3. 고객이 걸면 확인한 뒤 같은 `callId`로 `to`에 겁니다. 걸지 않으면 `expired`로 끝납니다.
   *
   * `shared_010`에 이 계정의 번호를 `from`으로 넣으면 그 번호의 통화로 남습니다. 생략하면 응답의 `from`에도 공용 010 번호가 나옵니다.
   */
  callerIdMode?: CreateCallsRequestCallerIdMode;
  /**
   * 걸려 온 통화의 웹훅에서 받은 `CallToken`입니다. `callerIdMode`가 `original_caller`일 때만 넣습니다.
   *
   * 그 통화가 이어지는 동안에만 쓸 수 있습니다. 표시할 번호는 이 값으로 정해집니다.
   */
  callToken?: string;
  /**
   * 상대가 받은 뒤 통화를 처리할 곳입니다. `type`에 종류를 넣고, 같은 이름의 필드에 내용을 넣으세요.
   *
   * `sdk_agent`는 `from`이 있으면 `type`만 넣습니다.
   */
  handler: CreateCallsRequestHandler;
  /** 상대가 받기를 기다리는 시간(초)입니다. 1~600이고 생략하면 30입니다. 지나면 `no_answer`로 끝납니다. */
  ringTimeoutSeconds?: number;
  /**
   * 최대 통화 시간(초)입니다. 30~43200이고, 생략하면 제한하지 않습니다.
   *
   * 상대가 받은 때부터 셉니다. 대기와 전환 중에도 셉니다. 실제로는 몇 초 차이가 날 수 있습니다. 시간이 되면 안내 없이 끊고 `hangup.cause`는 `max_duration_reached`입니다.
   */
  maxDurationSeconds?: number;
  /**
   * 상대가 받으면 누를 번호입니다. 내선이나 ARS 메뉴로 연결할 때 씁니다. 최대 32자입니다.
   *
   * - `0`~`9`, `*`, `#`: 누를 번호. 하나는 꼭 있어야 합니다. `#`은 상대 ARS가 요구할 때만 넣으세요.
   * - `w`: 0.5초 기다림. 첫 번호를 놓치지 않게 앞에 넣는 것이 좋습니다.
   *
   * 다 누른 뒤에 `handler`가 시작합니다. 누르지 못해도 통화는 이어집니다. `machineDetection`과 함께 쓸 수 없습니다.
   *
   * 누른 번호는 응답과 통화 기록에 남지 않습니다.
   */
  sendDigits?: string;
  /**
   * 이 통화를 녹음할지입니다. 생략하면 다음 설정을 따릅니다.
   * - `from`에 내 번호를 넣었으면 그 번호의 설정
   * - `original_caller`와 `customer_mobile`은 고객의 전화가 들어온 내 번호의 설정
   * - `from` 없는 `shared_010`은 계정의 설정
   *
   * 계정의 통화 녹음이 꺼져 있으면 `true`여도 녹음하지 않습니다. 실제로 녹음하는지는 응답의 `recording.enabled`에 있습니다.
   */
  record?: boolean;
  /**
   * 자동응답기나 음성사서함이 받았는지 감지합니다. 생략하면 감지하지 않습니다. 부가서비스를 켜야 합니다.
   *
   * - `notify`: 결과만 알립니다. 통화는 계속됩니다. 결과는 `answeredBy`에 있습니다.
   * - `hang_up`: 자동응답기나 음성사서함이면 끊습니다.
   */
  machineDetection?: CreateCallsRequestMachineDetection;
  /**
   * 통화에 붙여 둘 값입니다. 주문번호처럼 이 통화가 무엇인지 적어 둘 때 씁니다.
   *
   * 통화 하나를 조회할 때 그대로 돌려줍니다. 통화 목록에는 없고, 이 값으로 찾을 수 없습니다.
   *
   * - 50개, 전체 8KB까지입니다.
   * - 이름은 1~40자, 값은 500자까지의 문자열입니다.
   * - 만든 뒤에는 바꿀 수 없습니다. 통화 기록과 함께 12개월 뒤 지웁니다.
   */
  metadata?: Record<string, string>;
  /**
   * 통화 상태가 바뀔 때마다 알림을 받을 곳입니다. 알림의 내용과 확인 방법은 [통화 상태 웹훅](https://koreaaitel.com/docs/webhooks/status)에 있습니다.
   *
   * 알림이 오지 않을 수도 있는 통화는 통화 조회로 확인하세요.
   * - 고객이 걸어 오지 않아 `expired`가 된 통화
   * - 고객이 걸어 왔지만 우리 쪽 오류로 이어 걸지 못한 통화
   * - 결과를 알 수 없어 나중에 정리된 통화. 걸고 40분이 지나도 알림이 없으면 조회하세요.
   */
  statusCallback?: CreateCallsRequestStatusCallback;
}

export namespace CreateCallsRequest {
  export type CallerIdMode = CreateCallsRequestCallerIdMode;
  export const CallerIdMode = CreateCallsRequestCallerIdMode;
  export interface Handler {
    type: CreateCallsRequestHandler['type'];
    voiceml?: CreateCallsRequestHandler['voiceml'];
    agent?: CreateCallsRequestHandler['agent'];
    callFlow?: CreateCallsRequestHandler['callFlow'];
    sdkAgent?: CreateCallsRequestHandler['sdkAgent'];
  }
  export namespace Handler {
    export type Type = CreateCallsRequestHandlerType;
    export const Type = CreateCallsRequestHandlerType;
    export interface Voiceml {
      url: CreateCallsRequestHandlerVoiceml['url'];
      method?: CreateCallsRequestHandlerVoiceml['method'];
      fallbackUrl?: CreateCallsRequestHandlerVoiceml['fallbackUrl'];
      fallbackMethod?: CreateCallsRequestHandlerVoiceml['fallbackMethod'];
    }
    export namespace Voiceml {
      export type Method = CreateCallsRequestHandlerVoicemlMethod;
      export const Method = CreateCallsRequestHandlerVoicemlMethod;
      export type FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
      export const FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
    }
    export interface Agent {
      agentId: CreateCallsRequestHandlerAgent['agentId'];
      instruction?: CreateCallsRequestHandlerAgent['instruction'];
      variables?: CreateCallsRequestHandlerAgent['variables'];
    }
    export interface CallFlow {
      callFlowId: CreateCallsRequestHandlerCallFlow['callFlowId'];
      variables?: CreateCallsRequestHandlerCallFlow['variables'];
    }
    export interface SdkAgent {
      sdkAgentId: CreateCallsRequestHandlerSdkAgent['sdkAgentId'];
    }
  }
  export type MachineDetection = CreateCallsRequestMachineDetection;
  export const MachineDetection = CreateCallsRequestMachineDetection;
  export interface StatusCallback {
    url: CreateCallsRequestStatusCallback['url'];
    events?: CreateCallsRequestStatusCallback['events'];
  }
  export namespace StatusCallback {
    export type Events = CreateCallsRequestStatusCallbackEvents;
    export namespace Events {
      export type Item = CreateCallsRequestStatusCallbackEventsItem;
      export const Item = CreateCallsRequestStatusCallbackEventsItem;
    }
  }
}
