import { FileText, ArrowLeft, ExternalLink, Upload, Calendar, BookOpen, Download, X, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

type UploadForm = {
  subject: string;
  year: string;
  level: string;
  examType: string;
  fileName: string;
};

const YEAR_LINKS: Record<string, string> = {
  '2025': 'https://www.nesa.gov.rw/1/resources?tx_filelist_filelist%5Bcontroller%5D=File&tx_filelist_filelist%5BcurrentPage%5D=2&tx_filelist_filelist%5Bpath%5D=%2Fuser_upload%2FNESA%2FRessources%2FPast_Papers%2FYear_2025%2FS6_GE%2F&cHash=ac7a544f5b0a28a13257ab087bd1426c',
  '2024': 'https://www.nesa.gov.rw/1/resources',
  '2023': 'https://www.nesa.gov.rw/1/resources',
  '2022': 'https://www.nesa.gov.rw/1/resources',
};

const SUBJECT_LINKS: Record<string, string> = {
  'Mathematics': 'https://www.nesa.gov.rw/1/resources',
  'Physics': 'https://www.nesa.gov.rw/1/resources',
  'Chemistry': 'https://www.nesa.gov.rw/1/resources',
  'Biology': 'https://www.nesa.gov.rw/1/resources',
  'All Subjects': 'https://www.nesa.gov.rw/1/resources',
};

export default function PastPapers() {
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [form, setForm] = useState<UploadForm>({
    subject: '',
    year: '',
    level: 'S6 (Senior 6)',
    examType: 'National Examination',
    fileName: '',
  });
  const [errors, setErrors] = useState<Partial<UploadForm>>({});

  const validate = (): boolean => {
    const newErrors: Partial<UploadForm> = {};
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.year.trim()) newErrors.year = 'Year is required';
    else if (!/^\d{4}$/.test(form.year)) newErrors.year = 'Enter a valid 4-digit year';
    if (!form.fileName) newErrors.fileName = 'Please select a PDF file';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpload = () => {
    if (!validate()) return;
    // Simulate upload success
    setUploadSuccess(true);
    setShowUploadForm(false);
    setForm({ subject: '', year: '', level: 'S6 (Senior 6)', examType: 'National Examination', fileName: '' });
    setTimeout(() => setUploadSuccess(false), 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setForm(f => ({ ...f, fileName: file ? file.name : '' }));
    if (file) setErrors(prev => ({ ...prev, fileName: undefined }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white hover:text-blue-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl mb-4">Past Papers</h1>
          <p className="text-xl text-blue-100">Access examination papers and study materials</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Success Banner */}
        {uploadSuccess && (
          <div className="flex items-center bg-green-50 border border-green-300 text-green-800 rounded-lg px-5 py-4 mb-6">
            <CheckCircle className="w-5 h-5 mr-3 text-green-600 shrink-0" />
            <span>Past paper uploaded successfully! It will be reviewed before being listed.</span>
          </div>
        )}

        {/* Action Button */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => { setShowUploadForm(v => !v); setErrors({}); }}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center transition-colors"
          >
            <Upload className="w-5 h-5 mr-2" />
            {showUploadForm ? 'Cancel Upload' : 'Add Past Papers'}
          </button>
        </div>

        {/* Upload Form — uses div, not form tag */}
        {showUploadForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Upload New Past Paper</h2>
              <button onClick={() => setShowUploadForm(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Subject <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => { setForm(f => ({ ...f, subject: e.target.value })); setErrors(p => ({ ...p, subject: undefined })); }}
                  placeholder="e.g., Mathematics, Physics, Chemistry"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.subject ? 'border-red-400' : 'border-gray-300'}`}
                />
                {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
              </div>
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Year <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  value={form.year}
                  onChange={e => { setForm(f => ({ ...f, year: e.target.value })); setErrors(p => ({ ...p, year: undefined })); }}
                  placeholder="2025"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.year ? 'border-red-400' : 'border-gray-300'}`}
                />
                {errors.year && <p className="text-red-500 text-sm mt-1">{errors.year}</p>}
              </div>
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Level</label>
                <select
                  value={form.level}
                  onChange={e => setForm(f => ({ ...f, level: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option>S4 (Senior 4)</option>
                  <option>S5 (Senior 5)</option>
                  <option>S6 (Senior 6)</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Exam Type</label>
                <select
                  value={form.examType}
                  onChange={e => setForm(f => ({ ...f, examType: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option>National Examination</option>
                  <option>Mock Examination</option>
                  <option>Term Examination</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Upload File (PDF) <span className="text-red-500">*</span></label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.fileName ? 'border-red-400' : 'border-gray-300'}`}
                />
                {form.fileName && <p className="text-green-600 text-sm mt-1">Selected: {form.fileName}</p>}
                {errors.fileName && <p className="text-red-500 text-sm mt-1">{errors.fileName}</p>}
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  onClick={handleUpload}
                  className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Upload Paper
                </button>
                <button
                  onClick={() => { setShowUploadForm(false); setErrors({}); }}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <Calendar className="w-6 h-6 mr-2" />
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">2025 National Examination</span>
              </div>
              <h2 className="text-3xl mb-3">2025 National Exam Past Papers</h2>
              <p className="text-blue-100 mb-6">
                Access the most recent national examination papers from NESA. These papers include S6 General Education and other levels.
              </p>
              <a
                href={YEAR_LINKS['2025']}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View 2025 Papers on NESA Website
              </a>
            </div>
            <FileText className="w-24 h-24 opacity-20 hidden sm:block" />
          </div>
        </div>

        {/* Browse Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* By Year */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-3 rounded-lg mr-3">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl">Browse by Year</h3>
            </div>
            <div className="space-y-2">
              {(['2025', '2024', '2023', '2022'] as const).map(year => (
                <a
                  key={year}
                  href={YEAR_LINKS[year]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 hover:bg-blue-50 rounded-lg transition-colors border border-gray-200 group"
                >
                  <span>{year} Papers</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </a>
              ))}
              <a
                href="https://www.nesa.gov.rw/1/resources"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 hover:bg-blue-50 rounded-lg transition-colors border border-gray-200 group"
              >
                <span>Older Papers</span>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </a>
            </div>
          </div>

          {/* By Subject */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-3 rounded-lg mr-3">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl">Browse by Subject</h3>
            </div>
            <div className="space-y-2">
              {Object.entries(SUBJECT_LINKS).map(([subject, url]) => (
                <a
                  key={subject}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 hover:bg-green-50 rounded-lg transition-colors border border-gray-200 group"
                >
                  <span>{subject}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Level */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-3 rounded-lg mr-3">
                <Download className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl">Level</h3>
            </div>
            <div className="space-y-2">
              {['S4 (Senior 4)', 'S5 (Senior 5)', 'S6 (Senior 6)'].map(level => (
                <a
                  key={level}
                  href="https://www.nesa.gov.rw/1/resources"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 hover:bg-purple-50 rounded-lg transition-colors border border-gray-200 group"
                >
                  <span>{level}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-purple-600 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Study Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl mb-3">Study Tips</h3>
          <ul className="space-y-2 text-gray-700">
            {[
              'Practice with past papers under timed conditions to simulate the exam environment.',
              'Review marking schemes to understand how points are awarded.',
              'Identify recurring question patterns and topics across different years.',
              'Use past papers to identify your weak areas and focus your revision.',
            ].map((tip, i) => (
              <li key={i} className="flex items-start">
                <span className="text-blue-600 mr-2 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
