import { ArrowLeft, Clock, DollarSign, TrendingUp, Award, CheckCircle, BookOpen } from 'lucide-react';
import { getCertificationById } from '../data/certifications';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface CertificationDetailProps {
  onNavigate: (page: Page, id?: string) => void;
  certificationId: string;
}

export function CertificationDetail({ onNavigate, certificationId }: CertificationDetailProps) {
  const certification = getCertificationById(certificationId);

  if (!certification) {
    return (
      <div className="min-h-screen bg-[#fff9e9] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-[#242323]">Certification Not Found</h1>
          <button onClick={() => onNavigate('certifications')} className="text-[#2a616c] hover:text-[#f8ab5e] font-semibold underline">
            Browse all certifications
          </button>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    'Beginner': 'bg-green-100 text-green-800 border-green-300',
    'Intermediate': 'bg-blue-100 text-blue-800 border-blue-300',
    'Advanced': 'bg-purple-100 text-purple-800 border-purple-300'
  };

  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => onNavigate('certifications')}
            className="inline-flex items-center gap-2 text-white hover:text-[#f8ab5e] mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Certifications
          </button>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl mb-2">
                {certification.name}
              </h1>
              <p className="text-xl text-gray-200">{certification.provider}</p>
            </div>
            <div className="flex flex-col gap-2">
              {certification.isBeginnerFriendly && (
                <span className="bg-green-100 text-green-800 border-2 border-green-300 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                  Beginner Friendly
                </span>
              )}
              {certification.isHighDemand && (
                <span className="bg-[#f8ab5e] text-black border-2 border-black px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                  High Demand in WA
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border-3 border-black rounded-2xl p-6">
            <Clock className="text-[#2a616c] mb-3" size={32} />
            <p className="text-sm text-gray-600 mb-1">Time to Complete</p>
            <p className="text-xl font-semibold">{certification.timeToComplete}</p>
          </div>
          <div className="bg-white border-3 border-black rounded-2xl p-6">
            <DollarSign className="text-[#2a616c] mb-3" size={32} />
            <p className="text-sm text-gray-600 mb-1">Cost</p>
            <p className="text-xl font-semibold">
              {certification.hasFreePrep ? (
                <span className="text-green-700">Free Prep Available</span>
              ) : (
                certification.cost
              )}
            </p>
          </div>
          <div className="bg-white border-3 border-black rounded-2xl p-6">
            <TrendingUp className="text-[#2a616c] mb-3" size={32} />
            <p className="text-sm text-gray-600 mb-1">Hourly Wage</p>
            <p className="text-xl font-semibold text-[#2a616c]">{certification.hourlyWage}</p>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-[#f8ab5e]" size={32} />
            <h2 className="text-3xl text-[#242323]">What This Certification Is</h2>
          </div>
          <p className="text-lg text-gray-700 mb-6">{certification.fullDescription}</p>

          <div className={`inline-block px-4 py-2 rounded-full font-semibold border-2 ${difficultyColors[certification.difficulty as keyof typeof difficultyColors]}`}>
            Difficulty: {certification.difficulty}
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-4 text-[#242323]">Why It Matters</h2>
          <p className="text-lg text-gray-700">{certification.whyItMatters}</p>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Skills You'll Learn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certification.skillsLearned.map((skill, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                <p className="text-lg text-gray-700">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Jobs This Leads To</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certification.relatedJobs.map((job, index) => (
              <div key={index} className="bg-gray-50 border-2 border-gray-200 rounded-lg px-4 py-3">
                <p className="font-semibold text-lg text-gray-800">{job}</p>
              </div>
            ))}
          </div>
        </div>

        {certification.hasFreePrep && (
          <div className="bg-gradient-to-br from-[#f8ab5e] to-[#f99d3f] border-3 border-black rounded-2xl p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-black" size={32} />
              <h2 className="text-3xl text-black">Free Learning Resources</h2>
            </div>
            <p className="text-lg text-black mb-6">
              Washington State Library provides free access to comprehensive training materials, practice exams, and study guides for this certification through our digital resources.
            </p>
            <div className="space-y-4">
              {certification.learningResourceUrl && (
                <div className="bg-black/10 border-2 border-black rounded-xl p-4">
                  <p className="font-semibold text-black mb-2">Learning Platform:</p>
                  <a
                    href={certification.learningResourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black hover:text-[#2a616c] underline break-all text-lg"
                  >
                    {certification.learningResourceUrl}
                  </a>
                </div>
              )}
              {certification.officialUrl && (
                <div className="bg-black/10 border-2 border-black rounded-xl p-4">
                  <p className="font-semibold text-black mb-2">Official Certification Website:</p>
                  <a
                    href={certification.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black hover:text-[#2a616c] underline break-all text-lg"
                  >
                    {certification.officialUrl}
                  </a>
                </div>
              )}
              {!certification.learningResourceUrl && !certification.officialUrl && (
                <button
                  onClick={() => onNavigate('support')}
                  className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
                >
                  Access Free Resources
                  <ArrowLeft className="rotate-180" size={20} />
                </button>
              )}
            </div>
          </div>
        )}

        {certification.nextCertification && (
          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <h2 className="text-3xl mb-4 text-[#242323]">Recommended Next Step</h2>
            <p className="text-lg text-gray-700 mb-4">
              After earning this certification, consider pursuing:
            </p>
            <p className="text-2xl font-semibold text-[#2a616c]">{certification.nextCertification}</p>
          </div>
        )}

        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('quick-start')}
            className="inline-flex items-center gap-2 bg-[#2a616c] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#1a4a54] transition-colors border-3 border-black"
          >
            Start Your Learning Path
            <ArrowLeft className="rotate-180" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
