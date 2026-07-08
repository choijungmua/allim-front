import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { CustomScrollArea } from "@/components/display/custom-scrollbar";
import { cn } from "@/libs";
import { DROPDOWN_MENU_STYLES } from "../variable";
import { DropdownMenuContentProps } from "../type";
import { SLOT, DEFAULT } from "../constants";

export function Content({
  className,
  children,
  sideOffset = DEFAULT.SIDE_OFFSET,
  ...props
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot={SLOT.CONTENT}
        sideOffset={sideOffset}
        className={cn(DROPDOWN_MENU_STYLES.content, className)}
        {...props}
      >
        <CustomScrollArea
          orientation="vertical"
          viewportClassName="max-h-[var(--radix-dropdown-menu-content-available-height)]"
          contentClassName="p-1"
        >
          {children}
        </CustomScrollArea>
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
}
