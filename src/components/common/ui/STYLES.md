# 공통 UI 스타일 연결

CSS 담당: 유빈 / 컴포넌트 담당: 창호

디자인 토큰과 Reset은 `src/index.css`에서 정의합니다. 각 컴포넌트는 해당 CSS Module을 import하고 클래스만 연결합니다.

| CSS Module | 연결할 클래스 |
| --- | --- |
| Button.module.css | 기본 `button` + `primary`, `secondary`, `text` 중 하나 |
| Select.module.css | 기본 `select` |
| Card.module.css | 카드 컨테이너 `card` |
| Chip.module.css | 알약 버튼 `chip` (+ 선택 `active`) — 원래 홈 탭 버튼 모양, 필터·토글용 |
| Segmented.module.css | **(추가된 버튼 디자인, 2026-11-21)** 세그먼트 틀 `segmented` + 칸 `segment` (+ 선택 `active`) — 2~4개 중 하나 고르기 |
| Tabs.module.css | **(추가된 버튼 디자인, 2026-11-21)** 밑줄 탭 줄 `tabs` + 버튼 `tab` (+ 선택 `active`), 탭 옆 개수 `count` |
| Modal.module.css | 네이티브 dialog는 `dialog`, 커스텀 모달은 배경 `overlay` + 내부 `panel` |

모달 내부 클래스: `header`, `title`, `closeButton`, `body`, `description`, `footer`.
네이티브 dialog는 `showModal()`로 열면 `::backdrop` 스타일이 적용됩니다. 커스텀 모달의 `overlay`는 닫힌 상태에서 렌더링하지 않습니다.

모달 열기/닫기, Escape 처리, 포커스 이동·복원, 접근성 속성, 스크롤 잠금은 컴포넌트 담당자가 구현합니다. CSS만으로 모달이 동작하지는 않습니다.

Button과 Select의 `disabled` 스타일은 HTML `disabled` 속성으로 적용됩니다. 키보드 포커스 스타일은 `:focus-visible`로 적용됩니다.
