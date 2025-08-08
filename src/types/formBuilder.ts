export type FieldType = 
  | 'text' 
  | 'textarea' 
  | 'number' 
  | 'email' 
  | 'date' 
  | 'select' 
  | 'checkbox' 
  | 'radio' 
  | 'file';

export interface FieldOption {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: FieldOption[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
  defaultValue?: any;
  order: number;
  layout?: {
    width: number; // 1-12 (グリッドシステム)
    rowId?: string; // 同じrowIdのフィールドは横並び
  };
}

export interface FormDefinition {
  id: string;
  name: string;
  description?: string;
  fields: FormField[];
  created_at: string;
  updated_at: string;
}

export interface FormSubmission {
  id: string;
  form_id: string;
  data: Record<string, any>;
  submitted_at: string;
  user_id?: string;
}

export interface DragItem {
  type: string;
  fieldType: FieldType;
  id?: string;
}