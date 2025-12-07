import { Link } from 'react-router-dom';
import { Building2, Calendar, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from './StatusBadge';
import { format } from 'date-fns';

export const JobCard = ({ job }) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{job.role}</h3>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="w-4 h-4" />
              <span className="text-sm">{job.company}</span>
            </div>
          </div>
          <StatusBadge status={job.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Applied: {format(new Date(job.date_applied), 'MMM dd, yyyy')}</span>
          </div>
          {job.salary_range && (
            <div className="font-medium text-foreground">
              {job.salary_range}
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button asChild className="flex-1">
          <Link to={`/jobs/${job.id}`}>View Details</Link>
        </Button>
        {job.job_url && (
          <Button variant="outline" size="icon" asChild>
            <a href={job.job_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
