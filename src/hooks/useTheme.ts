import { useCallback, useState } from "react";

export type Theme = "dark" | "light";

function current(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

// 초기값은 index.html의 인라인 스크립트가 정해 둔다(저장값 → 시스템 설정 순).
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(current);

  const toggle = useCallback(() => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#f6f3ec" : "#0a0a0b");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 저장이 막힌 환경에서는 이번 방문에만 적용된다
    }
    setTheme(next);
  }, []);

  return [theme, toggle];
}
