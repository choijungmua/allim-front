"use client";

import type * as React from "react";

import { Card } from "@/components";

export function LayoutDemoSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5" data-demo-section="layout">
      <div className="border-b border-border-default pb-3">
        <h2 className="text-title-2 text-text-strong">{title}</h2>
        <p className="mt-1 text-caption-1 text-text-caption">{description}</p>
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

export function LayoutScenario({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-b border-border-default px-0 py-5">
      <Card.Header className="px-0">
        <Card.Title className="text-title-3">{title}</Card.Title>
        {description ? <Card.Description>{description}</Card.Description> : null}
      </Card.Header>
      <Card.Content className="px-0">{children}</Card.Content>
    </Card>
  );
}

export function RowLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-caption-3 text-text-caption">{children}</p>;
}
