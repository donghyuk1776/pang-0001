# Phase 3 설계: 메인 화면 - 게임 종료 버튼

> [PLAN.md](../PLAN.md) Phase 3. 목표는 "종료 버튼을 누르면 게임 종료 안내가 보이는 것"이다. 웹 환경 특성상 실제 브라우저 창을 닫는 대신, 종료 안내 화면으로 대체한다.

## 1. 목표 재확인

- 메인 화면에 "종료하기" 버튼이 추가된다.
- 버튼을 클릭하면 종료 안내 화면으로 전환된다.
- 시작 버튼과 시각적으로 구분되어야 한다 (오조작 방지).

## 2. 화면 전환 상태 관리

- Phase 2에서 만든 `App.tsx`의 화면 상태를 확장한다: `useState<'main' | 'game' | 'exited'>('main')`.
- `MainScreen`은 `onExit: () => void` prop을 추가로 받아 버튼 클릭 시 호출한다. `App.tsx`는 `setScreen('exited')`를 실행한다.
- `screen === 'exited'`이면 신규 `ExitScreen` 컴포넌트를 렌더링한다.

## 3. 컴포넌트 변경

```
src/
  screens/
    MainScreen/MainScreen.tsx   # 종료 버튼 추가, onExit prop 수신
    ExitScreen/ExitScreen.tsx   # 신규: 종료 안내 화면
```

## 4. 콘텐츠 초안

| 항목 | 내용 |
|---|---|
| 종료 버튼 라벨 | "종료하기" |
| ExitScreen 안내 문구 | "게임을 종료합니다. 이용해주셔서 감사합니다!" |

## 5. 시작/종료 버튼 구분

- 시작 버튼은 강조색(`--accent`) 배경의 primary 버튼으로, 종료 버튼은 테두리만 있는 secondary 버튼으로 스타일을 구분한다.

## 6. 변경 파일 목록 (예정)

- 수정: `src/App.tsx` (`exited` 상태 추가)
- 수정: `src/screens/MainScreen/MainScreen.tsx`, `MainScreen.css` (종료 버튼 추가, 버튼 스타일 구분)
- 신규: `src/screens/ExitScreen/ExitScreen.tsx`

## 7. 테스트 체크리스트

- [ ] 시작 버튼과 종료 버튼이 한눈에 구분되는지
- [ ] 종료 버튼 클릭 시 종료 안내 화면으로 전환되는지
- [ ] 안내 문구가 어색하지 않은지
