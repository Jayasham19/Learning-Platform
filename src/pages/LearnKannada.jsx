import { useState, useEffect } from 'react';
import { Play, BookOpen, Clock, CheckCircle, Lock, ArrowRight } from 'lucide-react';
import LessonView from '../components/LessonView';

const LearnKannada = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    // Fetch lessons from API
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/lessons');
      if (response.ok) {
        const data = await response.json();
        // Load completion and unlock status from localStorage
        const lessonsWithStatus = data.map((lesson, index) => {
          const savedStatus = localStorage.getItem(`lesson_${lesson._id}_completed`);
          const savedUnlock = localStorage.getItem(`lesson_${lesson._id}_unlocked`);
          return {
            ...lesson,
            completed: savedStatus === 'true' || lesson.completed || false,
            unlocked: savedUnlock === 'true' || lesson.unlocked || index === 0, // First lesson always unlocked
          };
        });
        setLessons(lessonsWithStatus);
      } else {
        // Use default lessons if API fails
        const lessonsWithStatus = defaultLessons.map((lesson, index) => {
          const savedStatus = localStorage.getItem(`lesson_${lesson._id}_completed`);
          const savedUnlock = localStorage.getItem(`lesson_${lesson._id}_unlocked`);
          return {
            ...lesson,
            completed: savedStatus === 'true' || lesson.completed || false,
            unlocked: savedUnlock === 'true' || lesson.unlocked || index === 0,
          };
        });
        setLessons(lessonsWithStatus);
      }
    } catch (error) {
      console.error('Error fetching lessons:', error);
      const lessonsWithStatus = defaultLessons.map((lesson, index) => {
        const savedStatus = localStorage.getItem(`lesson_${lesson._id}_completed`);
        const savedUnlock = localStorage.getItem(`lesson_${lesson._id}_unlocked`);
        return {
          ...lesson,
          completed: savedStatus === 'true' || lesson.completed || false,
          unlocked: savedUnlock === 'true' || lesson.unlocked || index === 0,
        };
      });
      setLessons(lessonsWithStatus);
    } finally {
      setLoading(false);
    }
  };

  const handleStartLesson = (lesson) => {
    if (lesson.unlocked) {
      setSelectedLesson(lesson);
    }
  };

  const handleLessonComplete = (lessonId) => {
    // Find the index of the completed lesson
    const completedIndex = lessons.findIndex(
      lesson => (lesson._id && lesson._id === lessonId) || lesson.title === lessonId
    );

    if (completedIndex === -1) return;

    // Update lesson completion status and unlock next lesson
    const updatedLessons = lessons.map((lesson, index) => {
      // Mark current lesson as completed
      if (index === completedIndex) {
        const updated = { ...lesson, completed: true };
        localStorage.setItem(`lesson_${lesson._id || lesson.title}_completed`, 'true');
        return updated;
      }
      
      // Unlock next lesson if current lesson was just completed
      if (index === completedIndex + 1 && !lesson.unlocked) {
        const updated = { ...lesson, unlocked: true };
        localStorage.setItem(`lesson_${lesson._id || lesson.title}_unlocked`, 'true');
        return updated;
      }
      
      return lesson;
    });
    
    setLessons(updatedLessons);
  };

  const handleCloseLesson = () => {
    setSelectedLesson(null);
  };

  const defaultLessons = [
    {
      _id: '1',
      title: 'Introduction to Kannada',
      description: 'Learn the basics of Kannada language, alphabets, and pronunciation',
      duration: '15 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Alphabets', 'Vowels', 'Consonants', 'Basic Sounds'],
    },
    {
      _id: '2',
      title: 'Common Greetings',
      description: 'Master common greetings and polite expressions in Kannada',
      duration: '20 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Hello', 'Goodbye', 'Thank You', 'Please'],
    },
    {
      _id: '3',
      title: 'Numbers and Counting',
      description: 'Learn to count from 1 to 100 and use numbers in sentences',
      duration: '25 min',
      level: 'Beginner',
      completed: false,
      unlocked: true,
      topics: ['Numbers 1-10', 'Numbers 11-100', 'Ordinal Numbers'],
    },
    {
      _id: '4',
      title: 'Daily Conversations',
      description: 'Essential phrases for everyday conversations',
      duration: '30 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Shopping', 'Restaurant', 'Transportation', 'Directions'],
    },
    {
      _id: '5',
      title: 'Family and Relationships',
      description: 'Learn vocabulary related to family members and relationships',
      duration: '20 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Family Members', 'Relationships', 'Describing People'],
    },
    {
      _id: '6',
      title: 'Time and Dates',
      description: 'Learn to tell time, days of week, months, and dates',
      duration: '25 min',
      level: 'Intermediate',
      completed: false,
      unlocked: false,
      topics: ['Days of Week', 'Months', 'Time Expressions', 'Dates'],
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Learn <span className="text-orange-600">ಕನ್ನಡ</span>
          </h1>
          <p className="text-xl text-gray-600">
            Structured lessons to master Kannada step by step
          </p>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson, index) => (
            <div
              key={lesson._id || index}
              className={`bg-white rounded-2xl shadow-xl border-2 p-6 transition-all hover:shadow-2xl ${
                lesson.unlocked
                  ? 'border-orange-200 hover:border-orange-400 cursor-pointer'
                  : 'border-gray-200 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${
                  lesson.completed
                    ? 'bg-green-500 text-white'
                    : lesson.unlocked
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {lesson.completed ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : lesson.unlocked ? (
                    <BookOpen className="w-6 h-6" />
                  ) : (
                    <Lock className="w-6 h-6" />
                  )}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  lesson.level === 'Beginner'
                    ? 'bg-blue-100 text-blue-600'
                    : lesson.level === 'Intermediate'
                    ? 'bg-yellow-100 text-yellow-600'
                    : 'bg-purple-100 text-purple-600'
                }`}>
                  {lesson.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{lesson.title}</h3>
              <p className="text-gray-600 mb-4">{lesson.description}</p>

              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4 mr-1" />
                <span>{lesson.duration}</span>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Topics:</p>
                <div className="flex flex-wrap gap-2">
                  {lesson.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-orange-50 text-orange-600 rounded-md text-xs"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {lesson.unlocked ? (
                <button
                  onClick={() => handleStartLesson(lesson)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-md hover:shadow-lg"
                >
                  {lesson.completed ? (
                    <>
                      <BookOpen className="w-4 h-4" />
                      Review Lesson
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Start Lesson
                    </>
                  )}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-300 text-gray-500 font-semibold rounded-lg cursor-not-allowed"
                >
                  <Lock className="w-4 h-4" />
                  Locked
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lesson View Modal */}
      {selectedLesson && (
        <LessonView
          lesson={selectedLesson}
          onClose={handleCloseLesson}
          onComplete={handleLessonComplete}
        />
      )}
    </div>
  );
};

export default LearnKannada;

