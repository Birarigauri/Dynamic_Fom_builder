import React from 'react';
import { FormSchema } from '../../types/form';

interface FormPreviewProps {
  schema: FormSchema;
}

const FormPreview: React.FC<FormPreviewProps> = ({ schema }) => {
  const renderField = (field: any) => {
    const baseClasses = "px-3 py-2 border text-sm min-w-0";
    const dynamicStyles = {
      width: field.styling?.width || '100%',
      backgroundColor: field.styling?.backgroundColor || '',
      borderColor: field.styling?.borderColor || '',
      borderRadius: field.styling?.borderRadius || '0.375rem',
      fontSize: field.styling?.fontSize || '0.875rem',
      color: field.styling?.textColor || ''
    };
    const combinedClasses = `${baseClasses} ${!field.styling?.backgroundColor ? 'bg-white dark:bg-gray-700' : ''} ${!field.styling?.borderColor ? 'border-gray-300 dark:border-gray-600' : ''} ${!field.styling?.textColor ? 'text-gray-900 dark:text-white' : ''}`;
    
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            required={field.required}
            className={combinedClasses}
            style={dynamicStyles}
            rows={3}
          />
        );
      case 'select':
        return (
          <select required={field.required} className={combinedClasses} style={dynamicStyles}>
            <option value="">Select an option</option>
            {field.options?.map((option: string, idx: number) => (
              <option key={idx} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option: string, idx: number) => (
              <label key={idx} className="flex items-center">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  required={field.required}
                  className="mr-2"
                />
                <span className="text-gray-900 dark:text-white">{option}</span>
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input
              type="checkbox"
              required={field.required}
              className="mr-2"
            />
            <span className="text-gray-900 dark:text-white">{field.label}</span>
          </label>
        );
      default:
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            required={field.required}
            className={combinedClasses}
            style={dynamicStyles}
          />
        );
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 max-w-full overflow-hidden">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 break-words">{schema.title}</h3>
      {schema.description && (
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm break-words">{schema.description}</p>
      )}
      
      <form className="space-y-3">
        {schema.fields.map((field) => (
          <div key={field.id} className="min-w-0">
            {field.type !== 'checkbox' && (
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 break-words">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
            )}
            {renderField(field)}
          </div>
        ))}
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 transition-colors text-sm"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormPreview;