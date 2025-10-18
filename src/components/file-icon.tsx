
"use client";

import { File, FileText, FileImage, FileSpreadsheet, FileVideo } from "lucide-react";

export const FileIcon = ({ fileType, className }: { fileType: string; className?: string }) => {
  const defaultClass = "h-6 w-6 text-muted-foreground";
  switch (fileType.toLowerCase()) {
    case 'pdf':
      return <FileText className={className || defaultClass} />;
    case 'doc':
    case 'docx':
      return <FileText className={className || defaultClass} />;
    case 'xls':
    case 'xlsx':
      return <FileSpreadsheet className={className || defaultClass} />;
    case 'ppt':
    case 'pptx':
      return <FileVideo className={className || defaultClass} />;
    case 'jpg':
    case 'png':
    case 'jpeg':
    case 'gif':
    case 'webp':
      return <FileImage className={className || defaultClass} />;
    case 'mp4':
    case 'mov':
    case 'avi':
    case 'webm':
      return <FileVideo className={className || defaultClass} />;
    default:
      return <File className={className || defaultClass} />;
  }
};
