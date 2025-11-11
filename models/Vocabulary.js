import mongoose from 'mongoose';

const vocabularySchema = new mongoose.Schema({
  kannada: {
    type: String,
    required: true,
  },
  english: {
    type: String,
    required: true,
  },
  pronunciation: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  example: {
    type: String,
  },
  exampleEnglish: {
    type: String,
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Vocabulary', vocabularySchema);

