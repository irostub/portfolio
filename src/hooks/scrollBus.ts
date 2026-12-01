// 스크롤 리스너 하나를 여러 훅이 공유한다. passive + requestAnimationFrame으로 묶는다.
type Listener = () => void;

const listeners = new Set<Listener>();
let ticking = false;

function schedule() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    listeners.forEach((fn) => fn());
  });
}

export function subscribeScroll(fn: Listener): () => void {
  if (listeners.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  listeners.add(fn);
  fn();
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}
