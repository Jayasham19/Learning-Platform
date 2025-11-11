import { useState } from 'react';
import { X, Play, Volume2, CheckCircle, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';

const LessonView = ({ lesson, onClose, onComplete }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  // Sample lesson content structure
  const lessonContent = {
    sections: [
      {
        type: 'introduction',
        title: 'Introduction',
        content: `Welcome to ${lesson.title}! In this lesson, you will learn:`,
        items: lesson.topics || [],
      },
      {
        type: 'vocabulary',
        title: 'Key Vocabulary',
        content: getVocabularyForLesson(lesson.title),
      },
      {
        type: 'practice',
        title: 'Practice Exercise',
        content: getPracticeForLesson(lesson.title),
      },
      {
        type: 'quiz',
        title: 'Quick Quiz',
        content: getQuizForLesson(lesson.title),
      },
    ],
  };

  const handleNext = () => {
    if (currentSection < lessonContent.sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setShowAnswer(false);
      setUserAnswer('');
    } else {
      // Lesson completed
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      setShowAnswer(false);
      setUserAnswer('');
    }
  };

  const handleComplete = () => {
    if (onComplete) {
      onComplete(lesson._id || lesson.title);
    }
    onClose();
  };

  const handlePlayAudio = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'kn-IN';
      utterance.rate = 0.8;
      setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      speechSynthesis.speak(utterance);
    }
  };

  const renderSection = () => {
    const section = lessonContent.sections[currentSection];

    switch (section.type) {
      case 'introduction':
        return (
          <div className="space-y-4">
            <p className="text-lg text-gray-700 leading-relaxed">{section.content}</p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'vocabulary':
        return (
          <div className="space-y-4">
            <p className="text-lg text-gray-700 mb-4">{section.content.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.content.words.map((word, idx) => (
                <div
                  key={idx}
                  className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-800 mb-1">{word.kannada}</h4>
                      <p className="text-gray-600 font-medium">{word.english}</p>
                    </div>
                    <button
                      onClick={() => handlePlayAudio(word.kannada)}
                      className="p-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                      aria-label="Play pronunciation"
                    >
                      {isPlaying ? (
                        <Volume2 className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 italic">{word.pronunciation}</p>
                  {word.example && (
                    <p className="text-sm text-gray-600 mt-2">
                      <span className="font-semibold">Example:</span> {word.example}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'practice':
        return (
          <div className="space-y-4">
            <p className="text-lg text-gray-700 mb-4">{section.content.question}</p>
            <div className="bg-gray-50 rounded-xl p-6">
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 resize-none"
              />
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {showAnswer ? 'Hide Answer' : 'Show Answer'}
                </button>
                {showAnswer && (
                  <div className="flex-1 bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <p className="text-gray-700">
                      <span className="font-semibold">Answer:</span> {section.content.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="space-y-4">
            <p className="text-lg text-gray-700 mb-4">{section.content.question}</p>
            <div className="space-y-3">
              {section.content.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setUserAnswer(option);
                    setShowAnswer(true);
                  }}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    userAnswer === option
                      ? showAnswer && option === section.content.correct
                        ? 'bg-green-100 border-green-500'
                        : showAnswer && option !== section.content.correct
                        ? 'bg-red-100 border-red-500'
                        : 'bg-orange-50 border-orange-500'
                      : 'bg-white border-gray-300 hover:border-orange-400'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                  {showAnswer && userAnswer === option && (
                    <span className="ml-2">
                      {option === section.content.correct ? (
                        <CheckCircle className="w-5 h-5 text-green-600 inline" />
                      ) : (
                        <X className="w-5 h-5 text-red-600 inline" />
                      )}
                    </span>
                  )}
                </button>
              ))}
            </div>
            {showAnswer && (
              <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <p className="text-gray-700">
                  <span className="font-semibold">Explanation:</span> {section.content.explanation}
                </p>
              </div>
            )}
          </div>
        );

      default:
        return <p className="text-gray-700">{section.content}</p>;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl font-bold">{lesson.title}</h2>
              <p className="text-white/90 text-sm">{lesson.description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 px-6 py-2">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>
              Section {currentSection + 1} of {lessonContent.sections.length}
            </span>
            <span>{Math.round(((currentSection + 1) / lessonContent.sections.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentSection + 1) / lessonContent.sections.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {lessonContent.sections[currentSection].title}
            </h3>
          </div>
          {renderSection()}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentSection === 0}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
          <div className="flex gap-2">
            {lessonContent.sections.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full ${
                  idx === currentSection
                    ? 'bg-orange-500'
                    : idx < currentSection
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2"
          >
            {currentSection === lessonContent.sections.length - 1 ? 'Complete Lesson' : 'Next'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper functions to generate lesson content
function getVocabularyForLesson(title) {
  const vocabularies = {
    'Introduction to Kannada': {
      description: 'Learn the basic Kannada alphabets and sounds:',
      words: [
        { kannada: 'ಅ', english: 'A', pronunciation: 'a', example: 'ಅಮ್ಮ (amma) - Mother' },
        { kannada: 'ಆ', english: 'AA', pronunciation: 'aa', example: 'ಆಕಾಶ (aakasha) - Sky' },
        { kannada: 'ಇ', english: 'I', pronunciation: 'i', example: 'ಇಲಿ (ili) - Mouse' },
        { kannada: 'ಈ', english: 'II', pronunciation: 'ee', example: 'ಈರುಳ್ಳಿ (eerulli) - Onion' },
      ],
    },
    'Common Greetings': {
      description: 'Essential greetings in Kannada:',
      words: [
        { kannada: 'ನಮಸ್ಕಾರ', english: 'Hello / Greetings', pronunciation: 'namaskara' },
        { kannada: 'ಧನ್ಯವಾದ', english: 'Thank you', pronunciation: 'dhanyavada' },
        { kannada: 'ಕ್ಷಮಿಸಿ', english: 'Sorry / Excuse me', pronunciation: 'kshamisi' },
        { kannada: 'ಹೇಗಿದ್ದೀರಿ', english: 'How are you?', pronunciation: 'hegiddiri' },
      ],
    },
  };

  return vocabularies[title] || {
    description: 'Key vocabulary for this lesson:',
    words: [
      { kannada: 'ಮನೆ', english: 'House', pronunciation: 'mane' },
      { kannada: 'ನೀರು', english: 'Water', pronunciation: 'neeru' },
    ],
  };
}

function getPracticeForLesson(title) {
  const practices = {
    'Introduction to Kannada': {
      question: 'Write the Kannada alphabet for the sound "a":',
      answer: 'ಅ',
    },
    'Common Greetings': {
      question: 'How would you greet someone in Kannada?',
      answer: 'ನಮಸ್ಕಾರ (Namaskara)',
    },
  };

  return practices[title] || {
    question: 'Practice what you learned:',
    answer: 'Your answer here',
  };
}

function getQuizForLesson(title) {
  const quizzes = {
    'Introduction to Kannada': {
      question: 'What is the first vowel in Kannada alphabet?',
      options: ['ಅ', 'ಆ', 'ಇ', 'ಈ'],
      correct: 'ಅ',
      explanation: 'ಅ (a) is the first vowel in the Kannada alphabet system.',
    },
    'Common Greetings': {
      question: 'What does "ನಮಸ್ಕಾರ" mean?',
      options: ['Thank you', 'Hello', 'Sorry', 'Goodbye'],
      correct: 'Hello',
      explanation: 'ನಮಸ್ಕಾರ (Namaskara) is the standard greeting in Kannada, meaning Hello or Greetings.',
    },
  };

  return quizzes[title] || {
    question: 'Test your knowledge:',
    options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
    correct: 'Option 1',
    explanation: 'This is the correct answer.',
  };
}

export default LessonView;

