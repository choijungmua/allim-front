"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "next-themes";
import {
  Bell,
  Check,
  ChevronRight,
  Cloud,
  CreditCard,
  Heart,
  LogOut,
  Mail,
  MessageSquare,
  Monitor,
  Moon,
  Plus,
  PlusCircle,
  Search,
  Settings,
  Star,
  Sun,
  User,
  Users,
  Zap,
} from "lucide-react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import * as zod from "zod";

import {
  Avatar,
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Carousel,
  Checkbox,
  CustomScrollArea,
  DataTable,
  Dialog,
  DropdownMenu,
  EmptyState,
  Fab,
  FileUpload,
  Form,
  Input,
  Label,
  ListViewer,
  Loading,
  Markdown,
  Pagination,
  Popover,
  Progress,
  RadioGroup,
  Select,
  Skeleton,
  Slider,
  Switch,
  Tabs,
  Textarea,
  Tooltip,
} from "@/components";
import { LayoutSection } from "./layout-section";

const formSchema = zod.object({
  username: zod.string().min(2, {
    message: "이름은 2글자 이상 입력해주세요.",
  }),
  email: zod.string().email({
    message: "올바른 이메일 주소를 입력해주세요.",
  }),
  password: zod.string().min(8, {
    message: "비밀번호는 8글자 이상이어야 합니다.",
  }),
  terms: zod.boolean().refine((value) => value === true, {
    message: "서비스 이용 약관에 동의해주세요.",
  }),
});

type FormValues = zod.infer<typeof formSchema>;

const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <section className="space-y-5">
    <div className="border-b border-border-default pb-3">
      <h2 className="text-title-2 text-text-strong">{title}</h2>
      <p className="mt-1 text-caption-1 text-text-caption">{description}</p>
    </div>
    <div className="grid gap-4">{children}</div>
  </section>
);

const Scenario = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <Card className="border-b border-border-default px-0 py-5">
    <Card.Header className="px-0">
      <Card.Title className="text-title-3">{title}</Card.Title>
      {description ? <Card.Description>{description}</Card.Description> : null}
    </Card.Header>
    <Card.Content className="px-0">{children}</Card.Content>
  </Card>
);

const RowLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-caption-3 text-text-caption">{children}</p>
);

const themeModes = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

const themePreviewSwatches = [
  {
    name: "background",
    className: "border-border-default bg-background text-text-strong",
    description: "Page base",
  },
  {
    name: "neutral",
    className: "border-border-default bg-bg-neutral text-text-normal",
    description: "Muted surface",
  },
  {
    name: "alternative",
    className: "border-border-active bg-bg-alternative text-text-normal",
    description: "Grouped surface",
  },
  {
    name: "primary",
    className: "border-primary bg-primary text-white",
    description: "Accent only",
  },
  {
    name: "strong text",
    className: "border-border-default bg-background text-text-strong",
    description: "Main content",
  },
  {
    name: "caption text",
    className: "border-border-default bg-background text-text-caption",
    description: "Secondary copy",
  },
] as const;

function ThemeModeControls({ compact = false }: { compact?: boolean }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const currentTheme = theme ?? "system";

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={compact ? "space-y-2 md:min-w-72" : "space-y-3"}
      data-theme-controls
    >
      <div className="flex items-center justify-between gap-3">
        <RowLabel>Theme mode</RowLabel>
        <p className="text-caption-3 text-text-caption" data-theme-current>
          {mounted ? `${currentTheme} / ${resolvedTheme ?? currentTheme}` : "loading"}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {themeModes.map(({ value, label, Icon }) => {
          const isSelected = mounted && currentTheme === value;

          return (
            <Button
              key={value}
              type="button"
              size={compact ? "sm" : "default"}
              variant={isSelected ? "default" : "outline"}
              aria-pressed={isSelected}
              data-theme-mode={value}
              leftIcon={<Icon className="size-4" />}
              onClick={() => setTheme(value)}
            >
              {label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

function ThemeTokenPreview() {
  return (
    <div className="grid gap-2 md:grid-cols-3" data-theme-preview>
      {themePreviewSwatches.map((item) => (
        <div
          key={item.name}
          className={`border px-3 py-3 ${item.className}`}
          data-theme-preview-token={item.name}
        >
          <p className="text-caption-2 font-semibold">{item.name}</p>
          <p className="mt-1 text-caption-3 opacity-80">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

const foundations = [
  {
    name: "Strong",
    className: "text-text-strong",
    sample: "주요 제목과 핵심 수치",
  },
  {
    name: "Normal",
    className: "text-text-normal",
    sample: "일반 본문과 리스트 텍스트",
  },
  {
    name: "Alternative",
    className: "text-text-alternative",
    sample: "보조 설명과 메타 정보",
  },
  {
    name: "Caption",
    className: "text-text-caption",
    sample: "라벨, 힌트, 보조 상태",
  },
  {
    name: "Disabled",
    className: "text-text-disabled",
    sample: "비활성 상태",
  },
];

const blueSwatches = [
  { name: "blue-100", className: "bg-blue-100" },
  { name: "blue-200", className: "bg-blue-200" },
  { name: "blue-300", className: "bg-blue-300" },
  { name: "blue-400", className: "bg-blue-400" },
  { name: "blue-500", className: "bg-blue-500" },
  { name: "blue-600", className: "bg-blue-600" },
  { name: "blue-700", className: "bg-blue-700" },
  { name: "blue-800", className: "bg-blue-800" },
  { name: "blue-900", className: "bg-blue-900" },
];

const statusSwatches = [
  { name: "error", className: "bg-error" },
  { name: "success", className: "bg-success" },
  { name: "info", className: "bg-info" },
  { name: "warning", className: "bg-warning" },
  { name: "primary", className: "bg-primary" },
];

const markdownSample = String.raw`# Markdown Preview

문서, 공지, 릴리즈 노트, 도움말처럼 **Markdown으로 들어오는 콘텐츠**를 동일한 디자인 토큰으로 렌더링합니다.

## Supported syntax

- 기본 문단, **bold**, _italic_, ~~strikethrough~~
- [primary link](https://example.com)
- ordered / unordered list
- task list
- blockquote
- table
- inline code and code block

> 중요한 안내는 blockquote로 표현하고, border와 shadow를 과하게 쓰지 않습니다.

1. 첫 번째 순서 항목
2. 두 번째 순서 항목
3. 세 번째 순서 항목

- [x] GFM task list
- [ ] unchecked item

| Field | Type | Required |
| --- | --- | --- |
| title | string | yes |
| body | markdown | yes |
| tags | string[] | no |

Inline code는 \`const status = "ready"\`처럼 표시됩니다.

~~~tsx
export function Notice() {
  return <Markdown content={notice.body} />;
}
~~~
`;

const listViewerAccents = ["#3182f6", "#05d686", "#ffbb00", "#f04452", "#6b7684"];

function createListViewerImage(index: number) {
  const accent = listViewerAccents[index % listViewerAccents.length];
  const label = String(index + 1).padStart(2, "0");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120">
      <rect width="160" height="120" fill="#f2f4f6"/>
      <rect x="0" y="0" width="160" height="8" fill="${accent}"/>
      <rect x="18" y="26" width="124" height="12" fill="#d1d6db"/>
      <rect x="18" y="48" width="88" height="10" fill="#b0b8c1"/>
      <rect x="18" y="76" width="48" height="26" fill="${accent}"/>
      <text x="132" y="96" fill="#4e5968" font-family="Arial, sans-serif" font-size="24" font-weight="700" text-anchor="middle">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function createListViewerItem(index: number) {
  const category = ["공지", "업데이트", "리포트", "운영", "알림"][index % 5];

  return {
    id: index + 1,
    category,
    imageSrc: createListViewerImage(index),
    title: `${category} 리스트 항목 ${index + 1}`,
    content:
      "좌측 이미지를 기준으로 빠르게 스캔하고, 우측에서 제목과 본문 내용을 확인하는 리스트 뷰어 패턴입니다.",
    meta: `${index + 1}분 전 · ALLIM`,
  };
}

function InfiniteListViewer() {
  const [visibleCount, setVisibleCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const loadingRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const items = useMemo(
    () => Array.from({ length: visibleCount }, (_, index) => createListViewerItem(index)),
    [visibleCount]
  );

  const loadMore = useCallback(() => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setIsLoading(true);
    timeoutRef.current = window.setTimeout(() => {
      setVisibleCount((current) => current + 6);
      setIsLoading(false);
      loadingRef.current = false;
    }, 220);
  }, []);

  useEffect(() => () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  return <ListViewer items={items} isLoading={isLoading} onLoadMore={loadMore} />;
}

const selectOptions = [
  {
    value: "daily",
    label: "Daily summary",
    description: "Send one digest every morning",
  },
  {
    value: "instant",
    label: "Instant alerts",
    description: "Notify each time a new item arrives",
  },
  {
    value: "weekly",
    label: "Weekly report",
    description: "Bundle activity into one weekly report",
  },
  {
    value: "paused",
    label: "Paused",
    description: "Keep the channel configured but silent",
  },
] as const;

type DemoTableRow = {
  id: string;
  title: string;
  owner: string;
  status: "Live" | "Draft" | "Review";
  updated: string;
  count: number;
};

const dataTableRows: DemoTableRow[] = [
  {
    id: "notice-001",
    title: "Service policy update",
    owner: "Ops",
    status: "Live",
    updated: "2026-06-28",
    count: 1240,
  },
  {
    id: "notice-002",
    title: "Maintenance window",
    owner: "Platform",
    status: "Review",
    updated: "2026-06-27",
    count: 830,
  },
  {
    id: "notice-003",
    title: "New onboarding checklist",
    owner: "CX",
    status: "Draft",
    updated: "2026-06-25",
    count: 415,
  },
];

const dataTableColumns = [
  {
    key: "title",
    header: "Title",
    accessor: (row: DemoTableRow) => (
      <span className="font-semibold text-text-strong">{row.title}</span>
    ),
  },
  {
    key: "owner",
    header: "Owner",
    accessor: (row: DemoTableRow) => row.owner,
  },
  {
    key: "status",
    header: "Status",
    accessor: (row: DemoTableRow) => (
      <Badge variant={row.status === "Live" ? "default" : "outline"}>{row.status}</Badge>
    ),
  },
  {
    key: "updated",
    header: "Updated",
    accessor: (row: DemoTableRow) => row.updated,
  },
  {
    key: "count",
    header: "Reads",
    accessor: (row: DemoTableRow) => row.count.toLocaleString(),
    className: "text-right",
    cellClassName: "text-right tabular-nums",
  },
];

function ThemeSection() {
  return (
    <Section
      title="Theme"
      description="Switch light, dark, or system mode and verify semantic color tokens."
    >
      <Scenario title="Theme mode" description="These buttons update the class-based theme used by the app.">
        <div className="grid gap-5">
          <ThemeModeControls />
          <ThemeTokenPreview />
        </div>
      </Scenario>
    </Section>
  );
}

function FoundationSection() {
  return (
    <Section
      title="Foundations"
      description="색상은 grayscale 중심으로 두고, primary는 작은 강조에만 사용합니다."
    >
      <Scenario title="Typography" description="프로젝트 기본 폰트와 text token입니다.">
        <div className="grid gap-4">
          <div>
            <RowLabel>Title tokens</RowLabel>
            <div className="mt-2 space-y-1">
              <p className="text-title-1">Title 1 / 주요 화면 제목</p>
              <p className="text-title-2">Title 2 / 섹션 제목</p>
              <p className="text-title-3">Title 3 / 패널 제목</p>
            </div>
          </div>
          <div>
            <RowLabel>Caption tokens</RowLabel>
            <div className="mt-2 space-y-1">
              <p className="text-caption-1">Caption 1 / 기본 설명 텍스트</p>
              <p className="text-caption-2">Caption 2 / 보조 설명 텍스트</p>
              <p className="text-caption-3">Caption 3 / 가장 작은 메타 텍스트</p>
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Color policy" description="직접 색상 클래스 대신 semantic token을 사용합니다.">
        <div className="grid gap-3 md:grid-cols-2">
          {foundations.map((item) => (
            <div key={item.name} className="border-b border-border-default py-3">
              <RowLabel>{item.name}</RowLabel>
              <p className={item.className}>{item.sample}</p>
            </div>
          ))}
          <div className="border-b border-border-default py-3">
            <RowLabel>Primary accent</RowLabel>
            <p className="text-primary">링크, 체크 상태, active line에만 작게 사용</p>
          </div>
        </div>
      </Scenario>

      <Scenario title="Color tokens" description="기본 디자인은 grayscale 중심이지만, 기존 색상 토큰과 status 색상은 유지합니다.">
        <div className="grid gap-6">
          <div>
            <RowLabel>Primary blue scale</RowLabel>
            <div className="mt-3 grid grid-cols-3 gap-2 md:grid-cols-9">
              {blueSwatches.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className={`h-10 ${item.className}`} />
                  <p className="text-caption-3 text-text-caption">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <RowLabel>Status and semantic colors</RowLabel>
            <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-5">
              {statusSwatches.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className={`h-10 ${item.className}`} />
                  <p className="text-caption-3 text-text-caption">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Surface and divider" description="카드의 테두리와 그림자는 기본적으로 제거하고 구분선과 여백으로 구조를 만듭니다.">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="bg-background p-4">
            <RowLabel>background</RowLabel>
            <p className="text-caption-1 text-text-normal">기본 화면 배경</p>
          </div>
          <div className="bg-bg-neutral p-4">
            <RowLabel>neutral</RowLabel>
            <p className="text-caption-1 text-text-normal">은은한 묶음 배경</p>
          </div>
          <div className="bg-bg-strong p-4 text-white">
            <RowLabel>strong</RowLabel>
            <p className="text-caption-1">핵심 버튼 배경</p>
          </div>
        </div>
      </Scenario>

      <Scenario title="Custom scrollbar" description="커스텀 스크롤바는 조절 버튼이나 track 없이 bar만 표시합니다.">
        <div
          aria-label="Scrollbar thin bar only preview"
          className="h-16 w-[var(--scrollbar-size)] bg-[var(--scrollbar-thumb)]"
          data-scrollbar-demo="bar-only"
        />
      </Scenario>
    </Section>
  );
}

function DisplaySection() {
  return (
    <Section
      title="Display"
      description="정보 표시 컴포넌트는 형태보다 밀도와 계층을 우선합니다."
    >
      <Scenario title="Avatar" description="Avatar는 형태 의미가 명확하므로 rounded-full을 유지합니다.">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes and fallback</RowLabel>
            <div className="mt-3 flex items-end gap-5">
              <Avatar size="sm">
                <Avatar.Fallback>SM</Avatar.Fallback>
              </Avatar>
              <Avatar>
                <Avatar.Fallback>AL</Avatar.Fallback>
              </Avatar>
              <Avatar size="lg">
                <Avatar.Fallback>
                  <User className="size-4" />
                </Avatar.Fallback>
              </Avatar>
            </div>
          </div>
          <div>
            <RowLabel>Badge and group</RowLabel>
            <div className="mt-3 flex items-center gap-6">
              <Avatar size="lg">
                <Avatar.Fallback>PM</Avatar.Fallback>
                <Avatar.Badge>
                  <Check className="size-2" />
                </Avatar.Badge>
              </Avatar>
              <Avatar.Group>
                <Avatar>
                  <Avatar.Fallback>A1</Avatar.Fallback>
                </Avatar>
                <Avatar>
                  <Avatar.Fallback>A2</Avatar.Fallback>
                </Avatar>
                <Avatar>
                  <Avatar.Fallback>A3</Avatar.Fallback>
                </Avatar>
                <Avatar.GroupCount>+8</Avatar.GroupCount>
              </Avatar.Group>
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Badge" description="기본/상태 variant는 기존 의미 색상을 유지하되 형태는 낮은 radius와 얇은 border 체계를 따릅니다.">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge size="sm">Small</Badge>
              <Badge>Default</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          </div>
          <div>
            <RowLabel>Variants</RowLabel>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="ghost">Ghost</Badge>
              <Badge variant="card">Card</Badge>
              <Badge variant="link">Link</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
            </div>
          </div>
          <div>
            <RowLabel>With icons</RowLabel>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>
                <Star className="size-3" />
                Featured
              </Badge>
              <Badge variant="outline">
                <Bell className="size-3" />
                Pending
              </Badge>
              <Badge variant="destructive">
                <Zap className="size-3" />
                Urgent
              </Badge>
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Empty state" description="Empty, search, permission states use the same divider-led structure without a card shell.">
        <EmptyState
          icon={<Search className="size-4" />}
          title="No matching notices"
          description="Use a clear title, one sentence of context, and one primary path forward."
          action={<Button variant="outline">Reset filters</Button>}
        />
      </Scenario>

      <Scenario title="Data table" description="Dense operational data keeps borders thin, rows flat, and horizontal overflow on the custom scrollbar.">
        <DataTable columns={dataTableColumns} data={dataTableRows} getRowId={(row) => row.id} />
      </Scenario>

      <Scenario title="Carousel" description="Display carousel controls follow the same square, low-shadow control pattern.">
        <Carousel className="max-w-2xl" opts={{ loop: true }}>
          <Carousel.Content>
            {["Notice", "Schedule", "Report"].map((title, index) => (
              <Carousel.Item key={title}>
                <div className="flex h-40 flex-col justify-end border-y border-border-default bg-bg-neutral p-5">
                  <p className="text-caption-3 font-semibold text-primary">0{index + 1}</p>
                  <h4 className="mt-1 text-title-3 text-text-strong">{title}</h4>
                  <p className="mt-2 text-caption-2 text-text-normal">
                    Carousel item uses semantic surface, no card nesting, and square controls.
                  </p>
                </div>
              </Carousel.Item>
            ))}
          </Carousel.Content>
          <Carousel.Previous aria-label="Previous carousel item" />
          <Carousel.Next aria-label="Next carousel item" />
        </Carousel>
      </Scenario>

      <Scenario title="Markdown" description="GFM 기반 Markdown 콘텐츠를 디자인 시스템 스타일로 렌더링합니다.">
        <Markdown content={markdownSample} />
      </Scenario>

      <Scenario title="Infinite list viewer" description="좌측 이미지와 우측 텍스트 정보로 구성된 무한스크롤 리스트입니다.">
        <InfiniteListViewer />
      </Scenario>
    </Section>
  );
}

function FeedbackSection() {
  return (
    <Section
      title="Feedback"
      description="로딩, 진행률, 토스트, 스켈레톤은 배경 톤과 작은 primary 강조만 사용합니다."
    >
      <Scenario title="Loading">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 flex items-center gap-6">
              <Loading size={16} />
              <Loading size={24} />
              <Loading size={32} />
              <Loading size={40} />
            </div>
          </div>
          <div>
            <RowLabel>Variants</RowLabel>
            <div className="mt-3 flex items-center gap-6">
              <Loading variant="default" size={24} />
              <Loading variant="alternative" size={24} />
              <div className="bg-bg-strong p-3">
                <Loading variant="white" size={24} />
              </div>
              <Loading size={24} description="데이터를 불러오는 중" />
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Alert">
        <div className="grid gap-3">
          <Alert
            title="Channel settings saved"
            description="The alert keeps a flat surface, semantic text, and no decorative icon."
          />
          <Alert
            variant="info"
            title="Review needed"
            description="Use the muted surface only when the message needs a little more weight."
            action={<Button size="sm" variant="outline">Open review</Button>}
          />
        </div>
      </Scenario>

      <Scenario title="Progress">
        <div className="max-w-xl space-y-4">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 space-y-3">
              <Progress value={35} size="sm" />
              <Progress value={55} />
              <Progress value={75} size="lg" />
            </div>
          </div>
          <div>
            <RowLabel>Percent states</RowLabel>
            <div className="mt-3 space-y-3">
              {[0, 25, 50, 75, 100].map((value) => (
                <div key={value} className="grid grid-cols-[1fr_3rem] items-center gap-3">
                  <Progress value={value} />
                  <span className="text-caption-2 text-text-caption">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Skeleton and toast">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <RowLabel>Skeleton patterns</RowLabel>
            <Skeleton variant="shimmer" className="h-4 w-full" />
            <Skeleton variant="shimmer" className="h-4 w-4/5" />
            <div className="flex items-center gap-3 pt-2">
              <Skeleton variant="shimmer" className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton variant="shimmer" className="h-3 w-1/3" />
                <Skeleton variant="shimmer" className="h-3 w-2/3" />
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <RowLabel>Toast actions</RowLabel>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => toast.info("정보가 업데이트되었습니다.")}>
                Info toast
              </Button>
              <Button variant="outline" onClick={() => toast.success("저장이 완료되었습니다.")}>
                Success toast
              </Button>
              <Button variant="destructive" onClick={() => toast.error("처리에 실패했습니다.")}>
                Error toast
              </Button>
            </div>
          </div>
        </div>
      </Scenario>
    </Section>
  );
}

function InputSection({
  form,
  onSubmit,
}: {
  form: UseFormReturn<FormValues>;
  onSubmit: (values: FormValues) => void;
}) {
  const [selectValue, setSelectValue] = useState("daily");
  const [sliderValue, setSliderValue] = useState(42);

  return (
    <Section
      title="Inputs"
      description="기본 입력 계열은 shadow 없이 border와 focus ring만으로 상태를 표현합니다."
    >
      <Scenario title="Button">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button size="xs">XS</Button>
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">XL</Button>
            </div>
          </div>
          <div>
            <RowLabel>Variants</RowLabel>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="outline-transparent">Transparent</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="bottom-line">Bottom line</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>
          <div>
            <RowLabel>Shapes and states</RowLabel>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button shape="default">Default shape</Button>
              <Button shape="pill">Pill exception</Button>
              <Button disabled>Disabled</Button>
              <Button isLoading>Loading</Button>
              <Button leftIcon={<Plus className="size-4" />}>Create</Button>
              <Button rightIcon={<ChevronRight className="size-4" />}>Next</Button>
              <Button isIcon variant="outline" aria-label="Settings">
                <Settings className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Input">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 grid max-w-3xl gap-3 md:grid-cols-3">
              <Input size="sm" placeholder="Small" />
              <Input placeholder="Default" />
              <Input size="lg" placeholder="Large" />
            </div>
          </div>
          <div>
            <RowLabel>Variants</RowLabel>
            <div className="mt-3 grid max-w-3xl gap-3 md:grid-cols-3">
              <Input variant="default" placeholder="Default" />
              <Input variant="filled" placeholder="Filled" />
              <Input variant="flushed" placeholder="Flushed" />
            </div>
          </div>
          <div>
            <RowLabel>Icons, password, disabled</RowLabel>
            <div className="mt-3 grid max-w-3xl gap-3 md:grid-cols-2">
              <Input leftIcon={<Search className="size-4" />} placeholder="검색어 입력" />
              <Input rightIcon={<Mail className="size-4" />} placeholder="이메일 입력" />
              <Input type="password" placeholder="비밀번호" />
              <Input disabled placeholder="비활성 입력" />
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Textarea">
        <div className="grid max-w-3xl gap-3 md:grid-cols-3">
          <Textarea size="sm" placeholder="Small textarea" />
          <Textarea placeholder="Default textarea" />
          <Textarea size="lg" variant="filled" placeholder="Filled large textarea" />
        </div>
      </Scenario>

      <Scenario title="Select and slider">
        <div className="grid max-w-3xl gap-5 md:grid-cols-2">
          <Select
            label="Notification cadence"
            options={selectOptions}
            value={selectValue}
            onValueChange={setSelectValue}
          />
          <Slider
            label="Delivery priority"
            value={sliderValue}
            onValueChange={setSliderValue}
            showValue
            formatValue={(nextValue) => `${nextValue}%`}
          />
        </div>
      </Scenario>

      <Scenario title="Switch and radio group">
        <div className="grid gap-5">
          <div>
            <RowLabel>Switch</RowLabel>
            <div className="mt-3 flex flex-wrap gap-5">
              <Switch label="Notifications" defaultChecked />
              <Switch label="Disabled" disabled />
            </div>
          </div>
          <div>
            <RowLabel>Radio group</RowLabel>
            <RadioGroup defaultValue="daily" className="mt-3">
              <RadioGroup.Item value="daily">Daily</RadioGroup.Item>
              <RadioGroup.Item value="weekly">Weekly</RadioGroup.Item>
              <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
            </RadioGroup>
          </div>
        </div>
      </Scenario>

      <Scenario title="File upload">
        <FileUpload
          multiple
          label="Upload attachments"
          description="Dashed border, no native file button surface, semantic token colors."
        />
      </Scenario>

      <Scenario title="Checkbox">
        <div className="grid gap-5">
          <div>
            <RowLabel>Sizes</RowLabel>
            <div className="mt-3 flex items-center gap-6">
              <Checkbox size="sm" defaultChecked aria-label="Small checked checkbox" />
              <Checkbox defaultChecked aria-label="Default checked checkbox" />
              <Checkbox size="lg" defaultChecked aria-label="Large checked checkbox" />
            </div>
          </div>
          <div>
            <RowLabel>Variants and states</RowLabel>
            <div className="mt-3 flex flex-wrap gap-5">
              <Checkbox label="Default" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Checkbox label="Disabled checked" disabled defaultChecked />
              <Checkbox variant="icon-only" defaultChecked aria-label="Icon only checkbox" />
            </div>
          </div>
        </div>
      </Scenario>

      <Scenario title="Form validation">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid max-w-xl gap-5">
            <Form.Field
              control={form.control}
              name="username"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>이름 *</Form.Label>
                  <Form.Control>
                    <Form.Input placeholder="홍길동" {...field} />
                  </Form.Control>
                  <Form.Tip>공개 프로필과 알림 수신자에 표시됩니다.</Form.Tip>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="email"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>이메일 *</Form.Label>
                  <Form.Control>
                    <Form.Input placeholder="allim@example.com" {...field} />
                  </Form.Control>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="password"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>비밀번호 *</Form.Label>
                  <Form.Control>
                    <Form.Input type="password" placeholder="8글자 이상" {...field} />
                  </Form.Control>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="terms"
              render={({ field }) => (
                <Form.Item>
                  <Form.Control>
                    <Form.Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      label={
                        <span className="text-caption-1 text-text-normal">
                          서비스 이용 약관에 동의합니다.
                        </span>
                      }
                    />
                  </Form.Control>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <Form.Button type="submit">Submit form</Form.Button>
          </form>
        </Form>
      </Scenario>

      <Scenario title="FAB">
        <div className="grid gap-5">
          <div className="relative h-40 bg-bg-neutral">
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <RowLabel>bottom-right</RowLabel>
              <Button size="lg" isIcon className="rounded-full shadow-md" aria-label="Add">
                <Plus className="size-5" />
              </Button>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <Button size="lg" isIcon variant="outline" className="rounded-full shadow-sm" aria-label="Favorite">
                <Heart className="size-5" />
              </Button>
              <RowLabel>bottom-left</RowLabel>
            </div>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
              <Button size="lg" isIcon variant="outline" className="rounded-full bg-white shadow-sm dark:bg-bg-neutral" aria-label="Star">
                <Star className="size-5" />
              </Button>
              <RowLabel>bottom-center</RowLabel>
            </div>
          </div>
        </div>
      </Scenario>
    </Section>
  );
}

function NavigationSection() {
  return (
    <Section
      title="Navigation"
      description="탭과 페이지네이션은 기본적으로 선과 텍스트 상태로만 구분합니다."
    >
      <Scenario title="Breadcrumb">
        <Breadcrumb>
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="#">Workspace</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Separator />
            <Breadcrumb.Item>
              <Breadcrumb.Link href="#">Notices</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Separator />
            <Breadcrumb.Item>
              <Breadcrumb.Ellipsis />
            </Breadcrumb.Item>
            <Breadcrumb.Separator />
            <Breadcrumb.Item>
              <Breadcrumb.Page>Policy update</Breadcrumb.Page>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb>
      </Scenario>

      <Scenario title="Tabs">
        <div className="grid gap-8">
          <div className="space-y-3">
            <RowLabel>Default</RowLabel>
            <Tabs defaultValue="account" className="max-w-lg">
              <Tabs.List className="grid w-full grid-cols-2">
                <Tabs.Trigger value="account">Account</Tabs.Trigger>
                <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="account" className="pt-4">
                <p className="text-caption-1 text-text-normal">계정 기본 정보를 관리합니다.</p>
              </Tabs.Content>
              <Tabs.Content value="notifications" className="pt-4">
                <p className="text-caption-1 text-text-normal">알림 수신 규칙을 관리합니다.</p>
              </Tabs.Content>
            </Tabs>
          </div>
          <div className="space-y-3">
            <RowLabel>Line variant</RowLabel>
            <Tabs defaultValue="daily" className="max-w-lg">
              <CustomScrollArea
                orientation="horizontal"
                className="w-full"
                viewportClassName="w-full"
                contentClassName="w-max min-w-full"
              >
                <Tabs.List variant="line" className="w-full justify-start">
                  <Tabs.Trigger value="daily">Daily</Tabs.Trigger>
                  <Tabs.Trigger value="weekly">Weekly</Tabs.Trigger>
                  <Tabs.Trigger value="monthly">Monthly</Tabs.Trigger>
                </Tabs.List>
              </CustomScrollArea>
              <Tabs.Content value="daily" className="pt-4">
                <p className="text-caption-1 text-text-normal">오늘 처리할 알림을 확인합니다.</p>
              </Tabs.Content>
              <Tabs.Content value="weekly" className="pt-4">
                <p className="text-caption-1 text-text-normal">이번 주 알림 흐름을 확인합니다.</p>
              </Tabs.Content>
              <Tabs.Content value="monthly" className="pt-4">
                <p className="text-caption-1 text-text-normal">월간 알림 요약을 확인합니다.</p>
              </Tabs.Content>
            </Tabs>
          </div>
          <div className="space-y-3">
            <RowLabel>Vertical</RowLabel>
            <Tabs defaultValue="general" orientation="vertical" className="flex max-w-2xl gap-6">
              <Tabs.List className="w-36">
                <Tabs.Trigger value="general">General</Tabs.Trigger>
                <Tabs.Trigger value="security">Security</Tabs.Trigger>
                <Tabs.Trigger value="advanced">Advanced</Tabs.Trigger>
                <Tabs.Trigger value="disabled" disabled>
                  Disabled
                </Tabs.Trigger>
              </Tabs.List>
              <div className="flex-1">
                <Tabs.Content value="general">
                  <p className="text-caption-1 text-text-normal">일반 설정 항목입니다.</p>
                </Tabs.Content>
                <Tabs.Content value="security">
                  <p className="text-caption-1 text-text-normal">보안 설정 항목입니다.</p>
                </Tabs.Content>
                <Tabs.Content value="advanced">
                  <p className="text-caption-1 text-text-normal">고급 설정 항목입니다.</p>
                </Tabs.Content>
              </div>
            </Tabs>
          </div>
        </div>
      </Scenario>

      <Scenario title="Pagination">
        <div className="grid gap-6">
          <div>
            <RowLabel>Default</RowLabel>
            <div className="mt-2">
              <Pagination>
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous href="#" />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">1</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#" isActive>
                      2
                    </Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">3</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Ellipsis />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">10</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Next href="#" />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {(["sm", "default", "lg"] as const).map((size) => (
              <div key={size}>
                <RowLabel>{size}</RowLabel>
                <div className="mt-2">
                  <Pagination size={size}>
                    <Pagination.Content>
                      <Pagination.Item>
                        <Pagination.Previous href="#" size={size} hideText />
                      </Pagination.Item>
                      <Pagination.Item>
                        <Pagination.Link href="#" size={size}>
                          1
                        </Pagination.Link>
                      </Pagination.Item>
                      <Pagination.Item>
                        <Pagination.Link href="#" size={size} isActive>
                          2
                        </Pagination.Link>
                      </Pagination.Item>
                      <Pagination.Item>
                        <Pagination.Next href="#" size={size} hideText />
                      </Pagination.Item>
                    </Pagination.Content>
                  </Pagination>
                </div>
              </div>
            ))}
          </div>
          <div>
            <RowLabel>Middle and edge states</RowLabel>
            <div className="mt-2 grid gap-3">
              <Pagination>
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous href="#" className="pointer-events-none opacity-40" />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#" isActive>
                      1
                    </Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">2</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Ellipsis />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Next href="#" />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
              <Pagination>
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous href="#" />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">1</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Ellipsis label="여러 페이지 생략" />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#" isActive>
                      8
                    </Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Ellipsis />
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Link href="#">20</Pagination.Link>
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Next href="#" />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            </div>
          </div>
        </div>
      </Scenario>
    </Section>
  );
}

function OverlaySection({
  position,
  setPosition,
  showPanel,
  setShowPanel,
}: {
  position: string;
  setPosition: (value: string) => void;
  showPanel: boolean;
  setShowPanel: (value: boolean) => void;
}) {
  return (
    <Section
      title="Overlay"
      description="떠 있는 레이어에만 약한 shadow와 작은 radius를 허용합니다."
    >
      <Scenario title="Dialog">
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <Dialog.Trigger asChild>
              <Button variant="outline">Edit profile</Button>
            </Dialog.Trigger>
            <Dialog.Content className="sm:max-w-[440px]">
              <Dialog.Header>
                <Dialog.Title>프로필 수정</Dialog.Title>
                <Dialog.Description>저장 전 변경 내용을 확인해주세요.</Dialog.Description>
              </Dialog.Header>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label htmlFor="demo-name">이름</Label>
                  <Input id="demo-name" defaultValue="ALLIM Manager" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="demo-email">이메일</Label>
                  <Input id="demo-email" defaultValue="manager@allim.local" />
                </div>
              </div>
              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.Close>
                <Button>Save</Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>

          <Dialog>
            <Dialog.Trigger asChild>
              <Button variant="destructive">Delete account</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>계정을 삭제할까요?</Dialog.Title>
                <Dialog.Description>
                  이 작업은 되돌릴 수 없습니다. 필요한 데이터는 먼저 내보내주세요.
                </Dialog.Description>
              </Dialog.Header>
              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.Close>
                <Button variant="destructive" onClick={() => toast.error("삭제 요청이 접수되었습니다.")}>
                  Delete
                </Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>

          <Dialog>
            <Dialog.Trigger asChild>
              <Button variant="outline">Long terms</Button>
            </Dialog.Trigger>
            <Dialog.Content className="max-h-[80vh] sm:max-w-[620px]">
              <Dialog.Header>
                <Dialog.Title>서비스 이용 약관</Dialog.Title>
                <Dialog.Description>긴 내용은 custom scrollbar로 표시됩니다.</Dialog.Description>
              </Dialog.Header>
              <div className="grid gap-3 py-2">
                {Array.from({ length: 12 }).map((_, index) => (
                  <p key={index} className="text-caption-1 text-text-normal">
                    제 {index + 1} 조. ALLIM 서비스 이용과 알림 운영에 필요한 기본 약관 항목입니다.
                    화면 밀도를 유지하기 위해 구분은 여백과 얇은 divider 중심으로 처리합니다.
                  </p>
                ))}
              </div>
              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Button>Agree</Button>
                </Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>

          <Dialog>
            <Dialog.Trigger asChild>
              <Button variant="outline">Required action</Button>
            </Dialog.Trigger>
            <Dialog.Content showCloseButton={false} closeOnOverlayClick={false} closeOnEscape={false}>
              <Dialog.Header>
                <Dialog.Title>필수 확인</Dialog.Title>
                <Dialog.Description>이 모달은 명시적 액션으로만 닫힙니다.</Dialog.Description>
              </Dialog.Header>
              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Button>Confirm</Button>
                </Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>
        </div>
      </Scenario>

      <Scenario title="Dropdown menu">
        <div className="flex flex-wrap gap-2">
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button variant="outline">Complex menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content className="w-60">
              <DropdownMenu.Label>계정</DropdownMenu.Label>
              <DropdownMenu.Separator />
              <DropdownMenu.Group>
                <DropdownMenu.Item>
                  <User className="size-4" />
                  <span>프로필</span>
                  <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
                </DropdownMenu.Item>
                <DropdownMenu.Item>
                  <CreditCard className="size-4" />
                  <span>결제 정보</span>
                  <DropdownMenu.Shortcut>⌘B</DropdownMenu.Shortcut>
                </DropdownMenu.Item>
                <DropdownMenu.Item>
                  <Settings className="size-4" />
                  <span>설정</span>
                  <DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
                </DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Group>
                <DropdownMenu.Label>팀</DropdownMenu.Label>
                <DropdownMenu.Item>
                  <Users className="size-4" />
                  <span>멤버 보기</span>
                </DropdownMenu.Item>
                <DropdownMenu.Sub>
                  <DropdownMenu.SubTrigger>
                    <PlusCircle className="size-4" />
                    <span>초대</span>
                  </DropdownMenu.SubTrigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.SubContent>
                      <DropdownMenu.Item>
                        <Mail className="size-4" />
                        <span>이메일로 초대</span>
                      </DropdownMenu.Item>
                      <DropdownMenu.Item>
                        <MessageSquare className="size-4" />
                        <span>메시지로 초대</span>
                      </DropdownMenu.Item>
                    </DropdownMenu.SubContent>
                  </DropdownMenu.Portal>
                </DropdownMenu.Sub>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Item disabled>
                <Cloud className="size-4" />
                <span>API disabled</span>
              </DropdownMenu.Item>
              <DropdownMenu.Item variant="destructive">
                <LogOut className="size-4" />
                <span>로그아웃</span>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button variant="outline">Checkbox menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content className="w-56">
              <DropdownMenu.Label>표시 설정</DropdownMenu.Label>
              <DropdownMenu.Separator />
              <DropdownMenu.CheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
                상태 패널
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem checked disabled>
                기본 헤더
              </DropdownMenu.CheckboxItem>
              <DropdownMenu.CheckboxItem checked={false}>
                보조 요약
              </DropdownMenu.CheckboxItem>
            </DropdownMenu.Content>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button variant="outline">Radio menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content className="w-56">
              <DropdownMenu.Label>패널 위치</DropdownMenu.Label>
              <DropdownMenu.Separator />
              <DropdownMenu.RadioGroup value={position} onValueChange={setPosition}>
                <DropdownMenu.RadioItem value="top">Top</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="bottom">Bottom</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="right">Right</DropdownMenu.RadioItem>
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu>
        </div>
      </Scenario>

      <Scenario title="Popover and tooltip">
        <div className="flex flex-wrap items-center gap-5">
          <Popover>
            <Popover.Trigger asChild>
              <Button variant="outline">Open popover</Button>
            </Popover.Trigger>
            <Popover.Content className="w-80">
              <div className="grid gap-4">
                <div className="space-y-1">
                  <h4 className="text-caption-1 font-medium text-text-strong">알림 설정</h4>
                  <p className="text-caption-2 text-text-caption">
                    필요한 정보만 표시하는 작은 레이어입니다.
                  </p>
                </div>
                <div className="grid gap-3">
                  <div className="grid grid-cols-3 items-center gap-3">
                    <Label htmlFor="popover-channel">채널</Label>
                    <Input id="popover-channel" defaultValue="Email" className="col-span-2 h-8" />
                  </div>
                  <div className="grid grid-cols-3 items-center gap-3">
                    <Label htmlFor="popover-cycle">주기</Label>
                    <Input id="popover-cycle" defaultValue="Daily" className="col-span-2 h-8" />
                  </div>
                </div>
              </div>
            </Popover.Content>
          </Popover>

          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <Tooltip key={side}>
              <Tooltip.Trigger asChild>
                <Button variant="outline" size="sm">
                  {side}
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content side={side}>
                <p>{side} tooltip</p>
              </Tooltip.Content>
            </Tooltip>
          ))}
        </div>
      </Scenario>
    </Section>
  );
}

export default function DemoPage() {
  const [position, setPosition] = useState("bottom");
  const [showPanel, setShowPanel] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  function onSubmit(values: FormValues) {
    toast.success("폼 제출 완료", {
      description: JSON.stringify(values, null, 2),
    });
  }

  return (
    <main className="min-h-screen bg-background px-5 py-8 text-text-strong md:px-8">
      <div className="mx-auto max-w-6xl space-y-8 pb-28">
        <header className="border-b border-border-default pb-6">
          <p className="text-caption-2 font-medium text-primary">ALLIM Design System</p>
          <h1 className="mt-2 text-title-1">Component scenarios</h1>
          <p className="mt-2 max-w-2xl text-caption-1 text-text-caption">
            border와 shadow를 최소화하고 grayscale 중심으로 구성한 기본 variant를 검증합니다.
          </p>
          <div className="mt-5">
            <ThemeModeControls compact />
          </div>
        </header>

        <Tabs defaultValue="foundations" className="w-full space-y-8">
          <CustomScrollArea
            orientation="horizontal"
            className="w-full"
            viewportClassName="w-full"
            contentClassName="w-max min-w-full"
          >
            <Tabs.List variant="line" className="w-full justify-start">
              <Tabs.Trigger value="foundations">Foundations</Tabs.Trigger>
              <Tabs.Trigger value="display">Display</Tabs.Trigger>
              <Tabs.Trigger value="feedback">Feedback</Tabs.Trigger>
              <Tabs.Trigger value="inputs">Inputs</Tabs.Trigger>
              <Tabs.Trigger value="layout">Layout</Tabs.Trigger>
              <Tabs.Trigger value="navigation">Navigation</Tabs.Trigger>
              <Tabs.Trigger value="overlay">Overlay</Tabs.Trigger>
            </Tabs.List>
          </CustomScrollArea>

          <Tabs.Content value="foundations">
            <div className="space-y-8">
              <ThemeSection />
              <FoundationSection />
            </div>
          </Tabs.Content>
          <Tabs.Content value="display">
            <DisplaySection />
          </Tabs.Content>
          <Tabs.Content value="feedback">
            <FeedbackSection />
          </Tabs.Content>
          <Tabs.Content value="inputs">
            <InputSection form={form} onSubmit={onSubmit} />
          </Tabs.Content>
          <Tabs.Content value="layout">
            <LayoutSection />
          </Tabs.Content>
          <Tabs.Content value="navigation">
            <NavigationSection />
          </Tabs.Content>
          <Tabs.Content value="overlay">
            <OverlaySection
              position={position}
              setPosition={setPosition}
              showPanel={showPanel}
              setShowPanel={setShowPanel}
            />
          </Tabs.Content>
        </Tabs>
      </div>

      <Fab
        position="bottom-center"
        aria-label="Create notification"
        onClick={() => toast.info("FAB clicked")}
      >
        <Plus className="size-6" />
      </Fab>
    </main>
  );
}
