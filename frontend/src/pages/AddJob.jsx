import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { JobForm } from '../components/JobForm';
import { toast } from 'sonner';

export default function AddJob() {
  const [loading, setLoading] = useState(false);
  const { addJob } = useJobs();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await addJob(formData);
      toast.success('Job added successfully!');
      navigate('/jobs');
    } catch (error) {
      toast.error(error.message || 'Failed to add job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Add New Job</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Track a new job application</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Details</CardTitle>
          <CardDescription>
            Fill in the information about the job you're applying to
          </CardDescription>
        </CardHeader>
        <CardContent>
          <JobForm
            onSubmit={handleSubmit}
            onCancel={() => navigate('/jobs')}
            loading={loading}
          />
        </CardContent>
      </Card>
    </div>
  );
}
