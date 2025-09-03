import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useFormStorage } from "@/hooks/useFormStorage";
import { useFormSubmissions } from "@/hooks/useFormSubmissions";
import { 
  FileText, 
  Users, 
  TrendingUp, 
  Clock, 
  Eye, 
  Edit,
  BarChart3,
  Calendar,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const DashboardStats = () => {
  const navigate = useNavigate();
  const { forms } = useFormStorage();
  const { submissions } = useFormSubmissions();

  // Calculate stats
  const totalForms = forms.length;
  const totalSubmissions = submissions.length;
  const publishedForms = forms.filter(form => form.status === 'published').length;
  const draftForms = forms.filter(form => form.status === 'draft').length;
  
  // Recent activity
  const recentForms = forms.slice(-3).reverse();
  const recentSubmissions = submissions.slice(-5).reverse();
  
  // Completion rate calculation
  const completionRate = totalForms > 0 ? (publishedForms / totalForms) * 100 : 0;

  const stats = [
    {
      title: "Total Forms",
      value: totalForms,
      icon: FileText,
      description: `${publishedForms} published, ${draftForms} drafts`,
      color: "primary",
      change: "+12%",
      trend: "up"
    },
    {
      title: "Total Submissions", 
      value: totalSubmissions,
      icon: Users,
      description: "Across all forms",
      color: "accent",
      change: "+8%",
      trend: "up"
    },
    {
      title: "Completion Rate",
      value: `${Math.round(completionRate)}%`,
      icon: TrendingUp,
      description: "Forms completed vs started",
      color: "success",
      change: "+5%",
      trend: "up"
    },
    {
      title: "Avg. Response Time",
      value: "2.5m",
      icon: Clock,
      description: "Average time to complete",
      color: "warning",
      change: "-30s",
      trend: "down"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="gradient-card shadow-smooth border-0 hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.color === 'primary' ? 'gradient-primary' :
                    stat.color === 'accent' ? 'gradient-accent' :
                    stat.color === 'success' ? 'bg-success' :
                    'bg-warning'
                  }`}>
                    <IconComponent className={`h-6 w-6 ${
                      stat.color === 'primary' || stat.color === 'accent' ? 'text-white' :
                      'text-white'
                    }`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      stat.trend === 'up' ? 'text-success border-success/20 bg-success/10' :
                      'text-warning border-warning/20 bg-warning/10'
                    }`}
                  >
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="gradient-card shadow-elegant border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full gradient-primary justify-start"
              onClick={() => navigate('/admin')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Create New Form
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/client')}
            >
              <Eye className="h-4 w-4 mr-2" />
              View All Forms
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start"
              onClick={() => navigate('/admin')}
            >
              <Edit className="h-4 w-4 mr-2" />
              Manage Forms
            </Button>
          </CardContent>
        </Card>

        {/* Recent Forms */}
        <Card className="gradient-card shadow-elegant border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Forms
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentForms.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No forms created yet</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => navigate('/admin')}
                >
                  Create Your First Form
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentForms.map((form) => (
                  <div key={form.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{form.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">{form.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {form.status === 'published' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-warning" />
                      )}
                      <Badge variant={form.status === 'published' ? "secondary" : "outline"} className="text-xs">
                        {form.status === 'published' ? "Live" : "Draft"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Submissions */}
        <Card className="gradient-card shadow-elegant border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Recent Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentSubmissions.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">
                <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No submissions yet</p>
                <p className="text-xs mt-1">Share your forms to start collecting responses</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentSubmissions.map((submission) => {
                  const form = forms.find(f => f.id === submission.formId);
                  const timeAgo = new Date(submission.submittedAt).toLocaleString();
                  
                  return (
                    <div key={submission.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{form?.title || 'Unknown Form'}</p>
                        <p className="text-xs text-muted-foreground">{timeAgo}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {submission.status}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card className="gradient-card shadow-elegant border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Form Builder Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Forms Published</span>
              <span className="font-medium">{publishedForms} of {totalForms}</span>
            </div>
            <Progress value={completionRate} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {completionRate === 100 
                ? "🎉 All forms are published! Great job!" 
                : `${draftForms} forms still in draft. Publish them to start collecting responses.`
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};