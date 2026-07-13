# Phase 9 설계: 풍선 등장 & 물리 움직임

> [PLAN.md](../PLAN.md) Phase 9. 목표는 "큰 풍선이 등장해 중력을 받아 포물선으로 튕겨 다니는 것"이다. 아직 충돌(터짐)은 없다.

## 1. 목표 재확인

- [mission1.md](../FEATURES/mission1.md) 초안대로 큰(Large) 풍선 2개가 스테이지에 등장한다.
- 풍선은 중력의 영향을 받아 포물선을 그리며 바닥/좌우 벽/천장에서 반사되어 계속 튕긴다.
- 작살과의 충돌은 없다 (Phase 10에서 추가).

## 2. 좌표계 정리

- 이미 `Player`(bottom 고정 24px)와 `Harpoon`(`LAUNCH_Y = 64`)이 사용 중인 좌표계를 그대로 따른다: **`y` 값은 스테이지 바닥(0)을 기준으로 한 CSS `bottom` px 값**이며, 바닥 장식(`stage-floor`, 높이 24px)의 윗면이 실질적인 "지면"이다.
- 따라서 풍선의 바닥 충돌 기준선은 `y = 0`이 아니라 `FLOOR_SURFACE_Y = 24`.
- 천장 충돌 기준선은 스테이지 실제 높이 `STAGE_HEIGHT = 500`.
- 가로(`x`)는 `Player`와 동일하게 좌측 기준 offset (0 ~ `STAGE_WIDTH - size`).

## 3. 풍선 크기/물리 상수 (초안)

이후 Phase 11(분열)에서도 재사용할 수 있도록 크기별 설정을 하나의 테이블로 미리 정의한다.

| 티어 | 지름(px) | 발사 시 상승 속도(px/s) | 색상 | 분열 시 다음 티어 |
|---|---|---|---|---|
| large | 48 | 480 | 빨강 계열 | medium |
| medium | 36 | 400 | 주황 계열 | small |
| small | 26 | 320 | 노랑 계열 | tiny |
| tiny | 16 | 240 | 옅은 노랑 | 없음 (소멸) |

- `중력(GRAVITY) = 900px/s²`. 이 값과 위 상승 속도 조합 시, 큰 풍선이 가장 높이 튀고(약 128px) 작을수록 낮게 튄다(약 32px) — [game_rule.md](../FEATURES/game_rule.md)의 "큰 풍선일수록 높이 튐" 규칙과 일치.
- 반사는 에너지 손실 없는 완전탄성으로 가정한다 (매번 같은 높이로 계속 튐 — 아케이드 게임 특성상 자연스러움).

## 4. 초기 풍선 배치 (Mission 1 기준, 초안)

- Large 풍선 2개, 좌우로 다른 위치에서 시작하고 서로 반대 방향으로 수평 이동(`vx = ±120px/s`)하도록 배치한다.
- 시작 `y`는 바닥면(`FLOOR_SURFACE_Y`)에 닿은 상태에서 위로 튀어오르며 시작한다.

## 5. 컴포넌트 구조

```
src/
  screens/
    GameScreen/
      GameScreen.tsx   # balloons state 추가, 물리 tick
      Balloon.tsx      # 신규: 풍선 1개의 시각 표현 (원형)
      Balloon.css
```

- `Balloon`은 `x`, `y`, `size`, `color` props를 받는 순수 표시 컴포넌트.

## 6. 변경 파일 목록 (예정)

- 수정: `src/screens/GameScreen/GameScreen.tsx` (balloons state, 물리 업데이트 로직, 렌더링)
- 신규: `src/screens/GameScreen/Balloon.tsx`, `Balloon.css`

## 7. 범위 제외

- 작살과의 충돌/분열은 Phase 10, 11에서 다룬다.

## 8. 테스트 체크리스트

- [ ] 게임 화면에 큰 풍선 2개가 보이는지
- [ ] 풍선이 포물선을 그리며 자연스럽게 튀어 다니는지 (속도감이 어색하지 않은지)
- [ ] 좌우 벽, 바닥, 천장에서 반사가 잘 되고 화면 밖으로 나가거나 끼는 경우가 없는지
