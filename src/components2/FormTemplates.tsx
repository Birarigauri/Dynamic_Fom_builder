import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FormSchema, FormField } from "@/types/form";
import { 
  FileText, 
  Users, 
  Briefcase, 
  Heart, 
  GraduationCap, 
  ShoppingCart,
  MessageSquare,
  Calendar,
  Star
} from "lucide-react";

interface FormTemplatesProps {
  onUseTemplate: (template: FormSchema) => void;
}

const templates: (FormSchema & { description: string; icon: any; badge: string })[] = [
  {
    id: 'contact-form',
    title: 'Contact Form',
    description: 'Basic contact form with name, email, and message fields',
    category: 'General',
    subCategory: 'Contact',
    icon: MessageSquare,
    badge: 'Popular',
    status: 'draft' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Full Name',
        required: true,
        placeholder: 'Enter your full name'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        required: true,
        placeholder: 'your.email@example.com'
      },
      {
        id: 'subject',
        type: 'select',
        label: 'Subject',
        required: true,
        options: [
          { id: 'general', label: 'General Inquiry', value: 'general' },
          { id: 'support', label: 'Support Request', value: 'support' },
          { id: 'sales', label: 'Sales Question', value: 'sales' }
        ]
      },
      {
        id: 'message',
        type: 'textarea',
        label: 'Message',
        required: true,
        placeholder: 'Enter your message...'
      }
    ]
  },
  {
    id: 'job-application',
    title: 'Job Application',
    description: 'Comprehensive job application form with resume upload and experience fields',
    category: 'HR',
    subCategory: 'Recruitment',
    icon: Briefcase,
    badge: 'Professional',
    status: 'draft' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    fields: [
      {
        id: 'applicant_name',
        type: 'text',
        label: 'Full Name',
        required: true,
        placeholder: 'Enter your full name'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        required: true,
        placeholder: 'your.email@example.com'
      },
      {
        id: 'phone',
        type: 'tel',
        label: 'Phone Number',
        required: true,
        placeholder: '+1 (555) 123-4567'
      },
      {
        id: 'position',
        type: 'select',
        label: 'Position Applied For',
        required: true,
        options: [
          { id: 'developer', label: 'Software Developer', value: 'developer' },
          { id: 'designer', label: 'UI/UX Designer', value: 'designer' },
          { id: 'manager', label: 'Project Manager', value: 'manager' },
          { id: 'analyst', label: 'Business Analyst', value: 'analyst' }
        ]
      },
      {
        id: 'experience',
        type: 'radio',
        label: 'Years of Experience',
        required: true,
        options: [
          { id: 'entry', label: '0-2 years', value: 'entry' },
          { id: 'mid', label: '3-5 years', value: 'mid' },
          { id: 'senior', label: '6-10 years', value: 'senior' },
          { id: 'expert', label: '10+ years', value: 'expert' }
        ]
      },
      {
        id: 'skills',
        type: 'checkbox',
        label: 'Technical Skills',
        required: false,
        options: [
          { id: 'javascript', label: 'JavaScript', value: 'javascript' },
          { id: 'python', label: 'Python', value: 'python' },
          { id: 'react', label: 'React', value: 'react' },
          { id: 'nodejs', label: 'Node.js', value: 'nodejs' }
        ]
      },
      {
        id: 'cover_letter',
        type: 'textarea',
        label: 'Cover Letter',
        required: true,
        placeholder: 'Tell us why you would be a great fit for this role...'
      }
    ]
  },
  {
    id: 'event-registration',
    title: 'Event Registration',
    description: 'Event registration form with attendee details and preferences',
    category: 'Events',
    subCategory: 'Registration',
    icon: Calendar,
    badge: 'Featured',
    status: 'draft' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    fields: [
      {
        id: 'attendee_name',
        type: 'text',
        label: 'Full Name',
        required: true,
        placeholder: 'Enter your full name'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        required: true,
        placeholder: 'your.email@example.com'
      },
      {
        id: 'company',
        type: 'text',
        label: 'Company/Organization',
        required: false,
        placeholder: 'Enter your company name'
      },
      {
        id: 'ticket_type',
        type: 'radio',
        label: 'Ticket Type',
        required: true,
        options: [
          { id: 'regular', label: 'Regular ($99)', value: 'regular' },
          { id: 'student', label: 'Student ($49)', value: 'student' },
          { id: 'vip', label: 'VIP ($199)', value: 'vip' }
        ]
      },
      {
        id: 'dietary_restrictions',
        type: 'select',
        label: 'Dietary Restrictions',
        required: false,
        options: [
          { id: 'none', label: 'None', value: 'none' },
          { id: 'vegetarian', label: 'Vegetarian', value: 'vegetarian' },
          { id: 'vegan', label: 'Vegan', value: 'vegan' },
          { id: 'gluten-free', label: 'Gluten-Free', value: 'gluten-free' }
        ]
      },
      {
        id: 'sessions',
        type: 'checkbox',
        label: 'Sessions of Interest',
        required: false,
        options: [
          { id: 'keynote', label: 'Keynote Presentations', value: 'keynote' },
          { id: 'workshops', label: 'Technical Workshops', value: 'workshops' },
          { id: 'networking', label: 'Networking Sessions', value: 'networking' },
          { id: 'panel', label: 'Panel Discussions', value: 'panel' }
        ]
      }
    ]
  },
  {
    id: 'customer-feedback',
    title: 'Customer Feedback',
    description: 'Collect customer feedback and satisfaction ratings',
    category: 'Customer Service',
    subCategory: 'Feedback',
    icon: Star,
    badge: 'Business',
    status: 'draft' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    fields: [
      {
        id: 'customer_name',
        type: 'text',
        label: 'Name (Optional)',
        required: false,
        placeholder: 'Enter your name'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email (Optional)',
        required: false,
        placeholder: 'your.email@example.com'
      },
      {
        id: 'satisfaction',
        type: 'radio',
        label: 'Overall Satisfaction',
        required: true,
        options: [
          { id: 'very_satisfied', label: '⭐⭐⭐⭐⭐ Very Satisfied', value: 'very_satisfied' },
          { id: 'satisfied', label: '⭐⭐⭐⭐ Satisfied', value: 'satisfied' },
          { id: 'neutral', label: '⭐⭐⭐ Neutral', value: 'neutral' },
          { id: 'dissatisfied', label: '⭐⭐ Dissatisfied', value: 'dissatisfied' },
          { id: 'very_dissatisfied', label: '⭐ Very Dissatisfied', value: 'very_dissatisfied' }
        ]
      },
      {
        id: 'recommend',
        type: 'radio',
        label: 'Would you recommend us?',
        required: true,
        options: [
          { id: 'definitely', label: 'Definitely', value: 'definitely' },
          { id: 'probably', label: 'Probably', value: 'probably' },
          { id: 'maybe', label: 'Maybe', value: 'maybe' },
          { id: 'probably_not', label: 'Probably Not', value: 'probably_not' },
          { id: 'definitely_not', label: 'Definitely Not', value: 'definitely_not' }
        ]
      },
      {
        id: 'improvements',
        type: 'checkbox',
        label: 'Areas for Improvement',
        required: false,
        options: [
          { id: 'customer_service', label: 'Customer Service', value: 'customer_service' },
          { id: 'product_quality', label: 'Product Quality', value: 'product_quality' },
          { id: 'pricing', label: 'Pricing', value: 'pricing' },
          { id: 'delivery', label: 'Delivery/Shipping', value: 'delivery' }
        ]
      },
      {
        id: 'comments',
        type: 'textarea',
        label: 'Additional Comments',
        required: false,
        placeholder: 'Please share any additional feedback...'
      }
    ]
  }
];

export const FormTemplates = ({ onUseTemplate }: FormTemplatesProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Form Templates</h2>
        <p className="text-muted-foreground">
          Get started quickly with our pre-built form templates
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {templates.map((template) => {
          const IconComponent = template.icon;
          return (
            <Card 
              key={template.id} 
              className="gradient-card shadow-smooth hover:shadow-dramatic transition-all duration-300 border-0 group cursor-pointer"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    template.badge === 'Popular' ? 'gradient-primary' :
                    template.badge === 'Professional' ? 'gradient-accent' :
                    template.badge === 'Featured' ? 'bg-success' :
                    'bg-warning'
                  }`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      template.badge === 'Popular' ? 'border-primary/30 text-primary bg-primary/10' :
                      template.badge === 'Professional' ? 'border-accent/30 text-accent bg-accent/10' :
                      template.badge === 'Featured' ? 'border-success/30 text-success bg-success/10' :
                      'border-warning/30 text-warning bg-warning/10'
                    }`}
                  >
                    {template.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {template.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {template.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Category:</span>
                    <Badge variant="secondary" className="text-xs">
                      {template.category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Fields:</span>
                    <span className="font-medium">{template.fields.length}</span>
                  </div>
                </div>

                <Button 
                  className="w-full gradient-primary group-hover:shadow-primary-glow transition-all duration-300"
                  onClick={() => onUseTemplate(template)}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Use Template
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="text-center pt-8 border-t border-border/50">
        <p className="text-sm text-muted-foreground mb-4">
          Need a custom template? Create your own from scratch!
        </p>
        <Button variant="outline" size="lg">
          <FileText className="h-4 w-4 mr-2" />
          Start from Blank
        </Button>
      </div>
    </div>
  );
};