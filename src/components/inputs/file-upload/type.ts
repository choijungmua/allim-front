import { ComponentProps, ReactNode } from "react";

export interface FileUploadProps
  extends Omit<ComponentProps<"input">, "type" | "value" | "onChange"> {
  label?: ReactNode;
  description?: ReactNode;
  onFilesChange?: (files: FileList | null) => void;
}
