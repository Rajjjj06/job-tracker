import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { validateJob } from '../middleware/validators.js';
import { handleValidationErrors } from '../middleware/handleValidationErrors.js';
import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  patchJob,
  deleteJob,
} from '../controllers/jobsController.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// Get all jobs for the authenticated user
router.get('/', getAllJobs);

// Get a single job by ID
router.get('/:id', getJobById);

// Create a new job
router.post('/', validateJob, handleValidationErrors, createJob);

// Update a job (full update)
router.put('/:id', validateJob, handleValidationErrors, updateJob);

// Patch a job (partial update)
router.patch('/:id', patchJob);

// Delete a job
router.delete('/:id', deleteJob);

export default router;
