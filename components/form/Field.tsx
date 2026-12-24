import type { ChangeEventHandler, CSSProperties } from "react";
import { FORM_FIELD_STYLE, FORM_LABEL_STYLE } from "@/components/requestModalStyles";

export interface FieldProps {
  readonly id: string;
  readonly label: string;
  readonly type?: string;
  readonly placeholder?: string;
  readonly value: string;
  readonly onChange: ChangeEventHandler<HTMLInputElement>;
  readonly autoComplete?: string;
  readonly inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
  readonly enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send";
  readonly required?: boolean;
  readonly style?: CSSProperties;
}

/** Label + input wrapper shared by the request-access and walkthrough forms */
export default function Field({
  id,
  label,
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
  inputMode,
  enterKeyHint,
  required,
  style,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} style={FORM_LABEL_STYLE}>{label}</label>
      <input
        id={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        enterKeyHint={enterKeyHint}
        style={style ?? FORM_FIELD_STYLE}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
