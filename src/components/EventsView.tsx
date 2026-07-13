import { useState, useMemo, Dispatch, SetStateAction } from 'react';
import { Search, Filter, Calendar, MapPin, Clock, Star, Users, ArrowRight, Sparkles } from 'lucide-react';
import { CampusEvent, EventCategory, AppState } from '../types';
import { INITIAL_EVENTS } from '../data';

interface EventsViewProps {
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
  preselectedCategory: EventCategory | null;
  clearPreselectedCategory: () => void;
}

export default function EventsView({ appState, setAppState, preselectedCategory, clearPreselectedCategory }: EventsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>(
    preselectedCategory || 'All'
  );
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'upcoming' | 'completed'>('All');
  const [selectedVenue, setSelectedVenue] = useState<string>('All');

  const categories: (EventCategory | 'All')[] = [
    'All',
    'AI',
    'Cloud',
    'Android',
    'Web',
    'Cyber Security',
    'Data Analytics',
    'Machine Learning',
    'Hackathons',
    'Career Sessions',
  ];

  const venues = useMemo(() => {
    const list = INITIAL_EVENTS.map(evt => evt.venue);
    return ['All', ...Array.from(new Set(list))];
  }, []);

  const filteredEvents = useMemo(() => {
    return INITIAL_EVENTS.filter(evt => {
      const matchesSearch =
        evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        evt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        evt.venue.toLowerCase().includes(searchTerm.toLowerCase());
      
      const categoryToMatch = preselectedCategory || selectedCategory;
      const matchesCategory = categoryToMatch === 'All' ? true : evt.category === categoryToMatch;
      const matchesStatus = selectedStatus === 'All' ? true : evt.status === selectedStatus;
      const matchesVenue = selectedVenue === 'All' ? true : evt.venue === selectedVenue;

      return matchesSearch && matchesCategory && matchesStatus && matchesVenue;
    });
  }, [searchTerm, selectedCategory, selectedStatus, selectedVenue, preselectedCategory]);

  const upcomingEvents = useMemo(() => {
    return filteredEvents.filter(evt => evt.status === 'upcoming');
  }, [filteredEvents]);

  const completedEvents = useMemo(() => {
    return filteredEvents.filter(evt => evt.status === 'completed');
  }, [filteredEvents]);

  const handleSelectEvent = (id: string) => {
    setAppState(prev => ({
      ...prev,
      currentView: 'event-details',
      selectedEventId: id
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterClick = (eventId: string) => {
    setAppState(prev => ({
      ...prev,
      currentView: 'register',
      selectedEventId: eventId
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryLabel = preselectedCategory || selectedCategory;

  const handleClearPreselectedCategory = () => {
    clearPreselectedCategory();
    setSelectedCategory('All');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Search Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-google-blue tracking-widest uppercase">DISCOVER PORTAL</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Google Campus Event Directory
        </h1>
        <p className="text-sm text-gray-500 font-light">
          Search and filter scheduled webinars, coding bootcamps, and developer workshops hosted by local student nodes.
        </p>
      </div>

      {/* FILTER CONTROLS */}
      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by event title, venue, keywords..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none transition-colors"
            />
          </div>

          {/* Filters Selectors Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 shrink-0 min-w-[280px]">
            {/* Status Filter */}
            <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={selectedStatus}
                onChange={e => setSelectedStatus(e.target.value as any)}
                className="bg-transparent border-none text-xs text-gray-700 focus:outline-none w-full font-medium"
              >
                <option value="All">All Event States</option>
                <option value="upcoming">Upcoming Sessions</option>
                <option value="completed">Completed Projects</option>
              </select>
            </div>

            {/* Venue Filter */}
            <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <MapPin className="w-4 h-4 text-gray-400" />
              <select
                value={selectedVenue}
                onChange={e => setSelectedVenue(e.target.value)}
                className="bg-transparent border-none text-xs text-gray-700 focus:outline-none w-full font-medium"
              >
                <option value="All">All Locations</option>
                {venues.filter(v => v !== 'All').map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Categories Horizontal Carousel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold uppercase tracking-wider">
            <span>Filter by Category</span>
            {preselectedCategory && (
              <button
                onClick={handleClearPreselectedCategory}
                className="text-google-red font-bold flex items-center space-x-1"
              >
                <span>Clear Category Focus</span>
                <span>×</span>
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const isCatActive = activeCategoryLabel === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    clearPreselectedCategory();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isCatActive
                      ? 'bg-google-blue border-google-blue text-white shadow-xs'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* FILTER METRIC SUMMARY */}
      <p className="text-xs text-gray-500 font-mono">
        Showing <span className="font-bold text-gray-800">{filteredEvents.length}</span> events matching parameters.
      </p>

      {/* UPCOMING EVENTS SECTION */}
      {upcomingEvents.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
            <span className="w-2.5 h-2.5 bg-google-blue rounded-full animate-pulse-ring" />
            <h2 className="text-lg font-bold text-gray-900">Upcoming Active Sessions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map(evt => (
              <div
                key={evt.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:border-gray-300 card-transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-3 left-3 bg-white/95 text-google-blue text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase">
                      {evt.category}
                    </span>
                    <span className="absolute bottom-3 right-3 text-white text-[10px] font-semibold bg-google-green px-2 py-0.5 rounded">
                      {evt.seatsLeft} Seats Remaining
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="space-y-1">
                      <h3
                        onClick={() => handleSelectEvent(evt.id)}
                        className="font-bold text-gray-900 text-base hover:text-google-blue cursor-pointer line-clamp-2"
                      >
                        {evt.title}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 font-light leading-relaxed">{evt.description}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-gray-50">
                      <div className="flex items-center text-[11px] text-gray-500 space-x-2">
                        <Calendar className="w-3.5 h-3.5 text-google-blue shrink-0" />
                        <span className="truncate">{evt.date}</span>
                      </div>
                      <div className="flex items-center text-[11px] text-gray-500 space-x-2">
                        <Clock className="w-3.5 h-3.5 text-google-yellow shrink-0" />
                        <span className="truncate">{evt.time}</span>
                      </div>
                      <div className="flex items-center text-[11px] text-gray-500 space-x-2">
                        <MapPin className="w-3.5 h-3.5 text-google-red shrink-0" />
                        <span className="truncate">{evt.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSelectEvent(evt.id)}
                    className="w-full text-center py-2 border border-gray-300 hover:border-gray-400 text-xs font-semibold text-gray-700 rounded-lg transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleRegisterClick(evt.id)}
                    className="w-full bg-google-blue hover:bg-google-blue-hover text-white text-xs font-semibold py-2 rounded-lg transition-colors shadow-xs"
                  >
                    Register Seat
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* COMPLETED EVENTS SECTION */}
      {completedEvents.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
            <span className="w-2.5 h-2.5 bg-google-green rounded-full" />
            <h2 className="text-lg font-bold text-gray-900">Completed Projects & Highlights</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedEvents.map(evt => (
              <div
                key={evt.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:border-gray-300 card-transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <span className="absolute top-3 left-3 bg-white/95 text-google-green text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase">
                      {evt.category}
                    </span>
                    <span className="absolute bottom-3 right-3 text-white text-[10px] font-bold bg-google-blue/80 px-2 py-0.5 rounded">
                      Completed
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="space-y-1">
                      <h3
                        onClick={() => handleSelectEvent(evt.id)}
                        className="font-bold text-gray-900 text-base hover:text-google-blue cursor-pointer line-clamp-2"
                      >
                        {evt.title}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 font-light leading-relaxed">{evt.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-xs bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div className="flex items-center space-x-1.5 text-gray-600">
                        <Users className="w-3.5 h-3.5 text-google-blue" />
                        <div>
                          <span className="font-semibold block text-gray-900 text-[11px] leading-none">{evt.attendedCount}</span>
                          <span className="text-[10px] text-gray-400">Attended</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center justify-end space-x-0.5 text-google-yellow font-bold">
                          <span>{evt.rating}</span>
                          <Star className="w-3 h-3 fill-google-yellow text-google-yellow" />
                        </div>
                        <span className="text-[10px] text-gray-400">Rating</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleSelectEvent(evt.id)}
                    className="w-full py-2 border border-gray-300 hover:border-gray-400 text-xs font-semibold text-gray-700 rounded-lg transition-colors bg-gray-50"
                  >
                    View Highlights
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EMPTY RESULT VIEW */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-300 space-y-4 max-w-lg mx-auto">
          <Search className="w-12 h-12 text-gray-300 mx-auto" />
          <div className="space-y-1">
            <h3 className="font-bold text-gray-900 text-base">No matching events</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">We couldn't find any scheduled workshops or completed bootcamps matching your specific search constraints.</p>
          </div>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedStatus('All');
              setSelectedVenue('All');
              clearPreselectedCategory();
            }}
            className="text-xs font-semibold text-google-blue hover:underline"
          >
            Clear Filters & Try Again
          </button>
        </div>
      )}
    </div>
  );
}
