import { useMemo, Dispatch, SetStateAction } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Star, Users, ArrowLeft, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { CampusEvent, AppState } from '../types';
import { INITIAL_EVENTS } from '../data';

interface EventDetailsViewProps {
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
}

export default function EventDetailsView({ appState, setAppState }: EventDetailsViewProps) {
  const event = useMemo(() => {
    return INITIAL_EVENTS.find(evt => evt.id === appState.selectedEventId) || INITIAL_EVENTS[0];
  }, [appState.selectedEventId]);

  const handleBack = () => {
    setAppState(prev => ({
      ...prev,
      currentView: 'events',
      selectedEventId: null
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegister = () => {
    setAppState(prev => ({
      ...prev,
      currentView: 'register',
      selectedEventId: event.id
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <button
        onClick={handleBack}
        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Events Directory</span>
      </button>

      {/* Hero Banner Grid */}
      <div className="relative rounded-3xl overflow-hidden border border-gray-200 bg-gray-950 text-white min-h-[300px] flex flex-col justify-end p-6 md:p-10 shadow-xs">
        <div className="absolute inset-0">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl space-y-4">
          <span className="inline-block bg-google-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {event.category}
          </span>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {event.title}
          </h1>

          <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed max-w-2xl">
            {event.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-gray-200">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4.5 h-4.5 text-google-blue shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4.5 h-4.5 text-google-yellow shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4.5 h-4.5 text-google-red shrink-0" />
              <span>{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Detailed content (Description, Speakers, Agenda) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Detailed description */}
          <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 space-y-4 shadow-xs">
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">About This Session</h2>
            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
              {event.fullDescription}
            </p>
          </section>

          {/* Speakers */}
          <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Instructors & Mentors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {event.speakers.map((speaker, i) => (
                <div key={i} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-11 h-11 rounded-full object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm sm:text-base">{speaker.name}</h3>
                      <p className="text-xs text-gray-500 font-medium">{speaker.role}</p>
                      <p className="text-[10px] text-google-blue font-bold uppercase">{speaker.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">{speaker.bio}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Agenda */}
          <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Session Agenda</h2>
            <div className="space-y-4">
              {event.agenda.map((item, i) => (
                <div key={i} className="flex gap-4 relative">
                  {/* Timeline track */}
                  {i < event.agenda.length - 1 && (
                    <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-gray-200" />
                  )}
                  {/* Indicator bullet */}
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-google-blue/10 text-google-blue shrink-0 font-bold text-xs border border-google-blue/20">
                    {i + 1}
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4.5 w-full space-y-1">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base">{item.title}</h4>
                      <span className="text-xs font-semibold text-google-blue font-mono">{item.time}</span>
                    </div>
                    <p className="text-xs text-gray-600 font-light">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Status info, Eligibility, Booking triggers */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 space-y-6 shadow-xs sticky top-24">
            
            {/* Status check header */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Current Booking Status</span>
              {event.status === 'upcoming' ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-google-green bg-google-green/10 px-2.5 py-0.5 rounded-full">REGISTRATIONS OPEN</span>
                    <span className="text-xs font-mono font-semibold text-gray-700">{event.seatsLeft} of {event.seatsTotal} left</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden border border-gray-200">
                    <div
                      className="bg-google-blue h-full transition-all duration-500"
                      style={{ width: `${(event.seatsLeft / event.seatsTotal) * 100}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center bg-gray-50 p-3.5 rounded-xl border border-gray-200/60">
                  <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2.5 py-0.5 rounded-full uppercase">COMPLETED</span>
                  <div className="flex items-center space-x-1 text-google-yellow font-bold text-sm">
                    <span>{event.rating}</span>
                    <Star className="w-4 h-4 fill-google-yellow" />
                  </div>
                </div>
              )}
            </div>

            {/* Eligibility Requirements */}
            <div className="space-y-2 border-t border-gray-100 pt-4">
              <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Eligibility Criteria</h3>
              <div className="flex gap-2.5 p-3.5 bg-gray-50 border border-gray-200 rounded-xl">
                <ShieldAlert className="w-4 h-4 text-google-yellow shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  {event.eligibility}
                </p>
              </div>
            </div>

            {/* Certificate Notice */}
            <div className="space-y-2 border-t border-gray-100 pt-4">
              <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Credentials Included</h3>
              <div className="flex gap-2.5 p-3.5 bg-gray-50 border border-gray-200 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-google-green shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  Get certified by completing worksheets and maintaining an 80%+ session attendance record.
                </p>
              </div>
            </div>

            {/* CTA action button */}
            {event.status === 'upcoming' ? (
              <button
                onClick={handleRegister}
                disabled={event.seatsLeft === 0}
                className={`w-full py-3 rounded-xl font-bold text-sm shadow-xs transition-all text-center flex items-center justify-center space-x-2 ${
                  event.seatsLeft === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed border border-gray-300'
                    : 'bg-google-blue hover:bg-google-blue-hover text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{event.seatsLeft === 0 ? 'Fully Booked' : 'Register Secure Seat'}</span>
              </button>
            ) : (
              <div className="space-y-2">
                <button
                  disabled
                  className="w-full py-3 rounded-xl font-bold text-sm text-gray-400 bg-gray-100 border border-gray-200 cursor-not-allowed text-center"
                >
                  Registration Closed
                </button>
                <p className="text-[10px] text-gray-500 text-center font-light leading-relaxed">This past session is archived. Register for upcoming sessions in our event directory.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
