import { useEffect } from "react";
import { canTilt } from "./motion";

// 마우스를 따라다니는 배경 글로우 좌표(--mx, --my)를 <html>에 쓴다. 터치 기기에서는 쓰지 않는다.
export function useGlow() {
  useEffect(() => {
    if (!canTilt()) return;
    const root = document.documentElement;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty("--mx", `${x}px`);
        root.style.setProperty("--my", `${y}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
