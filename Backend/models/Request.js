import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [5000, 'Description cannot be more than 5000 characters']
  },
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['Web Development', 'Design', 'Career', 'Backend', 'Frontend', 'Other'],
    default: 'Other'
  },
  urgency: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  tags: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Solved', 'Closed'],
    default: 'Open'
  },
  interestedHelpers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  assignedHelper: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  aiSummary: {
    type: String,
    default: null
  },
  detectedUrgency: {
    type: String,
    default: null
  },
  suggestedTags: [{
    type: String
  }],
  views: {
    type: Number,
    default: 0
  },
  helpCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  solvedAt: {
    type: Date,
    default: null
  }
});

// Populate requester when fetching requests
requestSchema.pre(/^find/, function(next) {
  if (this.options._recursed) {
    return next();
  }
  this.populate({
    path: 'requester',
    select: 'name email location avatar trustScore skills'
  });
  next();
});

export default mongoose.model('Request', requestSchema);
