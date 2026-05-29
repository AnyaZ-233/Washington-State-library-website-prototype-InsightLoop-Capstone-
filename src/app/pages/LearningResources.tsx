import { BookOpen, Key, FileCheck, CheckCircle, Mail, Clock } from 'lucide-react';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface LearningResourcesProps {
  onNavigate: (page: Page) => void;
}

export function LearningResources({ onNavigate }: LearningResourcesProps) {
  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-4">
            Learn, Practice & Test for FREE
          </h1>
          <p className="text-xl text-gray-200">
            Access free courses, practice tests, and certification exams with your library card
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-[#f8ab5e] to-[#f99d3f] border-3 border-black rounded-2xl p-8 mb-12 text-center">
          <h2 className="text-3xl md:text-4xl mb-4 text-black">
            Washington's Certification Portal
          </h2>
          <p className="text-xl text-black mb-6">
            Get self-paced GMetrix courses, practice tests, and request exam vouchers & free proctoring on-demand, 24/7 with your state or local library card in 3 easy steps.
          </p>
          <a
            href="https://WSL.infojinicloud.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors"
          >
            Access the Portal
          </a>
        </div>

        <div className="space-y-8 mb-12">
          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl mb-4 text-[#242323]">Browse Courses & Request a Code</h3>
                <p className="text-lg text-gray-700 mb-4">
                  Use the portal to browse courses. When you find a course or practice test you want to take, request a code.
                </p>
                <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Mail className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-gray-700">
                        The code will be emailed to you by{' '}
                        <strong className="text-[#2a616c]">certify@sos.wa.gov</strong>
                      </p>
                      <p className="text-sm text-gray-600 mt-1">(Check your spam folder)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl mb-4 text-[#242323]">Redeem Your Code at GMetrix</h3>
                <p className="text-lg text-gray-700 mb-4">
                  Redeem the code at{' '}
                  <a
                    href="https://www.gmetrix.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2a616c] hover:text-[#f8ab5e] underline font-semibold"
                  >
                    GMetrix.net
                  </a>{' '}
                  to take your free course or practice test.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">Each code is good for a set number of courses or practice tests</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">You may request 1 code every 24 hours</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">There is no limit on how many classes or practice tests you can take</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">Prepare until you have passed a practice test at 80% or higher</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-3 border-black rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-[#2a616c] rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl mb-4 text-[#242323]">Request Your Free Exam</h3>
                <p className="text-lg text-gray-700 mb-4">
                  When you have passed a practice test at 80% or higher, use the portal to share your passing practice test and request your free exam.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <FileCheck className="text-[#2a616c] flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">Fill out the form and upload a screenshot of your passing practice test</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="text-[#2a616c] flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-700">You will receive an email with next steps to schedule your exam within 3-5 business days</p>
                  </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mt-4">
                  <p className="text-gray-700">
                    <strong>Under 18?</strong> Download and upload a signed Certiport Parental Consent Form available in the portal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Portal Features & Tips</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-[#2a616c]" size={28} />
                <h3 className="text-xl text-[#242323]">Login & Browse</h3>
              </div>
              <p className="text-gray-700">
                Select your library from the drop-down menu and type in your library card number and PIN to login. You can also browse courses without logging in.
              </p>
            </div>

            <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Key className="text-[#2a616c]" size={28} />
                <h3 className="text-xl text-[#242323]">View Past Requests</h3>
              </div>
              <p className="text-gray-700">
                Lost your code? Use the dashboard to view past requests and retrieve your access codes.
              </p>
            </div>

            <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-[#2a616c]" size={28} />
                <h3 className="text-xl text-[#242323]">GMetrix vs General Courses</h3>
              </div>
              <p className="text-gray-700">
                Notice which courses are available from GMetrix and which are general courses. General courses don't require a code - see Additional Resources for direct links.
              </p>
            </div>

            <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-[#2a616c]" size={28} />
                <h3 className="text-xl text-[#242323]">Self-Paced Learning</h3>
              </div>
              <p className="text-gray-700">
                All learning is self-paced - learn on your schedule. Course time estimates are available for all GMetrix and LinkedIn Learning courses.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-3 border-black rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-6 text-[#242323]">Additional Free Resources</h2>
          <p className="text-lg text-gray-700 mb-6">
            Beyond GMetrix, Washington State Library provides access to additional free learning platforms:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl p-6">
              <h3 className="text-xl mb-3 text-blue-900">Cisco Networking Academy</h3>
              <p className="text-gray-700 mb-4">
                Free courses for Cisco CCST certifications including Networking, Cybersecurity, and IT Support.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-xl p-6">
              <h3 className="text-xl mb-3 text-purple-900">LinkedIn Learning</h3>
              <p className="text-gray-700 mb-4">
                Thousands of courses and learning paths for all certification types. Access with your library card.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-6">
              <h3 className="text-xl mb-3 text-green-900">Microsoft LEARN</h3>
              <p className="text-gray-700 mb-4">
                Free, self-paced certification courses for all Microsoft certifications including Azure, M365, and Power Platform.
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('exam-prep')}
              className="inline-flex items-center gap-2 bg-[#2a616c] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a4a54] transition-colors"
            >
              See All Learning Resources by Certification
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] border-3 border-black rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl mb-4">Don't Have a Library Card?</h2>
          <p className="text-xl mb-6">
            If you don't see your library on the list, you can request a virtual e-card with the state library.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:Certify@sos.wa.gov"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#2a616c] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              <Mail size={20} />
              Request Virtual E-Card
            </a>
            <button
              onClick={() => onNavigate('support')}
              className="inline-flex items-center justify-center gap-2 bg-[#f8ab5e] text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#f99d3f] transition-colors border-2 border-black"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
