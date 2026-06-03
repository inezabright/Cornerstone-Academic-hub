import { ClipboardList, GraduationCap, Briefcase, ArrowLeft, X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

type ModalContent = {
  title: string;
  description: string;
  link?: string;
  linkLabel?: string;
  bullets?: string[];
};

const ASSESSMENTS: ModalContent[] = [
  {
    title: 'Personality Assessment',
    description: 'Understand your personality type and how it aligns with different careers. The Holland Code (RIASEC) model is widely used to match personalities to career fields.',
    link: 'https://www.123test.com/career-test/',
    linkLabel: 'Take Personality Test (123test.com)',
    bullets: [
      'Realistic (R) — Hands-on, practical work',
      'Investigative (I) — Research and analysis',
      'Artistic (A) — Creative and expressive work',
      'Social (S) — Helping and teaching others',
      'Enterprising (E) — Leading and persuading',
      'Conventional (C) — Organized, detail-oriented work',
    ],
  },
  {
    title: 'Skills Inventory',
    description: 'Identify your key skills and competencies for career planning. Self-assessing your transferable skills helps narrow down suitable career paths.',
    link: 'https://www.skillsyouneed.com/general/personal-development.html',
    linkLabel: 'Explore Skills Resources',
    bullets: [
      'Communication and presentation skills',
      'Analytical and problem-solving skills',
      'Leadership and teamwork skills',
      'Technical and digital skills',
      'Creative and innovative thinking',
    ],
  },
  {
    title: 'Interest Explorer',
    description: 'Explore careers that match your passions and day-to-day interests. When your work aligns with your interests, engagement and performance naturally improve.',
    link: 'https://www.mynextmove.org/explore/ip',
    linkLabel: 'Explore by Interest (mynextmove.org)',
    bullets: [
      'Technology & Computing',
      'Health Sciences & Medicine',
      'Business & Finance',
      'Arts, Media & Communication',
      'Education & Social Services',
      'Engineering & Architecture',
    ],
  },
  {
    title: 'Values Assessment',
    description: 'Identify what matters most to you in a career: salary, flexibility, purpose, status, creativity, or work-life balance.',
    link: 'https://www.careeronestop.org/ExploreCareers/Assessments/work-values.aspx',
    linkLabel: 'Assess Your Work Values',
    bullets: [
      'Work-life balance',
      'Financial security and salary',
      'Social impact and purpose',
      'Creative freedom',
      'Career growth and learning',
      'Community and belonging',
    ],
  },
];

const EDUCATION_LINKS: { title: string; desc: string; url: string }[] = [
  { title: 'University Programs', desc: 'Undergraduate and postgraduate programs', url: 'https://www.ur.ac.rw/' },
  { title: 'Vocational Training', desc: 'Hands-on training and certifications', url: 'https://www.tvetboard.rw/' },
  { title: 'Online Courses', desc: 'Flexible online learning and certifications', url: 'https://www.coursera.org/' },
  { title: 'Apprenticeships', desc: 'Learn while you earn with industry programs', url: 'https://www.minicom.gov.rw/' },
  { title: 'Scholarship Opportunities', desc: 'Find funding for your educational journey', url: 'https://www.scholarshipdb.net/scholarships-in-Rwanda' },
];

const JOB_PROFILES: { title: string; desc: string; url: string }[] = [
  { title: 'Healthcare Careers', desc: 'Doctors, nurses, therapists, medical professionals', url: 'https://www.careers.go.rw/' },
  { title: 'Technology & IT', desc: 'Software developers, data scientists, cybersecurity', url: 'https://www.careers.go.rw/' },
  { title: 'Business & Finance', desc: 'Accountants, consultants, financial analysts', url: 'https://www.careers.go.rw/' },
  { title: 'Education', desc: 'Teachers, professors, trainers, administrators', url: 'https://www.careers.go.rw/' },
  { title: 'Creative Industries', desc: 'Designers, writers, artists, media professionals', url: 'https://www.careers.go.rw/' },
  { title: 'Engineering', desc: 'Mechanical, civil, electrical, and chemical engineers', url: 'https://www.careers.go.rw/' },
];

export default function CareerGuidance() {
  const [modal, setModal] = useState<ModalContent | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-8 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-2xl font-semibold mb-3">{modal.title}</h3>
            <p className="text-gray-600 mb-4">{modal.description}</p>
            {modal.bullets && (
              <ul className="space-y-1 mb-5">
                {modal.bullets.map((b, i) => (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-orange-500 mr-2 mt-0.5">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {modal.link && (
              <a
                href={modal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg transition-colors font-medium"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                {modal.linkLabel ?? 'Learn More'}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white hover:text-orange-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl mb-4">Career Guidance</h1>
          <p className="text-xl text-orange-100">
            Discover your path, explore opportunities, and plan your future
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Career Assessment */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <ClipboardList className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-semibold">Career Assessment Tools</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Discover your strengths, interests, and ideal career matches through our assessment tools.
            </p>
            <div className="space-y-4">
              {ASSESSMENTS.map(a => (
                <div key={a.title} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-colors">
                  <h3 className="text-lg mb-1">{a.title}</h3>
                  <p className="text-gray-600 text-sm">{a.description.split('.')[0]}.</p>
                  <button
                    onClick={() => setModal(a)}
                    className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                  >
                    Start Assessment →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Education Pathways */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <GraduationCap className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold">Education Pathways</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Navigate your educational journey with clear pathways from high school to your dream career.
            </p>
            <div className="space-y-4">
              {EDUCATION_LINKS.map(e => (
                <div key={e.title} className="border border-gray-200 rounded-lg p-4 hover:border-green-400 transition-colors">
                  <h3 className="text-lg mb-1">{e.title}</h3>
                  <p className="text-gray-600 text-sm">{e.desc}</p>
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-green-600 hover:text-green-800 text-sm font-medium transition-colors"
                  >
                    View Programs
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Job Profiles */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <Briefcase className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-semibold">Job Profiles</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Explore detailed profiles of various careers including requirements, salaries, and growth prospects.
            </p>
            <div className="space-y-4">
              {JOB_PROFILES.map(j => (
                <div key={j.title} className="border border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors">
                  <h3 className="text-lg mb-1">{j.title}</h3>
                  <p className="text-gray-600 text-sm">{j.desc}</p>
                  <a
                    href={j.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-purple-600 hover:text-purple-800 text-sm font-medium transition-colors"
                  >
                    View Profiles
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
