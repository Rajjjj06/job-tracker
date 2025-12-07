import Note from '../models/Note.js';
import Job from '../models/Job.js';

// Format note data for response
const formatNoteResponse = (note) => ({
  id: note._id.toString(),
  job_id: note.job_id.toString(),
  user_id: note.user_id.toString(),
  content: note.content,
  created_at: note.createdAt,
  updatedAt: note.updatedAt,
});

// Get all notes for a specific job
export const getNotesByJobId = async (req, res) => {
  try {
    // Verify that the job belongs to the user
    const job = await Job.findOne({
      _id: req.params.jobId,
      user_id: req.user.mongoUserId,
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const notes = await Note.find({ job_id: req.params.jobId })
      .sort({ createdAt: -1 })
      .lean();

    res.json(notes.map((note) => formatNoteResponse(note)));
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Error fetching notes' });
  }
};

// Get a single note by ID
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user_id: req.user.mongoUserId,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(formatNoteResponse(note));
  } catch (error) {
    console.error('Error fetching note:', error);
    res.status(500).json({ message: 'Error fetching note' });
  }
};

// Create a new note
export const createNote = async (req, res) => {
  try {
    const { content, job_id } = req.body;

    // Verify that the job belongs to the user
    const job = await Job.findOne({
      _id: job_id,
      user_id: req.user.mongoUserId,
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const note = await Note.create({
      job_id,
      user_id: req.user.mongoUserId,
      content,
    });

    res.status(201).json(formatNoteResponse(note));
  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ message: 'Error creating note' });
  }
};

// Update a note (full update)
export const updateNote = async (req, res) => {
  try {
    const { content } = req.body;

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.mongoUserId,
      },
      { content },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(formatNoteResponse(note));
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ message: 'Error updating note' });
  }
};

// Patch a note (partial update)
export const patchNote = async (req, res) => {
  try {
    const updateData = {};
    
    if (req.body.content !== undefined) {
      updateData.content = req.body.content.trim();
    }

    if (!updateData.content || updateData.content === '') {
      return res.status(400).json({ message: 'Note content cannot be empty' });
    }

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user_id: req.user.mongoUserId,
      },
      updateData,
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(formatNoteResponse(note));
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ message: 'Error updating note' });
  }
};

// Delete a note
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.mongoUserId,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ message: 'Error deleting note' });
  }
};

