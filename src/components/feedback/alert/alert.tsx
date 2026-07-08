import { cn } from "@/libs";
import { AlertProps } from "./type";
import { ALERT_STYLES, alertVariants } from "./variable";

export function Alert({
  title,
  description,
  action,
  variant,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role="status"
      data-slot="alert"
      data-variant={variant}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {title ? (
        <div data-slot="alert-title" className={ALERT_STYLES.title}>
          {title}
        </div>
      ) : null}
      {description ? (
        <div data-slot="alert-description" className={ALERT_STYLES.description}>
          {description}
        </div>
      ) : null}
      {children}
      {action ? (
        <div data-slot="alert-action" className={ALERT_STYLES.action}>
          {action}
        </div>
      ) : null}
    </div>
  );
}
