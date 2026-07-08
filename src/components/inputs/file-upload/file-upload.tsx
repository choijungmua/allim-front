"use client";

import { ChangeEvent, useId, useState } from "react";
import { cn } from "@/libs";
import { FileUploadProps } from "./type";
import { FILE_UPLOAD_STYLES } from "./variable";

export function FileUpload({
  label = "파일 선택",
  description = "업로드할 파일을 선택하세요.",
  onFilesChange,
  className,
  id,
  multiple,
  disabled,
  ...props
}: FileUploadProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [fileNames, setFileNames] = useState<string[]>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    setFileNames(files ? Array.from(files).map((file) => file.name) : []);
    onFilesChange?.(files);
  };

  return (
    <div data-slot="file-upload" className={cn(FILE_UPLOAD_STYLES.root, className)}>
      <label
        htmlFor={inputId}
        data-slot="file-upload-trigger"
        className={cn(FILE_UPLOAD_STYLES.trigger, disabled && "pointer-events-none opacity-45")}
      >
        <span className={FILE_UPLOAD_STYLES.title}>{label}</span>
        {description ? <span className={FILE_UPLOAD_STYLES.description}>{description}</span> : null}
        <input
          id={inputId}
          type="file"
          multiple={multiple}
          disabled={disabled}
          data-slot="file-upload-input"
          className={FILE_UPLOAD_STYLES.input}
          onChange={handleChange}
          {...props}
        />
      </label>
      {fileNames.length > 0 ? (
        <ul className={FILE_UPLOAD_STYLES.fileList}>
          {fileNames.map((fileName) => (
            <li key={fileName} className={FILE_UPLOAD_STYLES.fileItem}>
              {fileName}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
