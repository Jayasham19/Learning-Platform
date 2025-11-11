import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight, Volume2, Copy, Check } from 'lucide-react';

const TranslationCard = () => {
  const [inputText, setInputText] = useState('Hello, how are you?');
  const [outputText, setOutputText] = useState('ನಮಸ್ಕಾರ, ನೀವು ಹೇಗಿದ್ದೀರಿ?');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-100 p-6 hover:shadow-2xl transition-all">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
          <Globe className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Translation</h3>
          <p className="text-sm text-gray-600">Translate between languages</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">English</span>
          </div>
          <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 min-h-[80px] flex items-center">
            <p className="text-gray-800 text-sm">{inputText}</p>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-orange-500" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Kannada</span>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              title="Copy translation"
            >
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 min-h-[80px] flex items-center">
            <p className="text-gray-800 text-sm">{outputText}</p>
          </div>
        </div>
      </div>

      <Link
        to="/translation"
        className="block w-full mt-4 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2"
      >
        Try Translation <Globe className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default TranslationCard;

