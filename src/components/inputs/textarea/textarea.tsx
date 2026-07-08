import { cn } from "@/libs";
import { TextareaProps } from "./type";
import { textareaVariants } from "./variable";

export function Textarea({ className, variant, size, shape, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ variant, size, shape }), className)}
      {...props}
    />
  );
}
