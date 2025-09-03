import { useState } from "react";
import { Button } from "../components2/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components2/ui/card";
import { Input } from "../components2/ui/input";
import { Label } from "../components2/ui/label";
import { Textarea } from "../components2/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components2/ui/select";
import { Badge } from "../components2/ui/badge";
import { Separator } from "../components2/ui/separator";
import { FormBuilder } from "../components2/FormBuilder";
import { FormPreview } from "../components2/FormPreview";
import { SubmissionManager } from "../components2/SubmissionManager";
import { useFormStorage } from "../hooks/useFormStorage";
import { FormSchema, FormField } from "../types/form";
import { Shield, Save, Eye, Settings, Plus, Copy, FileText, Inbox, ArrowLeft, Trash2, Sparkles, BarChart3, Users, Clock } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components2/ui/tabs";
import { useNavigate } from "react-router-dom";

const AdminPortal = () => {
  const navigate = useNavigate();
  const { forms, saveForm, deleteForm } = useFormStorage();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'builder' | 'preview' | 'manage' | 'submissions'>('builder');
  const [currentForm, setCurrentForm] = useState<FormSchema>({
    id: '',
    title: 'Untitled Form',
    description: '',
    category: '',
    subCategory: '',
    fields: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'draft'
  });

  const handleSaveForm = () => {
    if (!currentForm.title.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a form title",
        variant: "destructive"
      });
      return;
    }
    if (!currentForm.category) {
      toast({
        title: "Validation Error", 
        description: "Please select a category",
        variant: "destructive"
      });
      return;
    }
    if (currentForm.fields.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please add at least one field to the form",
        variant: "destructive"
      });
      return;
    }

    const formId = currentForm.id || `form_${Date.now()}`;
    const updatedForm = {
      ...currentForm,
      id: formId,
      updatedAt: new Date().toISOString()
    };
    
    saveForm(updatedForm);
    setCurrentForm(updatedForm);
    toast({
      title: "Success",
      description: "Form saved successfully!"
    });
  };

  const handleCloneForm = (formToClone: FormSchema) => {
    const clonedForm = {
      ...formToClone,
      id: `form_${Date.now()}`,
      title: `${formToClone.title} (Copy)`,
      status: 'draft' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCurrentForm(clonedForm);
    setActiveTab('builder');
    toast({
      title: "Success",
      description: "Form cloned successfully!"
    });
  };

  const handlePublishForm = () => {
    const updatedForm = {
      ...currentForm,
      status: 'published' as const,
      updatedAt: new Date().toISOString()
    };
    
    saveForm(updatedForm);
    setCurrentForm(updatedForm);
    toast({
      title: "Success",
      description: "Form published successfully!"
    });
  };

  const handleFieldsChange = (fields: FormField[]) => {
    setCurrentForm(prev => ({
      ...prev,
      fields,
      updatedAt: new Date().toISOString()
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-lg shadow-slate-900/5">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <Separator orientation="vertical" className="h-8 bg-slate-200 dark:bg-slate-700" />
              <div className="space-y-1">
                <h1 className="text-2xl font-bold flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  Admin Portal
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Create and manage dynamic forms • {forms.length} total forms
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge 
                variant={currentForm.status === 'published' ? 'default' : 'secondary'}
                className={`px-3 py-1 font-medium ${currentForm.status === 'published' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                }`}
              >
                {currentForm.status === 'published' ? '🟢' : '🟡'} {currentForm.status}
              </Badge>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSaveForm}
                className="border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800 transition-all duration-200"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button 
                size="sm" 
                onClick={handlePublishForm} 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <Eye className="h-4 w-4 mr-2" />
                Publish Form
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Forms</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{forms.length}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Published</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{forms.filter(f => f.status === 'published').length}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                  <BarChart3 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Draft Forms</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{forms.filter(f => f.status === 'draft').length}</p>
                </div>
                <div className="p-3 bg-amber-100 dark:bg-amber-900 rounded-full">
                  <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Fields</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{currentForm.fields.length}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div> */}

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Form Settings Sidebar */}
          <div className="lg:col-span-3">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl sticky top-8">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                    <Settings className="h-5 w-5 text-white" />
                  </div>
                  Form Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="title" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Form Title</Label>
                  <Input
                    id="title"
                    value={currentForm.title}
                    onChange={(e) => setCurrentForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter form title"
                    className="border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="description" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Description</Label>
                  <Textarea
                    id="description"
                    value={currentForm.description}
                    onChange={(e) => setCurrentForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Optional form description"
                    rows={3}
                    className="border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Category</Label>
                  <Select 
                    value={currentForm.category} 
                    onValueChange={(value) => setCurrentForm(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="z-[9999] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl">
                      <SelectItem value="licensing">📋 Licensing</SelectItem>
                      <SelectItem value="certification">🏆 Certification</SelectItem>
                      <SelectItem value="registration">📝 Registration</SelectItem>
                      <SelectItem value="application">📄 Application</SelectItem>
                      <SelectItem value="masters">🎓 Masters</SelectItem>
                      <SelectItem value="survey">📊 Survey</SelectItem>
                      <SelectItem value="feedback">💬 Feedback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Sub-category</Label>
                  <Input
                    value={currentForm.subCategory}
                    onChange={(e) => setCurrentForm(prev => ({ ...prev, subCategory: e.target.value }))}
                    placeholder="Optional sub-category"
                    className="border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                      <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{currentForm.fields.length}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Fields</p>
                    </div>
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                      <p className="text-sm font-semibold capitalize text-slate-900 dark:text-slate-100">{currentForm.status}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Status</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="flex-1">
              <TabsList className="grid w-full grid-cols-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg p-1 rounded-xl">
                <TabsTrigger 
                  value="builder" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-200 rounded-lg"
                >
                  <Plus className="h-4 w-4" />
                  Builder
                </TabsTrigger>
                <TabsTrigger 
                  value="preview" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-200 rounded-lg"
                >
                  <Eye className="h-4 w-4" />
                  Preview
                </TabsTrigger>
                <TabsTrigger 
                  value="manage" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-200 rounded-lg"
                >
                  <Settings className="h-4 w-4" />
                  Manage
                </TabsTrigger>
                <TabsTrigger 
                  value="submissions" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-200 rounded-lg"
                >
                  <Inbox className="h-4 w-4" />
                  Submissions
                </TabsTrigger>
              </TabsList>

              <TabsContent value="builder" className="space-y-6 mt-8">
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardContent className="p-6">
                    <FormBuilder
                      fields={currentForm.fields}
                      onFieldsChange={handleFieldsChange}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preview" className="space-y-6 mt-8">
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardContent className="p-6">
                    <FormPreview schema={currentForm} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="manage" className="space-y-6 mt-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                        <Settings className="h-5 w-5 text-white" />
                      </div>
                      Existing Forms ({forms.length})
                    </h3>
                  </div>
                  <div className="grid gap-6">
                    {forms.map((form) => (
                      <Card key={form.id} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 space-y-3">
                              <div className="flex items-center gap-3">
                                <h4 className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{form.title}</h4>
                                <Badge 
                                  variant={form.status === 'published' ? 'default' : 'secondary'}
                                  className={`px-3 py-1 font-medium ${form.status === 'published' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                                  }`}
                                >
                                  {form.status === 'published' ? '🟢' : '🟡'} {form.status}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                                <span className="flex items-center gap-1">
                                  <FileText className="h-4 w-4" />
                                  {form.category}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Settings className="h-4 w-4" />
                                  {form.fields.length} fields
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  {new Date(form.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              {form.description && (
                                <p className="text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
                                  {form.description}
                                </p>
                              )}
                            </div>
                            <div className="flex gap-2 ml-4">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCloneForm(form)}
                                className="border-slate-200 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-600 dark:hover:bg-blue-900/20 transition-all duration-200"
                              >
                                <Copy className="h-4 w-4 mr-2" />
                                Clone
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete "${form.title}"? This action cannot be undone.`)) {
                                    deleteForm(form.id);
                                    toast({
                                      title: "Form Deleted",
                                      description: `"${form.title}" has been permanently deleted.`,
                                    });
                                  }
                                }}
                                className="bg-red-500 hover:bg-red-600 transition-all duration-200"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {forms.length === 0 && (
                      <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
                        <CardContent className="flex flex-col items-center justify-center py-16">
                          <div className="p-4 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-full mb-6">
                            <FileText className="h-16 w-16 text-blue-600 dark:text-blue-400" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">No forms created yet</h3>
                          <p className="text-slate-600 dark:text-slate-400 text-center mb-8 max-w-md">
                            Get started by creating your first dynamic form using our intuitive builder interface.
                          </p>
                          <Button 
                            onClick={() => setActiveTab('builder')}
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Create First Form
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="submissions" className="space-y-6 mt-8">
                <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardContent className="p-6">
                    <SubmissionManager />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;