import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components2/ui/card";
import { Button } from "../components2/ui/button";
import { Input } from "../components2/ui/input";
import { Label } from "../components2/ui/label";
import { Textarea } from "../components2/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components2/ui/select";
import { RadioGroup, RadioGroupItem } from "../components2/ui/radio-group";
import { Checkbox } from "../components2/ui/checkbox";
import { Badge } from "../components2/ui/badge";
import { FormSchema, FormField } from "../types/form";
import { Eye, Smartphone, Monitor } from "lucide-react";
import { useState } from "react";

interface FormPreviewProps {
  schema: FormSchema;
}

export const FormPreview = ({ schema }: FormPreviewProps) => {
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const renderField = (field: FormField) => {
    const fieldValue = formData[field.id] || '';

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
            />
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
            />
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
            />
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
              <SelectTrigger>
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
            >
              {field.options?.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.id} />
                  <Label htmlFor={option.id}>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.id} className="space-y-3">
            <Label className="flex items-center gap-1">
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <div className="space-y-2">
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
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Preview Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm font-medium">Form Preview</span>
          <Badge variant="outline">{schema.fields.length} fields</Badge>
        </div>
        <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
          <Button
            variant={previewMode === 'desktop' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setPreviewMode('desktop')}
            className={previewMode === 'desktop' ? 'gradient-primary' : ''}
          >
            <Monitor className="h-4 w-4" />
          </Button>
          <Button
            variant={previewMode === 'mobile' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setPreviewMode('mobile')}
            className={previewMode === 'mobile' ? 'gradient-primary' : ''}
          >
            <Smartphone className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Preview Container */}
      <div className={`mx-auto transition-all duration-300 ${
        previewMode === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
      }`}>
        <Card className="gradient-card shadow-elegant border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{schema.title}</CardTitle>
            {schema.description && (
              <CardDescription className="text-base">
                {schema.description}
              </CardDescription>
            )}
            {schema.category && (
              <div className="flex justify-center">
                <Badge variant="outline" className="capitalize">
                  {schema.category}
                  {schema.subCategory && ` - ${schema.subCategory}`}
                </Badge>
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {schema.fields.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-lg font-medium mb-2">No fields added yet</p>
                <p className="text-sm">Add fields using the form builder to see the preview</p>
              </div>
            ) : (
              <>
                {schema.fields.map(renderField)}
                
                <div className="pt-6 border-t border-border">
                  <div className="flex gap-3">
                    <Button className="gradient-primary flex-1">
                      Submit Form
                    </Button>
                    <Button variant="outline">
                      Save Draft
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Form JSON Schema */}
      <Card className="gradient-card shadow-smooth border-0">
        <CardHeader>
          <CardTitle className="text-base">Generated JSON Schema</CardTitle>
          <CardDescription>
            This is the JSON schema that will be used to render the form dynamically
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted/50 p-4 rounded-lg text-xs overflow-auto max-h-64">
            {JSON.stringify(schema, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
};