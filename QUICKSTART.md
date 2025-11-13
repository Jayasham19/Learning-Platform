# Quick Start Guide

##  Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd IKL
npm install
```

### Step 2: Create .env File (Optional)
Create a `.env` file in the `IKL` directory:
```env
MONGODB_URI=mongodb://localhost:27017/kannada-learning
VITE_ANTHROPIC_API_KEY=your_key_here
PORT=3001
```

**Note**: MongoDB is optional - the app works with fallback data if MongoDB is not available.

### Step 3: Run the Application
```bash
npm run dev:all
```
and to start server in frontend use
```bash
npm run dev
```
and to start vite project
```bash
npm run dev:server
```

This will start both the backend (port 3001) and frontend (port 5173) servers.

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📚 Available Pages

1. **Home** (`/`) - Welcome page with feature overview
2. **Learn Kannada** (`/learn`) - Interactive lessons
3. **Grammar** (`/grammar`) - Grammar rules and examples
4. **Vocabulary** (`/vocabulary`) - Word bank with pronunciation
5. **Practice** (`/practice`) - Exercises and quizzes
6. **Translation** (`/translation`) - Multi-language translation

## 🎯 Features

- ✅ Responsive design (mobile-friendly)
- ✅ Interactive cards with hover effects
- ✅ Search and filter functionality
- ✅ Text-to-speech for vocabulary
- ✅ Practice exercises with scoring
- ✅ MongoDB integration (optional)
- ✅ Fallback data if database unavailable
- ✅ AI-powered translation (with free fallback)

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### MongoDB Not Running
The app will work without MongoDB using fallback data. To use MongoDB:
1. Install MongoDB locally, OR
2. Use MongoDB Atlas (cloud)
3. Update `MONGODB_URI` in `.env`

### Translation Not Working
- Check if backend server is running
- Verify API key in `.env` (optional - free fallback available)
- Check browser console for errors

## 📖 Full Documentation

See [SETUP.md](./SETUP.md) for complete setup instructions and documentation.

