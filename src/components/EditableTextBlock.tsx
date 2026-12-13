import React, { useEffect, useRef, useState } from 'react';

interface EditableTextBlockProps {
  value: string;
  onChange: (nextValue: string) => void;
  className?: string;
  inputClassName?: string;
  multiline?: boolean;
  ariaLabel: string;
  align?: 'left' | 'right' | 'center';
}

export const EditableTextBlock: React.FC<EditableTextBlockProps> = ({
  value,
  onChange,
  className = '',
  inputClassName = '',
  multiline = true,
  ariaLabel,
  align = 'left',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      const len = inputRef.current.value.length;
      inputRef.current.setSelectionRange(len, len);
    }
  }, [isEditing]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed.length > 0) {
      onChange(trimmed);
    } else {
      setDraft(value);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    const alignClass =
      align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';

    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setDraft(value);
              setIsEditing(false);
            }
          }}
          rows={4}
          aria-label={ariaLabel}
          className={`w-full rounded-[10px] border border-[#dfc8c3] bg-[#fff9f5] px-3 py-2 focus:border-[#89475a] focus:outline-none ${alignClass} ${className} ${inputClassName}`}
        />
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            commit();
          } else if (e.key === 'Escape') {
            setDraft(value);
            setIsEditing(false);
          }
        }}
        aria-label={ariaLabel}
        className={`w-full rounded-[10px] border border-[#dfc8c3] bg-[#fff9f5] px-3 py-1.5 focus:border-[#89475a] focus:outline-none ${alignClass} ${className} ${inputClassName}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsEditing(true)}
      aria-label={`${ariaLabel} (tap to edit)`}
      title="Tap to personalize"
      className={`group relative w-full cursor-text rounded-[8px] transition-colors hover:bg-[#fbf0f2]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a] ${
        align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      <span className="block break-words whitespace-pre-wrap">{value}</span>
    </button>
  );
};
