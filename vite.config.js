import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // '/image'로 시작하는 요청은 백엔드로 전달
      "/image": {
        target: "http://localhost:8080", // 백엔드 주소
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/image/, "/api/upload/image"), // 필요한 경우 경로 조정
      },
      "/file": {
        target: "http://localhost:8080", // 백엔드 주소
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/file/, "/api/upload/file"), // 필요한 경우 경로 조정
      },
    },
  },
});
