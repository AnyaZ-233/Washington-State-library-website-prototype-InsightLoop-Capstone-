import { ArrowRight, BookOpen, Briefcase, TrendingUp, Award, Clock, DollarSign } from 'lucide-react';
import { certifications } from '../data/certifications';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import image from '../../imports/image.png';
import image1 from '../../imports/image-1.png';
import imgImage16 from '../../imports/Frame61/4d95275a988accd90632a21366032f4a7ec7ad61.png';
import imgImage17 from '../../imports/Frame61/4bb454f4ac51b23e267b5404fe6fcae411588efe.png';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface HomepageProps {
  onNavigate: (page: Page, id?: string, params?: URLSearchParams) => void;
}

export function Homepage({ onNavigate }: HomepageProps) {
  const featuredCerts = certifications.filter(cert => cert.isBeginnerFriendly && cert.isHighDemand).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <HeroSection onNavigate={onNavigate} />
      <BrowseByGoalSection onNavigate={onNavigate} />
      <BrowseByExperienceSection onNavigate={onNavigate} />
      <FeaturedCertificationsSection certifications={featuredCerts} onNavigate={onNavigate} />
      <FreeCertificationsSection />
      <WhyCertificationSection />
    </div>
  );
}

function HeroSection({ onNavigate }: { onNavigate: HomepageProps['onNavigate'] }) {
  return (
    <section className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl mb-6 leading-tight">
          Start Your Career Path with<br />Free Certifications
        </h1>
        <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto">
          Explore in-demand skills, certifications, and training resources<br className="hidden md:block" /> through Washington libraries
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('certifications')}
            className="inline-flex items-center justify-center gap-2 bg-[#f8ab5e] text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#f99d3f] transition-colors border-3 border-black"
          >
            Explore Certifications
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => onNavigate('quick-start')}
            className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors border-3 border-black"
          >
            Where Should I Start?
          </button>
        </div>
      </div>
    </section>
  );
}

function FreeCertificationsSection() {
  return (
    <section className="py-16 px-4 bg-[#fff9e9]">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#fff9e9] border-3 border-black rounded-[50px] p-8 md:p-12">
          <div className="bg-[#ffd7ab] border-3 border-black rounded-tl-[50px] rounded-tr-[50px] px-8 py-6 mb-8">
            <h2 className="text-3xl md:text-4xl text-center text-black">
              Do You Live, Work or Attend School in Washington State?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl md:text-4xl mb-4 text-black">
                  <span className="font-semibold">Free Certifications:</span> You spend the time, we spend the money!
                </h3>
              </div>

              <ul className="space-y-4 text-lg md:text-xl text-black list-disc pl-6">
                <li>
                  Public, Tribal, and College Libraries statewide offer <strong>free education to learn digital skills</strong>.
                </li>
                <li>
                  Start where you are comfortable: We offer educational resources from beginner computer user to advanced technical certifications that build your career and earning potential.
                </li>
                <li>
                  <strong>ALL FREE</strong> for anyone who <strong>lives, works, or attends school in Washington.</strong>
                </li>
                <li>
                  This program is funded by the state legislature, through the Washington State Library to build more accessible pathways to living wage jobs.
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-6">
              <div className="w-full max-w-md">
                <ImageWithFallback
                  src={imgImage16}
                  alt="Washington State Library certification program"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-full max-w-lg">
                <ImageWithFallback
                  src={imgImage17}
                  alt="Free certification program details"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrowseByGoalSection({ onNavigate }: { onNavigate: HomepageProps['onNavigate'] }) {
  const goals = [
    { name: 'IT Support', icon: BookOpen, description: 'Help desk, technical support, and troubleshooting roles', area: 'IT Support' },
    { name: 'Cybersecurity', icon: Award, description: 'Protect systems and data from security threats', area: 'Cybersecurity' },
    { name: 'Cloud Computing', icon: TrendingUp, description: 'Work with AWS, Azure, and cloud technologies', area: 'Cloud Computing' },
    { name: 'Data Analytics', icon: Briefcase, description: 'Analyze data and help businesses make decisions', area: 'Data Analytics' },
    { name: 'Business Skills', icon: DollarSign, description: 'Office software and professional development', area: 'Business Skills' }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#242323]">
          Browse by Career Goal
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          Choose the field that interests you most
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => {
            const Icon = goal.icon;
            return (
              <button
                key={goal.name}
                onClick={() => {
                  const params = new URLSearchParams();
                  params.set('area', goal.area);
                  onNavigate('certifications', undefined, params);
                }}
                className="bg-white border-3 border-black rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 text-left"
              >
                <div className="w-14 h-14 bg-[#f8ab5e] rounded-xl flex items-center justify-center mb-4 border-2 border-black">
                  <Icon size={28} className="text-black" />
                </div>
                <h3 className="text-2xl mb-2 text-[#242323]">{goal.name}</h3>
                <p className="text-gray-600">{goal.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BrowseByExperienceSection({ onNavigate }: { onNavigate: HomepageProps['onNavigate'] }) {
  const levels = [
    {
      name: 'Beginner',
      description: 'No prior experience needed. Perfect for career changers and those new to tech.',
      difficulty: 'Beginner',
      color: 'bg-green-100 border-green-300 text-green-900'
    },
    {
      name: 'Some Experience',
      description: 'Build on your existing skills with intermediate certifications.',
      difficulty: 'Intermediate',
      color: 'bg-blue-100 border-blue-300 text-blue-900'
    },
    {
      name: 'Advanced',
      description: 'Take your expertise to the next level with advanced credentials.',
      difficulty: 'Advanced',
      color: 'bg-purple-100 border-purple-300 text-purple-900'
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#242323]">
          Browse by Experience Level
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          Find the right starting point for your journey
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {levels.map((level) => (
            <button
              key={level.name}
              onClick={() => {
                const params = new URLSearchParams();
                params.set('difficulty', level.difficulty);
                onNavigate('certifications', undefined, params);
              }}
              className={`${level.color} border-3 rounded-2xl p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1`}
            >
              <h3 className="text-3xl mb-3">{level.name}</h3>
              <p className="text-lg">{level.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCertificationsSection({ certifications, onNavigate }: { certifications: any[]; onNavigate: HomepageProps['onNavigate'] }) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl mb-2 text-[#242323]">
              Featured Top Certifications
            </h2>
            <p className="text-xl text-gray-600">
              Popular choices for beginners and career changers
            </p>
          </div>
          <button
            onClick={() => onNavigate('certifications')}
            className="hidden md:inline-flex items-center gap-2 text-[#2a616c] font-semibold hover:text-[#f8ab5e] transition-colors"
          >
            View All
            <ArrowRight size={20} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <button
              key={cert.id}
              onClick={() => onNavigate('certification-detail', cert.id)}
              className="bg-white border-3 border-black rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl mb-1 text-[#242323]">{cert.name}</h3>
                  <p className="text-sm text-gray-600">{cert.provider}</p>
                </div>
                {cert.isHighDemand && (
                  <span className="bg-[#f8ab5e] text-black px-3 py-1 rounded-full text-sm font-semibold border-2 border-black">
                    High Demand
                  </span>
                )}
              </div>
              <p className="text-gray-700 mb-4">{cert.shortDescription}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-gray-500" />
                  <span>{cert.timeToComplete}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-gray-500" />
                  <span className="font-semibold text-green-700">
                    {cert.hasFreePrep ? 'Free Prep' : cert.cost}
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Hourly Wage:</p>
                <p className="text-lg font-semibold text-[#2a616c]">{cert.hourlyWage}</p>
              </div>
            </button>
          ))}
        </div>
        <button
          onClick={() => onNavigate('certifications')}
          className="md:hidden mt-8 flex items-center justify-center gap-2 text-[#2a616c] font-semibold hover:text-[#f8ab5e] transition-colors mx-auto"
        >
          View All Certifications
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
}

function WhyCertificationSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#242323]">
          Why Earn a Certification?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          Certifications are a proven path to stable, well-paying careers
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="flex justify-center items-start">
            <ImageWithFallback
              src={image}
              alt="National Skills Coalition certification statistics"
              className="h-80 w-auto object-contain"
            />
          </div>
          <div className="flex justify-center items-start">
            <ImageWithFallback
              src={image1}
              alt="Washington State digital skills statistics"
              className="h-80 w-auto object-contain"
            />
          </div>
        </div>
        <p className="text-sm text-gray-600 text-center mb-12">
          <sup>1</sup> National Skills Coalition, "Expanding Opportunities: Defining Quality Non-Degree Credentials for States" (2019) https://nationalskillscoalition.org/wp-content/uploads/2020/12/9.18-NSC_QNDC-paper_web.pdf.
        </p>

        <div className="bg-gradient-to-br from-[#fff9e9] to-[#fff5d9] border-3 border-black rounded-2xl p-8 md:p-10">
          <h3 className="text-3xl md:text-4xl text-center mb-8 text-[#242323]">
            Certifications aren't just badges—they're proven paths to family-wage careers in Washington.
          </h3>

          <div className="space-y-6">
            <div className="bg-white border-2 border-[#2a616c] rounded-xl p-6">
              <h4 className="text-xl md:text-2xl mb-3 text-[#2a616c] flex items-start gap-2">
                <span className="flex-shrink-0">💰</span>
                <span>Real Wage Growth</span>
              </h4>
              <p className="text-gray-700 text-lg">
                94% of IT jobs tied to certifications pay above Washington's family-wage threshold ($21.63/hr). Cloud roles (AWS, Azure) reach $40–55/hr, while entry-level certs like CompTIA A+ start at $28–35/hr.
              </p>
            </div>

            <div className="bg-white border-2 border-[#2a616c] rounded-xl p-6">
              <h4 className="text-xl md:text-2xl mb-3 text-[#2a616c] flex items-start gap-2">
                <span className="flex-shrink-0">✓</span>
                <span>Employers Require Them</span>
              </h4>
              <p className="text-gray-700 text-lg">
                CompTIA Security+, A+, and Cisco CCNA are listed as "required" in job postings—not just "preferred." Without them, many doors stay closed.
              </p>
            </div>

            <div className="bg-white border-2 border-[#2a616c] rounded-xl p-6">
              <h4 className="text-xl md:text-2xl mb-3 text-[#2a616c] flex items-start gap-2">
                <span className="flex-shrink-0">📈</span>
                <span>Clear Career Progression</span>
              </h4>
              <p className="text-gray-700 text-lg mb-3">
                Stack certifications to move up. Example: CompTIA A+ → Security+ → AWS Solutions Architect. Each step adds skills and earning power.
              </p>
            </div>

            <div className="bg-white border-2 border-[#2a616c] rounded-xl p-6">
              <h4 className="text-xl md:text-2xl mb-3 text-[#2a616c] flex items-start gap-2">
                <span className="flex-shrink-0">📍</span>
                <span>Washington-Specific Opportunity</span>
              </h4>
              <p className="text-gray-700 text-lg">
                86% of IT jobs are in the Seattle metro area (cloud & infrastructure), while Eastern WA (Spokane) needs cybersecurity & healthcare IT. We'll guide you based on where you live.
              </p>
            </div>

            <div className="bg-white border-2 border-[#2a616c] rounded-xl p-6">
              <h4 className="text-xl md:text-2xl mb-3 text-[#2a616c] flex items-start gap-2">
                <span className="flex-shrink-0">🎓</span>
                <span>Free Preparation – No Cost to You</span>
              </h4>
              <p className="text-gray-700 text-lg">
                Use LinkedIn Learning, GMetrix, Cisco NetAcad, and Microsoft LEARN to prepare. Pass a practice test (80%+), and the state covers your exam voucher and proctoring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
