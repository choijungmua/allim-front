"use client";

import { Badge, Breadcrumb, Button, PageHeader } from "@/components";
import { LayoutScenario } from "./layout-demo-primitives";

export function LayoutHeaderExample() {
  return (
    <LayoutScenario
      title="PageHeader"
      description="Default, long Korean text, actions, metadata, and sticky-style header states."
    >
      <div className="grid gap-6">
        <PageHeader
          data-layout-long-korean="page-header"
          title="긴 한국어 공지 제목이 여러 줄로 이어져도 작업 버튼과 충돌하지 않는 페이지 헤더"
          description="이 영역은 운영자가 학교, 지역, 기관별 공지 문안을 빠르게 검토할 수 있도록 긴 설명을 안정적으로 줄바꿈합니다. 좁은 화면에서도 제목, 설명, 메타 정보, 작업 버튼이 서로 겹치지 않아야 합니다."
          breadcrumb={
            <Breadcrumb>
              <Breadcrumb.List>
                <Breadcrumb.Item>
                  <Breadcrumb.Link href="#">Demo</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>
                  <Breadcrumb.Page>Layout</Breadcrumb.Page>
                </Breadcrumb.Item>
              </Breadcrumb.List>
            </Breadcrumb>
          }
          meta={
            <>
              <Badge variant="outline">Draft</Badge>
              <span>Updated 2026-06-30</span>
            </>
          }
          actions={
            <>
              <Button type="button" variant="outline">
                Preview
              </Button>
              <Button type="button">Publish</Button>
            </>
          }
        />

        <div className="h-64 overflow-y-auto border-y border-border-default">
          <PageHeader
            sticky
            className="px-4"
            title="Sticky review header"
            description="The header remains available while a dense operational list scrolls below it."
            actions={
              <>
                <Button type="button" size="sm" variant="outline">
                  Save draft
                </Button>
                <Button type="button" size="sm">
                  Approve
                </Button>
              </>
            }
          />
          <div className="divide-y divide-border-default px-4 pb-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="py-3">
                <p className="text-caption-1 font-medium text-text-strong">
                  Review item {index + 1}
                </p>
                <p className="text-caption-2 text-text-caption">
                  Check delivery copy, recipient count, and publication schedule.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutScenario>
  );
}
