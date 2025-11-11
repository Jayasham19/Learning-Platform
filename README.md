# Kannada Multi-Translation Platform

A modern, AI-powered translation platform built with React and Vite, featuring voice input/output, multiple translation modes, and support for 20+ languages including Kannada.

## Features

- 🌐 **Multi-language Translation**: Support for 20+ languages including Kannada, English, Hindi, Tamil, Telugu, and more
- 🎤 **Voice Input/Output**: Speech-to-text input and text-to-speech output
- 🎯 **Multiple Translation Modes**: 
  - Simple Translation
  - Strong Context Translation (with cultural nuances)
  - Technical Translation
  - Formal Translation
- 🔊 **Voice Selection**: Choose from available system voices
- 📋 **Copy to Clipboard**: Easy copy functionality for translated text
- 🎨 **Modern UI**: Beautiful gradient design with Tailwind CSS

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Anthropic API key (get one from [Anthropic Console](https://console.anthropic.com/))

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd IKL
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory (`IKL/.env`) and add your Anthropic API key:
   ```env
   VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```
   
   **Important:** Replace `your_anthropic_api_key_here` with your actual API key from Anthropic.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   The app will be available at `http://localhost:5173` (or the port shown in the terminal)

## Required npm Packages

All dependencies are already listed in `package.json`. Here's what's needed:

### Dependencies:
- **react** (^19.2.0): React library for building the UI
- **react-dom** (^19.2.0): React DOM renderer
- **lucide-react** (^0.553.0): Icon library for UI icons

### Dev Dependencies:
- **vite** (rolldown-vite@7.2.2): Build tool and development server
- **@vitejs/plugin-react** (^5.1.0): Vite plugin for React
- **tailwindcss** (^4.1.17): Utility-first CSS framework
- **autoprefixer** (^10.4.21): CSS post-processor
- **postcss** (^8.5.6): CSS transformer
- **eslint**: Code linting tool
- **@types/react** & **@types/react-dom**: TypeScript types for React

## Troubleshooting

### UI Not Showing in Browser

If the UI is not displaying:

1. **Check if the dev server is running:**
   ```bash
   npm run dev
   ```

2. **Check browser console for errors:**
   - Open Developer Tools (F12)
   - Look for any error messages in the Console tab

3. **Verify Tailwind CSS is working:**
   - Check if `src/index.css` contains `@import "tailwindcss";`
   - Ensure the CSS file is imported in `src/main.jsx`

4. **Check API key:**
   - Make sure `.env` file exists in the `IKL` directory
   - Verify `VITE_ANTHROPIC_API_KEY` is set correctly
   - Restart the dev server after creating/updating `.env`

5. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

### API Key Issues

If you see "API key not found" error:

1. Create a `.env` file in the `IKL` directory
2. Add: `VITE_ANTHROPIC_API_KEY=your_key_here`
3. Restart the dev server
4. Make sure the file is named exactly `.env` (not `.env.txt`)

### Voice Features Not Working

- **Speech Recognition:** Requires HTTPS or localhost. Some browsers may require microphone permissions.
- **Text-to-Speech:** Works in most modern browsers. Voice quality depends on available system voices.

## Project Structure

```
IKL/
├── src/
│   ├── assets/
│   │   └── Models/
│   │       └── Trnslation.jsx    # Main translation component
│   ├── main.jsx                   # Application entry point
│   ├── index.css                  # Global styles with Tailwind
│   └── App.jsx                    # (Not used - component imported directly)
├── .env                           # Environment variables (create this)
├── package.json                   # Dependencies and scripts
└── vite.config.js                 # Vite configuration
```

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

**Note:** Speech recognition requires Chrome, Edge, or Safari. Firefox has limited support.

## License

ISC

## Credits

- Built with React and Vite
- Styled with Tailwind CSS
- Icons from Lucide React
- Translation powered by Anthropic Claude API
