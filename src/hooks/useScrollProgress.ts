import { useEffect } from "react";
import { motionOk } from "./motion";
import { subscribeScroll } from "./scrollBus";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

// 문서 전체 스크롤 진행도(--scroll)와 히어로 구간 진행도(--hero)를 <html>에 CSS 변수로 쓴다.
export function useScrollProgress() {
  useEffect(() => {
    const root = document.documentElement;
    return subscribeScroll(() => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? clamp(window.scrollY / max) : 0));
      if (motionOk()) {
        root.style.setProperty("--hero", String(clamp(window.scrollY / (window.innerHeight * 0.9))));
      }
    });
  }, []);
}
