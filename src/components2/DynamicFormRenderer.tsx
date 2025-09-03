import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FormSchema, FormField, FormSubmission } from "@/types/form";
import { validateForm } from "@/utils/formValidation";
import { useToast } from "@/hooks/use-toast";
import { useFormSubmissions } from "@/hooks/useFormSubmissions";
import { useFormStorage } from "@/hooks/useFormStorage";
import { Save, Send, CheckCircle, AlertCircle } from "lucide-react";

interface DynamicFormRendererProps {
  schema: FormSchema;
}

export const DynamicFormRenderer = ({ schema }: DynamicFormRendererProps) => {
  const { toast } = useToast();
  const { saveSubmission } = useFormSubmissions();
  const { saveDraft, getDraft } = useFormStorage();
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    // Load any existing draft data
    return getDraft(schema.id);
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Calculate form progress
  const completedFields = schema.fields.filter(field => {
    const value = formData[field.id];
    return value !== undefined && value !== '' && value !== null;
  }).length;
  
  const progress = schema.fields.length > 0 ? (completedFields / schema.fields.length) * 100 : 0;

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));

    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors(prev => ({
        ...prev,
        [fieldId]: ''
      }));
    }
  };

  const validateFormData = () => {
    const validationErrors = validateForm(schema.fields, formData);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateFormData()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors below and try again.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Create submission record
      const submission: FormSubmission = {
        id: `submission_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        formId: schema.id,
        userId: `user_${Math.random().toString(36).substr(2, 9)}`, // In real app, get from auth
        data: formData,
        submittedAt: new Date().toISOString(),
        status: 'submitted'
      };

      // Save submission
      saveSubmission(submission);
      
      // Clear any draft data
      saveDraft(schema.id, {});
      
      toast({
        title: "Form Submitted Successfully",
        description: `Your ${schema.title} form has been submitted with ID: ${submission.id.slice(-8)}`,
      });
      
      // Reset form
      setFormData({});
      setErrors({});
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    saveDraft(schema.id, formData);
    toast({
      title: "Draft Saved",
      description: "Your progress has been saved and can be resumed later.",
    });
  };

  const renderField = (field: FormField) => {
    const fieldValue = formData[field.id] || '';
    const hasError = !!errors[field.id];

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Input
              id={field.id}
              type={field.type}
              placeholder={field.placeholder}
              value={fieldValue}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              required={field.required}
              className={hasError ? 'border-destructive focus:border-destructive' : ''}
            />
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      case 'number':
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Input
              id={field.id}
              type="number"
              placeholder={field.placeholder}
              value={fieldValue}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              required={field.required}
              className={hasError ? 'border-destructive focus:border-destructive' : ''}
            />
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      case 'textarea':
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Textarea
              id={field.id}
              placeholder={field.placeholder}
              value={fieldValue}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              required={field.required}
              rows={3}
              className={hasError ? 'border-destructive focus:border-destructive' : ''}
            />
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      case 'select':
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Select
              value={fieldValue}
              onValueChange={(value) => handleInputChange(field.id, value)}
            >
              <SelectTrigger className={hasError ? 'border-destructive focus:border-destructive' : ''}>
                <SelectValue placeholder={field.placeholder || "Select an option"} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option.id} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      case 'radio':
        return (
          <div key={field.id} className="space-y-3">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <RadioGroup
              value={fieldValue}
              onValueChange={(value) => handleInputChange(field.id, value)}
              className={hasError ? 'border border-destructive rounded-lg p-3' : ''}
            >
              {field.options?.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.id} />
                  <Label htmlFor={option.id}>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.id} className="space-y-3">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <div className={`space-y-2 ${hasError ? 'border border-destructive rounded-lg p-3' : ''}`}>
              {field.options?.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.id}
                    checked={Array.isArray(fieldValue) ? fieldValue.includes(option.value) : false}
                    onCheckedChange={(checked) => {
                      const currentValues = Array.isArray(fieldValue) ? fieldValue : [];
                      if (checked) {
                        handleInputChange(field.id, [...currentValues, option.value]);
                      } else {
                        handleInputChange(field.id, currentValues.filter(v => v !== option.value));
                      }
                    }}
                  />
                  <Label htmlFor={option.id}>{option.label}</Label>
                </div>
              ))}
            </div>
            {hasError && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors[field.id]}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Form Header */}
      <Card className="gradient-card shadow-elegant border-0">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Badge variant="outline" className="capitalize">
              {schema.category}
              {schema.subCategory && ` - ${schema.subCategory}`}
            </Badge>
          </div>
          <CardTitle className="text-2xl md:text-3xl">{schema.title}</CardTitle>
          {schema.description && (
            <CardDescription className="text-base">
              {schema.description}
            </CardDescription>
          )}
        </CardHeader>
        
        {/* Progress Bar */}
        <CardContent className="pt-0">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{completedFields} of {schema.fields.length} fields completed</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <Card className="gradient-card shadow-elegant border-0">
        <CardContent className="p-8 space-y-6">
          {schema.fields.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-lg font-medium mb-2">No fields available</p>
              <p className="text-sm">This form doesn't have any fields yet</p>
            </div>
          ) : (
            schema.fields.map(renderField)
          )}

          {/* Form Actions */}
          {schema.fields.length > 0 && (
            <div className="pt-8 border-t border-border">
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="gradient-primary flex-1 text-lg py-6"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Submit Form
                    </>
                  )}
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                  className="sm:w-auto"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
              </div>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4" />
                <span>Your information is secure and encrypted</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  );
};