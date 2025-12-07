import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    job_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
      index: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes
noteSchema.index({ job_id: 1, createdAt: -1 });
noteSchema.index({ user_id: 1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;

