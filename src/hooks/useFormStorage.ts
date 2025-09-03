import { useState, useEffect } from 'react';
import { FormSchema } from '../types/form';

const STORAGE_KEY = 'form-builder-data';

interface FormStorageData {
  forms: FormSchema[];
  drafts: Record<string, any>;
}

export const useFormStorage = () => {
  const [data, setData] = useState<FormStorageData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : { forms: [], drafts: {} };
    } catch {
      return { forms: [], drafts: {} };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [data]);

  const saveForm = (form: FormSchema) => {
    setData(prev => {
      const existingIndex = prev.forms.findIndex(f => f.id === form.id);
      if (existingIndex >= 0) {
        const updatedForms = [...prev.forms];
        updatedForms[existingIndex] = form;
        return { ...prev, forms: updatedForms };
      } else {
        return { ...prev, forms: [...prev.forms, form] };
      }
    });
  };

  const deleteForm = (formId: string) => {
    setData(prev => ({
      ...prev,
      forms: prev.forms.filter(f => f.id !== formId)
    }));
  };

  const saveDraft = (formId: string, draftData: any) => {
    setData(prev => ({
      ...prev,
      drafts: { ...prev.drafts, [formId]: draftData }
    }));
  };

  const getDraft = (formId: string) => {
    return data.drafts[formId] || {};
  };

  const clearDraft = (formId: string) => {
    setData(prev => {
      const newDrafts = { ...prev.drafts };
      delete newDrafts[formId];
      return { ...prev, drafts: newDrafts };
    });
  };

  return {
    forms: data.forms,
    saveForm,
    deleteForm,
    saveDraft,
    getDraft,
    clearDraft
  };
};