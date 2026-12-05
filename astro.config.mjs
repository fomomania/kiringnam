// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages 주소. 저장소 이름이나 도메인이 바뀌면 두 값을 함께 수정하세요.
  site: 'https://fomomania.github.io',
  base: '/kiringnam',
  vite: { plugins: [tailwindcss()] },
});
