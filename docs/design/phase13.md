# Phase 13 설계: 게임오버 화면

> [PLAN.md](../PLAN.md) Phase 13. 목표는 "목숨이 모두 소진되면 게임오버 화면이 뜨고, 메인 화면으로 돌아갈 방법이 있는 것"이다.

## 1. 목표 재확인

- 목숨이 0이 되면 게임오버 화면으로 전환된다.
- 게임오버 화면에서 메인 화면으로 돌아갈 수 있는 버튼을 제공한다.

## 2. 상태 모델

- `GameScreen`의 게임 상태에 `status: 'playing' | 'gameover' | 'clear'` 필드를 추가한다 (Phase 15의 클리어 상태와 함께 하나의 상태로 관리).
- Phase 12의 충돌 처리에서 목숨이 0이 되면 `status = 'gameover'`로 전환하고, 그 프레임 이후로는 물리 연산(이동/작살/풍선)을 멈춘다 (`status !== 'playing'`이면 매 프레임 갱신을 건너뜀).

## 3. 화면 구성

- 게임오버 시 스테이지 위에 반투명 오버레이를 띄운다: "게임 오버" 문구, 최종 점수, "메인으로" 버튼.
- Phase 15(클리어)에서도 문구만 다른 동일한 형태의 오버레이를 재사용하므로, 공통 컴포넌트 `EndOverlay`로 만든다.

## 4. 메인 화면 복귀

- `GameScreen`은 `onReturnToMain: () => void` prop을 받는다. `App.tsx`가 이 콜백에서 화면을 `'main'`으로 전환한다.

## 5. 컴포넌트 구조

```
src/
  screens/
    GameScreen/
      GameScreen.tsx   # status 필드, 게임오버 판정, EndOverlay 렌더링
      EndOverlay.tsx   # 신규: 게임오버/클리어 공용 안내 오버레이
      EndOverlay.css
```

## 6. 변경 파일 목록 (예정)

- 수정: `src/screens/GameScreen/GameScreen.tsx`, `src/App.tsx`
- 신규: `src/screens/GameScreen/EndOverlay.tsx`, `EndOverlay.css`

## 7. 테스트 체크리스트

- [ ] 목숨이 0이 되는 순간 게임오버 화면으로 전환되는지
- [ ] 게임오버 화면에서 "메인으로" 버튼으로 메인 화면에 돌아갈 수 있는지
- [ ] 게임오버 후 게임 화면의 움직임(풍선 등)이 멈추는지
