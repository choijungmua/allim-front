import { cn } from "@/libs";
import { EmptyStateProps } from "./type";
import { EMPTY_STATE_STYLES } from "./variable";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn(EMPTY_STATE_STYLES.root, className)} {...props}>
      {icon ? (
        <div data-slot="empty-state-icon" className={EMPTY_STATE_STYLES.icon}>
          {icon}
        </div>
      ) : null}
      <h3 data-slot="empty-state-title" className={EMPTY_STATE_STYLES.title}>
        {title}
      </h3>
      {description ? (
        <p data-slot="empty-state-description" className={EMPTY_STATE_STYLES.description}>
          {description}
        </p>
      ) : null}
      {action ? (
        <div data-slot="empty-state-action" className={EMPTY_STATE_STYLES.action}>
          {action}
        </div>
      ) : null}
    </div>
  );
}
