import { useState, useMemo, Dispatch, SetStateAction, FormEvent } from 'react';
import { CheckCircle2, Ticket, Sparkles, Building, Phone, Mail, User, ShieldCheck, ChevronRight } from 'lucide-react';
import { CampusEvent, EventCategory, StudentRegistration, AppState } from '../types';
import { INITIAL_EVENTS } from '../data';

interface RegisterViewProps {
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
  onAddRegistration: (newReg: StudentRegistration) => void;
}

export default function RegisterView({ appState, setAppState, onAddRegistration }: RegisterViewProps) {
  const upcomingEvents = useMemo(() => {
    return INITIAL_EVENTS.filter(evt => evt.status === 'upcoming');
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    collegeName: '',
    branch: '',
    year: '1st Year',
    gender: 'Male',
    city: 'Bangalore',
    area: '',
    selectedEventId: appState.selectedEventId || (upcomingEvents[0]?.id ?? ''),
    agreeToTerms: false
  });

  const [selectedInterests, setSelectedInterests] = useState<EventCategory[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const interestsList: EventCategory[] = [
    'AI',
    'Cloud',
    'Android',
    'Web',
    'Cyber Security',
    'Data Analytics',
    'Machine Learning',
    'Hackathons',
    'Career Sessions'
  ];

  const handleInterestToggle = (interest: EventCategory) => {
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email format';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Phone number must be exactly 10 numeric digits';
    }
    if (!formData.collegeName.trim()) tempErrors.collegeName = 'College Name is required';
    if (!formData.branch.trim()) tempErrors.branch = 'Academic branch is required';
    if (!formData.area.trim()) tempErrors.area = 'Sub-locality/Area is required';
    if (!formData.selectedEventId) tempErrors.selectedEventId = 'Please select a technical event';
    if (!formData.agreeToTerms) tempErrors.agreeToTerms = 'You must accept the terms & conditions';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Retrieve active event title
    const selectedEvent = INITIAL_EVENTS.find(evt => evt.id === formData.selectedEventId);
    const eventTitle = selectedEvent ? selectedEvent.title : 'Selected Google Workshop';

    const newRegistration: StudentRegistration = {
      id: `reg-${Date.now()}`,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      collegeName: formData.collegeName,
      branch: formData.branch,
      year: formData.year,
      gender: formData.gender,
      city: formData.city,
      area: formData.area,
      areaOfInterest: selectedInterests,
      eventId: formData.selectedEventId,
      eventTitle: eventTitle,
      registrationDate: new Date().toISOString().split('T')[0],
      status: 'Registered'
    };

    // Push into app-wide state immediately
    onAddRegistration(newRegistration);
    setTicketNumber(`GSA-${Math.floor(100000 + Math.random() * 900000)}`);
    setSuccess(true);
  };

  const activeEventObj = useMemo(() => {
    return upcomingEvents.find(evt => evt.id === formData.selectedEventId);
  }, [formData.selectedEventId, upcomingEvents]);

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-google-green/10 text-google-green mb-2 animate-pulse-ring">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Registration Successful!</h1>
          <p className="text-gray-600 font-light max-w-md mx-auto">
            Your seat is successfully confirmed. See you at the session! An official calendar invite has been sent to your registered email address.
          </p>
        </div>

        {/* Ticket Mock Layout */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm max-w-md mx-auto overflow-hidden relative">
          {/* Ticket Header */}
          <div className="flex justify-between items-center border-b border-dashed border-gray-200 pb-4 mb-4">
            <div className="text-left">
              <span className="text-[10px] font-bold text-google-blue uppercase tracking-widest font-mono">ADMIT ONE TICKET</span>
              <h4 className="font-extrabold text-gray-900 text-sm">{activeEventObj?.title || 'Google Student Ambassador Event'}</h4>
            </div>
            <Ticket className="w-8 h-8 text-google-blue shrink-0" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-left text-xs mb-4">
            <div>
              <span className="text-gray-400 font-medium">Attendee Name</span>
              <p className="font-bold text-gray-800">{formData.fullName}</p>
            </div>
            <div>
              <span className="text-gray-400 font-medium">Ticket ID</span>
              <p className="font-bold text-google-blue font-mono">{ticketNumber}</p>
            </div>
            <div>
              <span className="text-gray-400 font-medium">Venue Logistics</span>
              <p className="font-bold text-gray-800 truncate">{activeEventObj?.venue || 'Main Hall B'}</p>
            </div>
            <div>
              <span className="text-gray-400 font-medium">Scheduled Date</span>
              <p className="font-bold text-gray-800">{activeEventObj?.date || 'July 2026'}</p>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center text-[10px] text-gray-500 font-medium uppercase font-mono">
            ★ Show this Ticket barcode/ID at the entrance checkpoint ★
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setAppState(prev => ({ ...prev, currentView: 'home', selectedEventId: null }))}
            className="px-6 py-2.5 bg-google-blue hover:bg-google-blue-hover text-white rounded-full text-sm font-semibold shadow-xs"
          >
            Return to Home
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-full text-sm font-semibold"
          >
            Print Ticket / Save PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-1">
        <span className="text-xs font-bold text-google-blue uppercase tracking-widest bg-google-blue/10 px-3 py-1 rounded-full">SECURE SEAT ENTRY</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 mt-2">GSA Event Registration</h1>
        <p className="text-xs text-gray-500 font-light">Input your verified academic enrollment metrics to obtain free ticket entrance.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-xs">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Event Target Selection */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Step 1: Choose Workshop Target</h3>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl">
              <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Target Campus Event</label>
              <select
                value={formData.selectedEventId}
                onChange={e => setFormData(prev => ({ ...prev, selectedEventId: e.target.value }))}
                className="w-full bg-white border border-gray-200 px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-google-blue font-medium text-gray-800"
              >
                {upcomingEvents.map(evt => (
                  <option key={evt.id} value={evt.id}>
                    [{evt.category}] {evt.title} ({evt.seatsLeft} seats left)
                  </option>
                ))}
              </select>
              {errors.selectedEventId && <p className="text-xs text-google-red font-semibold mt-1">{errors.selectedEventId}</p>}
            </div>
          </div>

          {/* Section 2: Student Enrollment Metrics (Floating Labels) */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Step 2: Personal & Academic Credentials</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={e => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                    placeholder="Enter your registered name"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
                {errors.fullName && <p className="text-xs text-google-red font-semibold">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">College Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="name@college.edu"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
                {errors.email && <p className="text-xs text-google-red font-semibold">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Contact Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="10-digit mobile number"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
                {errors.phone && <p className="text-xs text-google-red font-semibold">{errors.phone}</p>}
              </div>

              {/* College Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Enrolled College Name</label>
                <div className="relative">
                  <Building className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.collegeName}
                    onChange={e => setFormData(prev => ({ ...prev, collegeName: e.target.value }))}
                    placeholder="e.g. Oxford College of Engineering"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
                {errors.collegeName && <p className="text-xs text-google-red font-semibold">{errors.collegeName}</p>}
              </div>

              {/* Branch */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Academic Branch / Degree Program</label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={e => setFormData(prev => ({ ...prev, branch: e.target.value }))}
                  placeholder="e.g. Computer Science, MCA, IS"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                />
                {errors.branch && <p className="text-xs text-google-red font-semibold">{errors.branch}</p>}
              </div>

              {/* Year Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Current Year of Study</label>
                <select
                  value={formData.year}
                  onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none font-medium text-gray-700"
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>

              {/* Gender Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Gender Identity</label>
                <select
                  value={formData.gender}
                  onChange={e => setFormData(prev => ({ ...prev, gender: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none font-medium text-gray-700"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Non-binary</option>
                  <option>Prefer not to disclose</option>
                </select>
              </div>

              {/* City */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={e => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none text-gray-700 font-medium"
                />
              </div>

              {/* Local Area */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Sub-Locality / Residential Area</label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={e => setFormData(prev => ({ ...prev, area: e.target.value }))}
                  placeholder="e.g. Jayanagar, Outer Ring Road, HSR"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                />
                {errors.area && <p className="text-xs text-google-red font-semibold">{errors.area}</p>}
              </div>
            </div>
          </div>

          {/* Section 3: Areas of Interest */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Step 3: Areas of Technical Interest</h3>
            <div className="bg-gray-50 border border-gray-200 p-6 rounded-2xl space-y-3">
              <label className="block text-xs font-bold text-gray-600 uppercase">Select Your Targets (Multiple choices allowed)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {interestsList.map(interest => {
                  const isChecked = selectedInterests.includes(interest);
                  return (
                    <button
                      type="button"
                      key={interest}
                      onClick={() => handleInterestToggle(interest)}
                      className={`px-3 py-2 border rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors ${
                        isChecked
                          ? 'bg-google-blue/10 border-google-blue text-google-blue'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span>{interest}</span>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 4: Terms check & submit */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={e => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
                className="mt-1 accent-google-blue"
              />
              <span className="text-xs text-gray-500 font-light leading-relaxed">
                I agree to Google Developer Student community codes of conduct. I permit local Ambassadors to verify my academic record and notify me of credentials.
              </span>
            </label>
            {errors.agreeToTerms && <p className="text-xs text-google-red font-semibold">{errors.agreeToTerms}</p>}

            <button
              type="submit"
              className="w-full bg-google-blue hover:bg-google-blue-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Complete Ticket Registration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
