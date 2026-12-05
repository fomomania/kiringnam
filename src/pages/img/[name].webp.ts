/**
 * public/images 의 PNG를 빌드할 때 가벼운 WebP로 변환합니다.
 * 이미지를 교체하면 다시 빌드하는 것만으로 반영됩니다. (확대 보기는 원본 PNG 사용)
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = path.resolve('public/images');

export const getStaticPaths: GetStaticPaths = () =>
  (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
    .filter((f) => f.endsWith('.png'))
    .map((f) => ({ params: { name: f.slice(0, -4) } }));

export const GET: APIRoute = async ({ params }) => {
  const buffer = await sharp(path.join(dir, `${params.name}.png`)).webp({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(buffer), { headers: { 'Content-Type': 'image/webp' } });
};
