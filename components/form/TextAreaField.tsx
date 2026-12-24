import type { ChangeEventHandler } from "react";
import { FORM_FIELD_STYLE, FORM_LABEL_STYLE } from "@/components/requestModalStyles";

export interface TextAreaFieldProps {
  readonly id: string;
  readonly label: string;
  readonly rows: number;
  readonly placeholder?: string;
  readonly value: string;
  readonly onChange: ChangeEventHandler<HTMLTextAreaElement>;
}

/** Label + textarea wrapper shared by the request-access and walkthrough forms */
export default function TextAreaField({
  id,
  label,
  rows,
  placeholder,
  value,
  onChange,
}: TextAreaFieldProps) {
  return (
    <div>
      <label htmlFor={id} style={FORM_LABEL_STYLE}>{label}</label>
      <textarea
        id={id}
        rows={rows}
        style={{ ...FORM_FIELD_STYLE, resize: 'vertical' }}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
