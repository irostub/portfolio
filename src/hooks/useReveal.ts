import { useEffect, useState, type RefObject } from "react";
import { motionOk } from "./motion";

// 요소가 화면에 들어오면 한 번만 `in` 클래스를 붙인다. 보였는지 여부를 돌려준다.
export function useReveal(ref: RefObject<HTMLElement | null>): boolean {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!motionOk() || !("IntersectionObserver" in window)) {
      el.classList.add("in");
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // 이미 지나쳐 올라간 요소도 보이게 한다
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("in");
            setSeen(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return seen;
}
