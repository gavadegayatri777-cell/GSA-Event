import { CampusEvent, Testimonial, FAQItem, StudentRegistration, StudentFeedback } from './types';

export const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'Google GenAI Hackathon 2026',
    category: 'Hackathons',
    description: 'Collaborate with fellow developers to build innovative AI applications using the Gemini API and Firebase.',
    fullDescription: 'The Google GenAI Hackathon is the flagship event for Google Student Ambassadors this semester. It brings together programmers, designers, and domain experts to collaborate over 48 hours to solve real-world problems using Google’s advanced Gemini API models. Participants will receive mentorship from Google engineers, cloud credits, and a chance to win exciting prizes.',
    date: '2026-07-25',
    time: '09:00 AM - 06:00 PM',
    venue: 'Main Auditorium, Google Developer Hub',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 150,
    seatsLeft: 34,
    status: 'upcoming',
    eligibility: 'All Engineering, BCA, MCA, and BSC IT students with a passion for coding and AI.',
    speakers: [
      {
        name: 'Dr. Aarav Mehta',
        role: 'Senior Developer Advocate, AI/ML',
        company: 'Google India',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        bio: 'Dr. Aarav Mehta has over 12 years of experience in artificial intelligence and has been working with Google developers globally on large language model integration.',
      },
      {
        name: 'Srishti Sen',
        role: 'Tech Lead, Firebase Team',
        company: 'Google',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        bio: 'Srishti helps developers build scale-ready web applications using Firebase and Google Cloud serverless platforms.',
      }
    ],
    agenda: [
      { time: '09:00 AM', title: 'Opening Keynote & Team Formation', description: 'Overview of Gemini models, hackathon rules, and workspace assignments.' },
      { time: '12:00 PM', title: 'Firebase Integration Bootcamp', description: 'Hands-on session on setting up firestore database and user authentication.' },
      { time: '04:00 PM', title: 'First Pitch & Mentor Round', description: 'Review project ideas and wireframes with Google Developer Experts.' }
    ],
    timeline: 'July 25 - 26, 2026'
  },
  {
    id: 'evt-2',
    title: 'Cloud Computing Bootcamp: DevOps & Kubernetes',
    category: 'Cloud',
    description: 'Learn to design, build, and deploy highly scalable containerized applications on Google Cloud Platform.',
    fullDescription: 'Become proficient in modern cloud native architectures. This full-day bootcamp walks you through Docker containerization, configuring secure Google Kubernetes Engine (GKE) clusters, deploying CI/CD pipelines, and practicing cost-effective monitoring with Google Cloud Operations suite.',
    date: '2026-07-30',
    time: '10:00 AM - 04:00 PM',
    venue: 'Seminar Hall B, Technology Campus',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 100,
    seatsLeft: 12,
    status: 'upcoming',
    eligibility: 'Intermediate knowledge of networking, operating systems, and basic terminal commands.',
    speakers: [
      {
        name: 'Rohan Sharma',
        role: 'Google Cloud Solutions Architect',
        company: 'Google Cloud Team',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        bio: 'Rohan helps global enterprises architect scalable, resilient microservice infrastructures on GCP.'
      }
    ],
    agenda: [
      { time: '10:00 AM', title: 'Introduction to Containers & Docker', description: 'Writing custom Dockerfiles and building localized images.' },
      { time: '01:00 PM', title: 'Kubernetes Orchestration on GKE', description: 'Deploying pods, services, and handling ingress controllers.' },
      { time: '03:00 PM', title: 'CI/CD Pipelines with Cloud Build', description: 'Automating code integration from GitHub repository directly to GCP.' }
    ],
    timeline: 'July 30, 2026'
  },
  {
    id: 'evt-3',
    title: 'Building Next-Gen Web with Angular 19',
    category: 'Web',
    description: 'Master the power of Angular signal-based state, modern router paradigms, and blazing-fast hydration.',
    fullDescription: 'Discover why Angular is the corporate standard for highly structured web applications. This workshop dives deep into state management using Signals, standalone components, server-side rendering (SSR), and optimizing Cumulative Layout Shift (CLS) for a flawless user experience on Chrome and mobile devices.',
    date: '2026-08-05',
    time: '02:00 PM - 05:00 PM',
    venue: 'Google Developer Space, CSE Block',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 80,
    seatsLeft: 45,
    status: 'upcoming',
    eligibility: 'Basic HTML, CSS, and intermediate JavaScript/ES6 experience is recommended.',
    speakers: [
      {
        name: 'Meera Iyer',
        role: 'Senior Web Engineer',
        company: 'Chrome Developer Relations',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
        bio: 'Meera is a core contributor to performance metrics standards on the open web and works with the Angular core team on progressive rendering.'
      }
    ],
    agenda: [
      { time: '02:00 PM', title: 'Angular Signals Explained', description: 'Transforming reactivity models from RxJS streams to reactive signals.' },
      { time: '03:30 PM', title: 'Modern Hydration & SSR', description: 'Improving Core Web Vitals using the latest server-side hydration techniques.' }
    ],
    timeline: 'August 5, 2026'
  },
  {
    id: 'evt-4',
    title: 'Jetpack Compose Masterclass for Android',
    category: 'Android',
    description: 'Build native declarative UIs on Android using Kotlin, Material Design 3, and modern reactive patterns.',
    fullDescription: 'Accelerate Android development with Jetpack Compose. Learn how to implement fluid transitions, manage architectural states using ViewModels, integrate clean navigation patterns, and use the latest Material 3 guidelines to build high-performance mobile UIs that scale across phones, tablets, and foldables.',
    date: '2026-08-12',
    time: '11:00 AM - 02:00 PM',
    venue: 'Mobile Innovation Lab, IT Department',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 75,
    seatsLeft: 29,
    status: 'upcoming',
    eligibility: 'Familiarity with Kotlin syntax and basic Object-Oriented Programming (OOP) concepts.',
    speakers: [
      {
        name: 'Vikram Adve',
        role: 'Android Developer Advocate',
        company: 'Google India',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        bio: 'Vikram focuses on developer productivity tools, helping thousands of active Android developers create elegant native interfaces.'
      }
    ],
    agenda: [
      { time: '11:00 AM', title: 'Thinking in Compose', description: 'Declarative layout paradigms vs traditional XML views.' },
      { time: '12:30 PM', title: 'State and recomposition', description: 'How variables trigger visual redraws and optimizing recomposition scopes.' }
    ],
    timeline: 'August 12, 2026'
  },
  {
    id: 'evt-5',
    title: 'Google I/O Extended 2026 - AI Edition',
    category: 'AI',
    description: 'A look back at Google I/O announcements, featuring developer demos, hands-on labs, and local panels.',
    fullDescription: 'Missed Google I/O? Join us for the local Extended edition focused on the groundbreaking AI innovations announced in Mountain View. We will run code labs with Gemini Flash, explore Google’s open-source Gemma models, and watch live expert reviews of the newest WebML libraries.',
    date: '2026-06-20',
    time: '10:00 AM - 04:00 PM',
    venue: 'Convention Center Hall A',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 250,
    seatsLeft: 0,
    status: 'completed',
    rating: 4.9,
    attendedCount: 234,
    eligibility: 'Open to all technology enthusiasts, students, and professional developers.',
    speakers: [
      {
        name: 'Pranav Joshi',
        role: 'Director of Developer Ecosystems',
        company: 'Google APAC',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
        bio: 'Pranav coordinates community outreach across South Asia, facilitating technical access and mentoring digital startups.'
      }
    ],
    agenda: [
      { time: '10:00 AM', title: 'Google I/O AI Keynote Rewind', description: 'Major developer announcements: Gemini 1.5, Gemma 2, and Workspace APIs.' }
    ],
    timeline: 'June 20, 2026'
  },
  {
    id: 'evt-6',
    title: 'Cybersecurity Shield: Zero Trust Workshop',
    category: 'Cyber Security',
    description: 'Learn modern network defensive patterns and identity management protocols using Google Cloud Identity.',
    fullDescription: 'In an era of sophisticated digital threats, security is not optional. This comprehensive workshop introduced students to the core tenets of Zero Trust Security. Students learned how to implement secure API endpoints, authenticate clients using Firebase Auth, secure cloud assets using IAM policies, and analyze penetration logs on Google Cloud.',
    date: '2026-06-14',
    time: '01:00 PM - 04:00 PM',
    venue: 'Information Security Lab, Block 4',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 80,
    seatsLeft: 0,
    status: 'completed',
    rating: 4.7,
    attendedCount: 78,
    eligibility: 'Basic knowledge of system protocols and web server routing is a plus.',
    speakers: [
      {
        name: 'Neha Singhal',
        role: 'Security Engineer',
        company: 'Google Cloud Platform',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        bio: 'Neha specializes in database protection and identity governance systems. She regularly contributes to cybersecurity curriculum development.'
      }
    ],
    agenda: [
      { time: '01:00 PM', title: 'Core Zero Trust Philosophy', description: 'Never trust, always verify: moving away from traditional firewalls.' }
    ],
    timeline: 'June 14, 2026'
  },
  {
    id: 'evt-7',
    title: 'Machine Learning with TensorFlow & Keras',
    category: 'Machine Learning',
    description: 'Train and deploy deep neural network models for computer vision and natural language processing.',
    fullDescription: 'A practical, hands-on workshop focused on training intelligence models. Participants explored convolutional neural networks (CNNs), worked with real-world image datasets, optimized backpropagation using Keras API, and exported models to TensorFlow.js for client-side execution in web browsers.',
    date: '2026-05-28',
    time: '09:00 AM - 01:00 PM',
    venue: 'AI Research Center, main campus',
    image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 120,
    seatsLeft: 0,
    status: 'completed',
    rating: 4.8,
    attendedCount: 114,
    eligibility: 'Linear algebra, basic calculus, and intermediate Python programming proficiency.',
    speakers: [
      {
        name: 'Dr. Aarav Mehta',
        role: 'Senior Developer Advocate, AI/ML',
        company: 'Google India',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        bio: 'Dr. Aarav Mehta has over 12 years of experience in artificial intelligence and has been working with Google developers globally on large language model integration.'
      }
    ],
    agenda: [
      { time: '09:00 AM', title: 'Math Behind the Neurons', description: 'Weights, biases, activation functions, and gradient descent.' }
    ],
    timeline: 'May 28, 2026'
  },
  {
    id: 'evt-8',
    title: 'Career Kickstart: Resume & Interview Prep',
    category: 'Career Sessions',
    description: 'An expert-led interactive session on building a portfolio, polishing resumes, and passing technical interviews.',
    fullDescription: 'Stand out in a competitive job market. This highly interactive session provided students with clear strategies for technical interviews at top-tier companies. Google recruiters shared resume templates, discussed coding interview expectations, demonstrated system design frameworks, and reviewed student portfolios live.',
    date: '2026-05-15',
    time: '03:00 PM - 05:00 PM',
    venue: 'Seminar Hall A, Central Placement Cell',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 200,
    seatsLeft: 0,
    status: 'completed',
    rating: 4.9,
    attendedCount: 198,
    eligibility: 'Pre-final and final year students preparing for campus placements or global internships.',
    speakers: [
      {
        name: 'Karan Malhotra',
        role: 'Lead Recruiter, Engineering',
        company: 'Google India',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
        bio: 'Karan manages talent acquisition for Google APAC development offices, focusing on cloud engineering and systems architecture.'
      }
    ],
    agenda: [
      { time: '03:00 PM', title: 'Cracking the Coding Interview', description: 'Step-by-step framework for communicating problem-solving skills under pressure.' }
    ],
    timeline: 'May 15, 2026'
  },
  {
    id: 'evt-9',
    title: 'Data to Decisions: Product Analytics',
    category: 'Data Analytics',
    description: 'Learn modern digital analytics, data pipelining, and predictive analysis using Google BigQuery.',
    fullDescription: 'Discover how Google’s massive analytics tools ingest and transform millions of events. This session taught practical data analytics using BigQuery and Looker Studio. Students loaded clickstream records, performed SQL queries, created interactive visualization dashboards, and identified user behaviors to improve product design.',
    date: '2026-05-02',
    time: '10:00 AM - 01:00 PM',
    venue: 'MCA Lab, Department of Computer Applications',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    seatsTotal: 90,
    seatsLeft: 0,
    status: 'completed',
    rating: 4.6,
    attendedCount: 88,
    eligibility: 'Familiarity with SQL joins, aggregation, and basic stats is helpful.',
    speakers: [
      {
        name: 'Ananya Roy',
        role: 'Data Scientist, Analytics',
        company: 'Google Cloud Platform',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
        bio: 'Ananya helps platforms build real-time event analytics dashboards and implement data-driven automation frameworks.'
      }
    ],
    agenda: [
      { time: '10:00 AM', title: 'Introduction to Cloud Data Warehousing', description: 'Setting up Google BigQuery, loading public datasets, and writing optimized nested queries.' }
    ],
    timeline: 'May 2, 2026'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Priya Sharma',
    role: 'MCA Final Year Student',
    college: 'Oxford College of Engineering',
    rating: 5,
    comment: 'The GenAI Hackathon was the turning point for my project. The Google Cloud credits and mentors helped me build a working prototype that is now my final semester project!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't-2',
    name: 'Amit Patel',
    role: 'B.Tech CSE Student',
    college: 'RV Institute of Technology',
    rating: 5,
    comment: 'Having official Google Solution Architects conduct a DevOps bootcamp is incredible. I got a real certificate and learned concepts like GKE and Kubernetes that are not covered in college lectures.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't-3',
    name: 'Sneha Deshmukh',
    role: 'BCA 2nd Year Student',
    college: 'St. Xavier’s College',
    rating: 4,
    comment: 'The Angular signals workshop helped me build interactive dashboards for my college club. The website is clean, modern, and registering for events is incredibly easy.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Who can register for Google Campus Events?',
    answer: 'Any student currently enrolled in an undergraduate or postgraduate program at a registered college can attend. Please check the "Eligibility" section of each event for specific requirements.',
    category: 'Registration'
  },
  {
    id: 'faq-2',
    question: 'Are these events free of cost?',
    answer: 'Yes! All Google Student Ambassador events, bootcamps, and workshops are 100% free of charge. Materials, cloud credits, and food are sponsored by Google Developer Programs.',
    category: 'General'
  },
  {
    id: 'faq-3',
    question: 'How do I receive participation certificates?',
    answer: 'Certificates are automatically generated and emailed to your registered address once the organizers mark your attendance (minimum 80% duration) at the end of the session.',
    category: 'Certificates'
  },
  {
    id: 'faq-4',
    question: 'Can I participate in multiple events?',
    answer: 'Absolutely. You are encouraged to explore multiple pathways including AI, Web, Android, and Cloud. Just ensure your selected events do not overlap in schedule.',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'How are selections made if seats are limited?',
    answer: 'Selections are done on a first-come, first-served basis. However, preference may be given to final-year students for career sessions, or students matching specific eligibility requirements for technical bootcamps.',
    category: 'Registration'
  }
];

// Seed initial registrations to support analytic calculations immediately in the Dashboard
export const INITIAL_REGISTRATIONS: StudentRegistration[] = [
  {
    id: 'reg-1',
    fullName: 'Rahul Sen',
    email: 'rahul.sen@gmail.com',
    phone: '9876543210',
    collegeName: 'Oxford College of Engineering',
    branch: 'Computer Science & Engineering',
    year: '4th Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Outer Ring Road',
    areaOfInterest: ['AI', 'Cloud', 'Hackathons'],
    eventId: 'evt-5',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    registrationDate: '2026-06-10',
    status: 'Attended'
  },
  {
    id: 'reg-2',
    fullName: 'Kriti Deshmukh',
    email: 'kriti.d@gmail.com',
    phone: '9876543211',
    collegeName: 'RV Institute of Technology',
    branch: 'Information Science',
    year: '3rd Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Jayanagar',
    areaOfInterest: ['Android', 'Web'],
    eventId: 'evt-5',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    registrationDate: '2026-06-12',
    status: 'Attended'
  },
  {
    id: 'reg-3',
    fullName: 'Mohammad Yusuf',
    email: 'yusuf.m@yahoo.com',
    phone: '9876543212',
    collegeName: 'Oxford College of Engineering',
    branch: 'Master of Computer Applications (MCA)',
    year: '2nd Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Whitefield',
    areaOfInterest: ['AI', 'Machine Learning', 'Data Analytics'],
    eventId: 'evt-5',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    registrationDate: '2026-06-15',
    status: 'Attended'
  },
  {
    id: 'reg-4',
    fullName: 'Anjali Nair',
    email: 'anjali.nair@gmail.com',
    phone: '9876543213',
    collegeName: 'PES University',
    branch: 'Computer Science & Engineering',
    year: '4th Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Banashankari',
    areaOfInterest: ['Cyber Security', 'Web'],
    eventId: 'evt-6',
    eventTitle: 'Cybersecurity Shield: Zero Trust Workshop',
    registrationDate: '2026-06-05',
    status: 'Attended'
  },
  {
    id: 'reg-5',
    fullName: 'Vikram Grover',
    email: 'vikram.g@gmail.com',
    phone: '9876543214',
    collegeName: 'BMS College of Engineering',
    branch: 'Information Science',
    year: '4th Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Basavanagudi',
    areaOfInterest: ['Cyber Security', 'Cloud'],
    eventId: 'evt-6',
    eventTitle: 'Cybersecurity Shield: Zero Trust Workshop',
    registrationDate: '2026-06-06',
    status: 'Attended'
  },
  {
    id: 'reg-6',
    fullName: 'Pooja Hegde',
    email: 'pooja.h@rediffmail.com',
    phone: '9876543215',
    collegeName: 'RV Institute of Technology',
    branch: 'Master of Computer Applications (MCA)',
    year: '2nd Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Jayanagar',
    areaOfInterest: ['AI', 'Machine Learning'],
    eventId: 'evt-7',
    eventTitle: 'Machine Learning with TensorFlow & Keras',
    registrationDate: '2026-05-20',
    status: 'Attended'
  },
  {
    id: 'reg-7',
    fullName: 'Aditya Rao',
    email: 'aditya.rao@gmail.com',
    phone: '9876543216',
    collegeName: 'PES University',
    branch: 'Electronics & Communication',
    year: '3rd Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Electronic City',
    areaOfInterest: ['Machine Learning', 'Android'],
    eventId: 'evt-7',
    eventTitle: 'Machine Learning with TensorFlow & Keras',
    registrationDate: '2026-05-22',
    status: 'Attended'
  },
  {
    id: 'reg-8',
    fullName: 'Tanvi Jain',
    email: 'tanvi.jain@gmail.com',
    phone: '9876543217',
    collegeName: 'BMS College of Engineering',
    branch: 'Master of Computer Applications (MCA)',
    year: '1st Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Koramangala',
    areaOfInterest: ['Data Analytics', 'Career Sessions'],
    eventId: 'evt-8',
    eventTitle: 'Career Kickstart: Resume & Interview Prep',
    registrationDate: '2026-05-10',
    status: 'Attended'
  },
  {
    id: 'reg-9',
    fullName: 'Sanjay Kumar',
    email: 'sanjay.k@outlook.com',
    phone: '9876543218',
    collegeName: 'Oxford College of Engineering',
    branch: 'Information Science',
    year: '4th Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'HSR Layout',
    areaOfInterest: ['Career Sessions', 'Web'],
    eventId: 'evt-8',
    eventTitle: 'Career Kickstart: Resume & Interview Prep',
    registrationDate: '2026-05-11',
    status: 'Attended'
  },
  {
    id: 'reg-10',
    fullName: 'Deepika Padukone',
    email: 'deepika.p@gmail.com',
    phone: '9876543219',
    collegeName: 'RV Institute of Technology',
    branch: 'Computer Science & Engineering',
    year: '4th Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Indiranagar',
    areaOfInterest: ['Data Analytics', 'Cloud'],
    eventId: 'evt-9',
    eventTitle: 'Data to Decisions: Product Analytics',
    registrationDate: '2026-04-28',
    status: 'Attended'
  },
  {
    id: 'reg-11',
    fullName: 'Ravi Teja',
    email: 'ravi.teja@gmail.com',
    phone: '9876543220',
    collegeName: 'PES University',
    branch: 'Master of Computer Applications (MCA)',
    year: '2nd Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Banashankari',
    areaOfInterest: ['Data Analytics', 'AI'],
    eventId: 'evt-9',
    eventTitle: 'Data to Decisions: Product Analytics',
    registrationDate: '2026-04-29',
    status: 'Absent'
  },
  {
    id: 'reg-12',
    fullName: 'Gaurav Sen',
    email: 'gaurav.sen@gmail.com',
    phone: '9876543221',
    collegeName: 'Oxford College of Engineering',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'BTM Layout',
    areaOfInterest: ['AI', 'Hackathons'],
    eventId: 'evt-1',
    eventTitle: 'Google GenAI Hackathon 2026',
    registrationDate: '2026-07-01',
    status: 'Registered'
  },
  {
    id: 'reg-13',
    fullName: 'Kavya Madhavan',
    email: 'kavya.m@gmail.com',
    phone: '9876543222',
    collegeName: 'RV Institute of Technology',
    branch: 'Information Science',
    year: '4th Year',
    gender: 'Female',
    city: 'Bangalore',
    area: 'Jayanagar',
    areaOfInterest: ['Hackathons', 'Web'],
    eventId: 'evt-1',
    eventTitle: 'Google GenAI Hackathon 2026',
    registrationDate: '2026-07-02',
    status: 'Registered'
  },
  {
    id: 'reg-14',
    fullName: 'Nikhil Gowda',
    email: 'nikhil.g@gmail.com',
    phone: '9876543223',
    collegeName: 'PES University',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    gender: 'Male',
    city: 'Bangalore',
    area: 'Banashankari',
    areaOfInterest: ['Cloud', 'Hackathons'],
    eventId: 'evt-2',
    eventTitle: 'Cloud Computing Bootcamp: DevOps & Kubernetes',
    registrationDate: '2026-07-05',
    status: 'Registered'
  }
];

export const INITIAL_FEEDBACKS: StudentFeedback[] = [
  {
    id: 'f-1',
    studentName: 'Rahul Sen',
    collegeName: 'Oxford College of Engineering',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    rating: 5,
    comments: 'Excellent organization! The sessions on Gemini APIs were eye-opening. Food and goodies were awesome too.',
    date: '2026-06-20'
  },
  {
    id: 'f-2',
    studentName: 'Kriti Deshmukh',
    collegeName: 'RV Institute of Technology',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    rating: 5,
    comments: 'The panel discussions and live demos of Gemma models were phenomenal. Best event of the year!',
    date: '2026-06-20'
  },
  {
    id: 'f-3',
    studentName: 'Mohammad Yusuf',
    collegeName: 'Oxford College of Engineering',
    eventTitle: 'Google I/O Extended 2026 - AI Edition',
    rating: 4,
    comments: 'Great learning experience. Wish we had a little more time for the hands-on code-along.',
    date: '2026-06-20'
  },
  {
    id: 'f-4',
    studentName: 'Anjali Nair',
    collegeName: 'PES University',
    eventTitle: 'Cybersecurity Shield: Zero Trust Workshop',
    rating: 5,
    comments: 'Super informative. Got deep insights into how identities are authorized on public cloud infrastructures.',
    date: '2026-06-14'
  },
  {
    id: 'f-5',
    studentName: 'Vikram Grover',
    collegeName: 'BMS College of Engineering',
    eventTitle: 'Cybersecurity Shield: Zero Trust Workshop',
    rating: 4,
    comments: 'Learned the core components of zero trust. Good labs on configuring IAM policies.',
    date: '2026-06-14'
  },
  {
    id: 'f-6',
    studentName: 'Pooja Hegde',
    collegeName: 'RV Institute of Technology',
    eventTitle: 'Machine Learning with TensorFlow & Keras',
    rating: 5,
    comments: 'Fascinating session on neural networks! The step-by-step model building with Keras was very easy to follow.',
    date: '2026-05-28'
  },
  {
    id: 'f-7',
    studentName: 'Aditya Rao',
    collegeName: 'PES University',
    eventTitle: 'Machine Learning with TensorFlow & Keras',
    rating: 4,
    comments: 'Very hands-on. Creating computer vision pipelines from scratch and running them in the browser was great.',
    date: '2026-05-28'
  },
  {
    id: 'f-8',
    studentName: 'Tanvi Jain',
    collegeName: 'BMS College of Engineering',
    eventTitle: 'Career Kickstart: Resume & Interview Prep',
    rating: 5,
    comments: 'Absolutely priceless! The resume audit was incredibly useful. I got a template that recruiters actually love.',
    date: '2026-05-15'
  },
  {
    id: 'f-9',
    studentName: 'Sanjay Kumar',
    collegeName: 'Oxford College of Engineering',
    eventTitle: 'Career Kickstart: Resume & Interview Prep',
    rating: 5,
    comments: 'Karan Malhotra’s coding interview framework is a game changer. I feel 10x more confident about my technical rounds.',
    date: '2026-05-15'
  },
  {
    id: 'f-10',
    studentName: 'Deepika Padukone',
    collegeName: 'RV Institute of Technology',
    eventTitle: 'Data to Decisions: Product Analytics',
    rating: 4,
    comments: 'BigQuery commands are extremely powerful. Learned how to pipeline clickstream events and build dashboards in Looker Studio.',
    date: '2026-05-02'
  }
];
