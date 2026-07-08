import { ReactNode } from "react";

export type ListViewerItem = {
  id: string | number;
  imageSrc: string;
  imageAlt?: string;
  category?: ReactNode;
  meta?: ReactNode;
  title: ReactNode;
  content: ReactNode;
};

export type ListViewerProps = {
  items: ListViewerItem[];
  hasMore?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => void;
  emptyText?: ReactNode;
  loadingText?: ReactNode;
  loadMoreText?: ReactNode;
  className?: string;
};
