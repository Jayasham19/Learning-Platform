import { useState, useEffect } from 'react';
import { Search, Volume2, BookOpen, Star } from 'lucide-react';

const Vocabulary = () => {
  const [vocabulary, setVocabulary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchVocabulary();
  }, []);

  const fetchVocabulary = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/vocabulary');
      if (response.ok) {
        const data = await response.json();
        setVocabulary(data);
      } else {
        setVocabulary(defaultVocabulary);
      }
    } catch (error) {
      console.error('Error fetching vocabulary:', error);
      setVocabulary(defaultVocabulary);
    } finally {
      setLoading(false);
    }
  };

  const defaultVocabulary = [
    {
      _id: '1',
      kannada: 'ನಮಸ್ಕಾರ',
      english: 'Hello / Greetings',
      pronunciation: 'namaskara',
      category: 'Greetings',
      example: 'ನಮಸ್ಕಾರ, ನೀವು ಹೇಗಿದ್ದೀರಿ?',
      exampleEnglish: 'Hello, how are you?',
    },
    {
      _id: '2',
      kannada: 'ಧನ್ಯವಾದ',
      english: 'Thank you',
      pronunciation: 'dhanyavada',
      category: 'Greetings',
      example: 'ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದ',
      exampleEnglish: 'Thank you for your help',
    },
    {
      _id: '3',
      kannada: 'ಕ್ಷಮಿಸಿ',
      english: 'Sorry / Excuse me',
      pronunciation: 'kshamisi',
      category: 'Greetings',
      example: 'ಕ್ಷಮಿಸಿ, ನಾನು ತಡಮಾಡಿದ್ದೇನೆ',
      exampleEnglish: 'Sorry, I am late',
    },
    {
      _id: '4',
      kannada: 'ಮನೆ',
      english: 'House / Home',
      pronunciation: 'mane',
      category: 'Home',
      example: 'ನಮ್ಮ ಮನೆ ಬಹಳ ಸುಂದರವಾಗಿದೆ',
      exampleEnglish: 'Our house is very beautiful',
    },
    {
      _id: '5',
      kannada: 'ಹುಡುಗ',
      english: 'Boy',
      pronunciation: 'huduga',
      category: 'People',
      example: 'ಅವನು ಒಂದು ಚಿಕ್ಕ ಹುಡುಗ',
      exampleEnglish: 'He is a small boy',
    },
    {
      _id: '6',
      kannada: 'ಹುಡುಗಿ',
      english: 'Girl',
      pronunciation: 'hudugi',
      category: 'People',
      example: 'ಅವಳು ಒಂದು ಚಿಕ್ಕ ಹುಡುಗಿ',
      exampleEnglish: 'She is a small girl',
    },
    {
      _id: '7',
      kannada: 'ನೀರು',
      english: 'Water',
      pronunciation: 'neeru',
      category: 'Food & Drink',
      example: 'ನನಗೆ ನೀರು ಬೇಕು',
      exampleEnglish: 'I need water',
    },
    {
      _id: '8',
      kannada: 'ಊಟ',
      english: 'Food / Meal',
      pronunciation: 'oota',
      category: 'Food & Drink',
      example: 'ಊಟ ಸಿದ್ಧವಾಗಿದೆ',
      exampleEnglish: 'Food is ready',
    },
    {
      _id: '9',
      kannada: 'ಪುಸ್ತಕ',
      english: 'Book',
      pronunciation: 'pustaka',
      category: 'Objects',
      example: 'ನಾನು ಪುಸ್ತಕ ಓದುತ್ತೇನೆ',
      exampleEnglish: 'I read a book',
    },
    {
      _id: '10',
      kannada: 'ವಿದ್ಯಾಲಯ',
      english: 'School',
      pronunciation: 'vidyalaya',
      category: 'Places',
      example: 'ನಾನು ವಿದ್ಯಾಲಯಕ್ಕೆ ಹೋಗುತ್ತೇನೆ',
      exampleEnglish: 'I go to school',
    },
    {
      _id: '11',
      kannada: 'ಹಸಿರು',
      english: 'Green',
      pronunciation: 'hasiru',
      category: 'Colors',
      example: 'ಈ ಹುಲ್ಲು ಹಸಿರು',
      exampleEnglish: 'This grass is green',
    },
    {
      _id: '12',
      kannada: 'ನೀಲಿ',
      english: 'Blue',
      pronunciation: 'neeli',
      category: 'Colors',
      example: 'ಆಕಾಶ ನೀಲಿ',
      exampleEnglish: 'The sky is blue',
    },
  ];

  const categories = ['all', ...new Set(vocabulary.map((word) => word.category))];

  const filteredVocabulary = vocabulary.filter((word) => {
    const matchesSearch =
      word.kannada.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.pronunciation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || word.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSpeak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'kn-IN';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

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
            Kannada <span className="text-orange-600">Vocabulary</span>
          </h1>
          <p className="text-xl text-gray-600">
            Build your vocabulary with essential Kannada words and phrases
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search vocabulary..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Vocabulary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVocabulary.map((word, index) => (
            <div
              key={word._id || index}
              className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-6 hover:shadow-2xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{word.kannada}</h3>
                  <p className="text-gray-600 mb-2">{word.english}</p>
                  <p className="text-sm text-gray-500 italic">({word.pronunciation})</p>
                </div>
                <button
                  onClick={() => handleSpeak(word.kannada)}
                  className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition-colors"
                  title="Listen pronunciation"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">
                  {word.category}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-700 mb-1">
                  <strong>Example:</strong>
                </p>
                <p className="text-gray-800 mb-1">{word.example}</p>
                <p className="text-sm text-gray-600 italic">{word.exampleEnglish}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredVocabulary.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">No vocabulary found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vocabulary;

