const QuoteCard = () => {
  return (
    <div className="bg-white rounded-2xl border-2 border-orange-500 p-8 shadow-xl">
      <div className="relative">
        <div className="text-8xl font-serif text-gray-200 absolute -top-4 -left-2">"</div>
        <div className="relative z-10 pt-6">
          <p className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4 leading-relaxed">
            ಕಲಿಯುವುದು ಜೀವನದ ಆರಂಭ ಮಾತ್ರವಲ್ಲ, ಅದು ಜೀವನ ಸ್ವತಃ
          </p>
          <p className="text-lg text-gray-600 mb-4 italic">
            "Learning is not just the beginning of life, it is life itself"
          </p>
          <div className="h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;

