import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { FileText, CreditCard, User, Building, Upload, XCircle, Hash, ExternalLink, HelpCircle, Video, ExternalLink as LinkIcon, Eye, Clock } from 'lucide-react';
import { useFormStorage } from '../hooks/useFormStorage';
import SubmissionViewer from '../components/FormBuilder/SubmissionViewer';
import toast from 'react-hot-toast';

interface FormCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  forms: any[];
}

interface FormSubmission {
  id: string;
  formId: string;
  formTitle: string;
  category: string;
  status: 'pending' | 'completed' | 'rejected';
  submittedAt: string;
  data: any;
}

const ClientPortal: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<FormCategory[]>([]);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);
  const { forms } = useFormStorage();
  const navigate = useNavigate();

  useEffect(() => {
    loadForms();
    loadSubmissions();
  }, [forms]);

  const loadForms = () => {
    // Only show published forms to clients
    const publishedForms = forms.filter(form => form.status === 'published');
    
    // Group forms by category
    const categoryMap = new Map<string, FormCategory>();
    
    publishedForms.forEach(form => {
      const categoryKey = form.category || 'other';
      const categoryName = form.category ? 
        form.category.charAt(0).toUpperCase() + form.category.slice(1) : 
        'Other Forms';
      
      if (!categoryMap.has(categoryKey)) {
        categoryMap.set(categoryKey, {
          id: categoryKey,
          name: categoryName,
          icon: getCategoryIcon(categoryKey),
          description: `Forms related to ${categoryName.toLowerCase()}`,
          forms: []
        });
      }
      
      categoryMap.get(categoryKey)!.forms.push(form);
    });
    
    setCategories(Array.from(categoryMap.values()));
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'licensing': return FileText;
      case 'certification': return User;
      case 'registration': return Building;
      case 'application': return CreditCard;
      case 'survey': return Eye;
      case 'feedback': return User;
      default: return FileText;
    }
  };

  const loadSubmissions = () => {
    const savedSubmissions = localStorage.getItem('form_submissions');
    if (savedSubmissions) {
      const parsed = JSON.parse(savedSubmissions);
      // Sort by submission date (newest first)
      parsed.sort((a: FormSubmission, b: FormSubmission) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
      setSubmissions(parsed);
    }
  };



  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Client Portal</h1>
          <p className="text-gray-600 dark:text-gray-400">Access and complete your forms</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => setShowDocumentUpload(true)}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Documents
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl border-0 shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Available Forms</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{forms.filter(f => f.status === 'published').length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl border-0 shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">My Submissions</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{submissions.length}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <Upload className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl border-0 shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Categories</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{categories.length}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <Building className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Published Forms</h2>
        <button
          onClick={() => navigate('/submissions')}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-lg hover:from-slate-700 hover:to-slate-800 transition-all duration-200 shadow-lg"
        >
          View My Submissions ({submissions.length})
        </button>
      </div>

      {/* Available Forms */}
      <div className="space-y-8">
        {categories.length > 0 ? (
          categories.map((category) => (
            <div key={category.id} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl border-0 shadow-xl overflow-hidden">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm mr-4">
                    <category.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{category.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      🟢 {category.forms.length} published
                    </span>
                  </div>
                </div>
              </div>

              {/* Forms Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.forms.map((form) => (
                    <Link
                      key={form.id}
                      to={`/client-form?id=${form.id}`}
                      className="group relative bg-gradient-to-br from-white to-slate-50 dark:from-slate-700 dark:to-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl p-6 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-lg">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                            <Hash className="h-3 w-3 text-slate-500" />
                            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{form.fields.length}</span>
                          </div>
                          <div className="flex items-center space-x-1 bg-green-100 dark:bg-green-900 px-2 py-1 rounded-full">
                            <Clock className="h-3 w-3 text-green-600 dark:text-green-400" />
                            <span className="text-xs text-green-700 dark:text-green-300 font-medium">Live</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {form.title}
                        </h4>
                        {form.description && (
                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">{form.description}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Start Application →</span>
                        <ExternalLink className="h-5 w-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl border-0 shadow-xl">
            <div className="text-center py-16">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">No Published Forms Available</h3>
              <p className="text-slate-600 dark:text-slate-400 text-center mb-6 max-w-md mx-auto">
                Forms will appear here once they are published by administrators. Check back later or contact support.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Refresh Page
                </button>
              </div>
            </div>
          </div>
        )}
      </div>



      {/* Help Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-start">
          <HelpCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Need Help?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Get assistance with filling out forms and understanding the application process.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://example.com/help"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-lg border border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm"
              >
                <LinkIcon className="h-4 w-4 mr-2" />
                Help Center
              </a>
              <a
                href="https://youtube.com/watch?v=example"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm"
              >
                <Video className="h-4 w-4 mr-2" />
                Video Guide
              </a>
              <a
                href="mailto:support@example.com"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/20 transition-colors text-sm"
              >
                <User className="h-4 w-4 mr-2" />
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedSubmission && (
        <SubmissionViewer
          submission={selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
        />
      )}

      {showDocumentUpload && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowDocumentUpload(false)}></div>

            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Upload Documents</h3>
                <button onClick={() => setShowDocumentUpload(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Document Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option>Identity Proof</option>
                    <option>Address Proof</option>
                    <option>Income Proof</option>
                    <option>Bank Statement</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                    <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setShowDocumentUpload(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      toast.success('Document uploaded successfully!');
                      setShowDocumentUpload(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Upload
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientPortal;