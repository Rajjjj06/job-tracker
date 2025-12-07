import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import axiosInstance from '../utils/axios';
import { toast } from 'sonner';

const JobContext = createContext({});

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchJobs = async () => {
    if (!user) {
      setJobs([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await axiosInstance.get('/jobs');
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error('Failed to fetch jobs');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [user]);

  const addJob = async (jobData) => {
    try {
      const response = await axiosInstance.post('/jobs', jobData);
      const newJob = response.data;
      setJobs((prev) => [newJob, ...prev]);
      return newJob;
    } catch (error) {
      console.error('Error adding job:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to add job';
      toast.error(errorMessage);
      throw error;
    }
  };

  const updateJob = async (id, jobData) => {
    try {
      const response = await axiosInstance.patch(`/jobs/${id}`, jobData);
      const updatedJob = response.data;
      setJobs((prev) => prev.map((job) => (job.id === id ? updatedJob : job)));
      return updatedJob;
    } catch (error) {
      console.error('Error updating job:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'Failed to update job';
      toast.error(errorMessage);
      throw error;
    }
  };

  const deleteJob = async (id) => {
    try {
      await axiosInstance.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch (error) {
      console.error('Error deleting job:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete job';
      toast.error(errorMessage);
      throw error;
    }
  };

  const value = {
    jobs,
    loading,
    fetchJobs,
    addJob,
    updateJob,
    deleteJob,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};
