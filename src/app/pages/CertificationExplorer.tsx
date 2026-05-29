import { useState, useEffect } from 'react';
import { Filter, X, Clock, DollarSign, TrendingUp, Search } from 'lucide-react';
import { certifications, careerAreas, difficultyLevels } from '../data/certifications';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface CertificationExplorerProps {
  onNavigate: (page: Page, id?: string, params?: URLSearchParams) => void;
  searchParams: URLSearchParams;
}

export function CertificationExplorer({ onNavigate, searchParams }: CertificationExplorerProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>(searchParams.get('difficulty') || '');
  const [selectedCareerArea, setSelectedCareerArea] = useState<string>(searchParams.get('area') || '');
  const [beginnerFriendlyOnly, setBeginnerFriendlyOnly] = useState(searchParams.get('beginner') === 'true');
  const [highDemandOnly, setHighDemandOnly] = useState(searchParams.get('demand') === 'true');

  useEffect(() => {
    const difficulty = searchParams.get('difficulty');
    const area = searchParams.get('area');
    const beginner = searchParams.get('beginner') === 'true';
    const demand = searchParams.get('demand') === 'true';

    if (difficulty) setSelectedDifficulty(difficulty);
    if (area) setSelectedCareerArea(area);
    if (beginner) setBeginnerFriendlyOnly(true);
    if (demand) setHighDemandOnly(true);
  }, [searchParams]);

  const filteredCertifications = certifications.filter(cert => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const searchableText = [
        cert.name,
        cert.provider,
        cert.shortDescription,
        cert.fullDescription,
        ...cert.relatedJobs,
        ...cert.careerArea
      ].join(' ').toLowerCase();

      if (!searchableText.includes(query)) return false;
    }

    // Other filters
    if (selectedDifficulty && cert.difficulty !== selectedDifficulty) return false;
    if (selectedCareerArea && !cert.careerArea.includes(selectedCareerArea)) return false;
    if (beginnerFriendlyOnly && !cert.isBeginnerFriendly) return false;
    if (highDemandOnly && !cert.isHighDemand) return false;
    return true;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty('');
    setSelectedCareerArea('');
    setBeginnerFriendlyOnly(false);
    setHighDemandOnly(false);
  };

  const hasActiveFilters = searchQuery || selectedDifficulty || selectedCareerArea || beginnerFriendlyOnly || highDemandOnly;

  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl mb-4">
            Explore Certifications
          </h1>
          <p className="text-xl text-gray-200">
            Find the right certification for your career goals
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search certifications by name, provider, skills, or job titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-3 border-black rounded-2xl pl-12 pr-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#2a616c]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-lg text-gray-700">
              Showing <span className="font-semibold">{filteredCertifications.length}</span> certification
              {filteredCertifications.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-white border-2 border-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            <Filter size={20} />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {showFilters && (
          <div className="bg-white border-3 border-black rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-[#242323]">Filters</h2>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
                >
                  <X size={18} />
                  Clear All
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Difficulty Level</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#2a616c] focus:outline-none"
                >
                  <option value="">All Levels</option>
                  {difficultyLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Career Area</label>
                <select
                  value={selectedCareerArea}
                  onChange={(e) => setSelectedCareerArea(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#2a616c] focus:outline-none"
                >
                  <option value="">All Areas</option>
                  {careerAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={beginnerFriendlyOnly}
                    onChange={(e) => setBeginnerFriendlyOnly(e.target.checked)}
                    className="w-5 h-5 border-2 border-gray-300 rounded focus:ring-[#2a616c]"
                  />
                  <span className="font-semibold text-gray-700">Beginner Friendly</span>
                </label>
                <p className="text-sm text-gray-600 mt-1 ml-7">No experience required</p>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={highDemandOnly}
                    onChange={(e) => setHighDemandOnly(e.target.checked)}
                    className="w-5 h-5 border-2 border-gray-300 rounded focus:ring-[#2a616c]"
                  />
                  <span className="font-semibold text-gray-700">High Demand in WA</span>
                </label>
                <p className="text-sm text-gray-600 mt-1 ml-7">Top hiring certifications</p>
              </div>
            </div>
          </div>
        )}

        {filteredCertifications.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-600 mb-4">No certifications found</p>
            <button
              onClick={clearFilters}
              className="text-[#2a616c] hover:text-[#f8ab5e] font-semibold underline"
            >
              Clear filters to see all certifications
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCertifications.map((cert) => (
              <CertificationCard key={cert.id} certification={cert} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CertificationCard({ certification, onNavigate }: { certification: any; onNavigate: (page: Page, id?: string) => void }) {
  const difficultyColors = {
    'Beginner': 'bg-green-100 text-green-800 border-green-300',
    'Intermediate': 'bg-blue-100 text-blue-800 border-blue-300',
    'Advanced': 'bg-purple-100 text-purple-800 border-purple-300'
  };

  return (
    <button
      onClick={() => onNavigate('certification-detail', certification.id)}
      className="bg-white border-3 border-black rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1 text-left"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-2xl mb-1 text-[#242323]">{certification.name}</h3>
          <p className="text-sm text-gray-600">{certification.provider}</p>
        </div>
        <div className="flex flex-col gap-2 items-end ml-4">
          {certification.isBeginnerFriendly && (
            <span className="bg-green-100 text-green-800 border-2 border-green-300 px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
              Beginner Friendly
            </span>
          )}
          {certification.isHighDemand && (
            <span className="bg-[#f8ab5e] text-black border-2 border-black px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
              High Demand
            </span>
          )}
        </div>
      </div>

      <p className="text-gray-700 mb-4 line-clamp-2">{certification.shortDescription}</p>

      <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 mb-4 ${difficultyColors[certification.difficulty as keyof typeof difficultyColors]}`}>
        {certification.difficulty}
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-start gap-2">
          <Clock size={18} className="text-gray-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-600">Time to Complete</p>
            <p className="font-semibold">{certification.timeToComplete}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <DollarSign size={18} className="text-gray-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-600">Cost</p>
            <p className="font-semibold text-green-700">
              {certification.hasFreePrep ? 'Free Prep Available' : certification.cost}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <TrendingUp size={18} className="text-gray-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-600">Hourly Wage</p>
            <p className="font-semibold text-[#2a616c]">{certification.hourlyWage}</p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 mb-2">Related Jobs:</p>
        <div className="flex flex-wrap gap-2">
          {certification.relatedJobs.slice(0, 3).map((job: string) => (
            <span key={job} className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-700">
              {job}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
