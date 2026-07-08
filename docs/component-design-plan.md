# ALLIM Component Design Plan

## 1. 목적

ALLIM 프론트엔드의 기존 디자인 시스템을 기반으로, 실제 서비스 화면을 빠르게 조립할 수 있는 복합 컴포넌트 세트를 설계한다.

현재 프로젝트는 버튼, 입력, 카드, 배지, 테이블, 다이얼로그 등 기본 UI 컴포넌트가 충분히 갖춰져 있다. 다음 단계의 목표는 원자 컴포넌트를 더 늘리는 것이 아니라, 지도, 알림, 목록, 필터, 인증, 상태 화면처럼 ALLIM 도메인 화면을 직접 구성하는 패턴 컴포넌트를 추가하는 것이다.

## 2. 현재 기준선

### 이미 있는 컴포넌트 그룹

- Inputs: `Button`, `Input`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Textarea`, `Form`, `FileUpload`, `Fab`
- Display: `Avatar`, `Badge`, `Card`, `Carousel`, `DataTable`, `EmptyState`, `ListViewer`, `Markdown`, `CustomScrollArea`
- Feedback: `Alert`, `Loading`, `Progress`, `Skeleton`, `Sonner`
- Navigation: `Breadcrumb`, `Pagination`, `Tabs`
- Overlay: `Dialog`, `DropdownMenu`, `Popover`, `Tooltip`

### 현재 디자인 방향

- Grayscale 중심의 조용한 운영형 UI
- Primary blue는 액션, 포커스, 활성 상태에 제한적으로 사용
- 과한 카드/그림자보다 divider, spacing, typography로 구조를 구분
- 대부분의 컨트롤은 `rounded-none` 중심
- Lucide 아이콘 사용
- Dark mode 지원

### 확인된 한계

- App shell, page header, action bar 같은 화면 조립 단위가 부족하다.
- Kakao map 기능은 있으나, 지도 제품 UI 패턴은 아직 테스트 패널 중심이다.
- 공지/알림 도메인 컴포넌트가 없다.
- 필터, 검색, 테이블 툴바, 일괄 액션 같은 운영 화면 패턴이 없다.
- 인증 화면은 placeholder 상태다.
- 페이지 단위 loading/error/empty/permission 상태 컴포넌트가 부족하다.

## 3. 설계 원칙

1. Primitive 컴포넌트는 재사용하고, 새 컴포넌트는 조립형 패턴으로 만든다.
2. 컴포넌트는 도메인 의존도를 기준으로 `components`와 `features`를 분리한다.
3. 시각 스타일은 기존 토큰을 우선 사용하고, 필요한 경우 semantic token만 추가한다.
4. 모든 컴포넌트는 loading, empty, disabled, error, mobile 상태를 설계에 포함한다.
5. 테스트 가능한 `data-slot` 또는 안정적인 role/name을 제공한다.
6. 텍스트가 긴 한국어 환경에서도 줄바꿈과 truncation 정책을 명시한다.
7. 카드 중첩은 피하고, 운영형 화면은 밀도 있는 레이아웃을 우선한다.

## 4. 권장 폴더 구조

```txt
src/
  components/
    layout/
      app-shell/
      page-header/
      action-bar/
      content-panel/
    data/
      table-toolbar/
      bulk-action-bar/
      filter-bar/
      search-input/
    state/
      page-loading/
      page-error/
      permission-denied/
      empty-search-state/
    navigation/
      command-menu/
      segmented-control/
      stepper/
  features/
    map/
      components/
        map-search-bar/
        map-floating-controls/
        map-info-panel/
        map-layer-toggle/
        map-legend/
        map-error-overlay/
    notices/
      components/
        notice-card/
        notice-list-item/
        notice-detail-header/
        notice-status-badge/
        notification-inbox-item/
    auth/
      components/
        auth-form-layout/
        terms-agreement/
        verification-code-input/
```

기준:
- 범용 레이아웃/상태/데이터 컴포넌트는 `src/components`.
- ALLIM 도메인에 강하게 묶이는 지도/공지/인증 패턴은 `src/features`.
- 기존 컴포넌트와 동일하게 `index.tsx`, `type.ts`, `variable.ts`, 필요 시 `constants.ts` 구조를 따른다.

## 5. 1차 추가 대상

### 5.1 Layout Set

#### `AppShell`

역할:
- 서비스 전체 레이아웃을 구성한다.
- desktop sidebar, topbar, mobile bottom navigation을 수용한다.

권장 API:

```ts
type AppShellProps = {
  sidebar?: React.ReactNode;
  topbar?: React.ReactNode;
  bottomNav?: React.ReactNode;
  children: React.ReactNode;
  variant?: "default" | "map";
};
```

상태:
- desktop
- tablet
- mobile
- collapsed sidebar
- map full-screen mode

디자인:
- 배경은 `bg-background`
- 구획은 `border-border-default`
- shadow는 기본 사용하지 않는다.

#### `PageHeader`

역할:
- 페이지 제목, 설명, breadcrumb, 주요 액션을 한 곳에 배치한다.

권장 API:

```ts
type PageHeaderProps = {
  title: string;
  description?: string;
  breadcrumb?: React.ReactNode;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  sticky?: boolean;
};
```

필수 상태:
- action 없음
- 긴 제목
- sticky
- mobile wrapping

#### `ActionBar`

역할:
- 필터, 검색, 생성 버튼, 일괄 액션 진입점을 담는다.

권장 API:

```ts
type ActionBarProps = {
  leading?: React.ReactNode;
  search?: React.ReactNode;
  filters?: React.ReactNode;
  actions?: React.ReactNode;
  selectedCount?: number;
};
```

## 6. 2차 추가 대상

### 6.1 Map UI Set

#### `MapSearchBar`

역할:
- 지도 화면에서 장소, 주소, 공지 대상 지역을 검색한다.

권장 API:

```ts
type MapSearchBarProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (value: string) => void;
  suggestions?: Array<{
    id: string;
    label: string;
    description?: string;
  }>;
  isLoading?: boolean;
  placeholder?: string;
};
```

디자인:
- 지도 위 floating surface
- 흰 배경/어두운 테마 배경 모두 대응
- 검색 결과는 `Popover` 또는 inline panel로 구성

#### `MapFloatingControls`

역할:
- 현재 위치, 확대/축소, 레이어, 초기화 같은 지도 액션을 묶는다.

권장 API:

```ts
type MapFloatingControlsProps = {
  onCurrentLocation?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onReset?: () => void;
  disabled?: boolean;
};
```

디자인:
- 아이콘 버튼 중심
- 각 버튼은 tooltip 제공
- 모바일에서 하단 safe area 고려

#### `MapInfoPanel`

역할:
- 선택된 마커, 지역, 공지 대상 정보를 보여준다.

권장 API:

```ts
type MapInfoPanelProps = {
  title: string;
  description?: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  onClose?: () => void;
  open?: boolean;
};
```

상태:
- selected
- loading
- no selection
- error

#### `MapLayerToggle`

역할:
- 교통, 지형, 자전거, 사용자 정의 오버레이 레이어를 토글한다.

권장 API:

```ts
type MapLayerToggleProps = {
  layers: Array<{
    id: string;
    label: string;
    checked: boolean;
    disabled?: boolean;
  }>;
  onCheckedChange: (id: string, checked: boolean) => void;
};
```

## 7. 3차 추가 대상

### 7.1 Notice / Notification Set

#### `NoticeCard`

역할:
- 공지 목록, 대시보드, 추천 영역에서 공지 요약을 표시한다.

권장 API:

```ts
type NoticeCardProps = {
  title: string;
  description?: string;
  status?: "draft" | "scheduled" | "sent" | "failed";
  priority?: "normal" | "important" | "urgent";
  recipients?: React.ReactNode;
  createdAt?: string;
  readCount?: number;
  actions?: React.ReactNode;
};
```

디자인:
- 반복 리스트에서 사용할 수 있게 card 느낌보다 row/panel 느낌을 우선한다.
- priority는 색상보다 badge, icon, border accent를 우선한다.

#### `NotificationInboxItem`

역할:
- 사용자가 받은 알림 항목을 표시한다.

권장 API:

```ts
type NotificationInboxItemProps = {
  title: string;
  description?: string;
  timestamp: string;
  unread?: boolean;
  category?: string;
  href?: string;
};
```

상태:
- unread
- read
- selected
- disabled
- compact

#### `NoticeDetailHeader`

역할:
- 공지 상세 화면 상단에서 제목, 상태, 작성자, 발송 정보, 액션을 보여준다.

권장 API:

```ts
type NoticeDetailHeaderProps = {
  title: string;
  status: React.ReactNode;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
};
```

## 8. 4차 추가 대상

### 8.1 Filter / Search Set

#### `FilterBar`

역할:
- 검색, 상태 필터, 날짜 범위, 정렬, 초기화를 한 줄에 제공한다.

권장 API:

```ts
type FilterBarProps = {
  search?: React.ReactNode;
  filters?: React.ReactNode;
  sort?: React.ReactNode;
  actions?: React.ReactNode;
  activeCount?: number;
  onReset?: () => void;
};
```

#### `FilterChip`

역할:
- 적용된 필터를 작은 제거 가능한 chip으로 표시한다.

권장 API:

```ts
type FilterChipProps = {
  label: string;
  value?: string;
  onRemove?: () => void;
};
```

#### `SearchInput`

역할:
- 기존 `Input`을 검색 UX에 맞춰 조립한다.

권장 API:

```ts
type SearchInputProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  isLoading?: boolean;
};
```

## 9. 5차 추가 대상

### 9.1 Data Operation Set

#### `TableToolbar`

역할:
- 테이블 상단에서 검색, 필터, 컬럼 설정, export, 생성 버튼을 제공한다.

권장 API:

```ts
type TableToolbarProps = {
  title?: string;
  description?: string;
  search?: React.ReactNode;
  filters?: React.ReactNode;
  columnVisibility?: React.ReactNode;
  actions?: React.ReactNode;
};
```

#### `BulkActionBar`

역할:
- 선택된 행이 있을 때 일괄 작업을 표시한다.

권장 API:

```ts
type BulkActionBarProps = {
  selectedCount: number;
  actions: React.ReactNode;
  onClearSelection?: () => void;
};
```

#### `TableState`

역할:
- 테이블의 empty, loading, error 상태를 일관되게 표시한다.

권장 API:

```ts
type TableStateProps = {
  type: "empty" | "loading" | "error";
  title?: string;
  description?: string;
  action?: React.ReactNode;
};
```

## 10. 6차 추가 대상

### 10.1 Auth Pattern Set

#### `AuthFormLayout`

역할:
- 로그인, 회원가입, 비밀번호 재설정 화면의 공통 프레임을 제공한다.

권장 API:

```ts
type AuthFormLayoutProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};
```

디자인:
- marketing hero가 아니라 폼 중심
- 모바일에서는 full width
- desktop에서는 좁은 max width

#### `VerificationCodeInput`

역할:
- 이메일/문자 인증 코드를 입력한다.

권장 API:

```ts
type VerificationCodeInputProps = {
  value: string;
  onValueChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  error?: string;
};
```

## 11. Token 확장 계획

추가 권장 semantic token:

```css
--color-surface-base
--color-surface-muted
--color-surface-raised
--color-surface-overlay

--color-border-muted
--color-border-strong
--color-border-focus

--color-state-selected-bg
--color-state-selected-text
--color-state-hover-bg

--color-map-marker-default
--color-map-marker-selected
--color-map-area-fill
--color-map-area-stroke

--color-chart-blue
--color-chart-green
--color-chart-yellow
--color-chart-red
--color-chart-gray
```

주의:
- 기존 primitive gray/blue는 유지한다.
- 컴포넌트에서 primitive color 직접 사용을 늘리지 않는다.
- 지도/차트처럼 도메인 색상이 필요한 경우 semantic alias를 먼저 만든다.

## 12. Demo 확장 계획

기존 `/demo`는 유지하되 탭을 확장한다.

추가 탭:

- `Layout`
- `Map`
- `Notice`
- `Data Ops`
- `State`
- `Auth`

각 탭은 다음을 포함한다.

- default
- loading
- empty
- error
- long text
- mobile constrained preview
- dark mode preview

## 13. 검증 기준

각 컴포넌트는 추가 시 다음 기준을 통과해야 한다.

- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `NODE_ENV=production pnpm build`
- `/demo` audit 스크립트 통과
- desktop/tablet/mobile에서 overflow 없음
- 버튼/링크/입력 요소에 접근 가능한 이름 존재
- 긴 한국어 텍스트에서 레이아웃 깨짐 없음
- dark mode에서 대비 저하 없음

## 14. 구현 순서

### Phase 1: 화면 조립 기반

1. `AppShell`
2. `PageHeader`
3. `ActionBar`
4. `ContentPanel`
5. `/demo`의 `Layout` 탭 추가

목표:
- 모든 페이지가 같은 레이아웃 문법으로 시작할 수 있게 한다.

### Phase 2: 지도 제품 UI

1. `MapSearchBar`
2. `MapFloatingControls`
3. `MapLayerToggle`
4. `MapInfoPanel`
5. `MapLegend`
6. `MapErrorOverlay`

목표:
- 현재 Kakao map 테스트 화면을 제품 화면으로 전환할 기반을 만든다.

### Phase 3: 공지/알림 도메인

1. `NoticeCard`
2. `NoticeListItem`
3. `NoticeDetailHeader`
4. `NoticeStatusBadge`
5. `NotificationInboxItem`

목표:
- ALLIM의 핵심 도메인 UI를 반복 사용 가능한 패턴으로 만든다.

### Phase 4: 운영 데이터 패턴

1. `FilterBar`
2. `FilterChip`
3. `SearchInput`
4. `TableToolbar`
5. `BulkActionBar`
6. `TableState`

목표:
- 관리/운영 화면의 목록 UX를 표준화한다.

### Phase 5: 인증/상태 화면

1. `AuthFormLayout`
2. `TermsAgreement`
3. `VerificationCodeInput`
4. `PageLoading`
5. `PageError`
6. `PermissionDenied`
7. `EmptySearchState`

목표:
- placeholder 라우트를 실제 화면으로 전환할 준비를 끝낸다.

## 15. 완료 정의

1. 새 컴포넌트는 모두 demo route에서 확인 가능하다.
2. 각 컴포넌트는 최소 4개 상태를 가진다: default, loading/disabled, empty/error, long text.
3. 각 컴포넌트는 mobile layout을 가진다.
4. 기존 디자인 방향을 유지한다: 조용한 운영형 UI, divider 중심, 제한적 primary color.
5. 시각 회귀를 막기 위해 `scripts/audit-demo-ui.mjs`가 새 탭까지 검사한다.

## 16. 비범위

이번 설계의 비범위:

- 실제 API 연동 구현
- 인증 로직 구현
- Kakao 지도 SDK 래퍼 전체 재설계
- Storybook 도입
- 차트 라이브러리 도입
- 비즈니스 정책 확정

위 항목은 컴포넌트 설계가 안정화된 뒤 별도 계획으로 다룬다.
