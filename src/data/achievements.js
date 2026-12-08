/**
 * Editable milestone categories for the Achievements – The Milestone Tower section.
 * Supported entry shapes:
 * - Standard: { id, title, context?, detail? }
 * - Certificate: { id, type: 'certificate', title, provider, institution, grade, score, assignmentsScore, examScore, duration, session, credits, imageSrc, imageAlt }
 * - Event: { id, type: 'event', title, organizer, collaboration, date, recognition, linkedInUrl }
 */
export const ACHIEVEMENT_CATEGORIES = [
  {
    id: 'academic-achievements',
    tier: 'Tier 01',
    eyebrow: 'Academic Track',
    title: 'Academic Achievements',
    accent: 'cyan',
    summary:
      'Verified academic standing and undergraduate engineering track.',
    emptyMessage:
      'Additional academic honors and verified records can be added here.',
    entries: [
      {
        id: 'be-aiml-kgisl',
        title: 'B.E. Artificial Intelligence and Machine Learning',
        context: 'KGiSL Institute of Technology · Coimbatore, Tamil Nadu',
        detail:
          'Pursuing undergraduate engineering studies focused on AI, Machine Learning, Data Science, and Software Development.',
      },
    ],
  },
  {
    id: 'certifications',
    tier: 'Tier 02',
    eyebrow: 'Verified Credentials',
    title: 'Certifications',
    accent: 'gold',
    summary:
      'Verified course certificates and academic credential achievements.',
    emptyMessage:
      'Verified certifications will be listed here once credential details are added.',
    entries: [
      {
        id: 'nptel-mobile-vr-ai',
        type: 'certificate',
        title: 'Mobile Virtual Reality and Artificial Intelligence',
        provider: 'NPTEL',
        institution: 'Indian Institute of Technology Mandi (IIT Mandi)',
        grade: 'Elite',
        score: '71%',
        assignmentsScore: '16.67/25',
        examScore: '54/75',
        duration: '4 weeks',
        session: 'August–September 2026',
        credits: '2',
        imageSrc: '/images/certificates/nptel-mobile-vr-ai.jpeg',
        imageAlt:
          'NPTEL Elite certificate for Mobile Virtual Reality and Artificial Intelligence issued by IIT Mandi',
      },
    ],
  },
  {
    id: 'technical-events-workshops',
    tier: 'Tier 03',
    eyebrow: 'Community & Learning',
    title: 'Technical Events & Workshops',
    accent: 'silver',
    summary:
      'Confirmed workshops, technical sessions, and industry-collaborative events.',
    emptyMessage:
      'Confirmed workshops and technical event records will appear here when added.',
    entries: [
      {
        id: 'itnt-rolls-royce-ai-real-world',
        type: 'event',
        title: 'AI in the Real World: From Data to Decision',
        organizer: 'Tamil Nadu Technology Hub (iTNT Hub)',
        collaboration: 'Rolls-Royce',
        date: 'October 1, 2026',
        recognition: 'Certificate of Completion',
        linkedInUrl:
          'https://www.linkedin.com/feed/update/urn:li:activity:7515987693101703168/',
      },
    ],
  },
  {
    id: 'learning-milestones',
    tier: 'Tier 04',
    eyebrow: 'Builder Progression',
    title: 'Learning Milestones',
    accent: 'cyan',
    summary:
      'Confirmed hands-on engineering milestones across deployed and active builds.',
    emptyMessage:
      'New learning and project milestones can be appended here over time.',
    entries: [
      {
        id: 'deployed-chatbot',
        title: 'University Admission Chatbot Deployed',
        context: 'Flask · PostgreSQL · SQLAlchemy · Google Gemini',
        detail:
          'Built and deployed a live admission query chatbot for KGiSL Institute of Technology.',
      },
      {
        id: 'deployed-study-buddy',
        title: 'Smart Study Buddy Deployed',
        context: 'Python · SQLite',
        detail:
          'Built and deployed a study assistance web application backed by SQLite.',
      },
      {
        id: 'building-glowsync',
        title: 'GlowSync AI Project Build',
        context: 'Python · Flask',
        detail:
          'Developing an active Python and Flask build as part of continuous practical learning.',
      },
    ],
  },
]
