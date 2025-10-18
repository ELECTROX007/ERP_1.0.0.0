
"use client";

import { useState, useEffect, useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

type EditableTableCellProps = {
  value: string | number;
  onSave: (value: string) => void;
  inputType?: 'text' | 'textarea' | 'number';
};

export function EditableTableCell({ value, onSave, inputType = 'text' }: EditableTableCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(String(value));
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setCurrentValue(String(value));
  }, [value]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    onSave(currentValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setCurrentValue(String(value));
    setIsEditing(false);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && inputType !== 'textarea') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    const InputComponent = inputType === 'textarea' ? Textarea : Input;
    return (
      <div className="flex items-center gap-2">
        <InputComponent
          // @ts-ignore
          ref={inputRef}
          value={currentValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setCurrentValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleCancel} // Cancel on blur to prevent accidental saves
          className="h-8"
        />
        <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600" onMouseDown={(e) => {e.preventDefault(); handleSave();}}>
          <Check size={16} />
        </Button>
        <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600" onMouseDown={(e) => {e.preventDefault(); handleCancel();}}>
          <X size={16} />
        </Button>
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="min-h-[2rem] w-full cursor-pointer p-2 hover:bg-muted/50 rounded-md"
    >
      {value}
    </div>
  );
}

    