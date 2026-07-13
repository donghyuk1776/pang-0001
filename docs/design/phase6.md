# Phase 6 설계: HUD 뼈대 (목숨/점수 표시)

> [PLAN.md](../PLAN.md) Phase 6. 목표는 "게임 화면에 목숨/점수를 보여주는 HUD 영역이 추가되는 것"이다. 이번 Phase에서는 고정값(목숨 3, 점수 0)만 표시하고, 실제 증감 로직은 이후 Phase(12, 16)에서 다룬다.

## 1. 목표 재확인

- 게임 화면에 목숨, 점수를 보여주는 HUD가 보인다.
- 값은 고정값이어도 되지만, 이후 Phase에서 실제 값으로 교체하기 쉬운 구조로 만든다.

## 2. 배치 위치

- HUD를 스테이지 내부에 겹쳐 올리는 대신, **스테이지 위쪽에 별도 바(bar)**로 배치한다. 스테이지 위에 겹치면 이후 등장할 풍선/작살과 시각적으로 겹칠 수 있어, 플레이 영역을 가리지 않도록 분리한다.
- HUD 바의 가로 폭은 스테이지 폭(800px)에 맞춘다.

## 3. 컴포넌트 구조

```
src/
  screens/
    GameScreen/
      GameScreen.tsx   # Hud + stage를 세로로 배치
      Hud.tsx          # 신규: 목숨/점수 표시
      Hud.css
```

- `Hud`는 `lives: number`, `score: number` props를 받는 순수 표시 컴포넌트로 만든다. 값 자체는 이번 Phase에서 `GameScreen` 내부 상수(`INITIAL_LIVES = 3`, `INITIAL_SCORE = 0`)로 고정한다.
- 이렇게 props로 분리해두면, Phase 12(목숨 감소)·Phase 16(점수 반영)에서 `GameScreen`에 state만 추가하고 `Hud`는 그대로 재사용할 수 있다.

## 4. 표시 형식 (초안)

| 항목 | 표시 |
|---|---|
| 목숨 | "목숨 ❤️ x 3" 형태 (하트 아이콘 반복 또는 숫자 표기) |
| 점수 | "점수: 0" |

## 5. 변경 파일 목록 (예정)

- 수정: `src/screens/GameScreen/GameScreen.tsx`, `GameScreen.css` (Hud 배치를 위한 레이아웃 조정)
- 신규: `src/screens/GameScreen/Hud.tsx`, `Hud.css`

## 6. 테스트 체크리스트

- [ ] 게임 화면 진입 시 HUD에 목숨/점수가 보이는지
- [ ] HUD가 스테이지(플레이 영역)를 가리지 않는지
- [ ] HUD 디자인이 전체 화면과 어울리는지
