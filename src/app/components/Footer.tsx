type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface FooterProps {
  onNavigate: (page: Page, id?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#2a616c] text-white py-12 px-4 border-t-3 border-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="font-bold text-[#2a616c] text-lg">WA</span>
              </div>
              <div>
                <div className="font-bold">Washington State Library</div>
                <div className="text-sm text-gray-300">Digital Skills Resources</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Empowering Washington residents with free access to career-building certifications and training.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certifications')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Browse Certifications
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quick-start')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Quick Start Guide
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('learning-resources')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Learning Resources
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('exam-prep')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Exam Prep Guide
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('technical-requirements')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Technical Requirements
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('support')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Get Support
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Popular Certifications</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('certification-detail', 'comptia-aplus')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  CompTIA A+
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certification-detail', 'google-it-support')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  Google IT Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certification-detail', 'comptia-security-plus')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  CompTIA Security+
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certification-detail', 'aws-cloud-practitioner')} className="text-gray-300 hover:text-[#f8ab5e] transition-colors">
                  AWS Cloud Practitioner
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Joyce Abbott</li>
              <li>Workforce Development Librarian</li>
              <li>
                <a href="mailto:Joyce.abbott@sos.wa.gov" className="hover:text-[#f8ab5e] transition-colors">
                  Joyce.abbott@sos.wa.gov
                </a>
              </li>
              <li>
                <a href="tel:360-570-5578" className="hover:text-[#f8ab5e] transition-colors">
                  (360) 570-5578
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-6 text-center text-sm text-gray-300">
          <p>© {new Date().getFullYear()} Washington State Library. All rights reserved.</p>
          <p className="mt-2">
            Part of the{' '}
            <a
              href="https://www.sos.wa.gov/library"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f8ab5e] hover:underline"
            >
              Office of the Secretary of State
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
