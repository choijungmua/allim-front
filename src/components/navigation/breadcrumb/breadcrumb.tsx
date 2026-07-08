import NextLink from "next/link";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/libs";
import {
  BreadcrumbEllipsisProps,
  BreadcrumbItemProps,
  BreadcrumbLinkProps,
  BreadcrumbListProps,
  BreadcrumbPageProps,
  BreadcrumbProps,
  BreadcrumbSeparatorProps,
} from "./type";
import { BREADCRUMB_STYLES } from "./variable";

function Root({ className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(BREADCRUMB_STYLES.root, className)}
      {...props}
    />
  );
}

function List({ className, ...props }: BreadcrumbListProps) {
  return <ol data-slot="breadcrumb-list" className={cn(BREADCRUMB_STYLES.list, className)} {...props} />;
}

function Item({ className, ...props }: BreadcrumbItemProps) {
  return <li data-slot="breadcrumb-item" className={cn(BREADCRUMB_STYLES.item, className)} {...props} />;
}

function Link({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <NextLink
      data-slot="breadcrumb-link"
      className={cn(BREADCRUMB_STYLES.link, className)}
      {...props}
    />
  );
}

function Page({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      aria-current="page"
      data-slot="breadcrumb-page"
      className={cn(BREADCRUMB_STYLES.page, className)}
      {...props}
    />
  );
}

function Separator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      aria-hidden="true"
      data-slot="breadcrumb-separator"
      className={cn(BREADCRUMB_STYLES.separator, className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

function Ellipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="breadcrumb-ellipsis"
      className={cn(BREADCRUMB_STYLES.ellipsis, className)}
      {...props}
    >
      <MoreHorizontal />
    </span>
  );
}

export const Breadcrumb = Object.assign(Root, {
  List,
  Item,
  Link,
  Page,
  Separator,
  Ellipsis,
});
