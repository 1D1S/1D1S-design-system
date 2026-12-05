# CLAUDE.md — 1D1S Design System

<!-- 1D1S-COMMON:BEGIN — 6개 레포에 같은 내용. 고치면 6곳 모두 고친다 -->
## 1D1S 공통 원칙

레포(모두 `~/` 아래 형제 폴더): `1D1S-client`(웹·Next) · `1D1S-app-v2`(Expo 셸 + 웹뷰) ·
`1D1S-server-v2`(Spring) · `1D1S-admin`(운영 어드민·Next) · `1d1s-design-system`
(`@1d1s/design-system`) · `1d1s-workspace`(이슈 트래커).

### 절대 규칙
1. **운영(prod) 데이터는 아래 '운영 데이터 수정 절차'로만 쓴다.** 테스트·실험은 dev 에서만.
   이유: 실사용자가 있다. 운영에서 잘못 쓰면 되돌릴 수 없는 경우가 많다.
2. **일지 상세는 색인하지 않고, 로그인한 사용자만 본다.** 이유: 개인적인 내용이 담긴다.
3. **같거나 비슷한 로직을 새 함수로 다시 만들지 않는다.** 쓰기 전에 찾고, 있으면 재사용한다.
4. **웹 UI(웹·어드민·워크스페이스)는 디자인 시스템 컴포넌트로 만든다.**

### 재사용
- 새 함수·컴포넌트·훅·쿼리를 쓰기 전에 이 레포와 형제 레포를 검색한다
  (`rg -n '<키워드>' ~/1D1S-client/src ~/1D1S-admin/src` 등). 웹과 어드민에 같은 로직이 이미 있는 경우가 많다.
- 있으면 그대로 쓰거나 인자를 늘려 확장한다. 비슷한 것이 둘이면 하나로 합치고 호출부를 옮긴다.
  복사해서 조금 고치는 것은 금지.
- 작업 중 기존 중복을 발견하면 같은 PR 에서 합친다. 범위 밖이면 워크스페이스 이슈로 남긴다.
- 반대로 **쓸데없는 추상화도 금지**: 구현이 하나뿐인 인터페이스, 제품이 하나뿐인 팩토리,
  "나중을 위한" 레이어·설정값. 공용으로 빼는 것은 실제 두 번째 사용처가 생겼을 때.

### 운영 데이터 수정 절차
dev 는 자유다(생성·수정·삭제·초기화). 확인 없이 해도 된다.
운영은 기본이 읽기 전용이고, **사용자가 이번 대화에서 직접 요청한 수정만** 한다.
이전 대화나 다른 작업에서 받은 허락은 적용되지 않는다.

수단 우선순위: ① 어드민 화면·어드민 API(서버 검증을 그대로 탄다) → ② 어드민 기능이 없을 때만
SQL(서버 레포 §8 경로, 운영 DB 자격은 EC2 에만 있다).

1. **환경 확인** — 지금 붙은 곳이 운영인지 dev 인지 출력해서 보여 준다.
2. **영향 범위** — 같은 조건으로 먼저 조회해 대상 건수와 샘플(개인정보는 가린다)을 보여 준다.
3. **백업** — 바꿀 행의 현재 값을 남긴다. SQL 이면 `PROD DB 백업 (pg_dump)` 워크플로를 먼저 돌린다.
4. **계획 보고 후 승인 대기** — 실행할 호출·쿼리, 대상 건수, 백업 위치, 되돌리는 방법을 보여 주고
   사용자의 "실행" 을 기다린다.
5. **실행** — SQL 은 트랜잭션 안에서. 영향 행 수가 2번과 다르면 즉시 롤백하고 보고한다.
   **100건을 넘으면 100건씩 나눠** 묶음마다 결과를 보고한다.
6. **검증·기록** — 다시 조회해 결과를 확인하고, 무엇을 몇 건 바꿨는지 보고한다.

원칙:
- 조건은 ID 목록처럼 좁게. `WHERE` 없는 UPDATE·DELETE 금지.
- 삭제는 숨김·soft delete 가 있으면 그것으로. 완전 삭제는 따로 명시 승인을 받은 경우만.
- 같은 스크립트를 dev 에서 먼저 돌려 확인한 뒤 운영에 적용한다.

절대 하지 않는 것: 운영 스키마 변경(마이그레이션은 배포로만), 테스트용 데이터 생성·수정,
TRUNCATE·DROP·테이블 전체 대상 쓰기, 회원 개인정보(일지 내용·이메일 등)를 필요 이상으로 출력.

### 완료 기준 (모든 작업)
- [ ] 새로 만든 로직과 비슷한 것이 이미 있는지 검색했다
- [ ] 웹 UI 는 DS 컴포넌트로만 만들었다
- [ ] 공개 웹 페이지를 건드렸으면 SEO 점검을 했다(웹 레포 'SEO')
- [ ] 앱에 보이는 화면을 건드렸으면 Android·iOS 에서 돌려 봤다(앱 레포 '기기 검증')
- [ ] 운영 데이터는 위 절차 밖에서 건드리지 않았다
- [ ] 돌리지 못한 검증은 "못 돌렸다" 고 적었다
<!-- 1D1S-COMMON:END -->


React 컴포넌트 라이브러리. `@1d1s/design-system` 으로 npm 배포, Storybook 은 Vercel 배포.
Tailwind v4 + Radix UI, React 19 peer, 모바일 퍼스트.

> **이 문서는 기능 업데이트마다 같이 갱신한다.** 컴포넌트/토큰/빌드/배포 흐름이
> 바뀌면 코드와 같은 커밋에서 이 파일도 고친다. (특히 아래 ⚠️ 색 정합 규칙)

---

## ⚠️ 가장 중요 — 색·눈금의 정본은 1D1S 웹이다

브랜드 오렌지·회색 램프·의미 토큰의 **정본(source of truth)은 이 레포가 아니라 웹 클라이언트
`1D1S-client` 의 `src/app.styles/colors.css`·`typography.css`** 다(규칙 문서 `docs/flat-design-system.md`).
앱(RN 셸)의 화면이 그 웹이고, 어드민도 같은 파일을 읽는다. DS 의 `src/styles/colors.css` 는 그 값을
**따라 적은 사본**이다.

- 2026-11 플랫 리디자인 값으로 맞췄다: 브랜드 `#ff5900`(다크 `#ff6a1b`), 푸른 기 없는 중립 회색,
  의미 토큰(`bg·fg·sub·mute·line·fill·ink·soft·ok·info·danger`), 카테고리 `cat-*`, 글자 눈금
  `text-ui-*`, 모서리 눈금 `rounded-ui-*`, 면 위의 그림자 없음(`shadow-default`·`shadow-warm` = 0).
- 색을 바꾸는 작업은 **웹 `colors.css` → DS `colors.css`** 를 같은 값으로, 같은 작업 단위에서 맞춘다
  (상용 플러터 앱 `_1d1s_app/lib/core/theme.dart` 의 브랜드도 `#ff5900` 이다). 한쪽만 바꾼 PR 은 미완성이다.
- 웹·어드민은 지금도 자기 토큰 파일로 DS 를 덮어쓴다(같은 값이라 겉모습은 같다). DS 를 올린 뒤
  그 덮어쓰기를 걷는 것은 각 레포의 일이다.
- 새 컴포넌트·수정은 램프(`gray-500`)가 아니라 의미 토큰(`text-sub`)으로 적는다. 램프의 네 칸은 의미
  토큰과 같은 값이라(100=fill · 200=line · 400=mute · 500=sub · 900=fg) 램프로 적힌 기존 컴포넌트도
  같은 색을 낸다.

`colors.css` 자체에 다크 테마·셀렉터 명시도(`.dark.dark`) 관련 주석이 길게 달려
있다 — 다크 토큰 건드리기 전 그 주석을 읽을 것. (주석 안에서 `*` `/` 를 붙여 쓰면
CSS 주석이 거기서 끝나 다크 블록이 통째로 날아간다 — 과거 프로덕션 사고.)

---

## 구조

```
src/
  components/<Name>/   컴포넌트별 폴더: <Name>.tsx + <Name>.stories.tsx + index.ts
  components/index.ts  ← 컴포넌트 export 정본 (README 아님, README 는 오래됨)
  hooks/               useMediaQuery 등
  lib/utils.ts         cn() 등
  styles/              colors / typography / shape / shadow / animation / globals.css
  index.ts             배럴: components + hooks + lib/utils 재export
```

- 컴포넌트 목록은 **`src/components/index.ts` 가 정본**. README 의 목록은 낡았으니 믿지 말 것.
- 현재 56개 컴포넌트 폴더 / 57개 스토리.
- 새 컴포넌트 추가 = 폴더 3파일 + `components/index.ts` 에 export 한 줄.
  (서브패스 진입점·`dist` 미러링·`verify-exports` 가 자동으로 따라온다.)

### 웹에서 옮겨 온 공용 컴포넌트 (B2, 3.3.0~)
1D1S 웹이 자체로 갖고 있던 것을 **웹 소스 그대로** 옮겼다(웹은 import 만 바꾼다). 고칠 땐 웹과 같은 모양을 유지한다.
- `EmptyState`(일러스트 13종·`compact`·`animate`) · `Skeleton`/`SkeletonLine` · `SkeletonGhost`/`SkeletonReveal`/`SkeletonSwap`(+`useSawSkeleton`·`useFirstScreenRows`·`SkeletonFallbackMark`) · `Spinner`(신규 — 웹 인라인 링 14곳의 공용판) · `MetaList` · `Chip`(= `Tag size="chip"` 프리셋) · `FilterPill`.
- 토큰 `--skeleton`(`bg-skeleton`)·`--ill`·`--page-background`, 애니메이션 `skeleton-pulse`·`[data-skeleton-group]`·`[data-skeleton-static]`·`.skeleton-ghost`·`.empty-float` — 이름·값이 웹과 같다.
- 펄스 위상 맞춤(MutationObserver)은 모듈 최상위가 아니라 `Skeleton`·`SkeletonGhost` 첫 마운트 때 켠다(`Skeleton/alignPulses.ts`, 패키지 밖으로 export 안 함) — DS 를 import 만 하는 앱에서 관찰자가 돌지 않게.
- ⚠️ **`FilterChip` ≠ `FilterPill`.** `FilterChip`(Tag 폴더, `active`·`size`, 주황 채움)은 예전부터 있던 공개 API 라 그대로 둔다 — 같은 이름으로 바꾸면 breaking([major])이다. 웹의 플랫 필터 알약은 `FilterPill`(`selected`, 높이 36, 선택 `bg-fg`).

### 컨트롤 높이 눈금 (3.2.0~)
한 줄에 섞여 놓이는 컨트롤은 같은 높이·글자 크기를 쓴다: **sm 32px·12px / 기본(md) 40px·14px**.
TextField · Select(`size="sm"|"default"`) · DatePicker(`size`) · Dropdown · Button(`sm`/`md`, 아이콘 `icon-sm` 32 / `icon` 40).
입력형 컨트롤은 모두 플랫(채움 `bg-fill`, 선 없음, 열림·포커스만 `border-brand`). 새 컨트롤도 이 눈금을 따른다.
Select 아이템은 글자 크기를 갖지 않는다 — 선택값이 트리거로 복제되므로 트리거가 크기를 정한다.

### 다이얼로그·시트·CTA (B1, 3.4.0~)
- 결함 수정은 **기본값**: Dialog·ConfirmDialog·BottomSheet 판 `bg-bg`, BottomSheetTitle 다크 `text-fg`, 닫기 버튼 시맨틱(`bg-fill`·`text-sub`). 라이트는 같은 색이다 — 시트 제목은 `text-black dark:text-fg`(라이트 #111 유지, 다크만 fg). **원칙: 라이트 픽셀 불변.**
- 플랫 모양은 **opt-in**: `Button size="cta"`(52 · r14 · 15 bold · break-keep; secondary hover 는 DS 기본 회색) ·
  `DialogTitle size="heading"`(18) · `DialogDescription size="body"`(15) · `DialogFooter variant="bare"` ·
  `BottomSheetAction`(`tone="danger"`, 웹 `SHEET_ROW`). 웹 `dialogStyles.ts` 상수가 이것들로 바뀐다.

### 토큰 2층 구조
1. **브랜드 램프** (`colors.css`): `--main-*`, `--gray-*`, `--mint-*`, `green/blue/red/sky/purple`,
   `--brand*`, `--accent`, `--frozen`, `--fixed-white/black`. ← 앱 정합 대상(위 ⚠️).
2. **shadcn 시맨틱 층** (`globals.css`): `--background`, `--primary`, `--card`, `--ring` 등.
컴포넌트는 색을 `bg-main-800` `text-gray-900` 같은 **램프 유틸로만** 적는다.
다크는 `<html class="dark">` 에서 `colors.css` 의 변수만 뒤집어 전환(컴포넌트 무수정).

---

## 빌드 · 테스트

| 명령 | 하는 일 |
|------|---------|
| `pnpm storybook` | 로컬 Storybook (6006). `.claude/launch.json` 의 preview 도 이걸 띄움 |
| `pnpm build` | Storybook 정적 빌드 (Vercel 배포용) |
| `pnpm build:lib` | 라이브러리 빌드: `vite build` → CSS 번들 → `verify-exports.mjs` |
| `pnpm test` | **브라우저 테스트만** (`*.browser.test.tsx`, vitest 브라우저 모드, chromium+webkit). jsdom 이 못 흉내내는 모달/포탈/포커스용 — DatePicker 다이얼로그·Heatmap backgrounds·Button asChild·EmptyState compact·MetaList·Chip tone·SkeletonSwap·펄스 위상 맞춤 회귀. 처음엔 `pnpm exec playwright install chromium webkit` 필요. **CI 는 테스트를 돌리지 않는다**(auto-release 는 build 만) — 머지 전 로컬에서 돌릴 것 |
| `pnpm lint` / `pnpm type-check` | eslint / `tsc --noEmit` |

빌드 핵심(건드리기 전 `vite.config.ts` 주석 읽기):
- `preserveModules` 로 컴포넌트별 파일 분리 → 소비 앱 트리셰이킹.
- `dependencies`·`peerDependencies` 는 external (번들 인라인 금지).
- 번들 최상단에 `'use client'` 1회 주입 — 없으면 RSC 에서 `createContext` 로 터짐.
- `verify-exports.mjs` 가 서브패스 진입점 + `'use client'` 유무를 빌드에서 검증.

---

## 버전 · 배포 (`.github/workflows/`)

- **`auto-release.yml`**: `main` push 시 자동. 버전 bump 우선순위:
  1. `workflow_dispatch` 의 `release_as` 2. 커밋/PR 메시지의 `[major]`/`[minor]`/`[patch]`
  토큰(마지막 v태그 이후 전체 스캔, 큰 단계 우선) 3. conventional-commits 자동.
  → `standard-version` 으로 bump+CHANGELOG, `main` 에 push, npm publish, GitHub Release.
  `chore(release):` 커밋은 무한루프 방지로 스킵.
- **커밋 메시지로 버전을 정한다**: feature 는 `feat(X): … [minor]`, fix 는 `fix(X): … [patch]`.
- ⚠️ **토큰이 없어도 릴리스된다.** `docs:`·`chore:` 커밋만 있어도 standard-version 이
  patch 를 올려 npm 에 발행한다. `paths-ignore` 는 `CHANGELOG.md`·`package.json`·`.github/**`
  뿐이라 `CLAUDE.md`·README 수정도 걸린다. **릴리스 없이 main 에 올리려면 커밋 메시지
  (squash 면 PR 제목)에 `[skip ci]`** 를 넣는다.

---

## 소비 레포 요청으로 컴포넌트를 더할 때
1. 웹·어드민에 이미 같은 컴포넌트가 있으면 그 소스를 그대로 옮긴다(B2 방식). 새로 만들지 않는다.
2. 폴더 3파일 + `components/index.ts` export → `pnpm test`·`pnpm build:lib` 로컬 통과.
3. `feat(X): … [minor]` 로 main 에 머지하면 자동 발행된다.
4. 소비 레포(웹·어드민·워크스페이스)에서 버전을 올리고, 앱 쪽 임시 구현을 지운다.
- 문서만 고친 커밋도 발행되니 `[skip ci]` 를 붙인다(위 '버전 · 배포').
