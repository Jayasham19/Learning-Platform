import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1A364F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - Kannada Shale Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <div className="w-3 h-3 rounded-full bg-blue-400"></div>
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <span className="text-xl font-bold ml-2">ಕನ್ನಡಶಾಲೆ</span>
            </div>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Learn Kannada with passion and expertise. Join thousands of students on their language learning journey.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Our Courses
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/practice" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Success Stories
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Popular Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Courses</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/learn" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Beginner Kannada
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Intermediate Level
                </Link>
              </li>
              <li>
                <Link to="/grammar" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Advanced Grammar
                </Link>
              </li>
              <li>
                <Link to="/vocabulary" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Literature & Poetry
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Business Kannada
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Kannada Street, Bangalore, Karnataka 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+91 8971480534</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">karthik@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ಕನ್ನಡಶಾಲೆ. All rights reserved.</p>
          <div className="text-gray-500 text-center text-[8px] w-2 h-2">
  <b>ShamND</b>
</div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

