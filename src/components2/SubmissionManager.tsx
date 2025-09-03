import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components2/ui/card";
import { Button } from "../components2/ui/button";
import { Badge } from "../components2/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components2/ui/tabs";
import { useFormSubmissions } from "../hooks/useFormSubmissions";
import { useFormStorage } from "../hooks/useFormStorage";
import { FileText, Clock, CheckCircle, XCircle, Eye, Calendar } from "lucide-react";
import { FormSubmission } from "../types/form";

interface SubmissionManagerProps {
  selectedFormId?: string;
}

export const SubmissionManager = ({ selectedFormId }: SubmissionManagerProps) => {
  const { submissions, updateSubmissionStatus } = useFormSubmissions();
  const { forms } = useFormStorage();
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);

  const filteredSubmissions = selectedFormId 
    ? submissions.filter(s => s.formId === selectedFormId)
    : submissions;

  const getFormTitle = (formId: string) => {
    const form = forms.find(f => f.id === formId);
    return form?.title || 'Unknown Form';
  };

  const getStatusColor = (status: FormSubmission['status']) => {
    switch (status) {
      case 'submitted': return 'bg-blue-500';
      case 'reviewed': return 'bg-yellow-500';
      case 'approved': return 'bg-green-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleStatusUpdate = (submissionId: string, newStatus: FormSubmission['status']) => {
    updateSubmissionStatus(submissionId, newStatus);
  };

  if (selectedSubmission) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setSelectedSubmission(null)}
            className="text-muted-foreground hover:text-foreground"
          >
            ← Back to Submissions
          </Button>
          <Badge className={getStatusColor(selectedSubmission.status)}>
            {selectedSubmission.status}
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Submission Details</CardTitle>
            <CardDescription>
              Form: {getFormTitle(selectedSubmission.formId)} • 
              Submitted: {new Date(selectedSubmission.submittedAt).toLocaleString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              {Object.entries(selectedSubmission.data).map(([key, value]) => (
                <div key={key} className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="font-medium text-sm text-muted-foreground capitalize">
                    {key.replace(/[_-]/g, ' ')}
                  </div>
                  <div className="md:col-span-2 p-2 bg-muted rounded-md">
                    {Array.isArray(value) ? value.join(', ') : String(value)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusUpdate(selectedSubmission.id, 'reviewed')}
                disabled={selectedSubmission.status === 'reviewed'}
              >
                Mark Reviewed
              </Button>
              <Button
                size="sm"
                variant="default"
                onClick={() => handleStatusUpdate(selectedSubmission.id, 'approved')}
                disabled={selectedSubmission.status === 'approved'}
                className="bg-green-600 hover:bg-green-700"
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleStatusUpdate(selectedSubmission.id, 'rejected')}
                disabled={selectedSubmission.status === 'rejected'}
              >
                Reject
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Form Submissions</h2>
          <p className="text-muted-foreground">
            {filteredSubmissions.length} submissions {selectedFormId ? 'for selected form' : 'total'}
          </p>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({filteredSubmissions.length})</TabsTrigger>
          <TabsTrigger value="submitted">
            Submitted ({filteredSubmissions.filter(s => s.status === 'submitted').length})
          </TabsTrigger>
          <TabsTrigger value="reviewed">
            Reviewed ({filteredSubmissions.filter(s => s.status === 'reviewed').length})
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({filteredSubmissions.filter(s => s.status === 'approved').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <SubmissionsList 
            submissions={filteredSubmissions}
            getFormTitle={getFormTitle}
            getStatusColor={getStatusColor}
            onViewSubmission={setSelectedSubmission}
          />
        </TabsContent>

        <TabsContent value="submitted" className="space-y-4">
          <SubmissionsList 
            submissions={filteredSubmissions.filter(s => s.status === 'submitted')}
            getFormTitle={getFormTitle}
            getStatusColor={getStatusColor}
            onViewSubmission={setSelectedSubmission}
          />
        </TabsContent>

        <TabsContent value="reviewed" className="space-y-4">
          <SubmissionsList 
            submissions={filteredSubmissions.filter(s => s.status === 'reviewed')}
            getFormTitle={getFormTitle}
            getStatusColor={getStatusColor}
            onViewSubmission={setSelectedSubmission}
          />
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          <SubmissionsList 
            submissions={filteredSubmissions.filter(s => s.status === 'approved')}
            getFormTitle={getFormTitle}
            getStatusColor={getStatusColor}
            onViewSubmission={setSelectedSubmission}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface SubmissionsListProps {
  submissions: FormSubmission[];
  getFormTitle: (formId: string) => string;
  getStatusColor: (status: FormSubmission['status']) => string;
  onViewSubmission: (submission: FormSubmission) => void;
}

const SubmissionsList = ({ submissions, getFormTitle, getStatusColor, onViewSubmission }: SubmissionsListProps) => {
  if (submissions.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No submissions found</h3>
          <p className="text-muted-foreground text-center">
            Submissions will appear here once clients start filling out forms.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {submissions.map((submission) => (
        <Card key={submission.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium">{getFormTitle(submission.formId)}</h3>
                  <Badge className={getStatusColor(submission.status)}>
                    {submission.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(submission.submittedAt).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {new Date(submission.submittedAt).toLocaleTimeString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    ID: {submission.id.slice(-8)}
                  </div>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onViewSubmission(submission)}
              >
                <Eye className="h-4 w-4 mr-1" />
                View
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};