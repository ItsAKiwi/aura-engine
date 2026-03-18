import { useRef, type ChangeEvent } from 'react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  multiline?: boolean;
  className?: string;
}

export function TextInput({ value, onChange, placeholder, maxLength = 280, multiline = false, className = '' }: TextInputProps) {
  const ref = useRef<HTMLTextAreaElement | HTMLInputElement>(null);
  const ratio = maxLength > 0 ? value.length / maxLength : 0;
  const counterColor = ratio > 0.9 ? 'text-red-400' : ratio > 0.7 ? 'text-orange-400' : 'text-[#8F90A6]';

  const sharedClass = `w-full bg-transparent text-white placeholder-[#4a4b5e] outline-none resize-none text-sm ${className}`;

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (maxLength > 0 && e.target.value.length > maxLength) return;
    onChange(e.target.value);
  };

  return (
    <div className="relative rounded-xl bg-[rgba(0,0,0,0.30)] backdrop-blur-[24px] saturate-[1.4] border border-white/[0.08] p-3 transition-colors focus-within:border-[#4C6EF5]/30">
      {multiline ? (
        <textarea
          ref={ref as React.RefObject<HTMLTextAreaElement>}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={3}
          className={sharedClass}
        />
      ) : (
        <input
          ref={ref as React.RefObject<HTMLInputElement>}
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={sharedClass}
        />
      )}
      {maxLength > 0 && (
        <span className={`absolute bottom-2 right-3 text-[11px] font-medium ${counterColor}`}>
          {value.length}/{maxLength}
        </span>
      )}
    </div>
  );
}
