import type { Components } from "react-markdown";

export type MarkdownProps = {
  content?: string;
  children?: string;
  className?: string;
  components?: Components;
};
