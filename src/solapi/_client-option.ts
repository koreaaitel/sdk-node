import type { KAT } from '../client.js';
import { SolapiBridgeError } from '../error.js';

/**
 * 클라이언트를 넘기는 키. `kat` 이 새 이름이고, 0.x 키 `clawops` 도 계속 받는다.
 * 둘 다 주면 `kat` 이 이긴다.
 */
export type KATClientOption =
  | {
      /** KAT 클라이언트 */
      kat: KAT;
      /** @deprecated `kat` 으로 바뀜, 계속 동작. 둘 다 주면 `kat` 을 쓴다 */
      clawops?: KAT;
    }
  | {
      kat?: undefined;
      /** @deprecated `kat` 으로 바뀜, 계속 동작 */
      clawops: KAT;
    };

/** `kat` → `clawops` 순서로 클라이언트를 고른다. 둘 다 없으면 바로 알린다 */
export function resolveKATClient(options: { kat?: KAT; clawops?: KAT }, where: string): KAT {
  const client = options.kat ?? options.clawops;
  if (!client) {
    throw new SolapiBridgeError(`${where}: KAT 클라이언트를 kat 옵션으로 넘기십시오.`);
  }
  return client;
}
