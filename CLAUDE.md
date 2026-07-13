# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 기술 스택

- **React 19** + **TypeScript** (strict 모드)
- **Vite 8** — 빌드 도구 및 개발 서버 (`@vitejs/plugin-react` 사용, Oxc 기반 Fast Refresh)
- **Oxlint** — 린터 (ESLint 대신 사용, Rust 기반으로 빠름)
- 별도의 상태 관리 라이브러리, 라우터, CSS 프레임워크는 아직 도입되지 않은 최소 구성 상태

## 자주 사용하는 명령어

```bash
npm run dev       # 개발 서버 실행 (기본 http://localhost:5173/)
npm run build     # 타입 체크(tsc -b) 후 프로덕션 빌드
npm run preview   # 빌드 결과물을 로컬에서 미리보기
npm run lint      # oxlint로 정적 분석
```

타입 체크만 별도로 실행하려면:

```bash
npx tsc --noEmit -p tsconfig.app.json
```

## 테스트

현재 저장소에는 테스트 프레임워크(Vitest, Jest 등)가 설치되어 있지 않다. 변경 사항을 검증할 때는 다음을 활용한다.

- `npm run build` — `tsc -b`가 포함되어 있어 타입 오류를 잡아낸다.
- `npm run lint` — oxlint 규칙 위반을 검사한다.
- `npm run dev`로 서버를 띄운 뒤 브라우저에서 직접 동작을 확인한다.

테스트 프레임워크를 새로 도입할 경우 이 섹션을 갱신할 것.

## 아키텍처

- `index.html` → `src/main.tsx`에서 `#root`에 `<App />`을 `StrictMode`로 마운트하는 표준 Vite 엔트리 구조.
- `src/App.tsx`가 유일한 화면 컴포넌트이며, `src/App.css`로 스타일링한다. 전역 스타일은 `src/index.css`.
- `tsconfig.json`은 `tsconfig.app.json`(앱 소스, `src` 대상)과 `tsconfig.node.json`(Vite 설정 등 Node 환경)으로 구성이 분리되어 있다 (project references).
- `public/`은 정적 자산(파비콘, 아이콘 스프라이트), `src/assets/`는 번들링되는 이미지 자산을 위한 폴더.
