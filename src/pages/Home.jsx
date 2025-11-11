import { Link } from 'react-router-dom';
import { Sparkles, Languages, FileText, Settings, BookOpen, Brain, Trophy } from 'lucide-react';
import QuoteCard from '../components/QuoteCard';
import HeritagePlaces from '../components/HeritagePlaces';

const Home = () => {
  const features = [
    {
      title: 'Language Learning',
      description: 'Interactive lessons to learn Kannada from basics to advanced with structured curriculum',
      icon: Languages,
      link: '/learn',
      gradient: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      title: 'Text Translation',
      description: 'Translate between Kannada and multiple languages instantly and accurately',
      icon: FileText,
      link: '/translation',
      gradient: 'bg-gradient-to-br from-red-500 to-pink-500',
    },
    {
      title: 'Multiple Translation Modes',
      description: 'Choose from formal, casual, or literary translation styles',
      icon: Settings,
      link: '/translation',
      gradient: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      title: 'Document Translation',
      description: 'Upload and translate entire documents while preserving formatting',
      icon: BookOpen,
      link: '/translation',
      gradient: 'bg-gradient-to-br from-red-500 to-pink-500',
    },
    {
      title: 'Grammar Assistant',
      description: 'Learn proper Kannada grammar with AI-powered suggestions and corrections',
      icon: Brain,
      link: '/grammar',
      gradient: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      title: 'Quiz Challenge',
      description: 'Test your Kannada knowledge with fun quizzes and earn achievements',
      icon: Trophy,
      link: '/practice',
      gradient: 'bg-gradient-to-br from-red-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4">

{/* Background Image - Higher Opacity & Correct Sizing */}
<div 
  className="absolute inset-0 bg-contain bg-no-repeat bg-center opacity-40"
  style={{
    backgroundImage: "url('https://i.pinimg.com/736x/df/2f/97/df2f9737c710e591a5330855cb47231b.jpg')",
  }}
></div>

{/* Gradient Overlay - Lighter */}
<div className="absolute inset-0 bg-gradient-to-br from-orange-500/40 via-red-500/40 to-orange-600/40"></div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="text-yellow-300 font-semibold text-sm tracking-wider">WELCOME TO KANNADA SHALE</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Embrace the Rich Heritage of{' '}
                <span className="text-orange-400">ಕನ್ನಡ</span> Language
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                Discover the beauty of one of India's oldest and most classical languages. From ancient scripts to modern literature, embark on a journey through Karnataka's linguistic legacy.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link
                  to="/learn"
                  className="px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:scale-105"
                >
                  Start Learning
                </Link>
                <Link
                  to="/learn"
                  className="px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:scale-105"
                >
                  Explore Heritage
                </Link>
              </div>
            </div>

            {/* Right Content - Quote Card */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                <QuoteCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all hover:-translate-y-2 relative"
                >
                  {/* Decorative dots */}
                  <div className="absolute top-4 right-4 flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  </div>
                  
                  <div className={`w-16 h-16 ${feature.gradient} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Heritage Places Carousel */}
      <HeritagePlaces />
    </div>
  );
};

export default Home;

