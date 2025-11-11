import { useState, useEffect } from 'react';
import { Book, Eye, ChevronRight } from 'lucide-react';

const Grammar = () => {
  const [grammarTopics, setGrammarTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);

  useEffect(() => {
    fetchGrammarTopics();
  }, []);

  const fetchGrammarTopics = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/grammar');
      if (response.ok) {
        const data = await response.json();
        setGrammarTopics(data);
      } else {
        setGrammarTopics(defaultGrammarTopics);
      }
    } catch (error) {
      console.error('Error fetching grammar:', error);
      setGrammarTopics(defaultGrammarTopics);
    } finally {
      setLoading(false);
    }
  };

  const defaultGrammarTopics = [
    {
      _id: '1',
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
      _id: '2',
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
      _id: '3',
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
      _id: '4',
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
      _id: '5',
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
      _id: '6',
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
            Kannada <span className="text-orange-600">Grammar</span>
          </h1>
          <p className="text-xl text-gray-600">
            Master Kannada grammar with detailed explanations and examples
          </p>
        </div>

        {/* Grammar Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grammarTopics.map((topic, index) => (
            <div
              key={topic._id || index}
              className="bg-white rounded-2xl shadow-xl border-2 border-orange-200 p-6 hover:shadow-2xl transition-all cursor-pointer"
              onClick={() => setSelectedTopic(topic)}
            >
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white mb-4">
                <Book className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{topic.title}</h3>
              <p className="text-gray-600 mb-4">{topic.description}</p>

              <div className="flex items-center text-orange-600 font-semibold">
                Learn More <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Topic Details */}
        {selectedTopic && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedTopic(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{selectedTopic.title}</h2>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <p className="text-gray-600 mb-6">{selectedTopic.description}</p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Rules:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  {selectedTopic.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Examples:</h3>
                <div className="space-y-3">
                  {selectedTopic.examples.map((example, idx) => (
                    <div
                      key={idx}
                      className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xl font-semibold text-gray-800 mb-1">
                            {example.kannada}
                          </p>
                          <p className="text-gray-600">{example.english}</p>
                        </div>
                        <span className="px-3 py-1 bg-orange-200 text-orange-700 rounded-full text-sm font-semibold">
                          {example.case}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grammar;

