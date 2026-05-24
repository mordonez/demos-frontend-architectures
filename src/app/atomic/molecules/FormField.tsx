"use client";

import { Input } from "../atoms/Input";
import { Text } from "../atoms/Typography";

export interface FormFieldMoleculeProps {
  label: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (v: string) => void;
  error?: string;
}

export function FormField({ label, placeholder, type, value, onChange, error }: FormFieldMoleculeProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <Text variant="label">{label}</Text>
      <Input type={type} placeholder={placeholder} value={value} onChange={onChange} error={error} />
      {error && <Text variant="error">{error}</Text>}
    </div>
  );
}
