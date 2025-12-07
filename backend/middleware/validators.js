import { body } from 'express-validator';

// Job validation rules
export const validateJob = [
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('date_applied').isISO8601().withMessage('Valid date is required'),
  body('status').isIn(['wishlist', 'applied', 'interview', 'offer', 'rejected']).withMessage('Invalid status'),
];

// Note validation rules
export const validateNote = [
  body('content').trim().notEmpty().withMessage('Note content is required'),
  body('job_id').notEmpty().withMessage('Job ID is required'),
];

