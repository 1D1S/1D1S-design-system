// SkeletonGhost.tsx 에서 옮겨 왔다. 예전엔 모듈 최상위에서 바로 켰지만, DS 를 import 하는 모든
// 앱(어드민 포함)에서 MutationObserver 가 켜지므로 Skeleton·SkeletonGhost 가 처음 마운트될 때 켠다.
// 결과는 같다 — 스켈레톤이 처음 그려질 때 켜진다(1회 가드). 패키지 밖으로 export 하지 않는다.

// 펄스(animation.css skeletonPulse)를 모두 **문서 시간 0 에 맞춘다** — 화면 어디서 언제 생긴 스켈레톤이든 같은 위상이다.
// 고스트는 사라지는 스켈레톤을 **새로 그린 복사본**이라, 맞추지 않으면 펄스가 처음(밝음)부터 다시 돌아 막 어두워져 있던
// 조각들이 한 프레임에 확 밝아졌다 — 전환이 '뚜둑' 걸려 보인 한 원인(실기 제보). DOM 에 붙는 순간(마이크로태스크,
// 그리기 전)에 맞추므로 첫 프레임부터 같은 위상이다.
const PULSE_SELECTOR = '.skeleton-pulse, [data-skeleton-group]';
function alignPulses(root: Element): void {
  for (const animation of root.getAnimations({ subtree: true })) {
    if (
      animation instanceof CSSAnimation &&
      animation.animationName === 'skeletonPulse' &&
      animation.startTime !== 0
    ) {
      animation.startTime = 0;
    }
  }
}
let pulsesAligned = false;
export function alignPulsesOnMount(): void {
  if (
    pulsesAligned ||
    typeof MutationObserver === 'undefined' ||
    typeof CSSAnimation === 'undefined' ||
    typeof Element.prototype.getAnimations !== 'function'
  ) {
    return;
  }
  pulsesAligned = true;
  new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (
          node instanceof Element &&
          (node.matches(PULSE_SELECTOR) || node.querySelector(PULSE_SELECTOR))
        ) {
          alignPulses(node);
        }
      });
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  alignPulses(document.documentElement);
}
