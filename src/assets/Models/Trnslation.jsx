import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Copy, Check, Search, Globe, Mic, Square, RotateCcw, ChevronDown, Upload, FileText } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';

const KannadaTranslator = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [detectedLang, setDetectedLang] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('kn');
  const [translationMode, setTranslationMode] = useState('simple');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showTargetDropdown, setShowTargetDropdown] = useState(false);
  const [searchSource, setSearchSource] = useState('');
  const [searchTarget, setSearchTarget] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showVoiceSelector, setShowVoiceSelector] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef(null);

  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Configure PDF.js worker
  useEffect(() => {
    // Use CDN for PDF.js worker (most reliable approach)
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
  }, []);

  const languages = [
    { code: 'auto', name: 'Auto-detect', flag: '🌐' },
    { code: 'kn', name: 'Kannada', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'ml', name: 'Malayalam', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
    { code: 'gu', name: 'Gujarati', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', flag: '🇮🇳' },
    { code: 'pa', name: 'Punjabi', flag: '🇮🇳' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'zh-CN', name: 'Chinese (Simplified)', flag: '🇨🇳' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
    { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
    { code: 'pl', name: 'Polish', flag: '🇵🇱' },
    { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
  ];

  const modes = [
    { id: 'simple', name: 'Simple Translation', desc: 'Quick and straightforward translation' },
    { id: 'formal', name: 'Formal Translation', desc: 'Professional and formal tone' },
  ];

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = synthRef.current.getVoices();
      setVoices(availableVoices);

      // Auto-select best Kannada voice
      const priorityOrder = [
        "Google ಕನ್ನಡ",
        "Google Indian Kannada",
        "kn-IN",
        "Kannada",
        "hi-IN",
        "en-IN"
      ];

      for (const key of priorityOrder) {
        const v = availableVoices.find(voice => 
          voice.name.includes(key) || voice.lang === key || voice.lang.startsWith(key)
        );
        if (v) {
          setSelectedVoice(v);
          break;
        }
      }
    };

    loadVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }

    // Speech recognition setup
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = () => setIsRecording(false);
      recognitionRef.current.onend = () => setIsRecording(false);
    }

    // Close dropdowns when clicking outside
    const handleClickOutside = (event) => {
      if (!event.target.closest('.language-dropdown')) {
        setShowSourceDropdown(false);
        setShowTargetDropdown(false);
        setShowVoiceSelector(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const detectLanguage = async (text) => {
    const langPatterns = {
      'kn': /[\u0C80-\u0CFF]/,
      'hi': /[\u0900-\u097F]/,
      'ta': /[\u0B80-\u0BFF]/,
      'te': /[\u0C00-\u0C7F]/,
      'ml': /[\u0D00-\u0D7F]/,
    };

    for (const [lang, pattern] of Object.entries(langPatterns)) {
      if (pattern.test(text)) return lang;
    }
    return 'en';
  };

  const extractTextFromPDF = async (file) => {
    try {
      setIsExtracting(true);
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      // Extract text from all pages
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n';
      }

      return fullText.trim();
    } catch (error) {
      console.error('Error extracting PDF text:', error);
      throw new Error('Failed to extract text from PDF. Please ensure the file is a valid PDF.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Check if file is PDF
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please upload a PDF file.');
      return;
    }

    setUploadedFile(file);

    try {
      // Extract text from PDF
      const extractedText = await extractTextFromPDF(file);
      
      if (!extractedText || extractedText.trim().length === 0) {
        alert('No text found in the PDF. The PDF might be image-based or empty.');
        return;
      }

      // Auto-detect language
      const detectedLanguage = await detectLanguage(extractedText);
      
      // Set source language to detected language
      setSourceLang(detectedLanguage);
      setDetectedLang(detectedLanguage);
      
      // Auto-set target language to opposite (English -> Kannada, Kannada -> English)
      if (detectedLanguage === 'en') {
        setTargetLang('kn');
      } else if (detectedLanguage === 'kn') {
        setTargetLang('en');
      } else {
        // If neither English nor Kannada, default to Kannada as target
        setTargetLang('kn');
      }

      // Set extracted text as input
      setInputText(extractedText);
      
      // Automatically translate after a short delay to ensure state is updated
      setTimeout(async () => {
        // Trigger automatic translation
        if (extractedText.trim()) {
          await handleTranslateWithText(extractedText, detectedLanguage);
        }
      }, 300);
    } catch (error) {
      console.error('Error processing PDF:', error);
      alert(error.message || 'Failed to process PDF. Please try again.');
      setUploadedFile(null);
    }
  };

  const handleTranslateWithText = async (textToTranslate, detectedLanguageOverride = null) => {
    if (!textToTranslate || !textToTranslate.trim()) return;
    setIsTranslating(true);

    try {
      let detectedLanguage = detectedLanguageOverride || sourceLang;
      if (detectedLanguage === 'auto' || !detectedLanguageOverride) {
        if (sourceLang === 'auto' && !detectedLanguageOverride) {
          detectedLanguage = await detectLanguage(textToTranslate);
          setDetectedLang(detectedLanguage);
        } else if (detectedLanguageOverride) {
          detectedLanguage = detectedLanguageOverride;
        }
      }

      const modePrompts = {
        simple: textToTranslate,
        context: `Translate with cultural context and nuances: ${textToTranslate}`,
        technical: `Translate with technical accuracy: ${textToTranslate}`,
        formal: `Translate in formal professional tone: ${textToTranslate}`,
      };

      const enhancedPrompt = modePrompts[translationMode];
      const targetLangName = languages.find(l => l.code === targetLang)?.name || 'target language';

      // Call our backend proxy server instead of Anthropic API directly
      // This avoids CORS issues and keeps API key secure on the server
      const proxyUrl = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001';
      
      const response = await fetch(`${proxyUrl}/api/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: enhancedPrompt, // Enhanced prompt for Anthropic
          originalText: textToTranslate, // Original text for free translation service
          targetLang: targetLangName,
          mode: translationMode,
          sourceLang: detectedLanguage || sourceLang,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.error || `Server error: ${response.status}. Make sure the proxy server is running on port 3001.`;
        throw new Error(errorMessage);
      }

      const data = await response.json();
      const translation = data.translation || 'Translation failed.';
      
      // Show provider info if using fallback
      if (data.provider === 'mymemory' && data.note) {
        console.log('ℹ️', data.note);
      }
      
      setOutputText(translation);
    } catch (error) {
      console.error('Translation error:', error);
      
      // Provide user-friendly error messages
      let userMessage = error.message;
      
      if (error.message.includes('Credit') || error.message.includes('credit') || error.message.includes('billing')) {
        userMessage = '⚠️ API Credits Insufficient\n\nYour Anthropic account needs credits to use the API.\n\nPlease visit: https://console.anthropic.com/settings/billing\n\nAlternatively, you can:\n• Add credits to your account\n• Upgrade to a paid plan\n• Check if you have free tier credits available';
      } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        userMessage = '❌ Connection Error\n\nCould not connect to the translation server.\n\nPlease make sure:\n• The proxy server is running (npm run dev:server)\n• Both servers are running (npm run dev:all)\n• Check http://localhost:3001/health';
      } else if (error.message.includes('Authentication') || error.message.includes('API key')) {
        userMessage = '🔑 API Key Error\n\nThere is an issue with your API key.\n\nPlease check:\n• Your .env file has VITE_ANTHROPIC_API_KEY set\n• The API key is correct\n• Restart the proxy server after updating .env';
      }
      
      setOutputText(userMessage);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    await handleTranslateWithText(inputText);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = (text, lang) => {
    if (isSpeaking) {
      synthRef.current.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    let voiceToUse = selectedVoice;

    if (!voiceToUse) {
      const priorityOrder = [
        "Google ಕನ್ನಡ",
        "Google Indian Kannada",
        "kn-IN",
        "Kannada",
        "hi-IN",
        "en-IN"
      ];
      for (const key of priorityOrder) {
        const v = voices.find(voice =>
          voice.name.includes(key) || voice.lang === key || voice.lang.startsWith(key)
        );
        if (v) {
          voiceToUse = v;
          break;
        }
      }
    }

    if (voiceToUse) {
      utterance.voice = voiceToUse;
      utterance.lang = voiceToUse.lang;
    } else {
      utterance.lang = "kn-IN";
    }

    utterance.rate = 0.82;
    utterance.pitch = 1.05;
    utterance.volume = 1.0;
    utterance.onend = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
    setIsSpeaking(true);
  };

  const handleRecord = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const handleSwapLanguages = () => {
    if (sourceLang !== 'auto') {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
      setInputText(outputText);
      setOutputText(inputText);
    }
  };

  const filteredSourceLangs = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchSource.toLowerCase())
  );

  const filteredTargetLangs = languages.filter(lang =>
    lang.code !== 'auto' && lang.name.toLowerCase().includes(searchTarget.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            <span className="text-orange-600">ಕನ್ನಡ</span> Multi-Translation Platform
          </h1>
          <p className="text-gray-600 text-lg">Advanced AI-Powered Translation with Voice Support</p>
        </div>

        {/* Translation Modes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {modes.map(mode => (
            <button
              key={mode.id}
              onClick={() => setTranslationMode(mode.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                translationMode === mode.id
                  ? 'border-orange-500 bg-orange-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-orange-300'
              }`}
            >
              <div className="font-semibold text-sm mb-1">{mode.name}</div>
              <div className="text-xs text-gray-500">{mode.desc}</div>
            </button>
          ))}
        </div>

        {/* Voice Selector */}
        <div className="mb-4 flex justify-center">
          <div className="relative language-dropdown">
            <button
              onClick={() => setShowVoiceSelector(!showVoiceSelector)}
              className="flex items-center gap-2 bg-white border-2 border-orange-300 rounded-xl px-4 py-2 hover:bg-orange-50"
            >
              🎤 {selectedVoice ? selectedVoice.name : 'Auto Voice Selection'}
              <ChevronDown className="w-4 h-4" />
            </button>
            {showVoiceSelector && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white border-2 border-orange-300 rounded-xl shadow-2xl max-w-md w-64 p-3 language-dropdown z-50">
                <h3 className="text-orange-600 font-semibold mb-2">Select Voice</h3>
                <div className="max-h-60 overflow-y-auto">
                  {voices.map(v => (
                    <button
                      key={v.name}
                      onClick={() => { setSelectedVoice(v); setShowVoiceSelector(false); }}
                      className={`w-full text-left p-2 rounded-lg hover:bg-orange-50 ${
                        selectedVoice?.name === v.name ? 'bg-orange-100 font-semibold' : ''
                      }`}
                    >
                      {v.name} <span className="text-gray-500 text-sm">({v.lang})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Language Selection and Swap */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="relative language-dropdown">
            <button
              onClick={() => setShowSourceDropdown(!showSourceDropdown)}
              className="flex items-center gap-2 bg-white border-2 border-orange-300 rounded-xl px-4 py-3 min-w-[180px] justify-between hover:bg-orange-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span>{languages.find(l => l.code === sourceLang)?.flag}</span>
                <span className="font-medium">{languages.find(l => l.code === sourceLang)?.name}</span>
              </div>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showSourceDropdown && (
              <div className="absolute top-full left-0 mt-2 bg-white border-2 border-orange-300 rounded-xl shadow-2xl z-50 max-h-80 w-64 overflow-hidden language-dropdown">
                <div className="p-2 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search language..."
                      value={searchSource}
                      onChange={(e) => setSearchSource(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {filteredSourceLangs.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSourceLang(lang.code);
                        setShowSourceDropdown(false);
                        setSearchSource('');
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-orange-50 flex items-center gap-2 transition-colors"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleSwapLanguages}
            className="p-3 bg-white border-2 border-orange-300 rounded-full hover:bg-orange-50 transition-colors"
            title="Swap languages"
          >
            <RotateCcw className="w-5 h-5 text-orange-600" />
          </button>

          <div className="relative language-dropdown">
            <button
              onClick={() => setShowTargetDropdown(!showTargetDropdown)}
              className="flex items-center gap-2 bg-white border-2 border-orange-300 rounded-xl px-4 py-3 min-w-[180px] justify-between hover:bg-orange-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span>{languages.find(l => l.code === targetLang)?.flag}</span>
                <span className="font-medium">{languages.find(l => l.code === targetLang)?.name}</span>
              </div>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showTargetDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white border-2 border-orange-300 rounded-xl shadow-2xl z-50 max-h-80 w-64 overflow-hidden language-dropdown">
                <div className="p-2 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search language..."
                      value={searchTarget}
                      onChange={(e) => setSearchTarget(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {filteredTargetLangs.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setTargetLang(lang.code);
                        setShowTargetDropdown(false);
                        setSearchTarget('');
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-orange-50 flex items-center gap-2 transition-colors"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Translation Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Input Card */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-700">
                {sourceLang === 'auto' && detectedLang ? `Detected: ${languages.find(l => l.code === detectedLang)?.name}` : 'Source Text'}
              </h2>
              <div className="flex gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".pdf,application/pdf"
                  className="hidden"
                  id="pdf-upload"
                />
                <label
                  htmlFor="pdf-upload"
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isExtracting
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                  }`}
                  title="Upload PDF document"
                >
                  {isExtracting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-600"></div>
                  ) : (
                    <Upload className="w-5 h-5" />
                  )}
                </label>
                <button
                  onClick={handleRecord}
                  className={`p-2 rounded-lg transition-colors ${
                    isRecording
                      ? 'bg-red-100 text-red-600 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  title="Voice input"
                >
                  {isRecording ? <Square className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
              </div>
            </div>
            {uploadedFile && (
              <div className="mb-3 flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-2 rounded-lg">
                <FileText className="w-4 h-4" />
                <span className="flex-1 truncate">{uploadedFile.name}</span>
                <button
                  onClick={() => {
                    setUploadedFile(null);
                    setInputText('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="text-red-600 hover:text-red-800"
                  title="Remove file"
                >
                  ×
                </button>
              </div>
            )}
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to translate..."
              className="w-full h-64 p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 resize-none text-gray-800 text-lg"
            />
            <div className="mt-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">{inputText.length} characters</span>
              <button
                onClick={() => setInputText('')}
                className="text-sm text-gray-500 hover:text-orange-600 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-700">Translated Text</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSpeak(outputText, targetLang)}
                  className={`p-2 rounded-lg transition-colors ${
                    isSpeaking
                      ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  title="Listen to translation"
                  disabled={!outputText}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                  title="Copy translation"
                  disabled={!outputText}
                >
                  {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <div className="w-full h-64 p-4 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-800 text-lg overflow-y-auto">
              {isTranslating ? (
                <div className="flex items-center justify-center h-full">
                  <div className="flex flex-col items-center gap-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                    <span className="text-gray-600">Translating...</span>
                  </div>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{outputText || 'Translation will appear here...'}</div>
              )}
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">{outputText.length} characters</span>
            </div>
          </div>
        </div>

        {/* Translate Button */}
        <div className="flex justify-center">
          <button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isTranslating}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-lg"
          >
            <Globe className="w-5 h-5" />
            {isTranslating ? 'Translating...' : 'Translate'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KannadaTranslator;
