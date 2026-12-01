import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/base.css";
import "./styles/sections.css";

// 움직임을 줄이는 설정이 아닐 때만 효과용 클래스를 붙인다. 이 클래스가 있어야 등장 전 요소가 숨겨진다.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("anim");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
