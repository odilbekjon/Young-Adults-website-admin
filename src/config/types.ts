import type React from "react";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "image"
  | "tags"
  | "json"
  | "select"
  | "datetime";

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  // "select" turi uchun to'g'ridan-to'g'ri variantlar, yoki dinamik yuklash uchun optionsUrl
  options?: SelectOption[];
  optionsUrl?: string; // masalan "/admin/branches" - {id, name} qaytaradi
}

export interface ColumnConfig<T = any> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

export interface ResourceConfig {
  key: string; // masalan "courses" -> /api/admin/courses
  title: string;
  singularTitle: string;
  columns: ColumnConfig[];
  fields: FieldConfig[];
  searchPlaceholder?: string;
}
