"use client";

import { Bell, Settings, Users } from "lucide-react";

import { AppShell, Badge, Button } from "@/components";
import { LayoutScenario, RowLabel } from "./layout-demo-primitives";

export function LayoutShellExamples() {
  return (
    <LayoutScenario
      title="AppShell variants"
      description="Default application chrome and map-focused chrome stay slot-only and do not own route or auth behavior."
    >
      <div className="grid gap-6">
        <div className="space-y-3">
          <RowLabel>Default operations shell</RowLabel>
          <AppShell
            mainAs="div"
            className="h-[420px] !min-h-[420px] overflow-hidden border border-border-default"
            sidebar={
              <nav
                aria-label="Demo shell sections"
                className="flex w-full flex-col gap-1 p-4 text-sm"
              >
                <p className="mb-2 text-caption-3 font-semibold uppercase text-text-caption">
                  ALLIM
                </p>
                <a className="bg-bg-neutral px-3 py-2 text-text-strong" href="#">
                  Dashboard
                </a>
                <a className="px-3 py-2 text-text-normal" href="#">
                  Notices
                </a>
                <a className="px-3 py-2 text-text-normal" href="#">
                  Members
                </a>
              </nav>
            }
            topbar={
              <div className="flex min-w-0 items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-caption-2 font-semibold text-text-strong">
                    Operations workspace
                  </p>
                  <p className="truncate text-caption-3 text-text-caption">
                    Seoul notice center
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  isIcon
                  aria-label="Open shell settings"
                >
                  <Settings className="size-4" />
                </Button>
              </div>
            }
            bottomNavLabel="Demo shell mobile navigation"
            bottomNav={
              <div className="grid grid-cols-3 text-caption-3">
                <button type="button" className="px-3 py-3 text-primary">
                  Home
                </button>
                <button type="button" className="px-3 py-3 text-text-normal">
                  Search
                </button>
                <button type="button" className="px-3 py-3 text-text-normal">
                  Alerts
                </button>
              </div>
            }
          >
            <div className="grid gap-4 p-4">
              <div className="border-b border-border-default pb-3">
                <p className="text-title-3 text-text-strong">Daily notice queue</p>
                <p className="mt-1 text-caption-1 text-text-caption">
                  Shared layout slots frame page content without adding business rules.
                </p>
              </div>
              <div className="divide-y divide-border-default border-y border-border-default">
                {["Ready for review", "Scheduled delivery", "Member import"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <span className="text-caption-1 text-text-normal">{item}</span>
                      <Badge variant="outline">Open</Badge>
                    </div>
                  ),
                )}
              </div>
            </div>
          </AppShell>
        </div>

        <div className="space-y-3">
          <RowLabel>Map variant</RowLabel>
          <AppShell
            mainAs="div"
            variant="map"
            sidebarCollapsed
            className="h-[320px] !min-h-[320px] overflow-hidden border border-border-default"
            sidebar={
              <div className="flex w-full flex-row items-center justify-center gap-2 p-3 md:flex-col">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  isIcon
                  aria-label="Show map notices"
                >
                  <Bell className="size-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  isIcon
                  aria-label="Show map members"
                >
                  <Users className="size-4" />
                </Button>
              </div>
            }
            topbar={
              <div className="flex min-w-0 items-center justify-between gap-3 px-4 py-3">
                <p className="truncate text-caption-1 font-semibold text-text-strong">
                  Map monitoring
                </p>
                <Button type="button" size="sm" variant="outline">
                  Map layers
                </Button>
              </div>
            }
          >
            <div className="relative h-full min-h-0 overflow-hidden bg-bg-neutral">
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 opacity-70">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div key={index} className="border border-border-default" />
                ))}
              </div>
              <div className="absolute left-6 top-6 bg-background px-3 py-2 text-caption-2 text-text-strong">
                Delivery radius: 2.4 km
              </div>
              <div className="absolute bottom-6 right-6 bg-primary px-3 py-2 text-caption-2 text-white">
                18 active areas
              </div>
            </div>
          </AppShell>
        </div>
      </div>
    </LayoutScenario>
  );
}
