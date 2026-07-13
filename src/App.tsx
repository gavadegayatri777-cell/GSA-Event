/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppState, CampusEvent, StudentRegistration, StudentFeedback, EventCategory } from './types';
import { INITIAL_EVENTS, INITIAL_REGISTRATIONS, INITIAL_FEEDBACKS } from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import EventsView from './components/EventsView';
import EventDetailsView from './components/EventDetailsView';
import RegisterView from './components/RegisterView';
import LoginSignupView from './components/LoginSignupView';
import AdminLoginView from './components/AdminLoginView';
import AdminDashboardView from './components/AdminDashboardView';
import ContactView from './components/ContactView';

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentView: 'home',
    selectedEventId: null,
    currentUser: null,
  });

  // Dynamic in-memory database states to simulate full-stack CRUD capabilities
  const [events, setEvents] = useState<CampusEvent[]>(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState<StudentRegistration[]>(INITIAL_REGISTRATIONS);
  const [feedbacks, setFeedbacks] = useState<StudentFeedback[]>(INITIAL_FEEDBACKS);
  
  // Hold dynamic search category when selected from Home page
  const [preselectedCategory, setPreselectedCategory] = useState<EventCategory | null>(null);

  // ROUTE GUARD: Intercept unauthorized visits to the admin dashboard
  useEffect(() => {
    if (appState.currentView === 'dashboard' && appState.currentUser?.role !== 'admin') {
      setAppState(prev => ({
        ...prev,
        currentView: 'admin-login'
      }));
    }
  }, [appState.currentView, appState.currentUser]);

  const handleSelectCategoryFromHome = (category: EventCategory) => {
    setPreselectedCategory(category);
    setAppState(prev => ({
      ...prev,
      currentView: 'events',
      selectedEventId: null
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddRegistration = (newReg: StudentRegistration) => {
    // Add to dynamic registrations in-memory state
    setRegistrations(prev => [newReg, ...prev]);

    // Decrement the seat count of target event immediately to show active feedback!
    setEvents(prevEvents =>
      prevEvents.map(evt => {
        if (evt.id === newReg.eventId) {
          return {
            ...evt,
            seatsLeft: Math.max(evt.seatsLeft - 1, 0)
          };
        }
        return evt;
      })
    );
  };

  const clearPreselectedCategory = () => {
    setPreselectedCategory(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-900 selection:bg-google-blue/20">
      
      {/* Dynamic Header */}
      <Header appState={appState} setAppState={setAppState} />

      {/* Primary Dynamic Main Stage */}
      <main className="flex-grow">
        {appState.currentView === 'home' && (
          <HomeView 
            setAppState={setAppState} 
            onSelectCategory={handleSelectCategoryFromHome} 
          />
        )}
        
        {appState.currentView === 'about' && (
          <AboutView />
        )}
        
        {appState.currentView === 'events' && (
          <EventsView
            appState={appState}
            setAppState={setAppState}
            preselectedCategory={preselectedCategory}
            clearPreselectedCategory={clearPreselectedCategory}
          />
        )}
        
        {appState.currentView === 'event-details' && (
          <EventDetailsView 
            appState={appState} 
            setAppState={setAppState} 
          />
        )}
        
        {appState.currentView === 'register' && (
          <RegisterView
            appState={appState}
            setAppState={setAppState}
            onAddRegistration={handleAddRegistration}
          />
        )}
        
        {appState.currentView === 'login' && (
          <LoginSignupView 
            setAppState={setAppState} 
          />
        )}
        
        {appState.currentView === 'admin-login' && (
          <AdminLoginView 
            setAppState={setAppState} 
          />
        )}
        
        {appState.currentView === 'dashboard' && appState.currentUser?.role === 'admin' && (
          <AdminDashboardView
            appState={appState}
            setAppState={setAppState}
            events={events}
            setEvents={setEvents}
            registrations={registrations}
            setRegistrations={setRegistrations}
            feedbacks={feedbacks}
            setFeedbacks={setFeedbacks}
          />
        )}
        
        {appState.currentView === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Dynamic Footer */}
      <Footer setAppState={setAppState} />
    </div>
  );
}

