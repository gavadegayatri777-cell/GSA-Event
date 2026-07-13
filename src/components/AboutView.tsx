import { useState } from 'react';
import { Award, ShieldAlert, CheckCircle2, ChevronDown, ChevronUp, Layers, HelpCircle, Activity, Lightbulb, TrendingUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function AboutView() {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(prev => (prev === id ? null : id));
  };

  const objectives = [
    { title: 'Data-Driven Choices', desc: 'Synthesize student participation and feedback rates to help organizers design higher-impact developer workshops.', icon: <TrendingUp className="w-5 h-5 text-google-blue" /> },
    { title: 'Event Access Automation', desc: 'Standardize register lists, attendance capture, and automated credential issuance in a unified dashboard.', icon: <CheckCircle2 className="w-5 h-5 text-google-green" /> },
    { title: 'Resource Accessibility', desc: 'Distribute cloud credits, study materials, and direct recruiting pipelines to students.', icon: <Lightbulb className="w-5 h-5 text-google-yellow" /> },
    { title: 'Program Governance', desc: 'Give Google developer managers unified telemetry to review engagement levels across multiple campus locations.', icon: <Layers className="w-5 h-5 text-google-red" /> }
  ];

  const workflowSteps = [
    { step: '01', title: 'Schedule & Design', desc: 'Ambassadors construct events, schedule speakers, define syllabus requirements, and set ticket allocations.' },
    { step: '02', title: 'Register & Review', desc: 'Students browse open bootcamps, input fields under validation, select preferences, and secure registration tickets.' },
    { step: '03', title: 'Execute & Record', desc: 'During sessions, administrators verify entry logs and check off attendance status records on real-time mobile tables.' },
    { step: '04', title: 'Synthesize & Report', desc: 'The feedback engine processes student reviews, generates analytical trends, and compiles printable CSV/PDF datasets.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-google-blue tracking-widest uppercase bg-google-blue/10 px-3.5 py-1.5 rounded-full">ACADEMIC MCA INITIATIVE</span>
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          About Campus Event Analytics
        </h1>
        <p className="text-lg text-gray-600 font-light leading-relaxed">
          Discover how our unified analytics ecosystem organizes digital events and empowers student developers under the Google Student Ambassador Program.
        </p>
      </div>

      {/* Mission / Vision / GSA Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold text-google-blue uppercase tracking-widest">Our Mandate</span>
            <h2 className="text-2xl font-bold text-gray-900">Mission & Vision</h2>
            <p className="text-sm text-gray-600 leading-relaxed font-light">
              Our <strong>Mission</strong> is to bridge the educational gap between university syllabi and modern software engineering requirements. We provide student developers with barrier-free access to cloud infrastructure, machine learning, and certified expert guidance.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed font-light">
              Our <strong>Vision</strong> is to establish a data-driven community ecosystem where academic networks leverage automated analytics. This helps track student growth pathways and predict industrial recruitment trends with high confidence.
            </p>
          </div>
          <div className="p-4 bg-google-blue/5 border border-google-blue/10 rounded-2xl flex items-start space-x-3">
            <Award className="w-5 h-5 text-google-blue shrink-0 mt-0.5" />
            <p className="text-xs text-gray-700 leading-relaxed">
              Standardized metrics compiled by our platform directly support key outcomes required for National Board of Accreditation (NBA) and NAAC college reviews.
            </p>
          </div>
        </div>

        <div className="bg-gray-900 text-white p-8 rounded-3xl flex flex-col justify-between space-y-8 relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-google-blue/20 rounded-full blur-2xl" />
          
          <div className="space-y-4">
            <span className="text-xs font-bold text-google-yellow uppercase tracking-widest">The Catalyst</span>
            <h2 className="text-2xl font-bold text-white">Google Student Ambassador Program</h2>
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              Google Student Ambassadors (GSAs) are passionate student leaders on campuses worldwide. They bridge the gap between academic theory and developers’ real-world demands.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              This platform serves as their digital operating terminal. It enables GSAs to manage resource distribution, record student attendance, solicit feedback, and generate analytics dashboards to share with regional Google Developer Program managers.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 border-t border-gray-800">
            <div>
              <span className="block text-xl font-bold text-google-yellow">20+</span>
              <span className="text-[10px] uppercase text-gray-400">Ambassador Nodes</span>
            </div>
            <div className="w-px h-8 bg-gray-800" />
            <div>
              <span className="block text-xl font-bold text-google-green">100%</span>
              <span className="text-[10px] uppercase text-gray-400">Free Access</span>
            </div>
            <div className="w-px h-8 bg-gray-800" />
            <div>
              <span className="block text-xl font-bold text-google-blue">3K+</span>
              <span className="text-[10px] uppercase text-gray-400">Certified Alumni</span>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-google-green tracking-widest uppercase">STRATEGIC GOALS</span>
          <h2 className="text-2xl font-bold text-gray-900">Key Platform Objectives</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {objectives.map((obj, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs hover:border-gray-300 transition-colors space-y-3 flex flex-col justify-between">
              <div className="p-2.5 bg-gray-50 border border-gray-200 rounded-xl w-fit">
                {obj.icon}
              </div>
              <div className="space-y-1 mt-2">
                <h3 className="font-bold text-gray-900 text-sm">{obj.title}</h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed">{obj.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Workflow Timeline */}
      <section className="bg-gray-50 rounded-3xl border border-gray-200 p-8 md:p-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-google-blue tracking-widest uppercase">LIFECYCLE</span>
          <h2 className="text-2xl font-bold text-gray-900">Platform Operating Workflow</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {workflowSteps.map((step, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs relative z-10 space-y-3">
              <span className="block text-3xl font-extrabold font-mono text-gray-200">{step.step}</span>
              <h3 className="font-bold text-gray-900 text-sm">{step.title}</h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stakeholder Benefits Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-google-yellow tracking-widest uppercase">MUTUAL VALUE</span>
          <h2 className="text-2xl font-bold text-gray-900 mt-1">Dual-Stakeholder Value Delivery</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Student Benefits */}
          <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-xs space-y-5">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
              <span className="p-2 bg-google-blue/10 text-google-blue rounded-lg">
                <Activity className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-gray-900 text-base">Key Benefits for Students</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Direct mentorship from certified Google Solution Architects, Engineers, and Advocates.',
                'Access to study pathways in Cloud Engineering, Generative AI, and Kotlin development.',
                'Free Google Cloud credits, code repositories, and hands-on laboratory access.',
                'Automated generation of credentials that are easy to share on professional networks like LinkedIn.'
              ].map((item, index) => (
                <li key={index} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-google-green shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-700 leading-relaxed font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Organizer Benefits */}
          <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-xs space-y-5">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
              <span className="p-2 bg-google-green/10 text-google-green rounded-lg">
                <Layers className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-gray-900 text-base">Key Benefits for Organizers</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Say goodbye to manual spreadsheets. Automate student records and track attendance dynamically.',
                'Keep tabs on registration curves, college turnouts, and performance scores in real time.',
                'Export detailed CSV or printable PDF summaries for department heads and NAAC auditors.',
                'Get aggregated insights on student satisfaction and topic demands to plan next actions.'
              ].map((item, index) => (
                <li key={index} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-google-blue shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-700 leading-relaxed font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-1">
          <HelpCircle className="w-8 h-8 text-google-blue mx-auto" />
          <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <p className="text-xs text-gray-500 font-light">Have questions about the program or platform? Explore answers here.</p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isExpanded = expandedFAQ === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all shadow-xs hover:border-gray-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex justify-between items-center px-6 py-4.5 text-left focus:outline-none"
                >
                  <span className="font-medium text-gray-900 text-sm sm:text-base flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase font-mono bg-gray-100 text-gray-500 px-2 py-0.5 rounded shrink-0">
                      {faq.category}
                    </span>
                    {faq.question}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-600 border-t border-gray-100 bg-gray-50/50 leading-relaxed font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
