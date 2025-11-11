import { Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-orange-500 text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 8971480534</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>karthik@gmail.com.com</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="facebook.com" className="hover:text-orange-200 transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="twitter.com" className="hover:text-orange-200 transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="instagram.com" className="hover:text-orange-200 transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="youtube.com" className="hover:text-orange-200 transition-colors" aria-label="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

