import React, { useState, Dispatch, SetStateAction } from 'react';
import { Menu, X, BarChart3, User, LogOut, Sparkles, CalendarRange } from 'lucide-react';
import { AppState } from '../types';

interface HeaderProps {
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
}

export default function Header({ appState, setAppState }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (view: AppState['currentView'], eventId: string | null = null) => {
    setAppState(prev => ({
      ...prev,
      currentView: view,
      selectedEventId: eventId
    }));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setAppState(prev => ({
      ...prev,
      currentUser: null,
      currentView: 'home'
    }));
    setMobileMenuOpen(false);
  };

  const navLinks: { label: string; view: AppState['currentView'] }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Events', view: 'events' },
    { label: 'About Program', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            onClick={() => navigateTo('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-google-blue text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              <CalendarRange className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans font-semibold text-lg tracking-tight text-gray-900 flex items-center gap-1.5">
                Google <span className="text-google-blue font-bold">Campus</span>
              </span>
              {/* <p className="text-[10px] text-gray-500 tracking-wider -mt-1 font-medium uppercase font-mono"></p> */}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = appState.currentView === link.view;
              return (
                <button
                  key={link.view}
                  onClick={() => navigateTo(link.view)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-google-blue/10 text-google-blue'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {appState.currentUser ? (
              <div className="flex items-center space-x-3">
                {appState.currentUser.role === 'admin' ? (
                  <button
                    onClick={() => navigateTo('dashboard')}
                    className={`flex items-center space-x-1.5 px-4 py-2 text-sm font-medium rounded-full border border-google-green text-google-green hover:bg-google-green/5 transition-all duration-150 ${
                      appState.currentView === 'dashboard' ? 'bg-google-green/10 font-semibold' : ''
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Admin Console</span>
                  </button>
                ) : (
                  <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-100 rounded-full text-gray-700 text-sm font-medium">
                    <User className="w-4 h-4 text-google-blue" />
                    <span className="max-w-[120px] truncate">{appState.currentUser.name}</span>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-500 hover:text-google-red hover:bg-gray-100 rounded-full transition-all duration-150"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateTo('login')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full transition-all duration-150"
                >
                  Student Portal
                </button>
                <button
                  onClick={() => navigateTo('admin-login')}
                  className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 hover:border-gray-400 rounded-full transition-all duration-150"
                >
                  Admin Portal
                </button>
                <button
                  onClick={() => navigateTo('register')}
                  className="flex items-center space-x-1.5 bg-google-blue hover:bg-google-blue-hover text-white px-5 py-2 rounded-full text-sm font-semibold shadow-sm transition-all duration-150 hover:shadow"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Register Now</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {appState.currentUser && (
              <span className="text-xs text-gray-600 font-medium bg-gray-100 px-2.5 py-1 rounded-full truncate max-w-[80px]">
                {appState.currentUser.name}
              </span>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-4 space-y-1 shadow-inner">
          {navLinks.map((link) => {
            const isActive = appState.currentView === link.view;
            return (
              <button
                key={link.view}
                onClick={() => navigateTo(link.view)}
                className={`block w-full text-left px-4 py-2.5 text-base font-medium rounded-lg transition-all duration-150 ${
                  isActive
                    ? 'bg-google-blue/10 text-google-blue font-semibold'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="pt-4 border-t border-gray-200 mt-2 space-y-2">
            {appState.currentUser ? (
              <>
                {appState.currentUser.role === 'admin' && (
                  <button
                    onClick={() => navigateTo('dashboard')}
                    className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 text-base font-medium rounded-lg bg-google-green/10 text-google-green border border-google-green"
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span>Admin Dashboard</span>
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 text-base font-medium rounded-lg bg-gray-100 text-google-red border border-gray-200"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Log Out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={() => navigateTo('login')}
                  className="w-full text-center px-4 py-2.5 text-base font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Student Portal
                </button>
                <button
                  onClick={() => navigateTo('admin-login')}
                  className="w-full text-center px-4 py-2.5 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-lg"
                >
                  Admin Portal
                </button>
                <button
                  onClick={() => navigateTo('register')}
                  className="flex items-center justify-center space-x-1.5 w-full bg-google-blue text-white px-4 py-2.5 rounded-lg text-base font-semibold shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Register Now</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}