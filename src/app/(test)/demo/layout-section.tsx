"use client";

import { LayoutActionPanelExamples } from "./layout-action-panel-examples";
import { LayoutDemoSection } from "./layout-demo-primitives";
import { LayoutHeaderExample } from "./layout-header-example";
import { LayoutShellExamples } from "./layout-shell-examples";

export function LayoutSection() {
  return (
    <LayoutDemoSection
      title="Layout"
      description="Screen composition primitives for operational ALLIM pages, including shell, header, toolbar, and flat content sections."
    >
      <LayoutShellExamples />
      <LayoutHeaderExample />
      <LayoutActionPanelExamples />
    </LayoutDemoSection>
  );
}
