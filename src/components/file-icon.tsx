
"use client";

import { File, FileText, FileImage, FileSpreadsheet, FileVideo } from "lucide-react";

export const FileIcon = ({ fileType, className }: { fileType: string; className?: string }) => {
  const defaultClass = "h-6 w-6 text-muted-foreground";
  switch (fileType) {
    case 'pdf':
      return <FileText className={className || defaultClass} />;
    case 'docx':
      return <FileText className={className || defaultClass} />;
    case 'xlsx':
      return <FileSpreadsheet className={className || defaultClass} />;
    case 'pptx':
      return <FileVideo className={className || defaultClass} />;
    case 'jpg':
    case 'png':
    case 'jpeg':
    case 'gif':
      return <FileImage className={className || defaultClass} />;
    default:
      return <File className={className || defaultClass} />;
  }
};
