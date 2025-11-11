import mongoose from 'mongoose';

const practiceSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['translation', 'multiple-choice', 'fill-blank', 'matching'],
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  options: [{
    type: String,
  }],
  correctAnswer: {
    type: String,
    required: true,
  },
  explanation: {
    type: String,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy',
  },
  category: {
    type: String,
    default: 'General',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Practice', practiceSchema);

