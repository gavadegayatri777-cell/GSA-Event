import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Globe, Github, Youtube } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      tempErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email format';
    }
    if (!formData.message.trim()) tempErrors.message = 'Please input your support message';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate messaging dispatch
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-google-blue uppercase tracking-widest bg-google-blue/10 px-3 py-1 rounded-full">COMMUNITY SUPPORT</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Get in Touch with GSAs
        </h1>
        <p className="text-sm text-gray-500 font-light leading-relaxed">
          Have an inquiry, technical feedback, or wish to host Google workshops at your specific college node? Drop us a line!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-xs">
          {submitted ? (
            <div className="text-center py-10 space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-google-green/10 text-google-green rounded-full animate-pulse-ring">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900">Message Dispatched!</h3>
                <p className="text-xs text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
                  Thanks for getting in touch. A Student Ambassador will review your feedback and get back to you within 24 hours.
                </p>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: 'General Question', message: '' });
                }}
                className="px-6 py-2 bg-google-blue text-white text-xs font-bold rounded-full hover:bg-google-blue-hover shadow-xs transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                  {errors.name && <p className="text-xs text-google-red font-semibold">{errors.name}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-600 uppercase">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="name@college.edu"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-google-red font-semibold">{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Inquiry Category</label>
                <select
                  value={formData.subject}
                  onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none font-medium text-gray-700 animate-none"
                >
                  <option>General Question</option>
                  <option>Technical Error/Bug</option>
                  <option>Sponsorship / Host Session Request</option>
                  <option>Speaker Application</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600 uppercase">Your Message</label>
                <textarea
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="How can our community help you?"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none min-h-[140px]"
                />
                {errors.message && <p className="text-xs text-google-red font-semibold">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-google-blue hover:bg-google-blue-hover text-white rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-xs transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Submit Form Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Contact info & map placeholder (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
            <h3 className="font-extrabold text-gray-900 text-sm sm:text-base border-b border-gray-100 pb-2.5">Organizers Hub</h3>
            
            <ul className="space-y-4">
              <li className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-google-red shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase font-mono block">COMMUNITY LOCATION</span>
                  <p className="text-xs text-gray-600 font-light">
                    Google Developer Space, central Tech Campus, Block 5, Outer Ring Road, Bangalore, India 560103.
                  </p>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-google-blue shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase font-mono block">SUPPORT MAIL</span>
                  <p className="text-xs text-google-blue font-semibold hover:underline">
                    gsa-support@google.com
                  </p>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <Phone className="w-5 h-5 text-google-green shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase font-mono block">HOTLINE NUMBER</span>
                  <p className="text-xs text-gray-600 font-semibold">
                    +91 98765 43210
                  </p>
                </div>
              </li>
            </ul>

            <div className="border-t border-gray-100 pt-5 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase font-mono block">Follow Community Nodes</span>
              <div className="flex gap-2.5">
                <a href="https://developers.google.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-500 hover:text-google-blue transition-colors shadow-xs">
                  <Globe className="w-4 h-4" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-500 hover:text-gray-900 transition-colors shadow-xs">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-500 hover:text-google-red transition-colors shadow-xs">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Styled Map Placeholder */}
          <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden p-3 shadow-xs h-60 relative flex flex-col justify-end">
            {/* Visual Grid Lines simulating a map */}
            <div className="absolute inset-0 bg-gray-50/50 flex flex-col justify-between p-4">
              <div className="flex justify-between w-full h-full opacity-30 border-b border-r border-gray-300 pointer-events-none">
                <div className="w-1/3 border-r border-gray-300" />
                <div className="w-1/3 border-r border-gray-300" />
              </div>
            </div>
            
            {/* Location pointer pin */}
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <div className="w-8 h-8 rounded-full bg-google-red/15 flex items-center justify-center animate-pulse-ring">
                <MapPin className="w-5 h-5 text-google-red" />
              </div>
              <span className="text-[10px] font-extrabold bg-gray-900 text-white px-2 py-0.5 rounded shadow-md mt-2 font-mono">
                GOOGLE HUB, BLR
              </span>
            </div>

            <div className="relative z-10 bg-white/90 backdrop-blur-xs border border-gray-200/80 p-3 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[9px] font-bold text-gray-400 uppercase font-mono">Interactive Map Node</span>
                <p className="text-[10px] font-bold text-gray-900 leading-tight">Bangalore Central Developer Hub</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold text-google-blue bg-google-blue/10 px-2.5 py-1.5 rounded-xl border border-google-blue/20"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
