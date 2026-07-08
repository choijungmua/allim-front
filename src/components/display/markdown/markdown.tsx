"use client";

import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CustomScrollArea } from "@/components/display/custom-scrollbar";
import { Checkbox } from "@/components/inputs/checkbox";
import { cn } from "@/libs";
import { MARKDOWN_STYLES } from "./variable";
import type { MarkdownProps } from "./type";

const defaultComponents: Components = {
  table: ({ className, node, ...props }) => {
    void node;

    return (
      <CustomScrollArea
        orientation="horizontal"
        className={MARKDOWN_STYLES.tableWrapper}
        viewportClassName="w-full"
        contentClassName="min-w-max"
      >
        <table className={className} {...props} />
      </CustomScrollArea>
    );
  },
  pre: ({ className, node, ...props }) => {
    void node;

    return (
      <CustomScrollArea
        orientation="horizontal"
        className={MARKDOWN_STYLES.codeWrapper}
        viewportClassName={MARKDOWN_STYLES.codeViewport}
        contentClassName={MARKDOWN_STYLES.codeContent}
      >
        <pre className={className} {...props} />
      </CustomScrollArea>
    );
  },
  input: ({ className, node, type, checked, disabled, ...props }) => {
    void node;

    if (type === "checkbox") {
      return (
        <Checkbox
          aria-label={checked ? "Completed task" : "Pending task"}
          checked={Boolean(checked)}
          className={cn("mt-0.5 disabled:opacity-100", className)}
          disabled={disabled}
          size="sm"
        />
      );
    }

    return <input className={className} type={type} disabled={disabled} {...props} />;
  },
};

export function Markdown({
  content,
  children,
  className,
  components,
}: MarkdownProps) {
  return (
    <div data-slot="markdown" className={cn(MARKDOWN_STYLES.root, className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ ...defaultComponents, ...components }}
      >
        {children ?? content ?? ""}
      </ReactMarkdown>
    </div>
  );
}
