import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Homepage } from './pages/Homepage';
import { CertificationExplorer } from './pages/CertificationExplorer';
import { CertificationDetail } from './pages/CertificationDetail';
import { QuickStartGuide } from './pages/QuickStartGuide';
import { SupportPage } from './pages/SupportPage';
import { TechnicalRequirements } from './pages/TechnicalRequirements';
import { LearningResources } from './pages/LearningResources';
import { ExamPrep } from './pages/ExamPrep';

type Page = 'home' | 'certifications' | 'certification-detail' | 'quick-start' | 'support' | 'technical-requirements' | 'learning-resources' | 'exam-prep';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [certificationId, setCertificationId] = useState<string>('');
  const [searchParams, setSearchParams] = useState<URLSearchParams>(new URLSearchParams());

  const navigate = (page: Page, id?: string, params?: URLSearchParams) => {
    setCurrentPage(page);
    if (id) setCertificationId(id);
    if (params) setSearchParams(params);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage onNavigate={navigate} />;
      case 'certifications':
        return <CertificationExplorer onNavigate={navigate} searchParams={searchParams} />;
      case 'certification-detail':
        return <CertificationDetail onNavigate={navigate} certificationId={certificationId} />;
      case 'quick-start':
        return <QuickStartGuide onNavigate={navigate} />;
      case 'support':
        return <SupportPage onNavigate={navigate} />;
      case 'technical-requirements':
        return <TechnicalRequirements onNavigate={navigate} />;
      case 'learning-resources':
        return <LearningResources onNavigate={navigate} />;
      case 'exam-prep':
        return <ExamPrep onNavigate={navigate} />;
      default:
        return <Homepage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={navigate} currentPage={currentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}