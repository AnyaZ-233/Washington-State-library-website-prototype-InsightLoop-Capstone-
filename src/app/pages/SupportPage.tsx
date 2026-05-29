import { Mail, Phone, MapPin, BookOpen, Users, Clock } from 'lucide-react';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface SupportPageProps {
  onNavigate: (page: Page) => void;
}

export function SupportPage({ onNavigate }: SupportPageProps) {
  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-4">
            We're Here to Help
          </h1>
          <p className="text-xl text-gray-200">
            Get personalized support from our Workforce Development team
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <h2 className="text-3xl mb-6 text-[#242323]">Questions? Contact Me!</h2>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-32 h-32 bg-[#f8ab5e] rounded-full border-3 border-black flex items-center justify-center overflow-hidden flex-shrink-0">
                <LibrarianIllustration />
              </div>
              <div>
                <h3 className="text-2xl mb-1 text-[#242323]">Joyce Abbott</h3>
                <p className="text-gray-600">Workforce Development Librarian</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="text-[#2a616c] flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <a
                    href="mailto:Joyce.abbott@sos.wa.gov"
                    className="text-lg text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
                  >
                    Joyce.abbott@sos.wa.gov
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-[#2a616c] flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Phone</p>
                  <a
                    href="tel:360-570-5578"
                    className="text-lg text-[#2a616c] hover:text-[#f8ab5e] font-semibold"
                  >
                    (360) 570-5578
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-[#2a616c] flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Office Hours</p>
                  <p className="text-lg">Monday - Friday, 9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <h2 className="text-3xl mb-6 text-[#242323]">How I Can Help</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">Access Free Resources</h3>
                  <p className="text-gray-700">
                    Get your library card and access thousands of dollars worth of certification prep materials, practice exams, and online courses.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">One-on-One Guidance</h3>
                  <p className="text-gray-700">
                    Schedule a personal consultation to discuss your career goals, create a study plan, and get recommendations tailored to you.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#2a616c] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-[#242323]">Local Resources</h3>
                  <p className="text-gray-700">
                    Find out about job fairs, workshops, study groups, and other workforce development opportunities in your area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#f8ab5e] to-[#f99d3f] border-3 border-black rounded-2xl p-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4 text-black">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-6 text-black">
            Don't navigate this alone. Let us help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:Joyce.abbott@sos.wa.gov"
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors"
            >
              <Mail size={20} />
              Send an Email
            </a>
            <a
              href="tel:360-570-5578"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors border-3 border-black"
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function LibrarianIllustration() {
  return (
    <svg className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 117 117">
      <g>
        <circle cx="58.5" cy="45" r="20" fill="#FFD7AB" />
        <path d="M58.5 65C43 65 30 75 30 87v10h57v-10c0-12-13-22-28.5-22z" fill="#2A616C" />
        <circle cx="48" cy="42" r="2" fill="#351D10" />
        <circle cx="69" cy="42" r="2" fill="#351D10" />
        <path d="M52 52c2 2 4 3 6.5 3s4.5-1 6.5-3" stroke="#351D10" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
