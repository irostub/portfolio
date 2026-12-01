import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// PR 미리보기는 `vite preview`를 미리보기 서브도메인으로 연다. 운영은 nginx라 영향 없음.
const allowedHosts = [".nirobase.me"];

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts },
  preview: { allowedHosts },
});
