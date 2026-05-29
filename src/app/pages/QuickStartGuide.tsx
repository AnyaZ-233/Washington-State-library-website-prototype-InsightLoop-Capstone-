import { useState } from 'react';
import { ArrowRight, ArrowLeft, Briefcase, Target, GraduationCap, CheckCircle, BookOpen, Shield, Cloud, Network, Laptop, Palette, FileText } from 'lucide-react';
import { certifications, Certification } from '../data/certifications';

type Goal = 'get-job' | 'change-career' | 'improve-skills' | null;
type Pathway = 'digital-literacy' | 'business-office' | 'creative-media' | 'it-support' | 'networking' | 'cybersecurity' | 'cloud-computing' | null;
type Experience = 'beginner' | 'intermediate' | 'advanced' | null;
type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface QuickStartGuideProps {
  onNavigate: (page: Page, id?: string) => void;
}

export function QuickStartGuide({ onNavigate }: QuickStartGuideProps) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<Goal>(null);
  const [pathway, setPathway] = useState<Pathway>(null);
  const [experience, setExperience] = useState<Experience>(null);

  const goToNextStep = () => setStep(step + 1);
  const goToPreviousStep = () => setStep(step - 1);

  const recommendations = getRecommendations(pathway, experience);

  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-4">
            Where Should I Start?
          </h1>
          <p className="text-xl text-gray-200">
            Answer a few quick questions to find your personalized learning path
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-3 ${
                    step >= s
                      ? 'bg-[#2a616c] text-white border-[#2a616c]'
                      : 'bg-white text-gray-400 border-gray-300'
                  }`}
                >
                  {s}
                </div>
                {s < 5 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > s ? 'bg-[#2a616c]' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Goal</span>
            <span>Career Field</span>
            <span>Experience</span>
            <span>Pathway</span>
            <span>Resources</span>
          </div>
        </div>

        {step === 1 && (
          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <h2 className="text-3xl mb-4 text-center text-[#242323]">
              Step 1: What's Your Main Goal?
            </h2>
            <p className="text-lg text-center text-gray-600 mb-8">
              Choose the option that best describes what you're looking to achieve
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => {
                  setGoal('get-job');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-2xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-center"
              >
                <Briefcase className="mx-auto mb-4 text-[#2a616c]" size={48} />
                <h3 className="text-2xl mb-2 text-[#242323]">Get a Job</h3>
                <p className="text-gray-600">I need to find employment quickly</p>
              </button>
              <button
                onClick={() => {
                  setGoal('change-career');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-2xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-center"
              >
                <Target className="mx-auto mb-4 text-[#2a616c]" size={48} />
                <h3 className="text-2xl mb-2 text-[#242323]">Change Careers</h3>
                <p className="text-gray-600">I want to switch to a new field</p>
              </button>
              <button
                onClick={() => {
                  setGoal('improve-skills');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-2xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-center"
              >
                <GraduationCap className="mx-auto mb-4 text-[#2a616c]" size={48} />
                <h3 className="text-2xl mb-2 text-[#242323]">Improve Skills</h3>
                <p className="text-gray-600">I want to advance in my current field</p>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <h2 className="text-3xl mb-4 text-center text-[#242323]">
              Step 2: Choose Your Career Field
            </h2>
            <p className="text-lg text-center text-gray-600 mb-8">
              Select the career pathway that interests you most
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setPathway('digital-literacy');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <BookOpen className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Digital Literacy & Foundational Skills</h3>
                <p className="text-gray-600 text-sm">Basic computer skills and digital literacy certifications</p>
              </button>
              <button
                onClick={() => {
                  setPathway('business-office');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <FileText className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Business, Office & Financial Software</h3>
                <p className="text-gray-600 text-sm">Microsoft Office, QuickBooks, and business applications</p>
              </button>
              <button
                onClick={() => {
                  setPathway('creative-media');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <Palette className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Creative Media & Digital Design</h3>
                <p className="text-gray-600 text-sm">Adobe Creative Cloud, graphic design, and video editing</p>
              </button>
              <button
                onClick={() => {
                  setPathway('it-support');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <Laptop className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">IT Support & Help Desk</h3>
                <p className="text-gray-600 text-sm">Technical support, troubleshooting, and help desk roles</p>
              </button>
              <button
                onClick={() => {
                  setPathway('networking');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <Network className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Networking & Infrastructure</h3>
                <p className="text-gray-600 text-sm">Network administration, Cisco certifications, and infrastructure</p>
              </button>
              <button
                onClick={() => {
                  setPathway('cybersecurity');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <Shield className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Cybersecurity</h3>
                <p className="text-gray-600 text-sm">Security analysis, threat detection, and protection</p>
              </button>
              <button
                onClick={() => {
                  setPathway('cloud-computing');
                  goToNextStep();
                }}
                className="bg-white border-3 border-black rounded-xl p-6 hover:bg-[#f8ab5e] hover:shadow-lg transition-all text-left"
              >
                <Cloud className="mb-3 text-[#2a616c]" size={32} />
                <h3 className="text-xl mb-2 text-[#242323]">Cloud Computing & Architecture</h3>
                <p className="text-gray-600 text-sm">AWS, Azure, and cloud infrastructure certifications</p>
              </button>
            </div>
            <button
              onClick={goToPreviousStep}
              className="mt-6 flex items-center gap-2 text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
            >
              <ArrowLeft size={20} />
              Back
            </button>
          </div>
        )}

        {step === 3 && (() => {
          const availableDifficulties = getAvailableDifficulties(pathway);
          return (
            <div className="bg-white border-3 border-black rounded-2xl p-8">
              <h2 className="text-3xl mb-4 text-center text-[#242323]">
                Step 3: What's Your Experience Level?
              </h2>
              <p className="text-lg text-center text-gray-600 mb-8">
                This helps us recommend certifications at the right difficulty level
              </p>
              <div className="space-y-4">
                {availableDifficulties.includes('beginner') && (
                  <button
                    onClick={() => {
                      setExperience('beginner');
                      goToNextStep();
                    }}
                    className="w-full bg-white border-3 border-black rounded-xl p-6 hover:bg-green-100 hover:border-green-500 transition-all text-left"
                  >
                    <h3 className="text-2xl mb-2 text-[#242323]">Beginner - I'm New to This</h3>
                    <p className="text-gray-600">
                      I have little to no experience in technology or this career field. I'm looking for entry-level certifications.
                    </p>
                  </button>
                )}
                {availableDifficulties.includes('intermediate') && (
                  <button
                    onClick={() => {
                      setExperience('intermediate');
                      goToNextStep();
                    }}
                    className="w-full bg-white border-3 border-black rounded-xl p-6 hover:bg-blue-100 hover:border-blue-500 transition-all text-left"
                  >
                    <h3 className="text-2xl mb-2 text-[#242323]">Intermediate</h3>
                    <p className="text-gray-600">
                      I have some background in tech or related work. I'm ready for intermediate certifications.
                    </p>
                  </button>
                )}
                {availableDifficulties.includes('advanced') && (
                  <button
                    onClick={() => {
                      setExperience('advanced');
                      goToNextStep();
                    }}
                    className="w-full bg-white border-3 border-black rounded-xl p-6 hover:bg-purple-100 hover:border-purple-500 transition-all text-left"
                  >
                    <h3 className="text-2xl mb-2 text-[#242323]">Advanced</h3>
                    <p className="text-gray-600">
                      I have significant experience and want to take my skills to the next level with advanced certifications.
                    </p>
                  </button>
                )}
              </div>
              <button
                onClick={goToPreviousStep}
                className="mt-6 flex items-center gap-2 text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
              >
                <ArrowLeft size={20} />
                Back
              </button>
            </div>
          );
        })()}

        {step === 4 && recommendations.length > 0 && (
          <div className="space-y-6">
            <div className="bg-white border-3 border-black rounded-2xl p-8">
              <h2 className="text-3xl mb-4 text-center text-[#242323]">
                Your Recommended Pathway
              </h2>
              <p className="text-lg text-center text-gray-600 mb-8">
                Based on your career field and experience level, here are all certifications in your pathway organized by difficulty
              </p>

              {/* Group certifications by difficulty level */}
              {['Beginner', 'Intermediate', 'Advanced'].map(difficulty => {
                const certsAtLevel = recommendations.filter(cert => cert.difficulty === difficulty);
                if (certsAtLevel.length === 0) return null;

                const difficultyColors = {
                  'Beginner': 'bg-green-100 text-green-800 border-green-300',
                  'Intermediate': 'bg-blue-100 text-blue-800 border-blue-300',
                  'Advanced': 'bg-purple-100 text-purple-800 border-purple-300'
                };

                return (
                  <div key={difficulty} className="mb-8">
                    <div className={`inline-block px-4 py-2 rounded-full font-semibold border-2 mb-4 ${difficultyColors[difficulty as keyof typeof difficultyColors]}`}>
                      {difficulty} Level
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {certsAtLevel.map((cert) => (
                        <button
                          key={cert.id}
                          onClick={() => onNavigate('certification-detail', cert.id)}
                          className="bg-gray-50 border-3 border-gray-300 rounded-xl p-6 hover:border-[#2a616c] hover:shadow-lg transition-all text-left"
                        >
                          <div className="mb-3">
                            <h3 className="text-xl mb-1 text-[#242323]">{cert.name}</h3>
                            <p className="text-sm text-gray-600">{cert.provider}</p>
                          </div>
                          <p className="text-gray-700 mb-4 line-clamp-2">{cert.shortDescription}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">{cert.timeToComplete}</span>
                            <span className="font-semibold text-[#2a616c]">Learn More →</span>
                          </div>
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-sm text-gray-600">Hourly Wage: <span className="font-semibold text-[#2a616c]">{cert.hourlyWage}</span></p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-4">
              <button
                onClick={goToPreviousStep}
                className="flex items-center gap-2 text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
              >
                <ArrowLeft size={20} />
                Back
              </button>
              <button
                onClick={goToNextStep}
                className="flex-1 flex items-center justify-center gap-2 bg-[#2a616c] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a4a54] transition-colors border-3 border-black"
              >
                Continue to Resources
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="bg-white border-3 border-black rounded-2xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={48} />
            </div>
            <h2 className="text-4xl mb-4 text-[#242323]">You're All Set!</h2>
            <p className="text-xl text-gray-600 mb-8">
              Now it's time to start learning. Here's what to do next:
            </p>
            <div className="text-left max-w-2xl mx-auto space-y-6 mb-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">Access Free Training Materials</h3>
                  <p className="text-gray-700">
                    Visit your local library or access our digital resources online. You'll find comprehensive study guides, practice exams, and video courses for all recommended certifications.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">Create a Study Schedule</h3>
                  <p className="text-gray-700">
                    Set aside dedicated time each week for studying. Most people succeed by studying 5-10 hours per week consistently.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">Get Support When You Need It</h3>
                  <p className="text-gray-700">
                    Contact your Workforce Development Librarian for one-on-one guidance, study group information, and career planning help.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('learning-resources')}
                className="inline-flex items-center justify-center gap-2 bg-[#2a616c] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#1a4a54] transition-colors border-3 border-black"
              >
                Access Resources
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => onNavigate('certifications')}
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2a616c] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors border-3 border-[#2a616c]"
              >
                Browse All Certifications
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const pathwayMap: Record<NonNullable<Pathway>, string[]> = {
  'digital-literacy': [
    'northstar-digital-literacy',
    'ic3-digital-literacy',
    'icdl-digital-literacy',
    'comptia-itf-plus'
  ],
  'business-office': [
    'mos-word',
    'mos-excel',
    'mos-powerpoint',
    'mos-outlook',
    'mos-access',
    'mos-excel-expert',
    'mos-word-expert',
    'quickbooks-online-certified-user'
  ],
  'creative-media': [
    'adobe-photoshop',
    'adobe-illustrator',
    'adobe-indesign',
    'adobe-premiere-pro'
  ],
  'it-support': [
    'google-it-support',
    'comptia-aplus'
  ],
  'networking': [
    'cisco-ccst-networking',
    'cisco-ccna'
  ],
  'cybersecurity': [
    'google-it-support',
    'comptia-aplus',
    'cisco-ccst-cybersecurity',
    'comptia-security-plus'
  ],
  'cloud-computing': [
    'comptia-aplus',
    'google-it-support',
    'cisco-ccna',
    'aws-solutions-architect-associate'
  ]
};

function getRecommendations(pathway: Pathway, experience: Experience): Certification[] {
  if (!pathway || !experience) return [];

  // Get certification IDs for the selected pathway
  const pathwayCertIds = pathwayMap[pathway] || [];

  // Filter certifications by pathway
  let filtered = certifications.filter(cert => pathwayCertIds.includes(cert.id));

  // Filter by experience level - show only certifications matching that exact difficulty
  if (experience === 'beginner') {
    filtered = filtered.filter(cert => cert.difficulty === 'Beginner');
  } else if (experience === 'intermediate') {
    filtered = filtered.filter(cert => cert.difficulty === 'Intermediate');
  } else if (experience === 'advanced') {
    filtered = filtered.filter(cert => cert.difficulty === 'Advanced');
  }

  // Sort by difficulty level: Beginner -> Intermediate -> Advanced
  const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
  filtered.sort((a, b) => {
    const orderA = difficultyOrder[a.difficulty as keyof typeof difficultyOrder] || 0;
    const orderB = difficultyOrder[b.difficulty as keyof typeof difficultyOrder] || 0;
    return orderA - orderB;
  });

  return filtered;
}

// Helper function to get available difficulty levels for a pathway
function getAvailableDifficulties(pathway: Pathway): ('beginner' | 'intermediate' | 'advanced')[] {
  if (!pathway) return [];

  const pathwayCertIds = pathwayMap[pathway] || [];
  const pathwayCerts = certifications.filter(cert => pathwayCertIds.includes(cert.id));

  const difficulties: ('beginner' | 'intermediate' | 'advanced')[] = [];
  const hasBeginner = pathwayCerts.some(cert => cert.difficulty === 'Beginner');
  const hasIntermediate = pathwayCerts.some(cert => cert.difficulty === 'Intermediate');
  const hasAdvanced = pathwayCerts.some(cert => cert.difficulty === 'Advanced');

  if (hasBeginner) difficulties.push('beginner');
  if (hasIntermediate) difficulties.push('intermediate');
  if (hasAdvanced) difficulties.push('advanced');

  return difficulties;
}
