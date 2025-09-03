import { useState, useEffect } from 'react';
import { FormSubmission } from '../types/form';

const SUBMISSIONS_STORAGE_KEY = 'form-submissions-data';

interface SubmissionStorageData {
  submissions: FormSubmission[];
}

export const useFormSubmissions = () => {
  const [data, setData] = useState<SubmissionStorageData>(() => {
    try {
      const stored = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : { submissions: [] };
    } catch {
      return { submissions: [] };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save submissions to localStorage:', error);
    }
  }, [data]);

  const saveSubmission = (submission: FormSubmission) => {
    setData(prev => ({
      ...prev,
      submissions: [...prev.submissions, submission]
    }));
  };

  const getSubmissionsByForm = (formId: string) => {
    return data.submissions.filter(s => s.formId === formId);
  };

  const getSubmissionsByUser = (userId: string) => {
    return data.submissions.filter(s => s.userId === userId);
  };

  const updateSubmissionStatus = (submissionId: string, status: FormSubmission['status']) => {
    setData(prev => ({
      ...prev,
      submissions: prev.submissions.map(s => 
        s.id === submissionId ? { ...s, status } : s
      )
    }));
  };

  return {
    submissions: data.submissions,
    saveSubmission,
    getSubmissionsByForm,
    getSubmissionsByUser,
    updateSubmissionStatus
  };
};