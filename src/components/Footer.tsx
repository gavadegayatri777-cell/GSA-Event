import { Dispatch, SetStateAction } from 'react';
import { CalendarRange, Mail, Phone, MapPin, Youtube, Github, Globe } from 'lucide-react';
import { AppState } from '../types';

interface FooterProps {
  setAppState: Dispatch<SetStateAction<AppState>>;
}

export default function Footer({ setAppState }: FooterProps) {
  const navigateTo = (view: AppState['currentView']) => {
    setAppState(prev => ({
      ...prev,
      currentView: view,
      selectedEventId: null
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Info & Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded bg-google-blue text-white shadow-sm">
                <CalendarRange className="w-4.5 h-4.5" />
              </div>
              <span className="font-sans font-semibold text-base tracking-tight text-gray-900">
                Google <span className="text-google-blue">Campus Events</span>
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Empowering student developer networks through cloud bootcamps, machine learning, web engineering, and leadership initiatives.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="https://developers.google.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-google-blue hover:border-google-blue/30 transition-all shadow-xs">
                <Globe className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 hover:border-gray-400 transition-all shadow-xs">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-google-red hover:border-google-red/30 transition-all shadow-xs">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigateTo('home')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('events')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Explore Events
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  About GSA Program
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-4">Secure Hubs</h3>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigateTo('login')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Student Sign-in
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('register')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Event Registration
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('admin-login')} className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Ambassador Dashboard
                </button>
              </li>
              <li>
                <a href="https://developers.google.com/community/gdsc" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-google-blue transition-colors text-left">
                  Google Developer Student Clubs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-4">Contact Organizers</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-google-red shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">Google Developer Space, central Tech Campus, Block 5, Bangalore</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-google-blue shrink-0" />
                <span className="text-sm text-gray-600">gsa-support@google.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-google-green shrink-0" />
                <span className="text-sm text-gray-600">+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>
            © 2026 Google Student Ambassador Network. Built for MCA Final Year Academic Presentation.
          </p>
          <p className="mt-2 md:mt-0 flex items-center space-x-4">
            <span className="hover:text-gray-900 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gray-900 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="text-gray-400">Disclaimer: This is a student-led academic showcase project.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
