// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 배포 주소(canonical, Open Graph에 사용)
// 우선순위: SITE_URL(직접 지정) → Vercel이 자동으로 주는 도메인 → 로컬
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:4321');

// GitHub Pages처럼 하위 경로에 배포할 때만 BASE_PATH가 필요합니다. (예: /저장소이름)
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  vite: { plugins: [tailwindcss()] },
});
