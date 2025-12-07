import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    job_url: {
      type: String,
      default: null,
      trim: true,
    },
    date_applied: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['wishlist', 'applied', 'interview', 'offer', 'rejected'],
      required: true,
      default: 'wishlist',
    },
    salary_range: {
      type: String,
      default: null,
      trim: true,
    },
    notes: {
      type: String,
      default: null,
    },
    interview_date: {
      type: Date,
      default: null,
    },
    interview_time: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes
jobSchema.index({ user_id: 1, createdAt: -1 });
jobSchema.index({ user_id: 1, status: 1 });
jobSchema.index({ user_id: 1, date_applied: -1 });

const Job = mongoose.model('Job', jobSchema);

export default Job;

