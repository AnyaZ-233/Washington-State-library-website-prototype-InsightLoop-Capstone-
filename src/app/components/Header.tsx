import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import WashingtonLogo from '../../imports/Group/Group';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ name: string; page: Page }> = [
    { name: 'Home', page: 'home' },
    { name: 'Certifications', page: 'certifications' },
    { name: 'Quick Start', page: 'quick-start' },
    { name: 'Learning Resources', page: 'learning-resources' },
    { name: 'Exam Prep', page: 'exam-prep' },
    { name: 'Tech Requirements', page: 'technical-requirements' },
    { name: 'Support', page: 'support' }
  ];

  const isActive = (page: Page) => currentPage === page || (currentPage === 'certification-detail' && page === 'certifications');

  return (
    <header className="bg-white border-b-3 border-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button onClick={() => onNavigate('home')} className="hover:opacity-80 transition-opacity">
            <div className="h-16 w-48">
              <WashingtonLogo />
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`font-semibold transition-colors ${
                  isActive(item.page)
                    ? 'text-[#f8ab5e] border-b-3 border-[#f8ab5e] pb-1'
                    : 'text-[#242323] hover:text-[#f8ab5e]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left block px-4 py-3 rounded-lg font-semibold ${
                  isActive(item.page)
                    ? 'bg-[#f8ab5e] text-white'
                    : 'text-[#242323] hover:bg-gray-100'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
