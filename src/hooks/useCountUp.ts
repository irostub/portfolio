import { useEffect, useState } from "react";
import { motionOk } from "./motion";

// active가 true가 되면 0에서 target까지 한 번 세어 올라간다.
export function useCountUp(target: number, active: boolean, duration = 1400): number {
  const [value, setValue] = useState(() => (motionOk() ? 0 : target));

  useEffect(() => {
    if (!active) return;
    if (!motionOk()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
}
