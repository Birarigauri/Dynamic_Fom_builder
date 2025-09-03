// Core types for the dynamic form builder system

export interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'number' | 'email' | 'tel';
  label: string;
  placeholder?: string;
  required?: boolean;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    message?: string;
  };
  options?: FormOption[];
  conditionalLogic?: ConditionalRule[];
}

export interface FormOption {
  id: string;
  label: string;
  value: string;
}

export interface ConditionalRule {
  targetFieldId: string;
  condition: 'equals' | 'not_equals' | 'contains' | 'not_contains';
  value: string;
  action: 'show' | 'hide' | 'require' | 'optional';
}

export interface FormSchema {
  id: string;
  title: string;
  description?: string;
  category: string;
  subCategory?: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface FormSubmission {
  id: string;
  formId: string;
  userId: string;
  data: Record<string, any>;
  submittedAt: string;
  status: 'submitted' | 'reviewed' | 'approved' | 'rejected';
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'client';
  createdAt: string;
}

export interface FormBuilderState {
  currentForm: FormSchema | null;
  forms: FormSchema[];
  categories: string[];
  isLoading: boolean;
  error: string | null;
}