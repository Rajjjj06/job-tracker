import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { validateNote } from '../middleware/validators.js';
import { handleValidationErrors } from '../middleware/handleValidationErrors.js';
import {
  getNotesByJobId,
  getNoteById,
  createNote,
  updateNote,
  patchNote,
  deleteNote,
} from '../controllers/notesController.js';

const router = express.Router();

// All routes require authentication
router.use(verifyToken);

// Get all notes for a specific job
router.get('/job/:jobId', getNotesByJobId);

// Get a single note by ID
router.get('/:id', getNoteById);

// Create a new note
router.post('/', validateNote, handleValidationErrors, createNote);

// Update a note (full update)
router.put('/:id', validateNote, handleValidationErrors, updateNote);

// Patch a note (partial update)
router.patch('/:id', patchNote);

// Delete a note
router.delete('/:id', deleteNote);

export default router;
