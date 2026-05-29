import { BookOpen, ExternalLink } from 'lucide-react';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface ExamPrepProps {
  onNavigate: (page: Page) => void;
}

export function ExamPrep({ onNavigate }: ExamPrepProps) {
  return (
    <div className="min-h-screen bg-[#fff9e9]">
      <div className="bg-gradient-to-br from-[#2a616c] to-[#1a4a54] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-4">
            Prepping for Your Exam
          </h1>
          <p className="text-xl text-gray-200">
            Free learning paths organized by certification type
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-[#f8ab5e] to-[#f99d3f] border-3 border-black rounded-2xl p-8 mb-12 text-center">
          <h2 className="text-3xl mb-4 text-black">Free Learning Paths to Prepare</h2>
          <p className="text-xl text-black">
            Choose your certification type below to access free preparation resources
          </p>
        </div>

        <div className="space-y-8">
          {/* Cisco CCST */}
          <div className="bg-white border-3 border-black rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#2a616c] to-[#1a4a54] p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center">
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='50' font-size='40' fill='%232a616c'%3ECCST%3C/text%3E%3C/svg%3E"
                    alt="CCST"
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-2xl text-white">CCST - Cisco Certified Support Technician</h3>
                  <p className="text-gray-200">Entry-level networking and cybersecurity</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Certification Exams Available:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">CCST Networking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">CCST Cybersecurity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-[#2a616c] rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">CCST IT Support</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Free Preparation Resources:</h4>
                  <a
                    href="https://www.netacad.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#2a616c] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a4a54] transition-colors"
                  >
                    <BookOpen size={20} />
                    WSL's Cisco Networking Academy
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* CompTIA */}
          <div className="bg-white border-3 border-black rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-2">
                  <div className="text-red-600 font-bold text-2xl">A+</div>
                </div>
                <div>
                  <h3 className="text-2xl text-white">CompTIA</h3>
                  <p className="text-gray-200">Industry-standard IT certifications</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Certification Exams Available:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">A+ Core 1 & Core 2</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">ITF+ (IT Fundamentals)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Linux+</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Network+</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Security+</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Free Preparation Resources:</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => onNavigate('learning-resources')}
                      className="w-full inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      GMetrix Self-Paced Courses & Practice Tests
                    </button>
                    <a
                      href="https://www.linkedin.com/learning/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      LinkedIn Learning Courses & Pathways
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Intuit QuickBooks */}
          <div className="bg-white border-3 border-black rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-2">
                  <div className="text-green-600 font-bold text-lg">QB</div>
                </div>
                <div>
                  <h3 className="text-2xl text-white">Intuit QuickBooks Online</h3>
                  <p className="text-gray-200">Accounting and bookkeeping certification</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Certification Exams Available:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Intuit QuickBooks Certified Online User</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">QuickBooks Desktop Certified</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Certified Bookkeeping Professional</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Design for Delight Innovator</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Personal Finance (U.S.)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Free Preparation Resources:</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => onNavigate('learning-resources')}
                      className="w-full inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      GMetrix Self-Paced Courses & Practice Tests
                    </button>
                    <a
                      href="https://www.linkedin.com/learning/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      LinkedIn Learning QuickBooks Cert Prep Courses
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Microsoft Certified Fundamentals */}
          <div className="bg-white border-3 border-black rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-2">
                  <div className="text-blue-600 font-bold text-lg text-center">MCF</div>
                </div>
                <div>
                  <h3 className="text-2xl text-white">MCF - Microsoft Certified Fundamentals</h3>
                  <p className="text-gray-200">Cloud, data, security, and business applications</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Certification Exams Available:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">365 Fundamentals (MS-900)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Azure Fundamentals (AZ-900)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Azure AI Fundamentals (AI-900)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Azure Data Fundamentals (DP-900)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Power Platform Fundamentals (PL-900)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Dynamics 365 Fundamentals CRM (MB-910)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Dynamics 365 Fundamentals ERP (MB-920)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Security, Compliance, and Identity Fundamentals (SC-900)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Free Preparation Resources:</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => onNavigate('learning-resources')}
                      className="w-full inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      GMetrix Self-Paced Courses & Practice Tests
                    </button>
                    <a
                      href="https://www.linkedin.com/learning/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      LinkedIn Learning Paths
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href="https://learn.microsoft.com/en-us/certifications/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-[#2a616c] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a4a54] transition-colors"
                    >
                      <BookOpen size={20} />
                      Microsoft LEARN Free Certification Courses
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Microsoft Office Specialist */}
          <div className="bg-white border-3 border-black rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-2">
                  <div className="text-orange-600 font-bold text-lg">MOS</div>
                </div>
                <div>
                  <h3 className="text-2xl text-white">MOS - Microsoft Office Specialist</h3>
                  <p className="text-gray-200">Office productivity applications</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Certification Exams Available:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Access & Access Expert</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Excel & Excel Expert</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Outlook</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">PowerPoint</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">Word & Word Expert</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-[#242323]">Free Preparation Resources:</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => onNavigate('learning-resources')}
                      className="w-full inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      GMetrix Self-Paced Courses & Practice Tests
                    </button>
                    <a
                      href="https://www.linkedin.com/learning/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <BookOpen size={20} />
                      LinkedIn Learning Paths
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href="https://learn.microsoft.com/en-us/certifications/mos-2019/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-2 bg-[#2a616c] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a4a54] transition-colors"
                    >
                      <BookOpen size={20} />
                      Microsoft LEARN Free Certification Courses
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-br from-[#2a616c] to-[#1a4a54] border-3 border-black rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-6">
            Access the certification portal to begin your learning journey today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('learning-resources')}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#2a616c] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              <BookOpen size={20} />
              Access Learning Portal
            </button>
            <button
              onClick={() => onNavigate('technical-requirements')}
              className="inline-flex items-center justify-center gap-2 bg-[#f8ab5e] text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#f99d3f] transition-colors border-2 border-black"
            >
              View Technical Requirements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
