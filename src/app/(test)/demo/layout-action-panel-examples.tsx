"use client";

import { Check, Plus, Search } from "lucide-react";

import {
  ActionBar,
  Badge,
  Button,
  ContentPanel,
  Input,
  PageHeader,
} from "@/components";
import { LayoutScenario } from "./layout-demo-primitives";

export function LayoutActionPanelExamples() {
  return (
    <>
      <LayoutScenario
        title="ActionBar"
        description="Search, filters, selected-count feedback, and grouped actions share one responsive row."
      >
        <ActionBar
          leading={<Badge variant="outline">Notice list</Badge>}
          search={
            <Input
              aria-label="Search notices"
              placeholder="Search notices"
              leftIcon={<Search className="size-4" />}
            />
          }
          filters={
            <>
              <Button type="button" variant="outline" size="sm">
                All
              </Button>
              <Button type="button" variant="outline" size="sm">
                Scheduled
              </Button>
              <Button type="button" variant="outline" size="sm">
                Failed
              </Button>
            </>
          }
          selectedCount={3}
          actions={
            <>
              <Button type="button" variant="outline" size="sm">
                Archive
              </Button>
              <Button type="button" size="sm">
                Send update
              </Button>
            </>
          }
        />
      </LayoutScenario>

      <LayoutScenario
        title="ContentPanel"
        description="Flat content sections support titled and no-header states without decorative nesting."
      >
        <div className="grid gap-5">
          <ContentPanel
            title="Delivery summary"
            description="A default panel groups related operational rows with internal dividers."
            actions={
              <Button type="button" size="sm" variant="outline">
                Refresh
              </Button>
            }
          >
            <div className="divide-y divide-border-default border-y border-border-default">
              {[
                ["Recipients", "12,480"],
                ["Confirmed", "11,906"],
                ["Needs review", "24"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-caption-1 text-text-caption">{label}</span>
                  <span className="text-caption-1 font-semibold text-text-strong">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </ContentPanel>

          <ContentPanel variant="muted" density="compact">
            <div className="grid gap-3 text-caption-1">
              <p className="font-medium text-text-strong">No-header ContentPanel</p>
              <p>
                Headerless panels keep compact helper content aligned with the same spacing
                rules while omitting title and action slots.
              </p>
            </div>
          </ContentPanel>
        </div>
      </LayoutScenario>

      <LayoutScenario
        title="Mobile constrained preview"
        description="A narrow composition checks wrapping and touch-sized controls against the same primitives."
      >
        <div className="mx-auto w-full max-w-[360px] overflow-hidden border-x border-border-default bg-background">
          <PageHeader
            className="px-4"
            title="모바일 공지 검토"
            description="좁은 폭에서도 헤더, 검색, 본문이 겹치지 않아야 합니다."
            actions={
              <Button
                type="button"
                size="sm"
                variant="outline"
                isIcon
                aria-label="Create mobile notice"
              >
                <Plus className="size-4" />
              </Button>
            }
          />
          <ActionBar
            className="px-4"
            search={
              <Input
                aria-label="Search mobile notices"
                placeholder="Search"
                leftIcon={<Search className="size-4" />}
              />
            }
            selectedCount={1}
            actions={
              <Button type="button" size="sm">
                Apply
              </Button>
            }
          />
          <ContentPanel
            density="compact"
            title="Compact notice"
            description="Short status for constrained layouts."
          >
            <div className="divide-y divide-border-default border-y border-border-default">
              {["Target selected", "Copy approved", "Ready to send"].map((item) => (
                <div key={item} className="flex items-center gap-2 py-3">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  <span className="text-caption-1">{item}</span>
                </div>
              ))}
            </div>
          </ContentPanel>
        </div>
      </LayoutScenario>
    </>
  );
}
