import { Book, ArrowLeft, ExternalLink, BookOpen, Library, GraduationCap } from 'lucide-react';
import { Link } from 'react-router';

const REB_BASE = 'https://elearning.reb.rw/course/index.php?categoryid=32';

const SUBJECT_LINKS: { name: string; desc: string; url: string }[] = [
  { name: 'Mathematics', desc: 'Textbooks and practice materials', url: REB_BASE },
  { name: 'Sciences', desc: 'Physics, Chemistry, Biology', url: REB_BASE },
  { name: 'Languages', desc: 'English, French, Kinyarwanda', url: REB_BASE },
  { name: 'Social Studies', desc: 'History, Geography, Economics', url: REB_BASE },
  { name: 'Computer Science', desc: 'ICT and Programming', url: REB_BASE },
  { name: 'Arts & Design', desc: 'Creative subjects', url: REB_BASE },
  { name: 'Business Studies', desc: 'Entrepreneurship and Commerce', url: REB_BASE },
  { name: 'Additional Resources', desc: 'Study guides and references', url: REB_BASE },
];

const LEVELS = [
  {
    level: 'Senior 4 (S4)',
    short: 'S4',
    color: 'blue',
    iconColor: 'text-blue-600',
    bg: 'bg-blue-100',
    btn: 'bg-blue-600 hover:bg-blue-700',
    url: REB_BASE,
  },
  {
    level: 'Senior 5 (S5)',
    short: 'S5',
    color: 'green',
    iconColor: 'text-green-600',
    bg: 'bg-green-100',
    btn: 'bg-green-600 hover:bg-green-700',
    url: REB_BASE,
  },
  {
    level: 'Senior 6 (S6)',
    short: 'S6',
    color: 'purple',
    iconColor: 'text-purple-600',
    bg: 'bg-purple-100',
    btn: 'bg-purple-600 hover:bg-purple-700',
    featured: true,
    url: REB_BASE,
  },
];

export default function Books() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white hover:text-green-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl mb-4">Digital Library</h1>
          <p className="text-xl text-green-100">Access textbooks and educational resources for your studies</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* REB Featured Banner */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <Library className="w-6 h-6 mr-2" />
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Official REB Resources</span>
              </div>
              <h2 className="text-3xl mb-3">REB E-Learning Platform</h2>
              <p className="text-green-100 mb-6">
                Access official textbooks and learning materials from the Rwanda Education Board (REB) for Senior 4, 5, and 6 levels.
              </p>
              <a
                href={REB_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 active:bg-green-100 transition-colors font-medium"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                Visit REB E-Learning Platform
              </a>
            </div>
            <BookOpen className="w-24 h-24 opacity-20 hidden sm:block" />
          </div>
        </div>

        {/* Browse by Level */}
        <h2 className="text-3xl mb-6">Browse Books by Level</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {LEVELS.map(l => (
            <div
              key={l.short}
              className={`bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow ${l.featured ? 'border-2 border-green-500' : ''}`}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`${l.bg} p-4 rounded-full mb-4`}>
                  <GraduationCap className={`w-12 h-12 ${l.iconColor}`} />
                </div>
                <h3 className="text-2xl mb-2">{l.level}</h3>
                {l.featured && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full mb-2">Featured</span>
                )}
                <p className="text-gray-600 mb-6">
                  Access all official textbooks and learning materials for {l.level} level.
                </p>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto ${l.btn} active:opacity-80 text-white px-6 py-2 rounded-lg transition-colors inline-flex items-center font-medium`}
                >
                  View {l.short} Books
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Browse by Subject */}
        <h2 className="text-3xl mb-6">Browse by Subject</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUBJECT_LINKS.map(s => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg shadow p-4 hover:shadow-md hover:border-green-400 transition-all border border-gray-200 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-lg mb-1 group-hover:text-green-700 transition-colors">{s.name}</h4>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-green-600 transition-colors shrink-0 mt-1" />
              </div>
            </a>
          ))}
        </div>

        {/* About Section */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-xl mb-3 flex items-center">
            <Book className="w-5 h-5 mr-2 text-green-600" />
            About REB E-Learning
          </h3>
          <ul className="space-y-2 text-gray-700">
            {[
              'Official curriculum-aligned textbooks approved by Rwanda Education Board.',
              'Digital access to learning materials for S4, S5, and S6 students.',
              'Free online resources available to all students.',
              'Updated materials following the national curriculum.',
            ].map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-green-600 mr-2 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
