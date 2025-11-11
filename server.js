// MERN Stack Server for Kannada Learning Platform
// Handles translation API, MongoDB database, and learning content APIs

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Import Models
import Lesson from './models/Lesson.js';
import Grammar from './models/Grammar.js';
import Vocabulary from './models/Vocabulary.js';
import Practice from './models/Practice.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kannada-learning';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    // Seed initial data if database is empty
    seedInitialData();
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('ℹ️  Server will continue to run with fallback data');
  });

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Kannada Learning Platform API is running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// ==================== LEARNING CONTENT API ROUTES ====================

// Get all lessons
app.get('/api/lessons', async (req, res) => {
  try {
    const lessons = await Lesson.find().sort({ order: 1 });
    if (lessons.length === 0) {
      // Return default lessons if database is empty
      return res.json(getDefaultLessons());
    }
    res.json(lessons);
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.json(getDefaultLessons());
  }
});

// Get all grammar topics
app.get('/api/grammar', async (req, res) => {
  try {
    const grammar = await Grammar.find();
    if (grammar.length === 0) {
      return res.json(getDefaultGrammar());
    }
    res.json(grammar);
  } catch (error) {
    console.error('Error fetching grammar:', error);
    res.json(getDefaultGrammar());
  }
});

// Get all vocabulary
app.get('/api/vocabulary', async (req, res) => {
  try {
    const vocabulary = await Vocabulary.find();
    if (vocabulary.length === 0) {
      return res.json(getDefaultVocabulary());
    }
    res.json(vocabulary);
  } catch (error) {
    console.error('Error fetching vocabulary:', error);
    res.json(getDefaultVocabulary());
  }
});

// Get all practice exercises
app.get('/api/practice', async (req, res) => {
  try {
    const exercises = await Practice.find();
    if (exercises.length === 0) {
      return res.json(getDefaultPractice());
    }
    res.json(exercises);
  } catch (error) {
    console.error('Error fetching practice exercises:', error);
    res.json(getDefaultPractice());
  }
});

// ==================== DEFAULT DATA FUNCTIONS ====================

function getDefaultLessons() {
  return [
    {
      title: 'Introduction to Kannada',
      description: 'Learn the basics of Kannada language, alphabets, and pronunciation',
      duration: '15 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Alphabets', 'Vowels', 'Consonants', 'Basic Sounds'],
    },
    {
      title: 'Common Greetings',
      description: 'Master common greetings and polite expressions in Kannada',
      duration: '20 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Hello', 'Goodbye', 'Thank You', 'Please'],
    },
    {
      title: 'Numbers and Counting',
      description: 'Learn to count from 1 to 100 and use numbers in sentences',
      duration: '25 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Numbers 1-10', 'Numbers 11-100', 'Ordinal Numbers'],
    },
    {
      title: 'Daily Conversations',
      description: 'Essential phrases for everyday conversations',
      duration: '30 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Shopping', 'Restaurant', 'Transportation', 'Directions'],
    },
    {
      title: 'Family and Relationships',
      description: 'Learn vocabulary related to family members and relationships',
      duration: '20 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Family Members', 'Relationships', 'Describing People'],
    },
    {
      title: 'Time and Dates',
      description: 'Learn to tell time, days of week, months, and dates',
      duration: '25 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Days of Week', 'Months', 'Time Expressions', 'Dates'],
    },
  ];
}

function getDefaultGrammar() {
  return [
    {
      title: 'Noun Cases (ವಿಭಕ್ತಿಗಳು)',
      description: 'Learn the seven cases in Kannada grammar',
      examples: [
        { kannada: 'ಮನೆ', english: 'house', case: 'Nominative' },
        { kannada: 'ಮನೆಯ', english: "house's", case: 'Genitive' },
        { kannada: 'ಮನೆಗೆ', english: 'to house', case: 'Dative' },
      ],
      rules: [
        'Kannada has 7 cases (ವಿಭಕ್ತಿಗಳು)',
        'Each case has a specific suffix',
        'Cases indicate relationships between words',
      ],
    },
    {
      title: 'Verbs and Tenses',
      description: 'Master verb conjugation and tenses in Kannada',
      examples: [
        { kannada: 'ನಾನು ಹೋಗುತ್ತೇನೆ', english: 'I go', case: 'Present' },
        { kannada: 'ನಾನು ಹೋಗಿದ್ದೆ', english: 'I went', case: 'Past' },
        { kannada: 'ನಾನು ಹೋಗುವೆ', english: 'I will go', case: 'Future' },
      ],
      rules: [
        'Kannada verbs change based on tense',
        'Verbs agree with the subject',
        'Three main tenses: Present, Past, Future',
      ],
    },
    {
      title: 'Pronouns',
      description: 'Learn personal, possessive, and demonstrative pronouns',
      examples: [
        { kannada: 'ನಾನು', english: 'I', case: 'First Person' },
        { kannada: 'ನೀನು', english: 'You', case: 'Second Person' },
        { kannada: 'ಅವನು', english: 'He', case: 'Third Person' },
      ],
      rules: [
        'Pronouns change based on gender and formality',
        'Different forms for singular and plural',
        'Respectful forms for elders',
      ],
    },
    {
      title: 'Adjectives',
      description: 'Learn how adjectives work in Kannada',
      examples: [
        { kannada: 'ಸುಂದರ', english: 'beautiful', case: 'Adjective' },
        { kannada: 'ದೊಡ್ಡ', english: 'big', case: 'Adjective' },
        { kannada: 'ಚಿಕ್ಕ', english: 'small', case: 'Adjective' },
      ],
      rules: [
        'Adjectives usually come before nouns',
        'Adjectives agree with the noun',
        'Some adjectives change form',
      ],
    },
    {
      title: 'Sentence Structure',
      description: 'Understand Kannada sentence formation',
      examples: [
        { kannada: 'ನಾನು ಊಟ ಮಾಡುತ್ತೇನೆ', english: 'I eat food', case: 'SOV Order' },
        { kannada: 'ಅವಳು ಪುಸ್ತಕ ಓದುತ್ತಾಳೆ', english: 'She reads book', case: 'SOV Order' },
      ],
      rules: [
        'Kannada follows SOV (Subject-Object-Verb) order',
        'Postpositions are used instead of prepositions',
        'Word order is relatively flexible',
      ],
    },
    {
      title: 'Question Words',
      description: 'Learn interrogative words and question formation',
      examples: [
        { kannada: 'ಯಾರು', english: 'Who', case: 'Question' },
        { kannada: 'ಏನು', english: 'What', case: 'Question' },
        { kannada: 'ಎಲ್ಲಿ', english: 'Where', case: 'Question' },
      ],
      rules: [
        'Question words usually come at the beginning',
        'Question marker "ಆ" can be added',
        'Intonation also indicates questions',
      ],
    },
  ];
}

function getDefaultVocabulary() {
  return [
    {
      kannada: 'ನಮಸ್ಕಾರ',
      english: 'Hello / Greetings',
      pronunciation: 'namaskara',
      category: 'Greetings',
      example: 'ನಮಸ್ಕಾರ, ನೀವು ಹೇಗಿದ್ದೀರಿ?',
      exampleEnglish: 'Hello, how are you?',
    },
    {
      kannada: 'ಧನ್ಯವಾದ',
      english: 'Thank you',
      pronunciation: 'dhanyavada',
      category: 'Greetings',
      example: 'ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದ',
      exampleEnglish: 'Thank you for your help',
    },
    {
      kannada: 'ಕ್ಷಮಿಸಿ',
      english: 'Sorry / Excuse me',
      pronunciation: 'kshamisi',
      category: 'Greetings',
      example: 'ಕ್ಷಮಿಸಿ, ನಾನು ತಡಮಾಡಿದ್ದೇನೆ',
      exampleEnglish: 'Sorry, I am late',
    },
    {
      kannada: 'ಮನೆ',
      english: 'House / Home',
      pronunciation: 'mane',
      category: 'Home',
      example: 'ನಮ್ಮ ಮನೆ ಬಹಳ ಸುಂದರವಾಗಿದೆ',
      exampleEnglish: 'Our house is very beautiful',
    },
    {
      kannada: 'ಹುಡುಗ',
      english: 'Boy',
      pronunciation: 'huduga',
      category: 'People',
      example: 'ಅವನು ಒಂದು ಚಿಕ್ಕ ಹುಡುಗ',
      exampleEnglish: 'He is a small boy',
    },
    {
      kannada: 'ಹುಡುಗಿ',
      english: 'Girl',
      pronunciation: 'hudugi',
      category: 'People',
      example: 'ಅವಳು ಒಂದು ಚಿಕ್ಕ ಹುಡುಗಿ',
      exampleEnglish: 'She is a small girl',
    },
    {
      kannada: 'ನೀರು',
      english: 'Water',
      pronunciation: 'neeru',
      category: 'Food & Drink',
      example: 'ನನಗೆ ನೀರು ಬೇಕು',
      exampleEnglish: 'I need water',
    },
    {
      kannada: 'ಊಟ',
      english: 'Food / Meal',
      pronunciation: 'oota',
      category: 'Food & Drink',
      example: 'ಊಟ ಸಿದ್ಧವಾಗಿದೆ',
      exampleEnglish: 'Food is ready',
    },
    {
      kannada: 'ಪುಸ್ತಕ',
      english: 'Book',
      pronunciation: 'pustaka',
      category: 'Objects',
      example: 'ನಾನು ಪುಸ್ತಕ ಓದುತ್ತೇನೆ',
      exampleEnglish: 'I read a book',
    },
    {
      kannada: 'ವಿದ್ಯಾಲಯ',
      english: 'School',
      pronunciation: 'vidyalaya',
      category: 'Places',
      example: 'ನಾನು ವಿದ್ಯಾಲಯಕ್ಕೆ ಹೋಗುತ್ತೇನೆ',
      exampleEnglish: 'I go to school',
    },
    {
      kannada: 'ಹಸಿರು',
      english: 'Green',
      pronunciation: 'hasiru',
      category: 'Colors',
      example: 'ಈ ಹುಲ್ಲು ಹಸಿರು',
      exampleEnglish: 'This grass is green',
    },
    {
      kannada: 'ನೀಲಿ',
      english: 'Blue',
      pronunciation: 'neeli',
      category: 'Colors',
      example: 'ಆಕಾಶ ನೀಲಿ',
      exampleEnglish: 'The sky is blue',
    },
  ];
}

function getDefaultPractice() {
  return [
    {
      type: 'translation',
      question: 'Translate to Kannada: Hello',
      options: ['ನಮಸ್ಕಾರ', 'ಧನ್ಯವಾದ', 'ಕ್ಷಮಿಸಿ', 'ಬೆಳಿಗ್ಗೆ'],
      correctAnswer: 'ನಮಸ್ಕಾರ',
      explanation: 'ನಮಸ್ಕಾರ is the standard greeting in Kannada',
    },
    {
      type: 'translation',
      question: 'Translate to English: ಮನೆ',
      options: ['House', 'School', 'Car', 'Book'],
      correctAnswer: 'House',
      explanation: 'ಮನೆ means house or home in Kannada',
    },
    {
      type: 'multiple-choice',
      question: 'What is the Kannada word for "Thank you"?',
      options: ['ನಮಸ್ಕಾರ', 'ಧನ್ಯವಾದ', 'ಕ್ಷಮಿಸಿ', 'ಬನ್ನಿ'],
      correctAnswer: 'ಧನ್ಯವಾದ',
      explanation: 'ಧನ್ಯವಾದ is used to express gratitude',
    },
    {
      type: 'fill-blank',
      question: 'Complete the sentence: ನಾನು ___ ಓದುತ್ತೇನೆ (I read a book)',
      options: ['ಪುಸ್ತಕ', 'ಮನೆ', 'ನೀರು', 'ಹುಡುಗ'],
      correctAnswer: 'ಪುಸ್ತಕ',
      explanation: 'ಪುಸ್ತಕ means book in Kannada',
    },
    {
      type: 'translation',
      question: 'Translate to Kannada: Water',
      options: ['ನೀರು', 'ಊಟ', 'ಹಸಿರು', 'ನೀಲಿ'],
      correctAnswer: 'ನೀರು',
      explanation: 'ನೀರು is the Kannada word for water',
    },
    {
      type: 'multiple-choice',
      question: 'What does "ವಿದ್ಯಾಲಯ" mean?',
      options: ['School', 'House', 'Market', 'Park'],
      correctAnswer: 'School',
      explanation: 'ವಿದ್ಯಾಲಯ means school in Kannada',
    },
  ];
}

// Seed initial data to MongoDB
async function seedInitialData() {
  try {
    // Check if data already exists
    const lessonCount = await Lesson.countDocuments();
    const grammarCount = await Grammar.countDocuments();
    const vocabularyCount = await Vocabulary.countDocuments();
    const practiceCount = await Practice.countDocuments();

    if (lessonCount === 0) {
      await Lesson.insertMany(getDefaultLessons());
      console.log('✅ Seeded lessons data');
    }

    if (grammarCount === 0) {
      await Grammar.insertMany(getDefaultGrammar());
      console.log('✅ Seeded grammar data');
    }

    if (vocabularyCount === 0) {
      await Vocabulary.insertMany(getDefaultVocabulary());
      console.log('✅ Seeded vocabulary data');
    }

    if (practiceCount === 0) {
      await Practice.insertMany(getDefaultPractice());
      console.log('✅ Seeded practice exercises data');
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

// Language code mapping for MyMemory API
const languageCodeMap = {
  'kannada': 'kn',
  'english': 'en',
  'hindi': 'hi',
  'tamil': 'ta',
  'telugu': 'te',
  'malayalam': 'ml',
  'marathi': 'mr',
  'gujarati': 'gu',
  'bengali': 'bn',
  'punjabi': 'pa',
  'spanish': 'es',
  'french': 'fr',
  'german': 'de',
  'italian': 'it',
  'portuguese': 'pt',
  'russian': 'ru',
  'japanese': 'ja',
  'korean': 'ko',
  'chinese (simplified)': 'zh',
  'arabic': 'ar',
  'turkish': 'tr',
  'dutch': 'nl',
  'polish': 'pl',
  'swedish': 'sv',
};

// Get language code from language name
function getLanguageCode(langName) {
  const lowerLang = langName.toLowerCase();
  return languageCodeMap[lowerLang] || 'en';
}

// Detect source language from text
function detectSourceLanguage(text) {
  // Kannada
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  // Hindi
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  // Tamil
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  // Telugu
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  // Malayalam
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
  // Default to English
  return 'en';
}

// Fallback translation using MyMemory API (Free, no API key required)
async function translateWithMyMemory(text, targetLangName, sourceLangCode = null) {
  try {
    const targetCode = getLanguageCode(targetLangName);
    // Use provided source language or auto-detect
    const sourceCode = sourceLangCode || detectSourceLanguage(text);
    
    // MyMemory Translation API - Free, no API key required
    // Note: MyMemory doesn't support 'auto', so we detect the language
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceCode}|${targetCode}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData && data.responseData.translatedText) {
      return data.responseData.translatedText;
    } else {
      // Try with English as source if detection failed
      if (sourceCode !== 'en') {
        console.log(`Retrying with English as source language...`);
        const retryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetCode}`;
        const retryResponse = await fetch(retryUrl);
        const retryData = await retryResponse.json();
        if (retryData.responseStatus === 200 && retryData.responseData && retryData.responseData.translatedText) {
          return retryData.responseData.translatedText;
        }
      }
      throw new Error('MyMemory translation failed');
    }
  } catch (error) {
    console.error('MyMemory translation error:', error);
    throw error;
  }
}

// Proxy endpoint for Anthropic API with fallback
app.post('/api/translate', async (req, res) => {
  try {
    const { text, originalText, targetLang, mode, sourceLang } = req.body;

    if (!text && !originalText) {
      return res.status(400).json({ error: 'Text is required' });
    }

    // Use fallback mode if enabled or if Anthropic fails
    const useFallback = process.env.USE_FALLBACK_TRANSLATION === 'true';
    // Support both VITE_ANTHROPIC_API_KEY (for compatibility) and ANTHROPIC_API_KEY (standard)
    const apiKey = process.env.ANTHROPIC_API_KEY || process.env.VITE_ANTHROPIC_API_KEY;
    
    // Use original text for free translation (if provided), otherwise use enhanced text
    // Enhanced text (with mode instructions) is used for Anthropic
    const textForFreeTranslation = originalText || text;
    const textForAnthropic = text; // Enhanced prompt with mode instructions
    const targetLangName = targetLang || 'target language';
    
    // Get source language code for fallback
    // Map source language codes
    const sourceLangMap = {
      'auto': null, // Will auto-detect
      'kn': 'kn', 'en': 'en', 'hi': 'hi', 'ta': 'ta', 'te': 'te', 'ml': 'ml',
      'mr': 'mr', 'gu': 'gu', 'bn': 'bn', 'pa': 'pa', 'es': 'es', 'fr': 'fr',
      'de': 'de', 'it': 'it', 'pt': 'pt', 'ru': 'ru', 'ja': 'ja', 'ko': 'ko',
      'zh-CN': 'zh', 'ar': 'ar', 'tr': 'tr', 'nl': 'nl', 'pl': 'pl', 'sv': 'sv'
    };
    const sourceLangCode = sourceLang && sourceLang !== 'auto' ? (sourceLangMap[sourceLang] || null) : null;

    // Try Anthropic API first (if API key is available and fallback is not forced)
    if (!useFallback && apiKey) {
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1000,
            messages: [
              {
                role: 'user',
                content: `Translate the following text to ${targetLangName}. Only provide the translation:\n\n${textForAnthropic}`,
              },
            ],
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const translation = data.content?.[0]?.text || 'Translation failed.';
          console.log('✅ Translation successful using Anthropic API');
          return res.json({ translation, provider: 'anthropic' });
        } else {
          const errorData = await response.json().catch(() => ({}));
          const errorMessage = errorData.error?.message || `API error: ${response.status}`;
          
          // Check for credit/billing issues - use fallback
          if (errorMessage.toLowerCase().includes('credit') || 
              errorMessage.toLowerCase().includes('billing') ||
              errorMessage.toLowerCase().includes('balance') ||
              response.status === 402) {
            console.log('⚠️ Anthropic API credits insufficient, using fallback translation...');
            // Fall through to use fallback translation
          } else if (response.status === 401 || response.status === 403) {
            console.log('⚠️ Anthropic API authentication failed, using fallback translation...');
            // Fall through to use fallback translation
          } else {
            // Other errors - try fallback
            console.log('⚠️ Anthropic API error, using fallback translation...');
          }
        }
      } catch (anthropicError) {
        console.error('Anthropic API request failed:', anthropicError.message);
        console.log('⚠️ Using fallback translation...');
        // Fall through to use fallback translation
      }
    } else {
      console.log('ℹ️ Using fallback translation (Anthropic API key not set or fallback forced)');
    }

    // Use fallback translation (MyMemory - Free)
    // Use original text for free translation (not mode-enhanced prompts)
    try {
      const translation = await translateWithMyMemory(textForFreeTranslation, targetLangName, sourceLangCode);
      console.log('✅ Translation successful using MyMemory API (Free)');
      return res.json({ 
        translation, 
        provider: 'mymemory',
        note: 'Using free translation service. For better quality with context/formal modes, add Anthropic API credits.'
      });
    } catch (fallbackError) {
      console.error('Fallback translation also failed:', fallbackError);
      return res.status(500).json({
        error: 'Translation failed. Both Anthropic API and fallback translation service are unavailable.',
        details: fallbackError.message,
      });
    }
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({
      error: error.message || 'Translation failed. Please try again.',
    });
  }
});

// Handle port conflicts gracefully
const server = app.listen(PORT, () => {
  console.log(`✅ Kannada Learning Platform API running on http://localhost:${PORT}`);
  console.log(`📝 Make sure ANTHROPIC_API_KEY or VITE_ANTHROPIC_API_KEY is set in your .env file (optional)`);
  console.log(`💾 MongoDB URI: ${MONGODB_URI}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`📚 API Routes:`);
  console.log(`   - GET  /api/lessons`);
  console.log(`   - GET  /api/grammar`);
  console.log(`   - GET  /api/vocabulary`);
  console.log(`   - GET  /api/practice`);
  console.log(`   - POST /api/translate`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Error: Port ${PORT} is already in use!`);
    console.error(`\n💡 Solutions:`);
    console.error(`   1. Stop the process using port ${PORT}:`);
    console.error(`      netstat -ano | findstr :${PORT}`);
    console.error(`      taskkill /PID <PID> /F`);
    console.error(`   2. Use a different port:`);
    console.error(`      PORT=3002 npm run dev:server`);
    console.error(`   3. Or update .env: PORT=3002`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});

