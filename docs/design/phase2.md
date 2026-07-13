# Phase 2 설계: 메인 화면 - 시작 버튼

> [PLAN.md](../PLAN.md) Phase 2. 목표는 "시작 버튼을 누르면 게임 화면으로 전환되는 것"이다. 게임 화면 내부 로직(캐릭터, HUD 등)은 이후 Phase에서 다루므로, 지금은 빈 화면(placeholder)으로 충분하다.

## 1. 목표 재확인

- 메인 화면에 "시작하기" 버튼이 보인다.
- 버튼을 클릭하면 화면이 전환되어 게임 화면(placeholder)이 보인다.

## 2. 화면 전환 상태 관리

- `App.tsx`에서 현재 화면을 나타내는 상태를 둔다: `useState<'main' | 'game'>('main')`.
- `screen === 'main'`이면 `MainScreen`, `screen === 'game'`이면 `GameScreen`을 렌더링한다.
- `MainScreen`은 `onStart: () => void` prop을 받아 버튼 클릭 시 호출한다. `App.tsx`는 이 콜백에서 `setScreen('game')`을 실행한다.

## 3. 컴포넌트 변경

```
src/
  screens/
    MainScreen/MainScreen.tsx   # 시작 버튼 추가, onStart prop 수신
    GameScreen/GameScreen.tsx   # 신규: 임시 placeholder 화면
```

- `GameScreen`은 이번 Phase에서는 "게임 화면 (준비 중)" 같은 안내 문구만 표시하는 최소 컴포넌트로 둔다.

## 4. 콘텐츠 초안

| 항목 | 내용 |
|---|---|
| 시작 버튼 라벨 | "시작하기" |
| GameScreen placeholder 문구 | "게임 화면 (준비 중)" |

## 5. 스타일링

- 버튼은 `index.css`의 기존 색상 변수(`--accent`, `--accent-bg`, `--accent-border`)를 재사용해 톤을 맞춘다.
- `MainScreen.css`에 버튼 스타일을 추가한다.

## 6. 변경 파일 목록 (예정)

- 수정: `src/App.tsx` (화면 전환 상태 추가)
- 수정: `src/screens/MainScreen/MainScreen.tsx`, `MainScreen.css` (버튼 추가)
- 신규: `src/screens/GameScreen/GameScreen.tsx`

## 7. 테스트 체크리스트

- [ ] 메인 화면에 "시작하기" 버튼이 잘 보이는지
- [ ] 버튼 클릭 시 게임 화면(placeholder)으로 전환되는지
- [ ] 전환이 즉각적이고 자연스러운지
