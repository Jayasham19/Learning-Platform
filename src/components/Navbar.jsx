import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/learn', label: 'Courses' },
    { path: '/vocabulary', label: 'Learning Resources' },
    { path: '#contact', label: 'Contact' },
  ];

  const isActive = (path) => {
    if (path === '#contact') return false;
    return location.pathname === path;
  };

  return (
    <nav className="bg-teal-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <div className="w-3 h-3 rounded-full bg-blue-400"></div>
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            </div>
            <span className="text-xl font-bold">ಕನ್ನಡಶಾಲೆ</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                  isActive(item.path)
                    ? 'bg-white/20 text-white'
                    : 'hover:bg-white/10 text-white/90'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <Link
              to="/learn"
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-semibold"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-white/20 text-white'
                      : 'hover:bg-white/10 text-white/90'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/learn"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-center font-semibold mt-2"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
        
      </div>
    </nav>
  );
};

export default Navbar;

