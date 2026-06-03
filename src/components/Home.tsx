import { Search, FileText, Book, Users, Briefcase } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';

const RESOURCES = [
  { label: 'Past Papers', path: '/past-papers', keywords: ['past papers', 'exam', 'papers', 'nesa', 'questions'] },
  { label: 'Books', path: '/books', keywords: ['books', 'textbooks', 'library', 'reb', 'digital'] },
  { label: 'Peer Support', path: '/peer-support', keywords: ['peer', 'support', 'study groups', 'qa', 'forum', 'teachers'] },
  { label: 'Career Guidance', path: '/career-guidance', keywords: ['career', 'jobs', 'guidance', 'university', 'future'] },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof RESOURCES>([]);
  const navigate = useNavigate();

  const handleSearch = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      setSuggestions([]);
      return;
    }
    const lower = value.toLowerCase();
    setSuggestions(
      RESOURCES.filter(r =>
        r.label.toLowerCase().includes(lower) ||
        r.keywords.some(k => k.includes(lower))
      )
    );
  };

  const handleSubmit = () => {
    if (!query.trim()) return;
    const lower = query.toLowerCase();
    const match = RESOURCES.find(r =>
      r.label.toLowerCase().includes(lower) ||
      r.keywords.some(k => k.includes(lower))
    );
    if (match) {
      navigate(match.path);
    } else {
      // Navigate to past papers as default
      navigate('/past-papers');
    }
    setSuggestions([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div
        className="relative h-[500px] flex flex-col items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`
        }}
      >
        <h1 className="text-white text-5xl font-semibold mb-3 text-center px-4">Academic Resources Hub</h1>
        <p className="text-gray-300 text-lg mb-8 text-center px-4">Your one-stop portal for exam papers, books, peer support and career guidance</p>

        {/* Search Bar */}
        <div className="w-full max-w-2xl px-4 relative">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={e => handleSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search for resources, papers, books..."
              className="w-full px-6 py-4 pr-16 rounded-full text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-400"
            />
            <button
              onClick={handleSubmit}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white p-3 rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Search Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute top-full left-4 right-4 mt-1 bg-white rounded-xl shadow-xl overflow-hidden z-20">
              {suggestions.map(s => (
                <button
                  key={s.path}
                  onClick={() => { navigate(s.path); setSuggestions([]); setQuery(''); }}
                  className="w-full text-left px-5 py-3 hover:bg-blue-50 text-gray-800 font-medium border-b border-gray-100 last:border-0 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Resource Cards */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Past Papers */}
          <Link to="/past-papers" className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                <FileText className="w-12 h-12 text-blue-600" />
              </div>
              <h2 className="text-2xl mb-3">Past Papers</h2>
              <p className="text-gray-600 mb-4">
                Access a comprehensive collection of past examination papers across all subjects and years.
              </p>
              <span className="mt-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors inline-block">
                Browse Papers
              </span>
            </div>
          </Link>

          {/* Books */}
          <Link to="/books" className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-4 group-hover:bg-green-200 transition-colors">
                <Book className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl mb-3">Books</h2>
              <p className="text-gray-600 mb-4">
                Explore our digital library featuring textbooks, reference materials, and research publications.
              </p>
              <span className="mt-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors inline-block">
                View Library
              </span>
            </div>
          </Link>

          {/* Peer Support */}
          <Link to="/peer-support" className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4 group-hover:bg-purple-200 transition-colors">
                <Users className="w-12 h-12 text-purple-600" />
              </div>
              <h2 className="text-2xl mb-3">Peer Support</h2>
              <p className="text-gray-600 mb-4">
                Connect with fellow students, join study groups, and get help from peer tutors.
              </p>
              <span className="mt-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors inline-block">
                Get Support
              </span>
            </div>
          </Link>

          {/* Career Guidance */}
          <Link to="/career-guidance" className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-orange-100 p-4 rounded-full mb-4 group-hover:bg-orange-200 transition-colors">
                <Briefcase className="w-12 h-12 text-orange-600" />
              </div>
              <h2 className="text-2xl mb-3">Career Guidance</h2>
              <p className="text-gray-600 mb-4">
                Get professional advice, explore career paths, and access resources for your future success.
              </p>
              <span className="mt-auto bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition-colors inline-block">
                Explore Careers
              </span>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
