export interface CreateTranscriptsRequest {
  /**
   * 같은 요청을 안전하게 다시 보내기 위한 고유값입니다. UUID를 권합니다. 24시간 유지됩니다.
   *
   * - 같은 키와 같은 본문으로 다시 보내면 처음의 상태 코드와 본문을 그대로 줍니다.
   * - 처음 요청을 처리하는 중이면 `409 idempotency_in_progress` 입니다.
   * - 본문이 다르면 `422 idempotency_key_reused` 입니다.
   * - `4xx`·`5xx` 로 끝난 요청은 키를 쓴 것으로 치지 않습니다.
   */
  'Idempotency-Key'?: string;
  /** 전사할 통화의 ID입니다. */
  callId: string;
}
