import {
  Users, ArrowLeft, MessageCircle, HelpCircle, FileText,
  User, Send, Search, Award, X, CheckCircle, ThumbsUp
} from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

type Tab = 'chat' | 'qa' | 'research' | 'teachers';

type ChatMessage = { id: number; initials: string; name: string; color: string; time: string; text: string; };
type Question = { id: number; user: string; subject: string; question: string; answers: number; time: string; };
type Research = { id: number; author: string; title: string; subject: string; views: number; likes: number; date: string; };

const COLORS = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 1, initials: 'MK', name: 'Marie K.', color: 'bg-blue-500', time: '10:30 AM', text: 'Can someone explain integration by parts?' },
  { id: 2, initials: 'JP', name: 'Jean Paul', color: 'bg-green-500', time: '10:32 AM', text: 'Sure! The formula is ∫u dv = uv - ∫v du. Let me share an example.' },
  { id: 3, initials: 'CN', name: 'Claude N.', color: 'bg-purple-500', time: '10:35 AM', text: 'I have practice problems if anyone wants them!' },
];

const INITIAL_QUESTIONS: Question[] = [
  { id: 1, user: 'Marie K.', subject: 'Mathematics', question: 'How do I solve quadratic equations using the completing square method?', answers: 3, time: '2 hours ago' },
  { id: 2, user: 'Jean Paul', subject: 'Physics', question: 'What is the difference between velocity and acceleration?', answers: 5, time: '4 hours ago' },
  { id: 3, user: 'Grace M.', subject: 'Chemistry', question: 'Can someone explain the periodic table trends?', answers: 2, time: '1 day ago' },
];

const INITIAL_RESEARCHES: Research[] = [
  { id: 1, author: 'Claude N.', title: "Impact of Climate Change on Rwanda's Agriculture", subject: 'Geography', views: 124, likes: 18, date: '2 days ago' },
  { id: 2, author: 'Sarah I.', title: 'Renewable Energy Solutions for Rural Communities', subject: 'Physics', views: 89, likes: 12, date: '3 days ago' },
  { id: 3, author: 'David K.', title: 'The Role of ICT in Modern Education', subject: 'Computer Science', views: 156, likes: 25, date: '1 week ago' },
];

const TEACHERS = [
  { id: 1, name: 'Mr. Mugisha Patrick', subject: 'Mathematics', specialization: 'Calculus & Algebra', available: true, students: 156 },
  { id: 2, name: 'Mrs. Uwase Alice', subject: 'Physics', specialization: 'Mechanics & Electricity', available: true, students: 143 },
  { id: 3, name: 'Mr. Kamali Joseph', subject: 'Chemistry', specialization: 'Organic & Inorganic', available: false, students: 167 },
  { id: 4, name: 'Mrs. Ingabire Grace', subject: 'Biology', specialization: 'Genetics & Ecology', available: true, students: 152 },
];

const STUDY_GROUPS = [
  { id: 1, name: 'Mathematics S6', members: 45, online: 12, lastMessage: 'Can someone explain integration?' },
  { id: 2, name: 'Physics Study Group', members: 38, online: 8, lastMessage: "Tomorrow's lab prep discussion" },
  { id: 3, name: 'Chemistry MCE', members: 52, online: 15, lastMessage: 'Organic chemistry notes shared' },
  { id: 4, name: 'Biology Prep 2026', members: 41, online: 10, lastMessage: 'Genetics practice questions' },
];

export default function PeerSupport() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [activeGroup, setActiveGroup] = useState(STUDY_GROUPS[0]);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  // Q&A
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [qaSubject, setQaSubject] = useState('Mathematics');
  const [qaText, setQaText] = useState('');
  const [qaSearch, setQaSearch] = useState('');
  const [qaError, setQaError] = useState('');
  const [qaSuccess, setQaSuccess] = useState(false);
  const [expandedQ, setExpandedQ] = useState<number | null>(null);

  // Research
  const [researches, setResearches] = useState<Research[]>(INITIAL_RESEARCHES);
  const [likedResearch, setLikedResearch] = useState<Set<number>>(new Set());
  const [showResearchForm, setShowResearchForm] = useState(false);
  const [researchTitle, setResearchTitle] = useState('');
  const [researchSubject, setResearchSubject] = useState('Mathematics');
  const [researchError, setResearchError] = useState('');
  const [researchSuccess, setResearchSuccess] = useState(false);

  // Teachers
  const [requestedTeacher, setRequestedTeacher] = useState<number | null>(null);
  const [viewedProfile, setViewedProfile] = useState<number | null>(null);

  const sendMessage = () => {
    if (!chatMessage.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now(),
      initials: 'ME',
      name: 'You',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: chatMessage.trim(),
    };
    setMessages(m => [...m, newMsg]);
    setChatMessage('');
  };

  const postQuestion = () => {
    if (!qaText.trim()) { setQaError('Please write your question.'); return; }
    setQaError('');
    const newQ: Question = {
      id: Date.now(),
      user: 'You',
      subject: qaSubject,
      question: qaText.trim(),
      answers: 0,
      time: 'Just now',
    };
    setQuestions(q => [newQ, ...q]);
    setQaText('');
    setQaSuccess(true);
    setTimeout(() => setQaSuccess(false), 3000);
  };

  const toggleLike = (id: number) => {
    setLikedResearch(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); setResearches(r => r.map(x => x.id === id ? { ...x, likes: x.likes - 1 } : x)); }
      else { next.add(id); setResearches(r => r.map(x => x.id === id ? { ...x, likes: x.likes + 1 } : x)); }
      return next;
    });
  };

  const submitResearch = () => {
    if (!researchTitle.trim()) { setResearchError('Please enter a title.'); return; }
    setResearchError('');
    const newR: Research = {
      id: Date.now(),
      author: 'You',
      title: researchTitle.trim(),
      subject: researchSubject,
      views: 0,
      likes: 0,
      date: 'Just now',
    };
    setResearches(r => [newR, ...r]);
    setResearchTitle('');
    setShowResearchForm(false);
    setResearchSuccess(true);
    setTimeout(() => setResearchSuccess(false), 3000);
  };

  const filteredQuestions = questions.filter(q =>
    q.question.toLowerCase().includes(qaSearch.toLowerCase()) ||
    q.subject.toLowerCase().includes(qaSearch.toLowerCase()) ||
    q.user.toLowerCase().includes(qaSearch.toLowerCase())
  );

  const TAB_CONFIG: { key: Tab; label: string; Icon: typeof MessageCircle }[] = [
    { key: 'chat', label: 'Study Groups', Icon: MessageCircle },
    { key: 'qa', label: 'Q&A Forum', Icon: HelpCircle },
    { key: 'research', label: 'Research Sharing', Icon: FileText },
    { key: 'teachers', label: 'Teacher Support', Icon: Award },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white hover:text-purple-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl mb-4">Peer Support</h1>
          <p className="text-xl text-purple-100">Connect, collaborate, and learn together</p>
        </div>
      </div>

      {/* Profile Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-sm">Welcome, Student</p>
                <p className="text-xs text-gray-500">Senior 6</p>
              </div>
            </div>
            <button className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-4 py-1.5 rounded-lg text-sm transition-colors">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg mb-8">

          {/* Tabs */}
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {TAB_CONFIG.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 min-w-max py-4 px-4 text-center text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === key
                    ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          <div className="p-6">

            {/* ── STUDY GROUPS ── */}
            {activeTab === 'chat' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Groups List */}
                <div className="lg:col-span-1 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold">Study Groups</h3>
                    <button
                      onClick={() => alert('Group creation coming soon!')}
                      className="text-purple-600 hover:text-purple-800 text-sm font-medium transition-colors"
                    >
                      + Create
                    </button>
                  </div>
                  {STUDY_GROUPS.map(group => (
                    <button
                      key={group.id}
                      onClick={() => setActiveGroup(group)}
                      className={`w-full text-left p-4 border rounded-lg transition-colors ${
                        activeGroup.id === group.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className="font-medium text-sm">{group.name}</p>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          {group.online} online
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{group.lastMessage}</p>
                      <p className="text-xs text-gray-400 mt-1">{group.members} members</p>
                    </button>
                  ))}
                </div>

                {/* Chat Window */}
                <div className="lg:col-span-2 border border-gray-200 rounded-lg flex flex-col h-[520px]">
                  <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                    <p className="font-semibold">{activeGroup.name}</p>
                    <p className="text-sm text-gray-500">{activeGroup.members} members · {activeGroup.online} online</p>
                  </div>
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map(msg => (
                      <div key={msg.id} className={`flex items-start space-x-3 ${msg.name === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <div className={`w-8 h-8 ${msg.color} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                          {msg.initials}
                        </div>
                        <div className={msg.name === 'You' ? 'items-end flex flex-col' : ''}>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm font-medium">{msg.name}</span>
                            <span className="text-xs text-gray-400">{msg.time}</span>
                          </div>
                          <div className={`rounded-lg p-3 max-w-xs ${msg.name === 'You' ? 'bg-purple-100 text-purple-900' : 'bg-gray-100'}`}>
                            <p className="text-sm">{msg.text}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={chatMessage}
                        onChange={e => setChatMessage(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
                      />
                      <button
                        onClick={sendMessage}
                        disabled={!chatMessage.trim()}
                        className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:opacity-40 text-white p-2 rounded-lg transition-colors"
                        aria-label="Send message"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Q&A FORUM ── */}
            {activeTab === 'qa' && (
              <div>
                {/* Success banner */}
                {qaSuccess && (
                  <div className="flex items-center bg-green-50 border border-green-300 text-green-800 rounded-lg px-4 py-3 mb-4">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    Question posted successfully!
                  </div>
                )}

                {/* Ask Question */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
                  <h3 className="text-lg font-semibold mb-4">Ask a Question</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">Subject</label>
                      <select
                        value={qaSubject}
                        onChange={e => setQaSubject(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
                      >
                        {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Geography', 'Computer Science', 'Other'].map(s => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Your Question</label>
                      <textarea
                        value={qaText}
                        onChange={e => { setQaText(e.target.value); if (qaError) setQaError(''); }}
                        placeholder="Describe your question in detail..."
                        rows={3}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm resize-none ${qaError ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {qaError && <p className="text-red-500 text-xs mt-1">{qaError}</p>}
                    </div>
                    <button
                      onClick={postQuestion}
                      className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-6 py-2 rounded-lg transition-colors text-sm font-medium"
                    >
                      Post Question
                    </button>
                  </div>
                </div>

                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={qaSearch}
                    onChange={e => setQaSearch(e.target.value)}
                    placeholder="Search questions..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
                  />
                  {qaSearch && (
                    <button onClick={() => setQaSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Questions List */}
                <div className="space-y-4">
                  {filteredQuestions.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No questions match your search.</p>
                  )}
                  {filteredQuestions.map(q => (
                    <div key={q.id} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {q.user.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{q.user}</p>
                            <p className="text-xs text-gray-400">{q.time}</p>
                          </div>
                        </div>
                        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{q.subject}</span>
                      </div>
                      <p className="text-gray-800 mb-3">{q.question}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {q.answers} {q.answers === 1 ? 'answer' : 'answers'}
                        </span>
                        <button
                          onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}
                          className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
                        >
                          {expandedQ === q.id ? 'Hide ↑' : 'View Discussion →'}
                        </button>
                      </div>
                      {expandedQ === q.id && (
                        <div className="mt-3 bg-gray-50 rounded-lg p-3 text-sm text-gray-600 border border-gray-200">
                          <p className="italic">Discussions are not yet available online. Join the study group chat to discuss this question with your peers!</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── RESEARCH SHARING ── */}
            {activeTab === 'research' && (
              <div>
                {researchSuccess && (
                  <div className="flex items-center bg-green-50 border border-green-300 text-green-800 rounded-lg px-4 py-3 mb-4">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    Research paper shared successfully!
                  </div>
                )}

                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold">Student Research Papers</h3>
                  <button
                    onClick={() => setShowResearchForm(v => !v)}
                    className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-5 py-2.5 rounded-lg transition-colors text-sm font-medium flex items-center"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    {showResearchForm ? 'Cancel' : 'Share Your Research'}
                  </button>
                </div>

                {/* Research Upload Form */}
                {showResearchForm && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
                    <h4 className="font-semibold mb-4">Submit Research Paper</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">Paper Title <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={researchTitle}
                          onChange={e => { setResearchTitle(e.target.value); if (researchError) setResearchError(''); }}
                          placeholder="Enter the title of your research"
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm ${researchError ? 'border-red-400' : 'border-gray-300'}`}
                        />
                        {researchError && <p className="text-red-500 text-xs mt-1">{researchError}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Subject</label>
                        <select
                          value={researchSubject}
                          onChange={e => setResearchSubject(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
                        >
                          {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Geography', 'Computer Science', 'Economics', 'Other'].map(s => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <button
                        onClick={submitResearch}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors text-sm font-medium"
                      >
                        Submit Research
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {researches.map(r => (
                    <div key={r.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {r.author.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{r.author}</p>
                          <p className="text-xs text-gray-400">{r.date}</p>
                        </div>
                      </div>
                      <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{r.subject}</span>
                      <h4 className="text-base font-semibold mt-3 mb-3 leading-snug">{r.title}</h4>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex space-x-3">
                          <span>{r.views} views</span>
                          <button
                            onClick={() => toggleLike(r.id)}
                            className={`flex items-center gap-1 transition-colors ${likedResearch.has(r.id) ? 'text-purple-600 font-medium' : 'hover:text-purple-600'}`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            {r.likes}
                          </button>
                        </div>
                        <button
                          onClick={() => alert(`Full paper for "${r.title}" is not yet available online.`)}
                          className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
                        >
                          Read More →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── TEACHER SUPPORT ── */}
            {activeTab === 'teachers' && (
              <div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
                  <h3 className="text-lg font-semibold mb-1">Get Personal Feedback from Teachers</h3>
                  <p className="text-gray-600 text-sm">
                    Connect with qualified teachers for one-on-one support, assignment reviews, and personalized learning guidance.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TEACHERS.map(teacher => (
                    <div key={teacher.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                            {teacher.name.split(' ')[1].charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold">{teacher.name}</p>
                            <p className="text-purple-600 text-sm">{teacher.subject}</p>
                            <p className="text-gray-500 text-xs">{teacher.specialization}</p>
                          </div>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full ${teacher.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                          {teacher.available ? 'Available' : 'Busy'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">{teacher.students} students helped</p>

                      {requestedTeacher === teacher.id && (
                        <div className="flex items-center text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-sm mb-3">
                          <CheckCircle className="w-4 h-4 mr-2 shrink-0" />
                          Feedback request sent! {teacher.name} will respond soon.
                        </div>
                      )}
                      {viewedProfile === teacher.id && (
                        <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 text-gray-600">
                          <strong>{teacher.name}</strong> — {teacher.subject} specialist in {teacher.specialization}. Has supported {teacher.students} students.
                          {!teacher.available && ' Currently busy but accepting requests.'}
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setRequestedTeacher(requestedTeacher === teacher.id ? null : teacher.id)}
                          className={`flex-1 text-sm px-4 py-2 rounded-lg transition-colors font-medium ${
                            requestedTeacher === teacher.id
                              ? 'bg-green-100 text-green-700 border border-green-300'
                              : 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white'
                          }`}
                        >
                          {requestedTeacher === teacher.id ? '✓ Requested' : 'Request Feedback'}
                        </button>
                        <button
                          onClick={() => setViewedProfile(viewedProfile === teacher.id ? null : teacher.id)}
                          className="flex-1 text-sm border border-purple-600 text-purple-600 hover:bg-purple-50 active:bg-purple-100 px-4 py-2 rounded-lg transition-colors font-medium"
                        >
                          {viewedProfile === teacher.id ? 'Hide Profile' : 'View Profile'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
