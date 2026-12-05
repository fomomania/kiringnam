# 내가 작아서 남자로 안 보이냐?

작품 소개 싱글 페이지 사이트 (Astro · Tailwind CSS · Lucide · Google Fonts)

## 로컬 실행

Node.js 22.12 이상이 필요합니다.

```bash
npm install       # 처음 한 번
npm run dev       # 개발 서버: http://localhost:4321
npm run build     # 배포용 빌드 → dist/
npm run preview   # 빌드 결과 확인
npm run check     # 타입 검사
```

## GitHub에 올리기

GitHub에서 빈 저장소를 만든 뒤, 이 폴더에서 실행합니다.

```bash
git init -b main
git add .
git commit -m "첫 배포"
git remote add origin https://github.com/<아이디>/<저장소이름>.git
git push -u origin main
```

`node_modules`, `dist`는 `.gitignore`에 있어 올라가지 않습니다.

## 배포 (둘 중 하나)

### Vercel
1. vercel.com → **Add New → Project** → GitHub 저장소 선택
2. Framework Preset이 **Astro**인지 확인하고 **Deploy**
3. 이후 `main`에 push하면 자동으로 다시 배포됩니다.

Vercel만 쓴다면 `.github/workflows/pages.yml`은 삭제하세요.

### GitHub Pages
1. 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 선택
2. **Actions** 탭 → *Deploy to GitHub Pages* → **Run workflow** (또는 `main`에 push)
3. 주소: `https://<아이디>.github.io/<저장소이름>/`

2번 설정 전에 push해서 첫 실행이 실패했다면, 설정 후 다시 실행하면 됩니다.
무료 계정에서는 공개(Public) 저장소여야 Pages를 사용할 수 있습니다.

## 환경변수

**필수 환경변수는 없습니다.**

| 이름 | 용도 |
|---|---|
| `SITE_URL` | (선택) Vercel에 커스텀 도메인을 연결했고 공유 주소를 직접 지정할 때. 예: `https://example.com` |
| `BASE_PATH` | GitHub Pages 워크플로가 자동 설정합니다. 직접 넣을 필요 없음 |

## 내용 수정

| 수정할 것 | 파일 |
|---|---|
| 제목, 소개 문구, 메뉴, 검색·공유 설명 | `src/data/site.ts` |
| 캐릭터 프로필 | `src/data/character.ts` |
| 관계 소개 | `src/data/relationship.ts` |
| 학교 정보, 교복, 시설, 학사 일정 | `src/data/school.ts` |
| 채팅 단축어 | `src/data/guide.ts` |
| 색상, 글꼴, 레이아웃 | `src/styles/global.css` (맨 위 `@theme`) |

섹션 제목처럼 고정된 짧은 문구(`교복`, `학교 시설`, `채팅 단축어 안내` 등)는 `src/components/`에 있습니다.

## 이미지 교체

1. `public/images/1.png`(캐릭터), `public/images/2.png`(관계)를 **같은 이름**으로 덮어씁니다.
2. 크기가 1056×1424와 다르면 `character.ts` / `relationship.ts`의 `width`, `height`, `alt`도 수정합니다.
3. 다시 빌드(또는 push)합니다.

화면에는 빌드 때 자동 생성되는 가벼운 WebP를, 확대 보기에는 원본 PNG를 사용합니다.
파일이 없으면 같은 비율의 "이미지 준비 중" 자리가 표시됩니다.

## 공유 이미지

링크를 공유할 때 보이는 이미지는 `public/og.png`(1200×630, 제목 타이포)입니다.
**제목을 바꾸면 이 이미지는 자동으로 바뀌지 않으므로** 직접 교체하세요.
