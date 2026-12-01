import { useEffect, type RefObject } from "react";
import { motionOk } from "./motion";
import { subscribeScroll } from "./scrollBus";

// 요소가 화면을 지나가는 정도(0~1)를 요소의 --p 변수로 쓴다.
// 위쪽이 화면 85% 지점에 닿으면 0, 아래쪽이 50% 지점에 닿으면 1.
export function useElementProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk()) return; // 효과를 끄면 CSS 기본값(--p: 1)으로 전부 보인다
    return subscribeScroll(() => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = (vh * 0.85 - r.top) / (vh * 0.35 + r.height);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    });
  }, [ref]);
}
