# Phase 17 설계: 최고 점수 저장 & 메인 화면 연동

> [PLAN.md](../PLAN.md) Phase 17. 목표는 "게임 종료 시 점수가 최고 기록보다 높으면 저장되고, 메인 화면에 반영되는 것"이다.

## 1. 목표 재확인

- 게임오버 또는 클리어로 게임이 끝났을 때, 이번 점수가 기존 최고 점수보다 높으면 저장한다.
- 메인 화면의 최고 점수 표시([main.md](../FEATURES/main.md) 참고)가 저장된 값으로 보인다.
- 브라우저를 새로고침해도 값이 유지되어야 하므로 `localStorage`에 저장한다.

## 2. 저장소 유틸리티

새 모듈 `src/highScore.ts`를 추가한다.

```ts
const HIGH_SCORE_KEY = 'pang-high-score'

export function getHighScore(): number { ... } // localStorage에서 읽기, 없으면 0
export function setHighScoreIfHigher(score: number): number { ... } // 더 높을 때만 저장, 최종 값 반환
```

## 3. 저장 시점

- `GameScreen`에서 `status`가 `'playing'`이 아니게 된 시점(게임오버 또는 클리어)을 감지하는 `useEffect`에서 `setHighScoreIfHigher(score)`를 호출한다.
- 상태 갱신 함수(리듀서) 내부가 아니라 `useEffect`에서 처리한다 — React StrictMode에서 상태 갱신 함수가 두 번 호출될 수 있어, `localStorage` 쓰기 같은 부수효과는 `useEffect`로 분리하는 것이 안전하다.

## 4. 메인 화면 연동

- `App.tsx`가 `highScore` state를 가지고 시작 시 `getHighScore()`로 초기화한다.
- `GameScreen`에서 메인으로 돌아가는 콜백(`onReturnToMain`) 호출 시, `App.tsx`가 `setHighScore(getHighScore())`로 최신 값을 다시 읽어와 반영한다.
- `MainScreen`은 `highScore: number` prop을 받아 화면에 "최고 점수: N"으로 표시한다.

## 5. 변경 파일 목록 (예정)

- 신규: `src/highScore.ts`
- 수정: `src/screens/GameScreen/GameScreen.tsx` (저장 로직)
- 수정: `src/App.tsx` (highScore state, 콜백에서 재조회)
- 수정: `src/screens/MainScreen/MainScreen.tsx`, `MainScreen.css` (최고 점수 표시)

## 6. 테스트 체크리스트

- [ ] 게임오버/클리어 후 메인 화면에서 최고 점수가 갱신되어 보이는지
- [ ] 이전 최고 점수보다 낮은 점수로 끝났을 때는 값이 바뀌지 않는지
- [ ] 브라우저를 새로고침해도 최고 점수가 유지되는지
