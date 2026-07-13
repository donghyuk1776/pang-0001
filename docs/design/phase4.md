# Phase 4 설계: 게임 화면 진입 & 플레이어 캐릭터 표시

> [PLAN.md](../PLAN.md) Phase 4. 목표는 "게임 화면에 진입하면 플레이어 캐릭터가 화면 하단 고정 위치에 보이는 것"이다. 이동/키 입력은 Phase 5에서 다룬다.

## 1. 목표 재확인

- `GameScreen`의 placeholder 문구("게임 화면 (준비 중)")를 실제 게임 플레이 영역(스테이지)으로 교체한다.
- 스테이지 하단에 플레이어 캐릭터가 고정된 위치(가로 중앙)에 보인다.
- 아직 이동, 발사 등 인터랙션은 없다.

## 2. 스테이지(Stage) 영역

- [game_rule.md](../FEATURES/game_rule.md)에 따르면 플레이어는 화면 하단 지면에서만 좌우로 움직이고 좌우 벽으로 막혀 있다. 이를 시각적으로 표현하기 위해 고정 크기의 사각형 플레이 영역("stage")을 둔다.
- 초안 크기: 가로 800px × 세로 500px (이후 Phase에서 풍선/작살 동선을 고려해 조정 가능).
- 스테이지 배경은 메인 화면과 구분되도록 옅은 하늘색 계열로 지정하고, 바닥선을 시각적으로 표시한다.

## 3. 컴포넌트 구조

```
src/
  screens/
    GameScreen/
      GameScreen.tsx   # 스테이지 영역 렌더링, Player 배치
      GameScreen.css
      Player.tsx        # 신규: 플레이어 캐릭터 표현
      Player.css
```

- `Player`를 별도 컴포넌트로 분리하는 이유: Phase 5에서 이동 로직(위치 state)이 추가될 때 `GameScreen`을 건드리지 않고 `Player`만 확장할 수 있도록 하기 위함.
- 이번 Phase에서 `Player`는 위치 props 없이 CSS로 하단 중앙에 고정 배치한다 (`position: absolute; bottom: 0; left: 50%; transform: translateX(-50%)`).

## 4. 시각 표현

- 플레이어 캐릭터는 복잡한 스프라이트 대신, 단순한 도형(둥근 사각형 몸통 + 색상 강조)으로 표현한다 (아트 리소스 준비 전 임시 표현).
- 색상은 `index.css`의 `--accent` 계열을 사용해 톤을 통일한다.

## 5. 변경 파일 목록 (예정)

- 수정: `src/screens/GameScreen/GameScreen.tsx`, `GameScreen.css` (스테이지 레이아웃으로 교체)
- 신규: `src/screens/GameScreen/Player.tsx`, `Player.css`

## 6. 테스트 체크리스트

- [ ] 시작하기를 눌러 게임 화면에 진입하면 스테이지 영역과 바닥이 보이는지
- [ ] 플레이어 캐릭터가 스테이지 하단 가로 중앙에 고정되어 보이는지
- [ ] 스테이지 크기가 화면에서 잘리지 않고 온전히 보이는지
