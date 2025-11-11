import mongoose from 'mongoose';

const grammarSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  rules: [{
    type: String,
  }],
  examples: [{
    kannada: String,
    english: String,
    case: String,
  }],
  category: {
    type: String,
    default: 'General',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Grammar', grammarSchema);

