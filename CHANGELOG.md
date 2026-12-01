# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [3.4.0](https://github.com/1D1S/1D1S-design-system/compare/v3.3.0...v3.4.0) (2026-12-01)


### Features

* **B1:** 다이얼로그·시트·CTA 플랫 — Button size="cta"·Dialog 프리셋·BottomSheetAction, 판 bg-bg 다크 결함 수정 [minor] ([d9a425a](https://github.com/1D1S/1D1S-design-system/commit/d9a425a847b316ceb030eb1decd9b4652bbbe032))


### Bug Fixes

* **B1:** 시트 제목 라이트 픽셀 불변 — text-black dark:text-fg, 라이트 불변 테스트 ([00120bc](https://github.com/1D1S/1D1S-design-system/commit/00120bca898ee4c4e87a4f6c2121b6edfb2f858d))

## [3.3.0](https://github.com/1D1S/1D1S-design-system/compare/v3.2.0...v3.3.0) (2026-12-01)


### Features

* **B2:** 웹 공용 컴포넌트 이식 — EmptyState·Skeleton(+Ghost/Swap)·Spinner·MetaList·Chip·FilterPill [minor] ([e045ac1](https://github.com/1D1S/1D1S-design-system/commit/e045ac112c00e8aaa10aad8aff5f5731bb3f5f8c))

## [3.2.0](https://github.com/1D1S/1D1S-design-system/compare/v3.1.1...v3.2.0) (2026-11-28)


### Features

* **controls:** 컨트롤 높이 눈금 통일·플랫 — Select sm 32/기본 40, DatePicker size·aria-label·clearable, Button sm 32·md 40·icon-sm, asChild 아이콘 지원 [minor] ([bb8e189](https://github.com/1D1S/1D1S-design-system/commit/bb8e189c3cb8e916bb5fda32ec9756a99bab2e07))

### [3.1.1](https://github.com/1D1S/1D1S-design-system/compare/v3.1.0...v3.1.1) (2026-11-21)


### Bug Fixes

* **Logo:** 로고 모서리를 한 단계 더 둥글게 [patch] ([a8f25a6](https://github.com/1D1S/1D1S-design-system/commit/a8f25a6f6a73684ecf10d7efa760e4769ee72d3b))

## [3.1.0](https://github.com/1D1S/1D1S-design-system/compare/v3.0.0...v3.1.0) (2026-11-21)


### Features

* **Logo:** 로고 마크의 모서리를 살짝 둥글게 [minor] ([2c9b3e1](https://github.com/1D1S/1D1S-design-system/commit/2c9b3e198ebc9a856a7d343d4c9bb8867581492b))

## [3.0.0](https://github.com/1D1S/1D1S-design-system/compare/v2.18.0...v3.0.0) (2026-11-21)


### ⚠ BREAKING CHANGES

* **components:** 컴포넌트의 기본 모양이 바뀐다. ^2 소비처가 다음 설치 때 모르게 따라오지 않도록 메이저로 낸다.

- Button: secondary = 선 없는 fill, soft = soft · ink, ghost 글자 sub, danger = danger 토큰, 떠오르는 hover 제거.
- TextField·TextArea·Select 트리거: 흰 바탕 + 회색 선 → 선 없는 fill · r12, 포커스는 brand 1px 선(링·오프셋 없음),
  오류는 danger 선, 자리표시 mute.
- Tag: r6 칩이 기본(pill 은 옵션), semibold, 톤 = 의미 토큰(gray fill/sub · brand soft/ink · green ok · blue info ·
  red danger). mint 는 green 과 갈라 보여야 하는 자리가 있어 제 램프 유지.
- ToggleGroupItem: 선 없는 fill 칩, 선택 = bg-fg · text-bg(주황 채움·그림자 제거).
- Tooltip(·Streak·Heatmap 툴팁): inverse-surface · on-inverse — bg-gray-900 + text-white 는 다크에서 둘 다 뒤집혀
  밝은 툴팁이 됐다.
- Dialog: Footer 의 회색 띠를 걷고 1px 선 하나만(긴 폼의 스크롤 경계), 제목 fg · 본문 sub, ConfirmDialog 의
  위험 톤 = danger 토큰.
- cn: tailwind-merge 에 DS 눈금(반경 0~4 · ui-*, 그림자 이름, text-ui-*)을 알린다. 모르면 소비처 덮어쓰기가
  조용히 안 먹거나(rounded-2.5 rounded-ui-2xl 둘 다 남음) text-ui-* 가 글자색을 지웠다. 브라우저 테스트 추가.
- peer next 에 ^16 추가(웹·어드민이 16).

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

### Features

* **components:** 플랫 기본 모양 — 선 없는 채움 입력·버튼, r6 칩, 필터 칩, 반전 툴팁, 눈금을 아는 cn [major] ([8cc415d](https://github.com/1D1S/1D1S-design-system/commit/8cc415dea24a6ba547d6a72e5732568fe4a3d920))
* **tokens:** 플랫 리디자인 토큰 — 브랜드 #ff5900 · 중립 회색 · 의미 토큰 · 카테고리 · text-ui/rounded-ui 눈금 [minor] ([7dc92fa](https://github.com/1D1S/1D1S-design-system/commit/7dc92fae28884a37948fdfca748514c9d437e94c)), closes [#ff5900](https://github.com/1D1S/1D1S-design-system/issues/ff5900) [#ff5722](https://github.com/1D1S/1D1S-design-system/issues/ff5722) [#ff5900](https://github.com/1D1S/1D1S-design-system/issues/ff5900) [#ff6a1](https://github.com/1D1S/1D1S-design-system/issues/ff6a1) [#ff5900](https://github.com/1D1S/1D1S-design-system/issues/ff5900) [#fff2](https://github.com/1D1S/1D1S-design-system/issues/fff2)

## [2.18.0](https://github.com/1D1S/1D1S-design-system/compare/v2.17.0...v2.18.0) (2026-10-17)


### Features

* **StatCard,SectionHeader:** StatCard flat 변형·icon 슬롯, SectionHeader xl 크기 추가 [minor] ([c74489c](https://github.com/1D1S/1D1S-design-system/commit/c74489c6112c6f35f9af874475a4f2cc3f0d9be0))


### Bug Fixes

* **DatePicker:** 모달 다이얼로그 안에서 팝오버가 즉시 닫히던 문제 — WebKit ([329c58a](https://github.com/1D1S/1D1S-design-system/commit/329c58af578fe13c05a03c46e278728fc4dd4365))

## [2.17.0](https://github.com/1D1S/1D1S-design-system/compare/v2.16.0...v2.17.0) (2026-10-03)


### Features

* **CircleAvatar:** 기본 프로필을 앱과 같은 그림으로 — main-300 원 + 흰 사람 실루엣 [minor] ([c183ece](https://github.com/1D1S/1D1S-design-system/commit/c183ece4460a80eae8ea6714671b7aa3aa71b86c))

## [2.16.0](https://github.com/1D1S/1D1S-design-system/compare/v2.15.1...v2.16.0) (2026-10-03)


### Features

* **Heatmap:** 셀별 backgrounds prop — 한 칸을 여러 색으로 나눠 칠하기 [minor] ([b5c5df1](https://github.com/1D1S/1D1S-design-system/commit/b5c5df110fc22e988749f89fc10d5ce07281682d))

### [2.15.1](https://github.com/1D1S/1D1S-design-system/compare/v2.15.0...v2.15.1) (2026-09-15)


### Bug Fixes

* **SegmentedControl:** 선택 칸 채움 주황 → 중립 — 앱 AppSelectionGroup 정합 [patch] ([1c636a0](https://github.com/1D1S/1D1S-design-system/commit/1c636a09fc888ec10607b5f2661c1ba6310b0e4a)), closes [#191c21](https://github.com/1D1S/1D1S-design-system/issues/191c21)

## [2.15.0](https://github.com/1D1S/1D1S-design-system/compare/v2.14.1...v2.15.0) (2026-09-15)


### Features

* **Toggle:** 51×31 로 키움 — 앱 Switch.adaptive(iOS) 와 같은 크기 [minor] ([64a43ad](https://github.com/1D1S/1D1S-design-system/commit/64a43ad9b5a9a77543903f4c55470f7d561e84d9))
* 프리즈 칸·사진 3열·아코디언 화살표·하단 탭 활성 색 — 앱 정합 [minor] ([dacd9a9](https://github.com/1D1S/1D1S-design-system/commit/dacd9a96a45a75a283c6ea2fea8477554866d98e)), closes [#bfe3](https://github.com/1D1S/1D1S-design-system/issues/bfe3)


### Bug Fixes

* **colors:** 다크에서 안 뒤집히는 fixed-white/black 토큰 — 브랜드 채움·사진 위 글자 [minor] ([503c629](https://github.com/1D1S/1D1S-design-system/commit/503c6298f85791b7ff3ce9bcfd5317f43e81c60a)), closes [#191c21](https://github.com/1D1S/1D1S-design-system/issues/191c21)

### [2.14.1](https://github.com/1D1S/1D1S-design-system/compare/v2.14.0...v2.14.1) (2026-09-13)


### Bug Fixes

* **colors:** 다크 램프가 소비자 :root 오버라이드에 지던 문제 [patch] ([edecb42](https://github.com/1D1S/1D1S-design-system/commit/edecb420148bbbc5a02c92ece00e34ed30d8bf46)), closes [#222](https://github.com/1D1S/1D1S-design-system/issues/222) [#222](https://github.com/1D1S/1D1S-design-system/issues/222)

## [2.14.0](https://github.com/1D1S/1D1S-design-system/compare/v2.13.0...v2.14.0) (2026-09-13)


### Features

* **colors:** 다크 테마 램프 추가 — DS 단독으로 다크가 선다 [minor] ([6e592e6](https://github.com/1D1S/1D1S-design-system/commit/6e592e62e229781dacd2e8f535a175c76bf80797)), closes [#191c21](https://github.com/1D1S/1D1S-design-system/issues/191c21)

## [2.13.0](https://github.com/1D1S/1D1S-design-system/compare/v2.12.2...v2.13.0) (2026-09-01)


### Features

* **build:** 컴포넌트별 subpath exports로 트리셰이킹 활성화 [minor] ([e556b93](https://github.com/1D1S/1D1S-design-system/commit/e556b9350b5113d2baede1aa0d5faee3494d9ab7))

### [2.12.2](https://github.com/1D1S/1D1S-design-system/compare/v2.12.1...v2.12.2) (2026-08-19)


### Bug Fixes

* **SegmentedControl:** 페이드는 되살리고 그림자 잔상만 제거 [patch] ([047b6f8](https://github.com/1D1S/1D1S-design-system/commit/047b6f848e32844d30077b6c75a428f78ea3a328))

### [2.12.1](https://github.com/1D1S/1D1S-design-system/compare/v2.12.0...v2.12.1) (2026-08-19)


### Bug Fixes

* **SegmentedControl:** 선택 전환 잔상 제거 [patch] ([#23](https://github.com/1D1S/1D1S-design-system/issues/23)) ([0310c25](https://github.com/1D1S/1D1S-design-system/commit/0310c25ba09b37aac77ba0c5b6591cf1dea108f4))

## [2.12.0](https://github.com/1D1S/1D1S-design-system/compare/v2.11.3...v2.12.0) (2026-08-19)


### Features

* **SegmentedControl:** 슬라이딩 트랙 -> 알약 트리오 [minor] ([#22](https://github.com/1D1S/1D1S-design-system/issues/22)) ([f0fbb36](https://github.com/1D1S/1D1S-design-system/commit/f0fbb3617e52301b4f8f6f1da0cdeea57419ed44))

### [2.11.3](https://github.com/1D1S/1D1S-design-system/compare/v2.11.2...v2.11.3) (2026-08-04)


### Bug Fixes

* 저사양 WebView 프레임 최적화 — blur 제거·레이어 축소·Heatmap 단일 팝오버 ([#21](https://github.com/1D1S/1D1S-design-system/issues/21)) ([139e3a6](https://github.com/1D1S/1D1S-design-system/commit/139e3a6857bd673cf2bb8c4a883276c90d66dc75))

### [2.11.2](https://github.com/1D1S/1D1S-design-system/compare/v2.11.1...v2.11.2) (2026-08-01)


### Bug Fixes

* CommentThread 답글 입력 포커스 제어 — inert·autoFocusReply·data-reply-input ([c36c38a](https://github.com/1D1S/1D1S-design-system/commit/c36c38a3c6ced882a9f11b9a536fafc1cffda90f))

### [2.11.1](https://github.com/1D1S/1D1S-design-system/compare/v2.11.0...v2.11.1) (2026-07-29)


### Bug Fixes

* CommentThread 대댓글 입력 폭·모바일 폰트·자동 포커스 개선 ([50cdbb2](https://github.com/1D1S/1D1S-design-system/commit/50cdbb268fa078a2b587bd8677a0db8671841214))
* SelectTrigger 의 min-w-[150px] 제거 — 좁은 그리드에서 부모 폭 초과 ([87ff8a5](https://github.com/1D1S/1D1S-design-system/commit/87ff8a5035ff711a1734e4dca3331ba5f03342fd))

## [2.11.0](https://github.com/1D1S/1D1S-design-system/compare/v2.10.1...v2.11.0) (2026-07-13)


### Features

* 카테고리 아이콘 Shapes(기타)·Languages(어학) 추가 [minor] ([#18](https://github.com/1D1S/1D1S-design-system/issues/18)) ([69592d9](https://github.com/1D1S/1D1S-design-system/commit/69592d908791274d0a1b8adcbe6f419760acd8b3))

### [2.10.1](https://github.com/1D1S/1D1S-design-system/compare/v2.10.0...v2.10.1) (2026-07-12)


### Bug Fixes

* MonthCalendar 셀 높이 고정 + Tabs 라벨 nowrap ([#17](https://github.com/1D1S/1D1S-design-system/issues/17)) ([476feb0](https://github.com/1D1S/1D1S-design-system/commit/476feb0ce69d2e7aae5e5c2f0dec9d05e0dc4772))

## [2.10.0](https://github.com/1D1S/1D1S-design-system/compare/v2.9.0...v2.10.0) (2026-07-11)

## [2.9.0](https://github.com/1D1S/1D1S-design-system/compare/v2.8.0...v2.9.0) (2026-07-11)


### Features

* MonthCalendar 추가 — 컨테이너 폭을 채우는 월간 지표 캘린더 [minor] ([#16](https://github.com/1D1S/1D1S-design-system/issues/16)) ([81064c2](https://github.com/1D1S/1D1S-design-system/commit/81064c2b3d0d8844c15897c4668f4ba95f37ecf6))

## [2.8.0](https://github.com/1D1S/1D1S-design-system/compare/v2.7.0...v2.8.0) (2026-07-10)


### Features

* MobileHeader 추가 — 모바일 서브페이지 sticky 헤더 [minor] ([#15](https://github.com/1D1S/1D1S-design-system/issues/15)) ([099185e](https://github.com/1D1S/1D1S-design-system/commit/099185ed27efb7d999af52898479610694ea7fad))

## [2.7.0](https://github.com/1D1S/1D1S-design-system/compare/v2.6.0...v2.7.0) (2026-07-08)


### Features

* ThumbnailPicker 대표 이미지 선택 지원 [minor] ([d057f5f](https://github.com/1D1S/1D1S-design-system/commit/d057f5f7a4eda3b0025962ce987bdf80ca157ba9))

## [2.6.0](https://github.com/1D1S/1D1S-design-system/compare/v2.5.0...v2.6.0) (2026-07-07)


### Features

* ThumbnailPicker 추가 — 정사각형 단일·다중 이미지 피커 [minor] ([da8bca0](https://github.com/1D1S/1D1S-design-system/commit/da8bca0b193422c9f7005f96420680e2a920f1e9))

## [2.5.0](https://github.com/1D1S/1D1S-design-system/compare/v2.4.1...v2.5.0) (2026-07-07)


### Bug Fixes

* ImagePicker webp 등 비허용 타입 차단 [minor] ([7815b29](https://github.com/1D1S/1D1S-design-system/commit/7815b29adc4499fa73d962375f5b3f69872cf658))

### [2.4.1](https://github.com/1D1S/1D1S-design-system/compare/v2.4.0...v2.4.1) (2026-07-07)


### Bug Fixes

* CheckList card 변형 행 간격 축소 (12→8px) [patch] ([c4eb573](https://github.com/1D1S/1D1S-design-system/commit/c4eb5739ef56db6dd70d0c7ce4cdc6f146752d4f))

## [2.4.0](https://github.com/1D1S/1D1S-design-system/compare/v2.3.0...v2.4.0) (2026-07-07)


### Features

* CheckList checkColor prop 추가 — 체크 색상 커스터마이즈 [minor] ([74acd8c](https://github.com/1D1S/1D1S-design-system/commit/74acd8cf94c5fc8afc63f10ec1dc5e4ba13106cc))

## [2.3.0](https://github.com/1D1S/1D1S-design-system/compare/v2.2.6...v2.3.0) (2026-07-07)


### Features

* CheckList variant 추가 — card(보더 박스 행) / flat(기존) [minor] ([402f52b](https://github.com/1D1S/1D1S-design-system/commit/402f52b6f201e131588eeecf043fca96b7bda86c))

### [2.2.6](https://github.com/1D1S/1D1S-design-system/compare/v2.2.5...v2.2.6) (2026-07-07)


### Bug Fixes

* CheckList press 모션이 부드럽게 전환되도록 표준 transition 유틸 사용 [patch] ([1410a07](https://github.com/1D1S/1D1S-design-system/commit/1410a07f6e6543967941abcd843c384c50ccce3f))

### [2.2.5](https://github.com/1D1S/1D1S-design-system/compare/v2.2.4...v2.2.5) (2026-07-07)


### Bug Fixes

* CheckList 호버 배경을 불투명 gray-100 으로 상향 [patch] ([15302ef](https://github.com/1D1S/1D1S-design-system/commit/15302efc2bcd4adb0dc262afb15baf3753d7c987))

### [2.2.4](https://github.com/1D1S/1D1S-design-system/compare/v2.2.3...v2.2.4) (2026-07-07)


### Features

* CheckList 행 호버 배경 + 프레스 스케일 모션 [patch] ([5776e44](https://github.com/1D1S/1D1S-design-system/commit/5776e447f0a6afdecc31fade97d1f7242c124cc8))

### [2.2.3](https://github.com/1D1S/1D1S-design-system/compare/v2.2.2...v2.2.3) (2026-07-07)


### Bug Fixes

* CheckList 행 간격 조정 (sm 12px / md 14px / lg 16px) [patch] ([b9e02d6](https://github.com/1D1S/1D1S-design-system/commit/b9e02d6c3d229f4fa973e59251e24efa384eb9d1))

### [2.2.2](https://github.com/1D1S/1D1S-design-system/compare/v2.2.1...v2.2.2) (2026-07-07)


### Bug Fixes

* CheckList 행 간격 확대 (sm 16px / md 20px / lg 24px) [patch] ([e54bed9](https://github.com/1D1S/1D1S-design-system/commit/e54bed9386ba5f27aac75785e281f06a2762d234))

### [2.2.1](https://github.com/1D1S/1D1S-design-system/compare/v2.2.0...v2.2.1) (2026-07-07)


### Bug Fixes

* CheckList 행 간격·라벨 크기 확대 [patch] ([f042d93](https://github.com/1D1S/1D1S-design-system/commit/f042d93667fd119d73d19d9fbeff84c26087f113))

## [2.2.0](https://github.com/1D1S/1D1S-design-system/compare/v2.1.0...v2.2.0) (2026-07-07)


### Features

* CheckList 초록 원형 체크 스타일로 변경 [minor] ([aacd7f0](https://github.com/1D1S/1D1S-design-system/commit/aacd7f002e9775ed91e2d051cd4d7537c267cddf))

## [2.1.0](https://github.com/1D1S/1D1S-design-system/compare/v2.0.0...v2.1.0) (2026-07-07)


### Features

* CheckList 행 카드 스타일 적용 — 체크 시 main-100 하이라이트 [minor] ([dca9a4d](https://github.com/1D1S/1D1S-design-system/commit/dca9a4d6fd09b29f0c1c998e867b38b7dddbbbfc))

## [2.0.0](https://github.com/1D1S/1D1S-design-system/compare/v1.5.0...v2.0.0) (2026-07-03)

## [1.5.0](https://github.com/1D1S/1D1S-design-system/compare/v1.4.1...v1.5.0) (2026-06-29)


### Features

* 페이지네이션(Pagination) 컴포넌트 추가 [minor] ([125acff](https://github.com/1D1S/1D1S-design-system/commit/125acff3199bbe162f970ec20559d142ac2d21c3))

### [1.4.1](https://github.com/1D1S/1D1S-design-system/compare/v1.4.0...v1.4.1) (2026-06-23)


### Bug Fixes

* DatePicker가 내부 Calendar 옵션을 전달하도록 calendarProps 추가 [patch] ([32643ba](https://github.com/1D1S/1D1S-design-system/commit/32643ba658724d03b4c9f472888481b5a8befb2c))

## [1.4.0](https://github.com/1D1S/1D1S-design-system/compare/v1.3.0...v1.4.0) (2026-06-20)


### Features

* 폼 컨트롤 디자인 일관성 정비 및 SegmentedControl 추가 ([b2847e6](https://github.com/1D1S/1D1S-design-system/commit/b2847e652776b94ce49b1a8d0b0b36e501eb9760))

## [1.3.0](https://github.com/1D1S/1D1S-design-system/compare/v1.2.9...v1.3.0) (2026-06-20)


### Features

* P3 애니메이션 — 부정형 진행률·선택 pop·리스트 stagger·빈 상태 모션 ([56f5760](https://github.com/1D1S/1D1S-design-system/commit/56f5760a3eeba62a5c3afcefd16397b11ff482c2))
* 컴포넌트 마이크로 인터랙션·진입/퇴장 애니메이션 추가 ([ae30bcc](https://github.com/1D1S/1D1S-design-system/commit/ae30bcc59e0588eecd0aaa31e6576e9d84cdb6b4))


### Bug Fixes

* **a11y:** 폼·선택 컨트롤 포커스 링 표준화 및 누락 보강 ([c7b36f7](https://github.com/1D1S/1D1S-design-system/commit/c7b36f754a05c72c9b807ce561860b1fd45cd448))
* 댓글 폰트 크기 상향 및 위계 정리 ([0c5c0c0](https://github.com/1D1S/1D1S-design-system/commit/0c5c0c0445333e55e590c09975ad5169a13826bd))

### [1.2.9](https://github.com/1D1S/1D1S-design-system/compare/v1.2.8...v1.2.9) (2026-06-19)

### [1.2.8](https://github.com/1D1S/1D1S-design-system/compare/v1.2.7...v1.2.8) (2026-06-17)

### [1.2.7](https://github.com/1D1S/1D1S-design-system/compare/v1.2.6...v1.2.7) (2026-06-03)

### [1.2.6](https://github.com/1D1S/1D1S-design-system/compare/v1.2.5...v1.2.6) (2026-05-23)

### [1.2.5](https://github.com/1D1S/1D1S-design-system/compare/v1.2.4...v1.2.5) (2026-05-21)

### [1.2.4](https://github.com/1D1S/1D1S-design-system/compare/v1.2.3...v1.2.4) (2026-05-21)

### [1.2.3](https://github.com/1D1S/1D1S-design-system/compare/v1.2.2...v1.2.3) (2026-05-14)

### [1.2.2](https://github.com/1D1S/1D1S-design-system/compare/v1.2.1...v1.2.2) (2026-05-12)

### [1.2.1](https://github.com/1D1S/1D1S-design-system/compare/v1.2.0...v1.2.1) (2026-05-10)

## [1.2.0](https://github.com/1D1S/1D1S-design-system/compare/v1.1.0...v1.2.0) (2026-05-10)

## [1.1.0](https://github.com/1D1S/1D1S-design-system/compare/v1.0.0...v1.1.0) (2026-05-09)


### Features

* restore v0.2.33 components for client compatibility ([1107d8e](https://github.com/1D1S/1D1S-design-system/commit/1107d8eb35ea2e01128a96861dd52d234b1bb3d7))

## [1.0.0](https://github.com/1D1S/1D1S-design-system/compare/v0.2.34...v1.0.0) (2026-05-09)


### Bug Fixes

* invoke standard-version directly to preserve release args [major] ([41f2f83](https://github.com/1D1S/1D1S-design-system/commit/41f2f8355eb7334876788a98b0b78c5df68202c7)), closes [#13](https://github.com/1D1S/1D1S-design-system/issues/13)

### [0.2.34](https://github.com/1D1S/1D1S-design-system/compare/v0.2.33...v0.2.34) (2026-05-09)


### Features

* 리뉴얼 ([5dbbd43](https://github.com/1D1S/1D1S-design-system/commit/5dbbd43635120f9c2a4946244007a7e58e880415))
* 토큰과 버튼 ([9007cde](https://github.com/1D1S/1D1S-design-system/commit/9007cde2a6cbf4a23d4f531e9b03ca3283e2fccf))


### Bug Fixes

* sync pnpm-lock.yaml with package.json [major] ([a1d7190](https://github.com/1D1S/1D1S-design-system/commit/a1d7190e5021dff2a1831ca6d4327d778b00b5dc)), closes [#12](https://github.com/1D1S/1D1S-design-system/issues/12) [#12](https://github.com/1D1S/1D1S-design-system/issues/12)

### [0.2.33](https://github.com/1D1S/1D1S-design-system/compare/v0.2.32...v0.2.33) (2026-04-11)


### Bug Fixes

* 텍스트 크기 증가 ([954487b](https://github.com/1D1S/1D1S-design-system/commit/954487b0186009f9e8345485113fad691b921fde))

### [0.2.32](https://github.com/1D1S/1D1S-design-system/compare/v0.2.31...v0.2.32) (2026-04-11)


### Bug Fixes

* 커멘트 수정 ([503e48f](https://github.com/1D1S/1D1S-design-system/commit/503e48f26707c6e4996d402f04259c79606ae1f6))

### [0.2.31](https://github.com/1D1S/1D1S-design-system/compare/v0.2.29...v0.2.31) (2026-04-10)


### Features

* 댓글, 대댓글 컴포넌트 추가 ([3fc67f4](https://github.com/1D1S/1D1S-design-system/commit/3fc67f4fece497f2fb17f916f9969f60961e94c2))


### Bug Fixes

* `RightSideBar`에 불필요한 스크롤바가 생기는 현상 수정 ([09d92ac](https://github.com/1D1S/1D1S-design-system/commit/09d92acce3cf9898528a112917475fba7c60dc45))
* 체크박스 체크 표시 기본 색상을 흰색으로 변경 ([05eae07](https://github.com/1D1S/1D1S-design-system/commit/05eae071153c17e20978941d5f4ae91770d7d2d5))

### [0.2.30](https://github.com/1D1S/1D1S-design-system/compare/v0.2.29...v0.2.30) (2026-04-01)


### Bug Fixes

* `RightSideBar`에 불필요한 스크롤바가 생기는 현상 수정 ([09d92ac](https://github.com/1D1S/1D1S-design-system/commit/09d92acce3cf9898528a112917475fba7c60dc45))
* 체크박스 체크 표시 기본 색상을 흰색으로 변경 ([05eae07](https://github.com/1D1S/1D1S-design-system/commit/05eae071153c17e20978941d5f4ae91770d7d2d5))

### [0.2.29](https://github.com/1D1S/1D1S-design-system/compare/v0.2.28...v0.2.29) (2026-03-31)


### Features

* 드랍다운 호버 효과 추가 ([180ed92](https://github.com/1D1S/1D1S-design-system/commit/180ed92924331b7db766d526888eb5564f68185a))

### [0.2.28](https://github.com/1D1S/1D1S-design-system/compare/v0.2.27...v0.2.28) (2026-03-31)


### Features

* 호버 및 클릭 애니메이션 추가 ([a4717ab](https://github.com/1D1S/1D1S-design-system/commit/a4717ab9bb1eb9471da2ab888e8aef23587566eb))

### [0.2.27](https://github.com/1D1S/1D1S-design-system/compare/v0.2.26...v0.2.27) (2026-03-31)


### Features

* 원래 비율로 회귀 ([f0a2ec3](https://github.com/1D1S/1D1S-design-system/commit/f0a2ec3031e5641f02221fa3fe0a7be64e244977))

### [0.2.26](https://github.com/1D1S/1D1S-design-system/compare/v0.2.25...v0.2.26) (2026-03-29)


### Features

* 최대 목표 수 추가 ([068111b](https://github.com/1D1S/1D1S-design-system/commit/068111bb7841cbc6da938ff3844de26225f91aa5))

### [0.2.25](https://github.com/1D1S/1D1S-design-system/compare/v0.2.24...v0.2.25) (2026-03-29)


### Features

* 전반적인 모션 추가 및 컴포넌트 수정 ([ca94b81](https://github.com/1D1S/1D1S-design-system/commit/ca94b81a94f46b29cf441ce6a8c4a5e96ea42a81))

### [0.2.24](https://github.com/1D1S/1D1S-design-system/compare/v0.2.23...v0.2.24) (2026-03-25)


### Features

* 다이어리 카드 사용자 클릭 가능 ([8426037](https://github.com/1D1S/1D1S-design-system/commit/8426037371a1c43f11b8f73715c3d5f4d551ed67))

### [0.2.23](https://github.com/1D1S/1D1S-design-system/compare/v0.2.21...v0.2.23) (2026-03-22)


### Features

* 버튼을 눌러서 캐러셀 순서 이동 시 타이머 초기화 ([b17b16c](https://github.com/1D1S/1D1S-design-system/commit/b17b16c0d0b2e52fae6603bff3e89e68a2501e0f))


### Bug Fixes

* `ImagePicker`의 button에 줄바꿈이 생기던 현상 수정 ([f3675d6](https://github.com/1D1S/1D1S-design-system/commit/f3675d6f005448838401e568ede1911608b67f26))
* storybook 잘못된 import 수정 ([f3e6cfd](https://github.com/1D1S/1D1S-design-system/commit/f3e6cfd05561485bf3549c60828de7d8a97195d7))
* 배너 캐러셀의 다음 버튼을 연타할 수 없게 수정 ([a096d60](https://github.com/1D1S/1D1S-design-system/commit/a096d608261aafc21b4ec934949f92624bb8a8dc))

### [0.2.22](https://github.com/1D1S/1D1S-design-system/compare/v0.2.21...v0.2.22) (2026-03-22)


### Bug Fixes

* `ImagePicker`의 button에 줄바꿈이 생기던 현상 수정 ([f3675d6](https://github.com/1D1S/1D1S-design-system/commit/f3675d6f005448838401e568ede1911608b67f26))
* storybook 잘못된 import 수정 ([f3e6cfd](https://github.com/1D1S/1D1S-design-system/commit/f3e6cfd05561485bf3549c60828de7d8a97195d7))

### [0.2.21](https://github.com/1D1S/1D1S-design-system/compare/v0.2.20...v0.2.21) (2026-03-21)


### Bug Fixes

* ChallengeListItem에 고정 목표로 잘못 출력되던 부분 수정 ([fc06f19](https://github.com/1D1S/1D1S-design-system/commit/fc06f197b236040772f9483bec51ea0bd520516c))

### [0.2.20](https://github.com/1D1S/1D1S-design-system/compare/v0.2.19...v0.2.20) (2026-03-14)


### Features

* Streak에 모바일 행동 대응 추가 ([e77a7c7](https://github.com/1D1S/1D1S-design-system/commit/e77a7c7aa0dcc2edbfbf55fef5a88e64a7c9297c))

### [0.2.19](https://github.com/1D1S/1D1S-design-system/compare/v0.2.18...v0.2.19) (2026-03-14)


### Features

* 배너 버그 수정 ([51e1343](https://github.com/1D1S/1D1S-design-system/commit/51e134334c034ad51523cc2fa49ed22ba561d480))

### [0.2.18](https://github.com/1D1S/1D1S-design-system/compare/v0.2.17...v0.2.18) (2026-03-14)


### Features

* 챌린지 카드 제목 말줄임표 추가 ([cbc53c9](https://github.com/1D1S/1D1S-design-system/commit/cbc53c998fad46f95489d571ad9812b197068730))

### [0.2.17](https://github.com/1D1S/1D1S-design-system/compare/v0.2.16...v0.2.17) (2026-03-11)


### Features

* 챌린지 카드 무한 모드 추가 ([c706bda](https://github.com/1D1S/1D1S-design-system/commit/c706bda93f63ad67669e96ae2e947564851c84b9))

### [0.2.16](https://github.com/1D1S/1D1S-design-system/compare/v0.2.15...v0.2.16) (2026-03-11)


### Features

* rightsidebar 에 스켈레톤 뷰 추가 ([b9ee057](https://github.com/1D1S/1D1S-design-system/commit/b9ee057148cfab03a799f8ceb14ae32dedc34f09))

### [0.2.15](https://github.com/1D1S/1D1S-design-system/compare/v0.2.14...v0.2.15) (2026-03-10)


### Bug Fixes

* Calendar hover 커서 변경 추가 ([dc54243](https://github.com/1D1S/1D1S-design-system/commit/dc542439c33d11543a0ff3e091853705d2796ded))
* CheckContainer hover 커서 변경 추가 ([40e6ee4](https://github.com/1D1S/1D1S-design-system/commit/40e6ee4256c5a5be52910b64cd65b647fcf2a4bd))
* GoalAddList 삭제 버튼 hover 커서 변경 추가 ([5531d5e](https://github.com/1D1S/1D1S-design-system/commit/5531d5e731e8aa8562aec6e48fe7148380fc2cce))

### [0.2.14](https://github.com/1D1S/1D1S-design-system/compare/v0.2.13...v0.2.14) (2026-03-10)


### Features

* 캘린더 및 사이드바 수정 ([9f743ed](https://github.com/1D1S/1D1S-design-system/commit/9f743edda56bad06f5e2e2aff11bded2241f1cc6))

### [0.2.13](https://github.com/1D1S/1D1S-design-system/compare/v0.2.12...v0.2.13) (2026-03-08)


### Features

* 헤더 수정 ([8110255](https://github.com/1D1S/1D1S-design-system/commit/81102558e191e81f8b6661a8bb08b286e424d636))

### [0.2.12](https://github.com/1D1S/1D1S-design-system/compare/v0.2.11...v0.2.12) (2026-03-08)


### Features

* 스텝 인디케이터 및 앱 헤더 수정 ([f24c8f6](https://github.com/1D1S/1D1S-design-system/commit/f24c8f64c4431ead15594aa30bdf8f6f96f0307e))

### [0.2.11](https://github.com/1D1S/1D1S-design-system/compare/v0.2.10...v0.2.11) (2026-03-07)


### Features

* 롤백 ([a672dc3](https://github.com/1D1S/1D1S-design-system/commit/a672dc3466c139a533d6a071ee07658eebf3baab))

### [0.2.10](https://github.com/1D1S/1D1S-design-system/compare/v0.2.9...v0.2.10) (2026-03-07)


### Features

* 모바일 대응 ([c567736](https://github.com/1D1S/1D1S-design-system/commit/c567736f7695eb0fe85bf69f92ae043444be928d))

### [0.2.9](https://github.com/1D1S/1D1S-design-system/compare/v0.2.8...v0.2.9) (2026-03-07)


### Features

* 모바일 반응형 구현 ([387e5d9](https://github.com/1D1S/1D1S-design-system/commit/387e5d9deff26f2aeebdea7e698f83acba606a8a))

### [0.2.8](https://github.com/1D1S/1D1S-design-system/compare/v0.2.7...v0.2.8) (2026-03-07)


### Features

* 헤더 및 사이드 바 업데이트 ([a54d8a3](https://github.com/1D1S/1D1S-design-system/commit/a54d8a32508b75d8ab26ae6ab03b7c82eb9ee220))

### [0.2.7](https://github.com/1D1S/1D1S-design-system/compare/v0.2.6...v0.2.7) (2026-03-06)


### Features

* 신규 컴포넌트 개발 ([2f2780a](https://github.com/1D1S/1D1S-design-system/commit/2f2780adc8a1cd1c6ba8f13385a665f8833950b0))

### [0.2.6](https://github.com/1D1S/1D1S-design-system/compare/v0.2.5...v0.2.6) (2026-03-05)


### Features

* 다이어리 카드와 챌린지, 배너 수정 ([1bb9a1e](https://github.com/1D1S/1D1S-design-system/commit/1bb9a1ee4a445964d64b46657b8d3eec667ca62b))

### [0.2.5](https://github.com/1D1S/1D1S-design-system/compare/v0.2.4...v0.2.5) (2026-03-03)


### Bug Fixes

* 체크리스트 및 다이어리 카드 수정 ([a8652f7](https://github.com/1D1S/1D1S-design-system/commit/a8652f723a932e4918caf8dfaefbd50d13613180))

### [0.2.4](https://github.com/1D1S/1D1S-design-system/compare/v0.2.3...v0.2.4) (2026-03-01)


### Bug Fixes

* GoalAddList 수정 ([d504339](https://github.com/1D1S/1D1S-design-system/commit/d5043396c945a7dfa8aa8019a69fa1da7d9b8638))
* 사이드바 및 다이어리 카드 수정 ([6c3f445](https://github.com/1D1S/1D1S-design-system/commit/6c3f445effbbd3e896e02ffebbfda0f3289f7f4b))
* 체크리스트 및 다이어리 카드 수정 ([36b8a9a](https://github.com/1D1S/1D1S-design-system/commit/36b8a9a56db9defff391b4775428c2e12b089da7))

### [0.2.3](https://github.com/1D1S/1D1S-design-system/compare/v0.2.2...v0.2.3) (2026-02-14)


### Features

* 드랍다운 최소 너비 수정 ([e6f9841](https://github.com/1D1S/1D1S-design-system/commit/e6f984149d9e0e963c92afe1657fd6ab23763ea8))
* 버튼, 이미지 피커 수정 ([bd92554](https://github.com/1D1S/1D1S-design-system/commit/bd9255464646040e4920b3d857a72c5770829d7c))

### [0.2.2](https://github.com/1D1S/1D1S-design-system/compare/v0.2.1...v0.2.2) (2026-02-14)


### Features

* 전반적인 스타일 개선 및 신규 컴포넌트 2종 추가 ([4d8c7f6](https://github.com/1D1S/1D1S-design-system/commit/4d8c7f67780473cd3fe3966142a002fe75cc9d09))

### [0.2.1](https://github.com/1D1S/1D1S-design-system/compare/v0.2.0...v0.2.1) (2026-02-14)


### Features

* DiaryCard 사진 비율 수정 ([c237fdd](https://github.com/1D1S/1D1S-design-system/commit/c237fdd91677c6c4072ddcc9559942df0f69fcff))
* 미사용 모듈 제거 ([fdd0134](https://github.com/1D1S/1D1S-design-system/commit/fdd01342c6db3fb34ea2a237658915430ea28670))
* 전반적인 사이즈 조정 및 애니메이션 추가 ([ddefb00](https://github.com/1D1S/1D1S-design-system/commit/ddefb0075bd88d0a9374c7d484d0503b54040973))

## [0.2.0](https://github.com/1D1S/1D1S-design-system/compare/v0.1.17...v0.2.0) (2026-02-13)


### ⚠ BREAKING CHANGES

* breaking change
* 전체 리뉴얼

### Features

* breaking change ([7a40e53](https://github.com/1D1S/1D1S-design-system/commit/7a40e53e2cfd7303aacb821068a40c835e32af98))
* renewal ([d1f1033](https://github.com/1D1S/1D1S-design-system/commit/d1f1033d616ce56eac145eb821a474a9869609d5))

### [0.1.17](https://github.com/1D1S/1D1S-design-system/compare/v0.1.15...v0.1.17) (2026-01-28)


### Features

* 빌드 에러 수정 ([b290247](https://github.com/1D1S/1D1S-design-system/commit/b290247d444778e3f3d93994adeb211cd353a64e))
* 트리거 ([dc6ba54](https://github.com/1D1S/1D1S-design-system/commit/dc6ba54eb39f63e278508c88403fe21cee28eb4e))

### [0.1.15](https://github.com/1D1S/1D1S-design-system/compare/v0.1.14...v0.1.15) (2026-01-28)


### Bug Fixes

* 너비 수정 ([b85e484](https://github.com/1D1S/1D1S-design-system/commit/b85e484a18bc06eb66dc71c47158160ab296dd91))

### [0.1.14](https://github.com/1D1S/1D1S-design-system/compare/v0.1.13...v0.1.14) (2026-01-28)


### Features

* Streak 간격 및 ReadMe 추가 ([69a5ff2](https://github.com/1D1S/1D1S-design-system/commit/69a5ff28830ac669fae50e8a6af4851366c35737))
* 스토리북 배포 ([8ac7f78](https://github.com/1D1S/1D1S-design-system/commit/8ac7f78f06bcfe763c74a3f2d1d6760bed86dee0))

### [0.1.13](https://github.com/1D1S/1D1S-design-system/compare/v0.1.12...v0.1.13) (2026-01-26)


### Features

* Streak 컴포넌트 추가 ([a772886](https://github.com/1D1S/1D1S-design-system/commit/a772886b454a01b029ea2227e1317b8eacd4f6d1))

### [0.1.12](https://github.com/1D1S/1D1S-design-system/compare/v0.1.11...v0.1.12) (2026-01-26)


### Features

* 페이지네이션 추가 ([b7008cb](https://github.com/1D1S/1D1S-design-system/commit/b7008cb2799cbe69e436e4b370cde7e92f472bfa))

### [0.1.11](https://github.com/1D1S/1D1S-design-system/compare/v0.1.10...v0.1.11) (2026-01-26)


### Features

* 모바일 레이아웃으로 수정 ([d6cdf50](https://github.com/1D1S/1D1S-design-system/commit/d6cdf5074da08b8a6147cfad6358a30542ee7abc))

### [0.1.10](https://github.com/1D1S/1D1S-design-system/compare/v0.1.9...v0.1.10) (2026-01-26)


### Features

* 아코디언 리스트 추가와 GlobalChrome 수정 ([8eb41e0](https://github.com/1D1S/1D1S-design-system/commit/8eb41e095b25093b8c69970e1f2747d9feb33037))

### [0.1.9](https://github.com/1D1S/1D1S-design-system/compare/v0.1.8...v0.1.9) (2026-01-24)


### Bug Fixes

* decrease tooltip delay duration to 200ms ([8a999ea](https://github.com/1D1S/1D1S-design-system/commit/8a999eab79af233757a73d30a73fd236af1b85ec))

### [0.1.8](https://github.com/1D1S/1D1S-design-system/compare/v0.1.7...v0.1.8) (2026-01-24)


### Features

* add Tooltip component and update build config ([b614756](https://github.com/1D1S/1D1S-design-system/commit/b6147560390c2990b5a3ad9d387a18c082b623bc))

### [0.1.7](https://github.com/1D1S/1D1S-design-system/compare/v0.1.6...v0.1.7) (2026-01-24)


### Bug Fixes

* externalize next and react submodules to prevent instance conflicts ([b5b4cd9](https://github.com/1D1S/1D1S-design-system/commit/b5b4cd97491fa99fac1618239f5cb447be78fdd1))

### [0.1.6](https://github.com/1D1S/1D1S-design-system/compare/v0.1.5...v0.1.6) (2026-01-21)


### Bug Fixes

* add repository url for npm provenance ([85a86cf](https://github.com/1D1S/1D1S-design-system/commit/85a86cf82bc08b3b8c8b4d4622c8bdb348357839))
* re-trigger release after adding repository url ([76ae476](https://github.com/1D1S/1D1S-design-system/commit/76ae476ddfd70450d59509102530660ed98a795c))

### [0.1.5](https://github.com/1D1S/1D1S-design-system/compare/v0.1.4...v0.1.5) (2026-01-21)


### Bug Fixes

* trigger release with pnpm 10 ([f15994b](https://github.com/1D1S/1D1S-design-system/commit/f15994b64fed69673f8de6b192998a16b58c0ee9))
* trigger release with updated workflow ([50df9a5](https://github.com/1D1S/1D1S-design-system/commit/50df9a557e14a8bfdbd9df3cdbff73e9af88fc6e))

### [0.1.4](https://github.com/1D1S/1D1S-design-system/compare/v0.1.3...v0.1.4) (2026-01-21)


### Bug Fixes

* force oidc by removing interfering .npmrc ([66f74e9](https://github.com/1D1S/1D1S-design-system/commit/66f74e9fc49b6ea2fd74264e5955005de06e342d))

### [0.1.3](https://github.com/1D1S/1D1S-design-system/compare/v0.1.2...v0.1.3) (2026-01-21)


### Bug Fixes

* trigger release with OIDC fix ([17be631](https://github.com/1D1S/1D1S-design-system/commit/17be63141d7b3c1a8a9587823321e4716158a441))
* use tokenless OIDC for npm publishing ([e76df5f](https://github.com/1D1S/1D1S-design-system/commit/e76df5fb46b05efe2f678cea9d0c8f5417b5288d))

### [0.1.2](https://github.com/1D1S/1D1S-design-system/compare/v0.1.1...v0.1.2) (2026-01-21)


### Bug Fixes

* trigger production release to npmjs.com ([47bf21b](https://github.com/1D1S/1D1S-design-system/commit/47bf21b470a30db4b0252efdb405145d9345fb0c))

### 0.1.1 (2026-01-21)


### Features

* pnpm 설정 및 아이콘 경로 수정 ([980d8df](https://github.com/1D1S/1D1S-design-system/commit/980d8dfc82eacba88b7ad8a032bfa156c573d798))
* 재배포 ([146ad2a](https://github.com/1D1S/1D1S-design-system/commit/146ad2ab9739f998b998bc34af98023cffbff758))


### Bug Fixes

* correct component casing for case-sensitive environments ([47ac62c](https://github.com/1D1S/1D1S-design-system/commit/47ac62ceefab40811092663f55bca40a1638ce18))
* globalChrome pathname 오류 수정 ([16260e0](https://github.com/1D1S/1D1S-design-system/commit/16260e0b089474a742b78f204b6e1446ba79d7aa))
* 워크플로우 업데이트 ([89d56fb](https://github.com/1D1S/1D1S-design-system/commit/89d56fbec6662c4e030be3dda4e296f1c388aad3))
