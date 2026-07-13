import { useState, useEffect, Dispatch, SetStateAction, ReactNode } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight, Sparkles, Star, Award, Code, Database, Brain, Globe, Shield, Terminal, BookOpen, Layers } from 'lucide-react';
import { CampusEvent, EventCategory, AppState } from '../types';
import { INITIAL_EVENTS, TESTIMONIALS } from '../data';

interface HomeViewProps {
  setAppState: Dispatch<SetStateAction<AppState>>;
  onSelectCategory: (category: EventCategory) => void;
}

export default function HomeView({ setAppState, onSelectCategory }: HomeViewProps) {
  // Counters state for Stats section
  const [eventsCount, setEventsCount] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);
  const [collegesCount, setCollegesCount] = useState(0);
  const [attendanceRate, setAttendanceRate] = useState(0);

  useEffect(() => {
    // Animate stats counter
    const duration = 1200; // ms
    const stepTime = 20;
    const steps = duration / stepTime;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setEventsCount(Math.min(Math.round((50 / steps) * step), 50));
      setStudentsCount(Math.min(Math.round((3000 / steps) * step), 3000));
      setCollegesCount(Math.min(Math.round((20 / steps) * step), 20));
      setAttendanceRate(Math.min(Math.round((95 / steps) * step), 95));
      
      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const upcomingEvents = INITIAL_EVENTS.filter(evt => evt.status === 'upcoming');
  const completedEvents = INITIAL_EVENTS.filter(evt => evt.status === 'completed').slice(0, 3);

  const categoriesList: { name: EventCategory; icon: ReactNode; color: string; desc: string }[] = [
    { name: 'AI', icon: <Sparkles className="w-6 h-6" />, color: 'bg-google-blue/10 text-google-blue border-google-blue/20', desc: 'Generative AI & LLMs' },
    { name: 'Cloud', icon: <Database className="w-6 h-6" />, color: 'bg-google-green/10 text-google-green border-google-green/20', desc: 'GCP, Kubernetes & DevOps' },
    { name: 'Android', icon: <Layers className="w-6 h-6" />, color: 'bg-google-yellow/10 text-google-yellow border-google-yellow/20', desc: 'Jetpack Compose & Kotlin' },
    { name: 'Web', icon: <Globe className="w-6 h-6" />, color: 'bg-google-blue/10 text-google-blue border-google-blue/20', desc: 'Angular, React & HTML5' },
    { name: 'Cyber Security', icon: <Shield className="w-6 h-6" />, color: 'bg-google-red/10 text-google-red border-google-red/20', desc: 'Zero Trust & IAM Protection' },
    { name: 'Data Analytics', icon: <BookOpen className="w-6 h-6" />, color: 'bg-google-green/10 text-google-green border-google-green/20', desc: 'BigQuery & Looker Studio' },
    { name: 'Machine Learning', icon: <Brain className="w-6 h-6" />, color: 'bg-google-yellow/10 text-google-yellow border-google-yellow/20', desc: 'TensorFlow & Keras Pipelines' },
    { name: 'Hackathons', icon: <Code className="w-6 h-6" />, color: 'bg-google-red/10 text-google-red border-google-red/20', desc: '48H Coding Marathons' },
    { name: 'Career Sessions', icon: <Terminal className="w-6 h-6" />, color: 'bg-google-blue/10 text-google-blue border-google-blue/20', desc: 'Interview Prep & Resumes' },
  ];

  const navigateToEvent = (id: string) => {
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

  const handleGlobalExplore = () => {
    setAppState(prev => ({ ...prev, currentView: 'events', selectedEventId: null }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-10 pb-8 md:pt-16 md:pb-12">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -z-10 w-[45%] h-[75%] bg-gradient-to-bl from-google-blue/10 via-google-green/5 to-transparent rounded-bl-[100px] blur-2xl" />
        <div className="absolute bottom-0 left-0 -z-10 w-[30%] h-[50%] bg-gradient-to-tr from-google-yellow/5 to-transparent blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-google-blue/10 border border-google-blue/20 rounded-full text-google-blue text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-google-blue animate-pulse" />
                <span>Google Student Ambassador Platform</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-gray-900 leading-tight">
                Discover, Learn & Grow <br />
                with <span className="text-google-blue">Google Campus Events</span>
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl font-light">
                Join AI workshops, Hackathons, Cloud Bootcamps, Web Development sessions, Career Talks, and Innovation Programs organized by Google Student Ambassadors. Secure your seat, acquire modern tech credentials, and drive career success.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={handleGlobalExplore}
                  className="px-8 py-3.5 bg-google-blue hover:bg-google-blue-hover text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all text-sm flex items-center space-x-2"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setAppState(prev => ({ ...prev, currentView: 'register', selectedEventId: null }))}
                  className="px-8 py-3.5 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-full font-semibold shadow-xs transition-all text-sm"
                >
                  Register Now
                </button>
              </div>

              {/* Trust Pill Row */}
              <div className="flex items-center space-x-6 pt-4 border-t border-gray-100 max-w-lg">
                <div className="flex items-center space-x-1.5">
                  <Star className="w-4 h-4 text-google-yellow fill-google-yellow" />
                  <span className="text-xs text-gray-500 font-medium font-sans">Official Developer Network</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Award className="w-4 h-4 text-google-green" />
                  <span className="text-xs text-gray-500 font-medium font-sans">Verifiable Credentials</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-google-blue" />
                  <span className="text-xs text-gray-500 font-medium font-sans">3,000+ Active Students</span>
                </div>
              </div>
            </div>

            {/* Right Graphic Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              {/* Decorative Floating Card Elements */}
              <div className="relative w-full max-w-md h-[340px] flex items-center justify-center">
                <div className="absolute inset-0 bg-gray-50 rounded-3xl border border-gray-200/80 shadow-xs flex flex-col justify-between p-6">
                  {/* Mock Event Layout */}
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-google-blue bg-google-blue/10 px-2 py-0.5 rounded">NEXT SESSION</span>
                      <h3 className="font-semibold text-gray-900 text-base">Gemini GenAI Summit</h3>
                    </div>
                    <span className="text-xs text-google-green bg-google-green/10 px-2 py-0.5 rounded font-medium">95% Full</span>
                  </div>

                  <div className="space-y-4">
                    {/* Visual graph line simulator */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Attendance Growth</span>
                        <span className="font-semibold text-google-blue">+34% this month</span>
                      </div>
                      <div className="h-20 flex items-end gap-1 px-2 border-b border-gray-200 pb-1">
                        <div className="w-full bg-google-blue/20 rounded-t h-[40%] hover:bg-google-blue transition-all cursor-pointer" />
                        <div className="w-full bg-google-blue/30 rounded-t h-[55%] hover:bg-google-blue transition-all cursor-pointer" />
                        <div className="w-full bg-google-blue/40 rounded-t h-[70%] hover:bg-google-blue transition-all cursor-pointer" />
                        <div className="w-full bg-google-blue/60 rounded-t h-[80%] hover:bg-google-blue transition-all cursor-pointer" />
                        <div className="w-full bg-google-blue rounded-t h-[95%] hover:bg-google-blue-hover transition-all cursor-pointer" />
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-1.5 text-gray-500">
                        <Users className="w-4 h-4 text-google-blue" />
                        <span>320 Registered</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-google-yellow fill-google-yellow" />
                        <span className="font-semibold text-gray-800">4.9/5.0 rating</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlaid Google Color Ring Graphic */}
                <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full border-4 border-dashed border-google-blue/30 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full border-2 border-google-red/20" />
                <div className="absolute -bottom-10 right-10 w-8 h-8 rounded bg-google-yellow/20 rotate-45" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATISTICS SECTION */}
      <section className="bg-gray-50 py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-google-blue tracking-widest uppercase">Verified Performance</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">Platform Impact At A Glance</h2>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 text-center">
            {/* Stat 1 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300">
              <p className="text-3xl sm:text-4xl font-extrabold text-google-blue tracking-tight">{eventsCount}+</p>
              <p className="text-xs font-medium text-gray-500 uppercase mt-2 tracking-wider">Events Conducted</p>
            </div>
            {/* Stat 2 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300">
              <p className="text-3xl sm:text-4xl font-extrabold text-google-green tracking-tight">{studentsCount}+</p>
              <p className="text-xs font-medium text-gray-500 uppercase mt-2 tracking-wider">Students Registered</p>
            </div>
            {/* Stat 3 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300">
              <p className="text-3xl sm:text-4xl font-extrabold text-google-yellow tracking-tight">{collegesCount}+</p>
              <p className="text-xs font-medium text-gray-500 uppercase mt-2 tracking-wider">Partner Colleges</p>
            </div>
            {/* Stat 4 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300">
              <p className="text-3xl sm:text-4xl font-extrabold text-google-red tracking-tight">{attendanceRate}%</p>
              <p className="text-xs font-medium text-gray-500 uppercase mt-2 tracking-wider">Attendance Rate</p>
            </div>
            {/* Stat 5 (Overall Rating) */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300 col-span-2 lg:col-span-1">
              <div className="flex justify-center items-center gap-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">4.8</p>
                <Star className="w-6 h-6 text-google-yellow fill-google-yellow shrink-0" />
              </div>
              <p className="text-xs font-medium text-gray-500 uppercase mt-2 tracking-wider">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-google-blue tracking-widest uppercase bg-google-blue/10 px-3 py-1 rounded-full">TECHNICAL PATHWAYS</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-3">Select Your Field of Interest</h2>
          <p className="text-base text-gray-600 mt-2 font-light">Explore curriculum pathways optimized by Google Student Ambassadors for academic core mastery and industry transition.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((category) => (
            <div
              key={category.name}
              onClick={() => onSelectCategory(category.name)}
              className="group cursor-pointer bg-white border border-gray-200 rounded-2xl p-6 hover:border-google-blue/40 card-transition shadow-xs"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl border ${category.color} transition-all duration-300 group-hover:scale-110`}>
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-base group-hover:text-google-blue transition-colors">{category.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{category.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10">
          <div className="space-y-1">
            <span className="text-xs font-bold text-google-blue tracking-widest uppercase">STAY AHEAD</span>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Featured Upcoming Events</h2>
            <p className="text-sm text-gray-600 font-light">Secure your seat for the latest live Google workshops, codelabs, and tech talks.</p>
          </div>
          <button
            onClick={handleGlobalExplore}
            className="mt-4 sm:mt-0 text-sm font-semibold text-google-blue hover:text-google-blue-hover flex items-center space-x-1 group"
          >
            <span>View All Events</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden card-transition shadow-xs flex flex-col h-full"
            >
              <div className="relative h-44 shrink-0">
                <img
                  src={evt.image}
                  alt={evt.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-google-blue text-[11px] font-bold px-2.5 py-1 rounded-full border border-gray-200 shadow-xs uppercase">
                  {evt.category}
                </span>
                
                {/* Seats indicator badge */}
                <span className={`absolute bottom-3 right-3 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full ${evt.seatsLeft <= 15 ? 'bg-google-red' : 'bg-google-green'}`}>
                  {evt.seatsLeft} Seats Remaining
                </span>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <h3
                    onClick={() => navigateToEvent(evt.id)}
                    className="font-bold text-gray-900 text-base line-clamp-2 hover:text-google-blue cursor-pointer"
                  >
                    {evt.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2 font-light">{evt.description}</p>
                </div>

                <div className="space-y-2">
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

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => navigateToEvent(evt.id)}
                    className="w-full text-center py-2 border border-gray-300 hover:border-gray-400 text-xs font-semibold text-gray-700 rounded-lg transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleRegisterClick(evt.id)}
                    className="w-full bg-google-blue hover:bg-google-blue-hover text-white text-xs font-semibold py-2 rounded-lg transition-colors shadow-xs"
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COMPLETED EVENTS SECTION */}
      <section className="bg-gray-50 py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-google-green tracking-widest uppercase">TRACK RECORD</span>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-2">Completed Campus Events</h2>
            <p className="text-sm text-gray-600 mt-1 font-light">Explore stats and highlights from previously hosted Google technical bootcamps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {completedEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative h-44 shrink-0">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover grayscale-xs"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <span className="absolute top-3 left-3 bg-google-green/10 text-google-green text-[10px] font-bold px-2.5 py-1 rounded border border-google-green/20 uppercase bg-white">
                    COMPLETED
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono tracking-wider font-semibold text-gray-400 uppercase">{evt.category}</span>
                    <h3
                      onClick={() => navigateToEvent(evt.id)}
                      className="font-bold text-gray-900 text-base hover:text-google-blue cursor-pointer"
                    >
                      {evt.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <div className="flex items-center space-x-1.5 text-gray-700">
                      <Users className="w-4 h-4 text-google-blue" />
                      <div>
                        <span className="font-bold block text-gray-900 -mb-0.5">{evt.attendedCount}</span>
                        <span className="text-[10px] text-gray-500">Students Attended</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end space-x-1 text-google-yellow font-bold">
                        <span>{evt.rating}</span>
                        <Star className="w-3.5 h-3.5 fill-google-yellow text-google-yellow" />
                      </div>
                      <span className="text-[10px] text-gray-500">Average Rating</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigateToEvent(evt.id)}
                    className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 rounded-lg transition-colors border border-gray-200"
                  >
                    View Highlights
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-google-yellow tracking-widest uppercase">COMMUNITY TRUST</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-2">What Our Students Say</h2>
          <p className="text-sm text-gray-600 mt-1 font-light">Feedback from students who participated in previous workshops.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex space-x-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-google-yellow fill-google-yellow" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 italic font-light leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3.5 pt-4 border-t border-gray-100">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                  <p className="text-[10px] text-google-blue font-medium mt-0.5">{t.college}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
