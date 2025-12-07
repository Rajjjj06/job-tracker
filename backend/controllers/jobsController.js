import Job from '../models/Job.js';
import Note from '../models/Note.js';

// Format job data for response
const formatJobResponse = (job) => ({
  id: job._id.toString(),
  user_id: job.user_id.toString(),
  company: job.company,
  role: job.role,
  job_url: job.job_url,
  date_applied: job.date_applied,
  status: job.status,
  salary_range: job.salary_range,
  notes: job.notes,
  interview_date: job.interview_date,
  interview_time: job.interview_time,
  createdAt: job.createdAt,
  updatedAt: job.updatedAt,
});

// Get all jobs for the authenticated user
export const getAllJobs = async (req, res) => {
  try {
    const { status, search } = req.query;
    
    const query = { user_id: req.user.mongoUserId };
    
    // Filter by status if provided
    if (status && status !== 'all') {
      query.status = status;
    }
    
    // Search by company or role
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .lean();

    res.json(jobs.map(job => formatJobResponse(job)));
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
};

// Get a single job by ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user_id: req.user.mongoUserId,
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(formatJobResponse(job));
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ message: 'Error fetching job' });
  }
};

// Create a new job
export const createJob = async (req, res) => {
  try {
    const {
      company,
      role,
      job_url,
      date_applied,
      status,
      salary_range,
      notes,
      interview_date,
      interview_time,
    } = req.body;

    const job = await Job.create({
      user_id: req.user.mongoUserId,
      company,
      role,
      job_url: job_url || null,
      date_applied: new Date(date_applied),
      status: status || 'wishlist',
      salary_range: salary_range || null,
      notes: notes || null,
      interview_date: interview_date ? new Date(interview_date) : null,
      interview_time: interview_time || null,
    });

    res.status(201).json(formatJobResponse(job));
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ message: 'Error creating job' });
  }
};

// Update a job (full update)
export const updateJob = async (req, res) => {
  try {
    const {
      company,
      role,
      job_url,
      date_applied,
      status,
      salary_range,
      notes,
      interview_date,
      interview_time,
    } = req.body;

    const job = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.mongoUserId,
      },
      {
        company,
        role,
        job_url: job_url || null,
        date_applied: new Date(date_applied),
        status,
        salary_range: salary_range || null,
        notes: notes || null,
        interview_date: interview_date ? new Date(interview_date) : null,
        interview_time: interview_time || null,
      },
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(formatJobResponse(job));
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ message: 'Error updating job' });
  }
};

// Patch a job (partial update)
export const patchJob = async (req, res) => {
  try {
    const updateData = {};
    
    if (req.body.company !== undefined) updateData.company = req.body.company;
    if (req.body.role !== undefined) updateData.role = req.body.role;
    if (req.body.job_url !== undefined) updateData.job_url = req.body.job_url;
    if (req.body.date_applied !== undefined) updateData.date_applied = new Date(req.body.date_applied);
    if (req.body.status !== undefined) updateData.status = req.body.status;
    if (req.body.salary_range !== undefined) updateData.salary_range = req.body.salary_range;
    if (req.body.notes !== undefined) updateData.notes = req.body.notes;
    if (req.body.interview_date !== undefined) updateData.interview_date = req.body.interview_date ? new Date(req.body.interview_date) : null;
    if (req.body.interview_time !== undefined) updateData.interview_time = req.body.interview_time;

    const job = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.mongoUserId,
      },
      updateData,
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(formatJobResponse(job));
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ message: 'Error updating job' });
  }
};

// Delete a job
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.mongoUserId,
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Also delete all notes associated with this job
    await Note.deleteMany({ job_id: req.params.id });

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ message: 'Error deleting job' });
  }
};

