import { useState, useEffect } from 'react';
import { Target, CheckCircle, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

const Practice = () => {
  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/practice');
      if (response.ok) {
        const data = await response.json();
        setExercises(data);
      } else {
        setExercises(defaultExercises);
      }
    } catch (error) {
      console.error('Error fetching exercises:', error);
      setExercises(defaultExercises);
    }
  };

  const defaultExercises = [
    {
      _id: '1',
      type: 'translation',
      question: 'Translate to Kannada: Hello',
      options: ['ನಮಸ್ಕಾರ', 'ಧನ್ಯವಾದ', 'ಕ್ಷಮಿಸಿ', 'ಬೆಳಿಗ್ಗೆ'],
      correctAnswer: 'ನಮಸ್ಕಾರ',
      explanation: 'ನಮಸ್ಕಾರ is the standard greeting in Kannada',
    },
    {
      _id: '2',
      type: 'translation',
      question: 'Translate to English: ಮನೆ',
      options: ['House', 'School', 'Car', 'Book'],
      correctAnswer: 'House',
      explanation: 'ಮನೆ means house or home in Kannada',
    },
    {
      _id: '3',
      type: 'multiple-choice',
      question: 'What is the Kannada word for "Thank you"?',
      options: ['ನಮಸ್ಕಾರ', 'ಧನ್ಯವಾದ', 'ಕ್ಷಮಿಸಿ', 'ಬನ್ನಿ'],
      correctAnswer: 'ಧನ್ಯವಾದ',
      explanation: 'ಧನ್ಯವಾದ is used to express gratitude',
    },
    {
      _id: '4',
      type: 'fill-blank',
      question: 'Complete the sentence: ನಾನು ___ ಓದುತ್ತೇನೆ (I read a book)',
      options: ['ಪುಸ್ತಕ', 'ಮನೆ', 'ನೀರು', 'ಹುಡುಗ'],
      correctAnswer: 'ಪುಸ್ತಕ',
      explanation: 'ಪುಸ್ತಕ means book in Kannada',
    },
    {
      _id: '5',
      type: 'translation',
      question: 'Translate to Kannada: Water',
      options: ['ನೀರು', 'ಊಟ', 'ಹಸಿರು', 'ನೀಲಿ'],
      correctAnswer: 'ನೀರು',
      explanation: 'ನೀರು is the Kannada word for water',
    },
    {
      _id: '6',
      type: 'multiple-choice',
      question: 'What does "ವಿದ್ಯಾಲಯ" mean?',
      options: ['School', 'House', 'Market', 'Park'],
      correctAnswer: 'School',
      explanation: 'ವಿದ್ಯಾಲಯ means school in Kannada',
    },
  ];

  const handleAnswer = (answer) => {
    setUserAnswer(answer);
    if (answer === selectedExercise.correctAnswer) {
      setResult({ correct: true, message: 'Correct!' });
      setScore(score + 1);
    } else {
      setResult({
        correct: false,
        message: `Incorrect. The correct answer is: ${selectedExercise.correctAnswer}`,
      });
    }
  };

  const handleNext = () => {
    const currentIndex = exercises.findIndex((e) => e._id === selectedExercise._id);
    const nextIndex = (currentIndex + 1) % exercises.length;
    setSelectedExercise(exercises[nextIndex]);
    setUserAnswer('');
    setResult(null);
  };

  const handleReset = () => {
    setSelectedExercise(exercises[0]);
    setUserAnswer('');
    setResult(null);
    setScore(0);
  };

  useEffect(() => {
    if (exercises.length > 0 && !selectedExercise) {
      setSelectedExercise(exercises[0]);
    }
  }, [exercises, selectedExercise]);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Practice <span className="text-orange-600">Exercises</span>
          </h1>
          <p className="text-xl text-gray-600">
            Test your Kannada knowledge with interactive exercises
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Score</p>
              <p className="text-3xl font-bold text-orange-600">{score}</p>
            </div>
            <div>
              <p className="text-gray-600">Progress</p>
              <p className="text-3xl font-bold text-gray-800">
                {exercises.findIndex((e) => e._id === selectedExercise?._id) + 1} / {exercises.length}
              </p>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Exercise Card */}
        {selectedExercise && (
          <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-8">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-6 h-6 text-orange-600" />
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold">
                  {selectedExercise.type}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedExercise.question}</h2>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {selectedExercise.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !result && handleAnswer(option)}
                  disabled={!!result}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    result
                      ? option === selectedExercise.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : option === userAnswer && !result?.correct
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-200 bg-gray-50'
                      : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'
                  } ${result ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-gray-800">{option}</span>
                    {result && option === selectedExercise.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {result && option === userAnswer && !result?.correct && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Result */}
            {result && (
              <div
                className={`p-4 rounded-lg mb-6 ${
                  result.correct ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {result.correct ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <p className={`font-semibold ${result.correct ? 'text-green-700' : 'text-red-700'}`}>
                    {result.message}
                  </p>
                </div>
                <p className="text-gray-600 mt-2">{selectedExercise.explanation}</p>
              </div>
            )}

            {/* Next Button */}
            {result && (
              <button
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-red-600 transition-all"
              >
                Next Exercise <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;

