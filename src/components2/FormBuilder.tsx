import { useState } from "react";
import { Button } from "../components2/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components2/ui/card";
import { Input } from "../components2/ui/input";
import { Label } from "../components2/ui/label";
import { Textarea } from "../components2/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components2/ui/select";
import { Checkbox } from "../components2/ui/checkbox";
import { Badge } from "../components2/ui/badge";
import { Separator } from "../components2/ui/separator";
import { FormField } from "../types/form";
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Type, 
  FileText, 
  ChevronDown, 
  Circle, 
  CheckSquare,
  Hash,
  Mail,
  Phone
} from "lucide-react";
import { toast } from "sonner";

interface FormBuilderProps {
  fields: FormField[];
  onFieldsChange: (fields: FormField[]) => void;
}

const fieldTypes = [
  { value: 'text', label: 'Text Input', icon: Type },
  { value: 'textarea', label: 'Textarea', icon: FileText },
  { value: 'select', label: 'Dropdown', icon: ChevronDown },
  { value: 'radio', label: 'Radio Buttons', icon: Circle },
  { value: 'checkbox', label: 'Checkboxes', icon: CheckSquare },
  { value: 'number', label: 'Number', icon: Hash },
  { value: 'email', label: 'Email', icon: Mail },
  { value: 'tel', label: 'Phone', icon: Phone },
];

export const FormBuilder = ({ fields, onFieldsChange }: FormBuilderProps) => {
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const addField = (type: FormField['type']) => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      type,
      label: `${fieldTypes.find(ft => ft.value === type)?.label || 'Field'}`,
      required: false,
      placeholder: type === 'email' ? 'your.email@example.com' : 
                   type === 'tel' ? 'Enter phone number' :
                   type === 'number' ? 'Enter number' :
                   `Enter ${type}`,
      options: ['select', 'radio', 'checkbox'].includes(type) ? [
        { id: 'option_1', label: 'Option 1', value: 'option_1' },
        { id: 'option_2', label: 'Option 2', value: 'option_2' }
      ] : undefined
    };

    const newFields = [...fields, newField];
    onFieldsChange(newFields);
    setSelectedFieldId(newField.id);
    toast.success("Field added successfully!");
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    const newFields = fields.map(field => 
      field.id === fieldId ? { ...field, ...updates } : field
    );
    onFieldsChange(newFields);
  };

  const deleteField = (fieldId: string) => {
    const newFields = fields.filter(field => field.id !== fieldId);
    onFieldsChange(newFields);
    if (selectedFieldId === fieldId) {
      setSelectedFieldId(null);
    }
    toast.success("Field deleted successfully!");
  };

  const moveField = (fromIndex: number, toIndex: number) => {
    const newFields = [...fields];
    const [movedField] = newFields.splice(fromIndex, 1);
    newFields.splice(toIndex, 0, movedField);
    onFieldsChange(newFields);
  };

  const selectedField = fields.find(f => f.id === selectedFieldId);

  return (
    <div className="grid lg:grid-cols-12 gap-6 h-full">
      {/* Field Types Palette */}
      <div className="lg:col-span-3">
        <Card className="gradient-card shadow-smooth border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Add Fields</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {fieldTypes.map((fieldType) => {
              const IconComponent = fieldType.icon;
              return (
                <Button
                  key={fieldType.value}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-left hover:bg-secondary/50 transition-colors"
                  onClick={() => addField(fieldType.value as FormField['type'])}
                >
                  <IconComponent className="h-4 w-4 mr-2 text-muted-foreground" />
                  {fieldType.label}
                </Button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Form Canvas */}
      <div className="lg:col-span-6">
        <Card className="gradient-card shadow-smooth border-0 min-h-[500px]">
          <CardHeader>
            <CardTitle className="text-base">Form Canvas</CardTitle>
          </CardHeader>
          <CardContent>
            {fields.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No fields yet</p>
                <p className="text-sm">Click on a field type from the left panel to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {fields.map((field, index) => {
                  const IconComponent = fieldTypes.find(ft => ft.value === field.type)?.icon || Type;
                  return (
                    <Card
                      key={field.id}
                      className={`cursor-pointer transition-all duration-200 ${
                        selectedFieldId === field.id 
                          ? 'ring-2 ring-primary shadow-primary-glow border-primary/50' 
                          : 'hover:shadow-md border-border/50'
                      }`}
                      onClick={() => setSelectedFieldId(field.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="cursor-grab">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center">
                            <IconComponent className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{field.label}</span>
                              {field.required && (
                                <Badge variant="secondary" className="text-xs">Required</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground capitalize">
                              {field.type} field
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteField(field.id);
                            }}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Field Properties Panel */}
      <div className="lg:col-span-3">
        <Card className="gradient-card shadow-smooth border-0 sticky top-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Field Properties</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedField ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Field Label</Label>
                  <Input
                    value={selectedField.label}
                    onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                    placeholder="Enter field label"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Placeholder</Label>
                  <Input
                    value={selectedField.placeholder || ''}
                    onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                    placeholder="Enter placeholder text"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="required"
                    checked={selectedField.required || false}
                    onCheckedChange={(checked) => 
                      updateField(selectedField.id, { required: checked as boolean })
                    }
                  />
                  <Label htmlFor="required">Required field</Label>
                </div>

                {(['select', 'radio', 'checkbox'].includes(selectedField.type)) && (
                  <div className="space-y-2">
                    <Label>Options</Label>
                    <div className="space-y-2">
                      {selectedField.options?.map((option, index) => (
                        <div key={option.id} className="flex gap-2">
                          <Input
                            value={option.label}
                            onChange={(e) => {
                              const newOptions = [...(selectedField.options || [])];
                              newOptions[index] = { ...option, label: e.target.value, value: e.target.value.toLowerCase().replace(/\s+/g, '_') };
                              updateField(selectedField.id, { options: newOptions });
                            }}
                            placeholder={`Option ${index + 1}`}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const newOptions = selectedField.options?.filter((_, i) => i !== index);
                              updateField(selectedField.id, { options: newOptions });
                            }}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newOption = {
                            id: `option_${Date.now()}`,
                            label: `Option ${(selectedField.options?.length || 0) + 1}`,
                            value: `option_${(selectedField.options?.length || 0) + 1}`
                          };
                          const newOptions = [...(selectedField.options || []), newOption];
                          updateField(selectedField.id, { options: newOptions });
                        }}
                        className="w-full"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Option
                      </Button>
                    </div>
                  </div>
                )}

                <Separator />
                
                <div className="text-xs text-muted-foreground">
                  Field ID: {selectedField.id}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm">Select a field to edit its properties</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};