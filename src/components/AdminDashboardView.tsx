import { useState, useMemo, Dispatch, SetStateAction, ReactNode, FormEvent } from 'react';
import { 
  LayoutDashboard, Users, Calendar, ClipboardCheck, MessageSquare, 
  FileText, Settings, Sparkles, TrendingUp, Award, UserCheck, 
  Search, Plus, Download, Filter, Star, CheckCircle, XCircle, Clock
} from 'lucide-react';
import { CampusEvent, StudentRegistration, StudentFeedback, EventCategory, AppState } from '../types';
import { exportToCSV, exportToExcel, exportToPDF } from '../utils';

interface AdminDashboardViewProps {
  appState: AppState;
  setAppState: Dispatch<SetStateAction<AppState>>;
  events: CampusEvent[];
  setEvents: Dispatch<SetStateAction<CampusEvent[]>>;
  registrations: StudentRegistration[];
  setRegistrations: Dispatch<SetStateAction<StudentRegistration[]>>;
  feedbacks: StudentFeedback[];
  setFeedbacks: Dispatch<SetStateAction<StudentFeedback[]>>;
}

export default function AdminDashboardView({
  appState,
  setAppState,
  events,
  setEvents,
  registrations,
  setRegistrations,
  feedbacks,
  setFeedbacks
}: AdminDashboardViewProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'events' | 'registrations' | 'attendance' | 'feedback' | 'reports' | 'settings'>('dashboard');

  // Search/Filter states inside tabs
  const [studentSearch, setStudentSearch] = useState('');
  const [registrationSearch, setRegistrationSearch] = useState('');
  const [registrationEventFilter, setRegistrationEventFilter] = useState('All');
  const [attendanceEventSelection, setAttendanceEventSelection] = useState(events[0]?.id ?? 'All');
  const [feedbackSearch, setFeedbackSearch] = useState('');

  // Event Creation state
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'AI' as EventCategory,
    description: '',
    fullDescription: '',
    date: '',
    time: '',
    venue: '',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 100,
    eligibility: 'Open to IT and Engineering students'
  });

  // Calculate live statistics
  const totalStudents = useMemo(() => {
    const list = registrations.map(reg => reg.email.toLowerCase());
    return new Set(list).size;
  }, [registrations]);

  const activeEventsCount = useMemo(() => {
    return events.filter(evt => evt.status === 'upcoming').length;
  }, [events]);

  const completedEventsCount = useMemo(() => {
    return events.filter(evt => evt.status === 'completed').length;
  }, [events]);

  const totalRegistrationsCount = registrations.length;

  const attendanceMetrics = useMemo(() => {
    const totalCompletedRegs = registrations.filter(reg => {
      const parentEvent = events.find(e => e.id === reg.eventId);
      return parentEvent?.status === 'completed';
    });
    const attendedCount = totalCompletedRegs.filter(reg => reg.status === 'Attended').length;
    const totalCount = totalCompletedRegs.length;
    const percentage = totalCount > 0 ? Math.round((attendedCount / totalCount) * 100) : 95;
    return { attendedCount, totalCount, percentage };
  }, [registrations, events]);

  const averageRating = useMemo(() => {
    if (feedbacks.length === 0) return 4.8;
    const total = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (total / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  // Sidebar Links config
  const sidebarLinks: { id: typeof activeTab; label: string; icon: ReactNode }[] = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
    { id: 'registrations', label: 'Registration Logs', icon: <ClipboardCheck className="w-4.5 h-4.5" /> },
    { id: 'students', label: 'Student Directory', icon: <Users className="w-4.5 h-4.5" /> },
    { id: 'events', label: 'Event Manager', icon: <Calendar className="w-4.5 h-4.5" /> },
    { id: 'attendance', label: 'Attendance Check', icon: <UserCheck className="w-4.5 h-4.5" /> },
    { id: 'feedback', label: 'Student Reviews', icon: <MessageSquare className="w-4.5 h-4.5" /> },
    { id: 'reports', label: 'Reports & Export', icon: <FileText className="w-4.5 h-4.5" /> },
  ];

  // 1. ADD NEW EVENT TO STATE
  const handleCreateEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.description || !newEvent.date) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    const created: CampusEvent = {
      id: `evt-${Date.now()}`,
      title: newEvent.title,
      category: newEvent.category,
      description: newEvent.description,
      fullDescription: newEvent.fullDescription || newEvent.description,
      date: newEvent.date,
      time: newEvent.time || '10:00 AM - 01:00 PM',
      venue: newEvent.venue || 'Developer Seminar Space',
      image: newEvent.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
      seatsTotal: Number(newEvent.seatsTotal),
      seatsLeft: Number(newEvent.seatsTotal),
      status: 'upcoming',
      eligibility: newEvent.eligibility,
      speakers: [
        {
          name: 'Invited Expert Speaker',
          role: 'Technical Lead',
          company: 'Google Network Partner',
          image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
          bio: 'Industry professional invited to share real world experiences with developers.'
        }
      ],
      agenda: [
        { time: '10:00 AM', title: 'Introductory Keynote', description: 'Briefing of goals, topics, and framework.' }
      ],
      timeline: 'August 2026'
    };

    setEvents(prev => [created, ...prev]);
    setShowAddEventModal(false);
    // Reset modal fields
    setNewEvent({
      title: '',
      category: 'AI',
      description: '',
      fullDescription: '',
      date: '',
      time: '',
      venue: '',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
      seatsTotal: 100,
      eligibility: 'Open to IT and Engineering students'
    });
  };

  // 2. TOGGLE ATTENDANCE ACTION
  const handleToggleAttendance = (registrationId: string, currentStatus: 'Registered' | 'Attended' | 'Absent') => {
    setRegistrations(prev =>
      prev.map(reg => {
        if (reg.id === registrationId) {
          let nextStatus: StudentRegistration['status'] = 'Registered';
          if (currentStatus === 'Registered') nextStatus = 'Attended';
          else if (currentStatus === 'Attended') nextStatus = 'Absent';
          else nextStatus = 'Registered';

          return { ...reg, status: nextStatus };
        }
        return reg;
      })
    );
  };

  // 3. GENERATE DYNAMIC REPORTS & DOWNLOAD
  const handleDownloadReport = (type: 'registrations' | 'attendance' | 'feedback' | 'colleges' | 'events', format: 'csv' | 'excel' | 'pdf') => {
    let reportData: any[] = [];
    let title = '';
    let columns: string[] = [];
    let rows: any[][] = [];
    let stats: { label: string; value: string }[] = [];

    if (type === 'registrations') {
      reportData = registrations.map((r, i) => ({
        Sl: i + 1,
        'Full Name': r.fullName,
        Email: r.email,
        Phone: r.phone,
        College: r.collegeName,
        Branch: r.branch,
        Year: r.year,
        'Event Title': r.eventTitle,
        'Reg Date': r.registrationDate,
        Status: r.status
      }));
      title = 'Student Registration Report';
      columns = ['Sl', 'Full Name', 'Email', 'Phone', 'College', 'Branch', 'Year', 'Event Title', 'Reg Date', 'Status'];
      rows = reportData.map(r => Object.values(r));
      stats = [
        { label: 'Total Registrations', value: String(registrations.length) },
        { label: 'Unique Students', value: String(totalStudents) }
      ];
    } else if (type === 'attendance') {
      const targetRegs = registrations.filter(r => r.status === 'Attended');
      reportData = targetRegs.map((r, i) => ({
        Sl: i + 1,
        'Full Name': r.fullName,
        Email: r.email,
        College: r.collegeName,
        'Event Title': r.eventTitle,
        Status: r.status
      }));
      title = 'Workshop Verified Attendance Report';
      columns = ['Sl', 'Full Name', 'Email', 'College', 'Event Title', 'Status'];
      rows = reportData.map(r => Object.values(r));
      stats = [
        { label: 'Attended Count', value: String(targetRegs.length) },
        { label: 'Average Attendance Rate', value: `${attendanceMetrics.percentage}%` }
      ];
    } else if (type === 'feedback') {
      reportData = feedbacks.map((f, i) => ({
        Sl: i + 1,
        Student: f.studentName,
        College: f.collegeName,
        Event: f.eventTitle,
        Rating: f.rating,
        Review: f.comments,
        Date: f.date
      }));
      title = 'Student Sentiment & Feedback Report';
      columns = ['Sl', 'Student', 'College', 'Event', 'Rating', 'Review', 'Date'];
      rows = reportData.map(r => Object.values(r));
      stats = [
        { label: 'Total Reviews Received', value: String(feedbacks.length) },
        { label: 'Average Rating Score', value: `${averageRating} / 5.0` }
      ];
    } else if (type === 'colleges') {
      // Map colleges stats
      const colMap: Record<string, { regs: number; attendees: number }> = {};
      registrations.forEach(r => {
        if (!colMap[r.collegeName]) colMap[r.collegeName] = { regs: 0, attendees: 0 };
        colMap[r.collegeName].regs++;
        if (r.status === 'Attended') colMap[r.collegeName].attendees++;
      });
      reportData = Object.entries(colMap).map(([colName, data], i) => ({
        Sl: i + 1,
        'College Name': colName,
        'Total Registered': data.regs,
        'Verified Attendance': data.attendees,
        'Attendance %': data.regs > 0 ? `${Math.round((data.attendees / data.regs) * 100)}%` : '0%'
      }));
      title = 'College-wise Registration & Turnout Analytics';
      columns = ['Sl', 'College Name', 'Total Registered', 'Verified Attendance', 'Attendance %'];
      rows = reportData.map(r => Object.values(r));
      stats = [
        { label: 'Participating Nodes', value: String(reportData.length) }
      ];
    } else {
      // Events report
      reportData = events.map((e, i) => {
        const regsForEvt = registrations.filter(r => r.eventId === e.id).length;
        const attendeesForEvt = registrations.filter(r => r.eventId === e.id && r.status === 'Attended').length;
        return {
          Sl: i + 1,
          'Event Title': e.title,
          Category: e.category,
          Date: e.date,
          Venue: e.venue,
          State: e.status.toUpperCase(),
          Registrations: regsForEvt,
          Attendees: e.status === 'completed' ? attendeesForEvt : 'N/A'
        };
      });
      title = 'Campus Developer Activity Event Index';
      columns = ['Sl', 'Event Title', 'Category', 'Date', 'Venue', 'State', 'Registrations', 'Attendees'];
      rows = reportData.map(r => Object.values(r));
    }

    if (format === 'csv') {
      exportToCSV(reportData, `${type}_report_${Date.now()}`);
    } else if (format === 'excel') {
      exportToExcel(reportData, `${type}_report_${Date.now()}`);
    } else {
      exportToPDF(title, columns, rows, stats);
    }
  };

  // Pre-calculate data for analytics SVG charts
  const registrationTrendData = useMemo(() => {
    // Registrations over last months
    return [
      { month: 'Feb', count: 320 },
      { month: 'Mar', count: 480 },
      { month: 'Apr', count: 640 },
      { month: 'May', count: 820 },
      { month: 'Jun', count: 1100 },
      { month: 'Jul', count: totalRegistrationsCount }
    ];
  }, [totalRegistrationsCount]);

  const collegeDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    registrations.forEach(r => {
      counts[r.collegeName] = (counts[r.collegeName] || 0) + 1;
    });
    // sort and take top 4
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [registrations]);

  const branchDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    registrations.forEach(r => {
      let branchName = r.branch;
      if (branchName.toLowerCase().includes('mca')) branchName = 'MCA';
      else if (branchName.toLowerCase().includes('computer science') || branchName.toLowerCase().includes('cse')) branchName = 'CSE';
      else if (branchName.toLowerCase().includes('information') || branchName.toLowerCase().includes('is')) branchName = 'ISE';
      else branchName = 'Other';
      
      counts[branchName] = (counts[branchName] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [registrations]);

  // Unique lists of students (for students directory)
  const studentsList = useMemo(() => {
    const map = new Map<string, StudentRegistration>();
    registrations.forEach(r => {
      // Keep the latest record
      map.set(r.email.toLowerCase(), r);
    });
    return Array.from(map.values());
  }, [registrations]);

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)] bg-gray-50">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 p-4 shrink-0">
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
          {sidebarLinks.map(link => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 w-auto lg:w-full text-left ${
                  isActive
                    ? 'bg-google-blue text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* DASHBOARD CONTENT BODY */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-8">
        
        {/* Dynamic header row depending on tab */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200">
          <div>
            <span className="text-[10px] font-bold text-google-blue uppercase tracking-widest font-mono">Control Terminal</span>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              {activeTab === 'dashboard' && 'Executive Analytics Overview'}
              {activeTab === 'registrations' && 'Community Registration Logs'}
              {activeTab === 'students' && 'Verified Student Directory'}
              {activeTab === 'events' && 'Ambassador Event Scheduler'}
              {activeTab === 'attendance' && 'Live Attendance Marker'}
              {activeTab === 'feedback' && 'Student Feedback Analytics'}
              {activeTab === 'reports' && 'Customized Reports Exporter'}
            </h1>
          </div>

          <div className="flex gap-2">
            {activeTab === 'events' && (
              <button
                onClick={() => setShowAddEventModal(true)}
                className="flex items-center space-x-1.5 px-4 py-2.5 bg-google-blue text-white rounded-xl text-xs font-bold shadow-xs hover:bg-google-blue-hover transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create Technical Event</span>
              </button>
            )}
            
            <button
              onClick={() => handleDownloadReport(activeTab === 'dashboard' ? 'events' : activeTab as any, 'pdf')}
              className="flex items-center space-x-1.5 px-4 py-2.5 border border-gray-300 hover:border-gray-400 bg-white text-gray-700 rounded-xl text-xs font-bold shadow-xs transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Print PDF Summary</span>
            </button>
          </div>
        </div>

        {/* ======================================= */}
        {/* TAB 1: EXECUTIVE ANALYTICS OVERVIEW */}
        {/* ======================================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              
              {/* Total Registered Students */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Unique Students</p>
                <div className="flex justify-between items-end">
                  <span className="text-2xl sm:text-3xl font-extrabold text-google-blue">{totalStudents}</span>
                  <Users className="w-6 h-6 text-google-blue/20 shrink-0" />
                </div>
              </div>

              {/* Live Upcoming Events */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Upcoming Sessions</p>
                <div className="flex justify-between items-end">
                  <span className="text-2xl sm:text-3xl font-extrabold text-google-green">{activeEventsCount}</span>
                  <Calendar className="w-6 h-6 text-google-green/20 shrink-0" />
                </div>
              </div>

              {/* Total Registrations */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Registers Ingested</p>
                <div className="flex justify-between items-end">
                  <span className="text-2xl sm:text-3xl font-extrabold text-google-yellow">{totalRegistrationsCount}</span>
                  <ClipboardCheck className="w-6 h-6 text-google-yellow/20 shrink-0" />
                </div>
              </div>

              {/* Attendance Rating */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Turnout Attendance %</p>
                <div className="flex justify-between items-end">
                  <span className="text-2xl sm:text-3xl font-extrabold text-google-red">{attendanceMetrics.percentage}%</span>
                  <TrendingUp className="w-6 h-6 text-google-red/20 shrink-0" />
                </div>
              </div>

              {/* Average Course Star Rating */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs col-span-2 lg:col-span-1 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Overall Sentiment</p>
                <div className="flex justify-between items-end">
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900">{averageRating} ★</span>
                  <Star className="w-6 h-6 text-google-yellow/20 shrink-0" />
                </div>
              </div>
            </div>

            {/* Pristine SVG Analytics Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Chart 1: Registration Trend Area Graph (7 columns) */}
              <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">Student Growth & Ingestion Trend</h3>
                  <p className="text-xs text-gray-500 font-light">Total cumulatively verified student registrations over current semester.</p>
                </div>
                
                {/* SVG Line/Area Chart */}
                <div className="relative w-full h-56 pt-2">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Background Grid Lines */}
                    <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f3f4" strokeWidth="1" />
                    <line x1="0" y1="90" x2="500" y2="90" stroke="#f1f3f4" strokeWidth="1" />
                    <line x1="0" y1="140" x2="500" y2="140" stroke="#f1f3f4" strokeWidth="1" />
                    
                    {/* Area Polygon */}
                    <polygon
                      points="10,180 100,160 190,130 280,100 370,70 460,30 460,180 10,180"
                      fill="rgba(66, 133, 244, 0.08)"
                    />
                    
                    {/* Line path */}
                    <path
                      d="M 10 180 L 100 160 L 190 130 L 280 100 L 370 70 L 460 30"
                      fill="none"
                      stroke="#4285F4"
                      strokeWidth="3.5"
                    />

                    {/* Data Indicator Nodes */}
                    <circle cx="10" cy="180" r="5" fill="#ffffff" stroke="#4285F4" strokeWidth="2.5" />
                    <circle cx="100" cy="160" r="5" fill="#ffffff" stroke="#4285F4" strokeWidth="2.5" />
                    <circle cx="190" cy="130" r="5" fill="#ffffff" stroke="#4285F4" strokeWidth="2.5" />
                    <circle cx="280" cy="100" r="5" fill="#ffffff" stroke="#4285F4" strokeWidth="2.5" />
                    <circle cx="370" cy="70" r="5" fill="#ffffff" stroke="#4285F4" strokeWidth="2.5" />
                    <circle cx="460" cy="30" r="5" fill="#4285F4" stroke="#4285F4" strokeWidth="2.5" />
                  </svg>
                  
                  {/* Axis labels */}
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-2 px-1">
                    <span>Feb: 320</span>
                    <span>Mar: 480</span>
                    <span>Apr: 640</span>
                    <span>May: 820</span>
                    <span>Jun: 1.1k</span>
                    <span className="font-bold text-google-blue">Jul: {totalRegistrationsCount}</span>
                  </div>
                </div>
              </div>

              {/* Chart 2: College Turnout Donut Ring Chart (5 columns) */}
              <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">College Registration Turnout</h3>
                  <p className="text-xs text-gray-500 font-light">Breakdown of registration share across regional colleges.</p>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  {/* Circular donut SVG */}
                  <div className="relative w-28 h-28 shrink-0">
                    <svg className="w-full h-full rotate-270" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f3f4" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#4285F4" strokeWidth="3" strokeDasharray="45 55" strokeDashoffset="100" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#34A853" strokeWidth="3" strokeDasharray="30 70" strokeDashoffset="55" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#FBBC05" strokeWidth="3" strokeDasharray="15 85" strokeDashoffset="25" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EA4335" strokeWidth="3" strokeDasharray="10 90" strokeDashoffset="10" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-base font-bold text-gray-800">{collegeDistribution.length}</span>
                      <span className="text-[8px] text-gray-400 font-medium">Nodes</span>
                    </div>
                  </div>

                  {/* Legends list */}
                  <div className="space-y-1.5 w-full">
                    {collegeDistribution.map((col, index) => {
                      const colors = ['bg-google-blue', 'bg-google-green', 'bg-google-yellow', 'bg-google-red'];
                      return (
                        <div key={index} className="flex justify-between items-center text-xs">
                          <div className="flex items-center space-x-1.5 truncate max-w-[120px]">
                            <span className={`w-2 h-2 rounded-full ${colors[index % 4]} shrink-0`} />
                            <span className="text-gray-600 truncate text-[10px] sm:text-xs">{col.name}</span>
                          </div>
                          <span className="font-bold text-gray-800 font-mono text-[10px] sm:text-xs">{col.count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Subrow Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Chart 3: Branch-wise Participation */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">Branch-wise Student Demographics</h3>
                  <p className="text-xs text-gray-500 font-light">Breakdown of registration trends matching academic streams.</p>
                </div>

                <div className="space-y-3.5 pt-2">
                  {branchDistribution.map((branch, idx) => {
                    const colors = ['bg-google-blue', 'bg-google-green', 'bg-google-yellow', 'bg-google-red'];
                    const pct = Math.max(Math.round((branch.count / totalRegistrationsCount) * 100), 10);
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-gray-700">{branch.name}</span>
                          <span className="text-gray-500 font-mono">{branch.count} students ({pct}%)</span>
                        </div>
                        <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden border border-gray-200">
                          <div className={`h-full ${colors[idx % 4]} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Chart 4: Student Interest Pathways */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">Top Interactive Tech Pathways</h3>
                  <p className="text-xs text-gray-500 font-light">Cumulative distribution of fields of interest chosen by students.</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    { label: 'Generative AI', val: '45%', color: 'border-google-blue text-google-blue' },
                    { label: 'Cloud native & GKE', val: '38%', color: 'border-google-green text-google-green' },
                    { label: 'Kotlin & Android', val: '32%', color: 'border-google-yellow text-google-yellow' },
                    { label: 'Modern Web Engineering', val: '28%', color: 'border-google-red text-google-red' }
                  ].map((item, i) => (
                    <div key={i} className={`p-4 border border-dashed rounded-2xl ${item.color} text-center space-y-1.5 bg-gray-50/20`}>
                      <span className="block text-2xl font-black font-sans">{item.val}</span>
                      <span className="text-[10px] text-gray-500 font-semibold tracking-wide uppercase">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick-look tables bottom */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">Recent Registrations Activity</h3>
                <button onClick={() => setActiveTab('registrations')} className="text-xs font-semibold text-google-blue hover:underline">View All logs →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-gray-50 text-gray-700 uppercase font-mono tracking-wider border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-3">Full Name</th>
                      <th className="px-5 py-3">Enrolled College</th>
                      <th className="px-5 py-3">Target Event</th>
                      <th className="px-5 py-3">Reg Date</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {registrations.slice(0, 5).map(reg => (
                      <tr key={reg.id} className="hover:bg-gray-50/50">
                        <td className="px-5 py-3 font-semibold text-gray-900">{reg.fullName}</td>
                        <td className="px-5 py-3 text-gray-600 font-light">{reg.collegeName}</td>
                        <td className="px-5 py-3 text-gray-600 font-semibold truncate max-w-[200px]">{reg.eventTitle}</td>
                        <td className="px-5 py-3 text-gray-500 font-mono">{reg.registrationDate}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                            reg.status === 'Attended' ? 'bg-google-green/10 text-google-green' :
                            reg.status === 'Absent' ? 'bg-google-red/10 text-google-red' :
                            'bg-google-blue/10 text-google-blue'
                          }`}>
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 2: REGISTRATION LOGS */}
        {/* ======================================= */}
        {activeTab === 'registrations' && (
          <div className="space-y-6 animate-fade-in">
            {/* Search and Filters row */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-grow w-full">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search registers by name, email, college..."
                  value={registrationSearch}
                  onChange={e => setRegistrationSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                />
              </div>

              <div className="flex gap-2 w-full sm:w-auto shrink-0">
                <select
                  value={registrationEventFilter}
                  onChange={e => setRegistrationEventFilter(e.target.value)}
                  className="bg-white border border-gray-200 px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none text-gray-700"
                >
                  <option value="All">All Events</option>
                  {events.map(e => (
                    <option key={e.id} value={e.id}>{e.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Registrations List table */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-gray-50 text-gray-700 uppercase font-mono tracking-wider border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-3.5">Name</th>
                      <th className="px-5 py-3.5">Contact Email</th>
                      <th className="px-5 py-3.5">College Node</th>
                      <th className="px-5 py-3.5">Target Event</th>
                      <th className="px-5 py-3.5">Registration Date</th>
                      <th className="px-5 py-3.5 text-center">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {registrations
                      .filter(reg => {
                        const matchesSearch = 
                          reg.fullName.toLowerCase().includes(registrationSearch.toLowerCase()) ||
                          reg.email.toLowerCase().includes(registrationSearch.toLowerCase()) ||
                          reg.collegeName.toLowerCase().includes(registrationSearch.toLowerCase());
                        
                        const matchesEvent = registrationEventFilter === 'All' ? true : reg.eventId === registrationEventFilter;
                        return matchesSearch && matchesEvent;
                      })
                      .map(reg => (
                        <tr key={reg.id} className="hover:bg-gray-50/50">
                          <td className="px-5 py-3.5 font-bold text-gray-900">{reg.fullName}</td>
                          <td className="px-5 py-3.5 text-gray-500 font-mono">{reg.email}</td>
                          <td className="px-5 py-3.5 text-gray-600 font-light">{reg.collegeName}</td>
                          <td className="px-5 py-3.5 text-gray-600 font-semibold truncate max-w-[180px]">{reg.eventTitle}</td>
                          <td className="px-5 py-3.5 text-gray-500 font-mono">{reg.registrationDate}</td>
                          <td className="px-5 py-3.5 text-center">
                            <button
                              onClick={() => handleToggleAttendance(reg.id, reg.status)}
                              className={`px-3 py-1 rounded-full font-bold text-[9px] cursor-pointer transition-all ${
                                reg.status === 'Attended' ? 'bg-google-green/10 text-google-green border border-google-green/30' :
                                reg.status === 'Absent' ? 'bg-google-red/10 text-google-red border border-google-red/30' :
                                'bg-google-blue/10 text-google-blue border border-google-blue/30'
                              }`}
                              title="Click to toggle status cycle"
                            >
                              {reg.status}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 3: VERIFIED STUDENT DIRECTORY */}
        {/* ======================================= */}
        {activeTab === 'students' && (
          <div className="space-y-6 animate-fade-in">
            {/* Search controls */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Filter enrolled students by name, email, college, or stream..."
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
              />
            </div>

            {/* Students Grid cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studentsList
                .filter(student => {
                  return (
                    student.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
                    student.email.toLowerCase().includes(studentSearch.toLowerCase()) ||
                    student.collegeName.toLowerCase().includes(studentSearch.toLowerCase()) ||
                    student.branch.toLowerCase().includes(studentSearch.toLowerCase())
                  );
                })
                .map(student => (
                  <div key={student.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs hover:border-gray-300 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">{student.fullName}</h4>
                        <p className="text-[10px] text-gray-400 font-mono">{student.email}</p>
                      </div>
                      <span className="text-[10px] font-bold text-google-blue bg-google-blue/10 px-2 py-0.5 rounded font-mono uppercase">
                        {student.year}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-50 pt-3">
                      <p><strong className="font-semibold text-gray-800">Node College:</strong> {student.collegeName}</p>
                      <p><strong className="font-semibold text-gray-800">Branch stream:</strong> {student.branch}</p>
                      <p><strong className="font-semibold text-gray-800">Geographic Node:</strong> {student.area}, {student.city}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {student.areaOfInterest.slice(0, 3).map((interest, i) => (
                        <span key={i} className="text-[9px] font-semibold text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-200">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 4: EVENT MANAGER */}
        {/* ======================================= */}
        {activeTab === 'events' && (
          <div className="space-y-6 animate-fade-in">
            {/* Events grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map(evt => {
                const isUpcoming = evt.status === 'upcoming';
                return (
                  <div key={evt.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between">
                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold uppercase text-google-blue bg-google-blue/10 px-2 py-0.5 rounded">
                            {evt.category}
                          </span>
                          <h4 className="font-bold text-gray-900 text-base">{evt.title}</h4>
                        </div>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                          isUpcoming ? 'bg-google-green/10 text-google-green' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {evt.status}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 leading-normal font-light">{evt.description}</p>

                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 border-t border-gray-50 pt-3">
                        <p><strong>Scheduled:</strong> {evt.date}</p>
                        <p><strong>Venue Location:</strong> {evt.venue}</p>
                        <p><strong>Capacity Alloc:</strong> {evt.seatsTotal} tickets</p>
                        {isUpcoming ? (
                          <p><strong>Registered Rate:</strong> {evt.seatsTotal - evt.seatsLeft} students</p>
                        ) : (
                          <p><strong>Post Sentiment:</strong> {evt.rating} ★</p>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-0 border-t border-gray-50/50 flex gap-2">
                      <button
                        onClick={() => {
                          setAppState(prev => ({ ...prev, currentView: 'event-details', selectedEventId: evt.id }));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full py-2 bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-lg text-xs font-semibold text-gray-700"
                      >
                        Launch Preview
                      </button>
                      {isUpcoming && (
                        <button
                          onClick={() => {
                            setEvents(prev =>
                              prev.map(item => (item.id === evt.id ? { ...item, status: 'completed', rating: 4.8, attendedCount: evt.seatsTotal - evt.seatsLeft } : item))
                            );
                          }}
                          className="w-full py-2 bg-google-green text-white rounded-lg text-xs font-semibold hover:bg-green-600 shadow-xs"
                        >
                          Archive & Complete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 5: ATTENDANCE CHECK */}
        {/* ======================================= */}
        {activeTab === 'attendance' && (
          <div className="space-y-6 animate-fade-in">
            {/* Event picker header */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs space-y-4">
              <label className="block text-xs font-bold text-gray-500 uppercase">Select Target Workshop Node</label>
              <select
                value={attendanceEventSelection}
                onChange={e => setAttendanceEventSelection(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 px-3 py-2.5 rounded-xl text-sm font-semibold focus:outline-none"
              >
                {events.map(e => (
                  <option key={e.id} value={e.id}>
                    [{e.category}] {e.title} ({e.status.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {/* Attendance checklist */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-gray-50 text-gray-700 uppercase font-mono tracking-wider border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-3.5">Student Attendee Name</th>
                      <th className="px-5 py-3.5">Email Handle</th>
                      <th className="px-5 py-3.5">College Affiliation</th>
                      <th className="px-5 py-3.5 text-center">Interactive Attendance Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {registrations
                      .filter(reg => reg.eventId === attendanceEventSelection)
                      .map(reg => (
                        <tr key={reg.id} className="hover:bg-gray-50/50">
                          <td className="px-5 py-3.5 font-bold text-gray-900">{reg.fullName}</td>
                          <td className="px-5 py-3.5 text-gray-500 font-mono">{reg.email}</td>
                          <td className="px-5 py-3.5 text-gray-600 font-light">{reg.collegeName}</td>
                          <td className="px-5 py-3.5 text-center flex justify-center gap-2">
                            <button
                              onClick={() => {
                                setRegistrations(prev =>
                                  prev.map(item => (item.id === reg.id ? { ...item, status: 'Attended' } : item))
                                );
                              }}
                              className={`px-3 py-1.5 rounded-xl font-bold text-[10px] flex items-center space-x-1 ${
                                reg.status === 'Attended'
                                  ? 'bg-google-green text-white shadow-xs'
                                  : 'bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100'
                              }`}
                            >
                              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>Attended</span>
                            </button>
                            <button
                              onClick={() => {
                                setRegistrations(prev =>
                                  prev.map(item => (item.id === reg.id ? { ...item, status: 'Absent' } : item))
                                );
                              }}
                              className={`px-3 py-1.5 rounded-xl font-bold text-[10px] flex items-center space-x-1 ${
                                reg.status === 'Absent'
                                  ? 'bg-google-red text-white shadow-xs'
                                  : 'bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100'
                              }`}
                            >
                              <XCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>Absent</span>
                            </button>
                          </td>
                        </tr>
                      ))}

                    {registrations.filter(reg => reg.eventId === attendanceEventSelection).length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center py-12 text-gray-400 font-light">
                          No student registrations ingested for this particular workshop yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 6: STUDENT REVIEWS */}
        {/* ======================================= */}
        {activeTab === 'feedback' && (
          <div className="space-y-6 animate-fade-in">
            {/* Search filter reviews */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reviews by name, keyword, or course topic..."
                value={feedbackSearch}
                onChange={e => setFeedbackSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
              />
            </div>

            {/* Feedback Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {feedbacks
                .filter(f => {
                  return (
                    f.studentName.toLowerCase().includes(feedbackSearch.toLowerCase()) ||
                    f.comments.toLowerCase().includes(feedbackSearch.toLowerCase()) ||
                    f.eventTitle.toLowerCase().includes(feedbackSearch.toLowerCase())
                  );
                })
                .map(f => (
                  <div key={f.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
                    <div className="flex justify-between items-start border-b border-gray-50 pb-3">
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">{f.studentName}</h4>
                        <p className="text-[10px] text-gray-400 font-medium truncate max-w-[150px]">{f.collegeName}</p>
                      </div>
                      <div className="flex items-center space-x-1 text-google-yellow font-bold text-xs bg-google-yellow/5 border border-google-yellow/10 px-2.5 py-0.5 rounded-full">
                        <span>{f.rating}.0</span>
                        <Star className="w-3.5 h-3.5 fill-google-yellow" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-google-blue bg-google-blue/10 px-2 py-0.5 rounded-full font-mono uppercase">
                        {f.eventTitle}
                      </span>
                      <p className="text-xs text-gray-600 leading-relaxed font-light italic mt-1.5">
                        "{f.comments}"
                      </p>
                    </div>

                    <p className="text-[9px] text-right text-gray-400 font-mono font-medium">{f.date}</p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 7: REPORTS ENGINE */}
        {/* ======================================= */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-3xl shadow-xs space-y-6">
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">Verified Compliance & Accreditation Generator</h3>
                <p className="text-xs text-gray-500 font-light">
                  Export structured university records in CSV, Excel or print layouts. These reports satisfy formal NBA, NAAC and internal Board reviews.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {[
                  { id: 'registrations', title: 'Student Registrations', desc: 'Complete logs of student contacts, interests, colleges, and selected workshops.' },
                  { id: 'attendance', title: 'Verified Attendance', desc: 'Strict index of students marked with completed attendance rosters.' },
                  { id: 'feedback', title: 'Student Sentiment Reviews', desc: 'Roster of ratings, reviews comments, and workshop evaluations.' },
                  { id: 'colleges', title: 'College-wise Breakdown', desc: 'Share counts and attendance turnout rates segmented by partner nodes.' },
                  { id: 'events', title: 'Event Activity Index', desc: 'Details of conducted sessions, capacities, dates, and average ratings.' }
                ].map(rep => (
                  <div key={rep.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-bold uppercase text-google-blue font-mono">MODULE REPORT</span>
                      <h4 className="font-extrabold text-gray-900 text-sm">{rep.title}</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed">{rep.desc}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-2">
                      <button
                        onClick={() => handleDownloadReport(rep.id as any, 'csv')}
                        className="py-1.5 bg-white border border-gray-200 hover:border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:text-gray-900 text-center"
                      >
                        CSV
                      </button>
                      <button
                        onClick={() => handleDownloadReport(rep.id as any, 'excel')}
                        className="py-1.5 bg-white border border-gray-200 hover:border-gray-300 rounded-lg text-[10px] font-bold text-gray-700 hover:text-gray-900 text-center"
                      >
                        EXCEL
                      </button>
                      <button
                        onClick={() => handleDownloadReport(rep.id as any, 'pdf')}
                        className="py-1.5 bg-google-blue hover:bg-google-blue-hover rounded-lg text-[10px] font-bold text-white text-center shadow-xs"
                      >
                        PRINT
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* CREATE EVENT MODAL DIALOG */}
      {showAddEventModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-gray-900 text-lg">Add Campus Event</h3>
              <button onClick={() => setShowAddEventModal(false)} className="text-gray-400 hover:text-gray-900 text-2xl font-semibold">×</button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-5">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600 uppercase">Event Title</label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={e => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Kotlin Jetpack Compose Bootcamp"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-google-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Category</label>
                  <select
                    value={newEvent.category}
                    onChange={e => setNewEvent(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                  >
                    <option>AI</option>
                    <option>Cloud</option>
                    <option>Android</option>
                    <option>Web</option>
                    <option>Cyber Security</option>
                    <option>Data Analytics</option>
                    <option>Machine Learning</option>
                    <option>Hackathons</option>
                    <option>Career Sessions</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Capacity (Seats)</label>
                  <input
                    type="number"
                    value={newEvent.seatsTotal}
                    onChange={e => setNewEvent(prev => ({ ...prev, seatsTotal: Number(e.target.value) }))}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Scheduled Date</label>
                  <input
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={e => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Time Slot</label>
                  <input
                    type="text"
                    value={newEvent.time}
                    onChange={e => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                    placeholder="e.g. 10:00 AM - 04:00 PM"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600 uppercase">Location / Venue</label>
                <input
                  type="text"
                  value={newEvent.venue}
                  onChange={e => setNewEvent(prev => ({ ...prev, venue: e.target.value }))}
                  placeholder="e.g. MCA Lab, Department of Computer Applications"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600 uppercase">Summary Description</label>
                <textarea
                  required
                  value={newEvent.description}
                  onChange={e => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter a brief marketing summary description..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none min-h-[80px]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-600 uppercase">Eligibility Requirement</label>
                <input
                  type="text"
                  value={newEvent.eligibility}
                  onChange={e => setNewEvent(prev => ({ ...prev, eligibility: e.target.value }))}
                  placeholder="e.g. Pre-final & Final year BCA/MCA students."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-google-blue hover:bg-google-blue-hover text-white py-3 rounded-xl font-bold text-sm shadow-xs transition-all"
              >
                Schedule & Broadcast Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
