import React, { useState, useEffect } from 'react';
import { UserRole, QuizSavedRecord, CreditApplication, ContractItem, NewLineSuggestion } from './types';
import {
  mockSavedQuizRecords,
  mockApplications,
  mockContracts,
  mockNewLineSuggestions
} from './data/mockData';
import { HeaderGov } from './components/HeaderGov';
import { FooterGov } from './components/FooterGov';
import { LandingPage } from './components/LandingPage';
import { QuizCredit } from './components/QuizCredit';
import { FormalizationTutorials } from './components/FormalizationTutorials';
import { TrainingTrails } from './components/TrainingTrails';
import { CreditApplicationForm } from './components/CreditApplicationForm';
import { ContractHistory } from './components/ContractHistory';
import { NewLineSuggestionForm } from './components/NewLineSuggestionForm';
import { MTEManagerBIDashboard } from './components/MTEManagerBIDashboard';
import { InspiringCases } from './components/InspiringCases';
import { VirtualConsultantWidget } from './components/VirtualConsultantWidget';

export default function App() {
  // Global User Role & Profile State
  const [userRole, setUserRole] = useState<UserRole>('visitor');
  const [userName, setUserName] = useState<string>('S&S Moda');
  const [userPoints, setUserPoints] = useState<number>(350);

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [extraTabParams, setExtraTabParams] = useState<any>(null);

  // Accessibility State
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(100);

  // Shared Data State
  const [savedQuizRecords, setSavedQuizRecords] = useState<QuizSavedRecord[]>(mockSavedQuizRecords);
  const [applications, setApplications] = useState<CreditApplication[]>(mockApplications);
  const [contracts, setContracts] = useState<ContractItem[]>(mockContracts);
  const [suggestions, setSuggestions] = useState<NewLineSuggestion[]>(mockNewLineSuggestions);

  const handleNavigate = (tab: string, extraData?: any) => {
    setActiveTab(tab);
    setExtraTabParams(extraData || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      style={{ fontSize: `${fontSize}%` }}
      className={`min-h-screen flex flex-col font-sans bg-[#f8f9fa] text-gray-900 transition-colors duration-200 ${
        highContrast ? 'high-contrast' : ''
      }`}
    >
      {/* Elemento de ancoragem para acessibilidade [1] Ir para o Conteúdo */}
      <div id="main-content" />

      {/* Header Oficial do GOV.BR e MTE */}
      <HeaderGov
        userRole={userRole}
        setUserRole={setUserRole}
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        fontSize={fontSize}
        setFontSize={setFontSize}
        userName={userName}
      />

      {/* Conteúdo Principal da Aplicação Navegável */}
      <main className="flex-grow">
        {activeTab === 'landing' && (
          <LandingPage userRole={userRole} onNavigate={handleNavigate} />
        )}

        {activeTab === 'quiz' && (
          <QuizCredit
            userRole={userRole}
            onNavigate={handleNavigate}
            savedQuizRecords={savedQuizRecords}
            setSavedQuizRecords={setSavedQuizRecords}
          />
        )}

        {activeTab === 'formalization' && (
          <FormalizationTutorials onNavigate={handleNavigate} />
        )}

        {activeTab === 'inspiring-cases' && (
          <InspiringCases
            userRole={userRole}
            onOpenAuthModal={() => {
              setUserRole('entrepreneur');
              alert('Autenticado com sucesso com seu perfil Gov.br! Agora você pode cadastrar sua história de sucesso.');
            }}
          />
        )}

        {activeTab === 'trails' && (
          <TrainingTrails
            userRole={userRole}
            userPoints={userPoints}
            setUserPoints={setUserPoints}
            onNavigate={handleNavigate}
            selectedTrailId={extraTabParams?.trailId}
          />
        )}

        {activeTab === 'applications' && (
          <CreditApplicationForm
            userRole={userRole}
            applications={applications}
            setApplications={setApplications}
            initialLineId={extraTabParams?.lineId}
            initialAmount={extraTabParams?.amount}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'contracts' && (
          <ContractHistory contracts={contracts} />
        )}

        {activeTab === 'suggest-line' && (
          <NewLineSuggestionForm
            userRole={userRole}
            suggestions={suggestions}
            setSuggestions={setSuggestions}
          />
        )}

        {activeTab === 'bi-dashboard' && (
          <MTEManagerBIDashboard />
        )}
      </main>

      {/* Consultor Virtual PROGER AI (Acessível de qualquer página) */}
      <VirtualConsultantWidget
        userRole={userRole}
        userName={userName}
        onNavigate={handleNavigate}
      />

      {/* Footer Oficial do GOV.BR */}
      <FooterGov />
    </div>
  );
}
