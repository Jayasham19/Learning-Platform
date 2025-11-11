# Kannada Learning Platform - Setup Guide

A complete MERN stack application for learning Kannada language with interactive lessons, grammar, vocabulary, practice exercises, and translation features.

## Features

- 🏠 **Home Page** - Welcome page with feature overview
- 📚 **Learn Kannada** - Interactive lessons with structured learning paths
- 📖 **Grammar** - Comprehensive grammar rules with examples
- 📝 **Vocabulary** - Word bank with pronunciation and examples
- 🎯 **Practice** - Interactive exercises and quizzes
- 🌐 **Translation** - Multi-language translation with AI support

## Tech Stack

- **Frontend**: React 19, React Router, Tailwind CSS, Lucide React Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Translation**: Anthropic API (with MyMemory fallback)

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn
- (Optional) Anthropic API key for advanced translation

## Installation

### 1. Install Dependencies

```bash
cd IKL
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the `IKL` directory:

```env
# MongoDB Connection (optional - defaults to localhost)
MONGODB_URI=mongodb://localhost:27017/kannada-learning

# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kannada-learning

# Anthropic API Key (optional - for advanced translation)
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Server Port (optional - defaults to 3001)
PORT=3001

# Force fallback translation (optional)
USE_FALLBACK_TRANSLATION=false
```

### 3. Set Up MongoDB

#### Option A: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

**Note**: The application will work without MongoDB - it uses fallback data if the database is not available.

## Running the Application

### Development Mode

#### Option 1: Run Both Servers Together (Recommended)

```bash
npm run dev:all
```

This starts both the backend server (port 3001) and frontend dev server (port 5173/5174).

#### Option 2: Run Servers Separately

**Terminal 1 - Backend Server:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend Server:**
```bash
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:5173 (or the port shown in terminal)
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## API Endpoints

### Learning Content APIs

- `GET /api/lessons` - Get all lessons
- `GET /api/grammar` - Get all grammar topics
- `GET /api/vocabulary` - Get all vocabulary words
- `GET /api/practice` - Get all practice exercises

### Translation API

- `POST /api/translate` - Translate text
  - Body: `{ text: string, targetLang: string, mode: string }`

## Project Structure

```
IKL/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── LearnKannada.jsx    # Lessons page
│   │   ├── Grammar.jsx         # Grammar page
│   │   ├── Vocabulary.jsx      # Vocabulary page
│   │   ├── Practice.jsx        # Practice exercises page
│   │   └── Translation.jsx     # Translation page
│   ├── assets/
│   │   └── Models/
│   │       └── Trnslation.jsx  # Translation component
│   ├── App.jsx                 # Main app component with routing
│   └── main.jsx                # Entry point
├── models/
│   ├── Lesson.js               # Lesson model
│   ├── Grammar.js              # Grammar model
│   ├── Vocabulary.js           # Vocabulary model
│   └── Practice.js             # Practice model
├── server.js                   # Express server
└── package.json
```

## Database Models

### Lesson
- title, description, duration, level
- topics, content, unlocked, order

### Grammar
- title, description, rules, examples
- category

### Vocabulary
- kannada, english, pronunciation
- category, example, exampleEnglish
- difficulty

### Practice
- type, question, options
- correctAnswer, explanation
- difficulty, category

## Features in Detail

### 1. Home Page
- Welcome section with feature overview
- Statistics display
- Feature cards with navigation
- Call-to-action sections

### 2. Learn Kannada
- Structured lesson cards
- Progress tracking
- Level-based unlocking
- Topic tags

### 3. Grammar
- Interactive grammar cards
- Detailed explanations
- Examples with Kannada and English
- Modal popups for detailed views

### 4. Vocabulary
- Searchable word bank
- Category filtering
- Pronunciation guide
- Example sentences
- Text-to-speech support

### 5. Practice
- Multiple exercise types
- Score tracking
- Immediate feedback
- Explanation for each answer

### 6. Translation
- Multi-language support
- Multiple translation modes
- Voice input/output
- Cultural context translation

## Troubleshooting

### MongoDB Connection Issues

If you see MongoDB connection errors:
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env`
- The app will work with fallback data if MongoDB is unavailable

### Port Already in Use

If port 3001 is already in use:
```bash
# Windows - Find process
netstat -ano | findstr :3001

# Kill process
taskkill /PID <PID> /F

# Or use different port
PORT=3002 npm run dev:server
```

### API Key Issues

If translation doesn't work:
- Check if `VITE_ANTHROPIC_API_KEY` is set in `.env`
- The app will use free MyMemory API as fallback
- Restart server after updating `.env`

### Frontend Not Loading

1. Check if both servers are running
2. Verify port numbers in terminal
3. Clear browser cache
4. Check browser console for errors

## Production Build

```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC

## Support

For issues and questions, please open an issue on GitHub.

