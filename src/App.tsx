import React, { useState } from 'react';
import Hero from './components/Hero';
import AlexaAI from './components/AlexaAI';
import FlyerShowcase from './components/FlyerShowcase';
import EarningStructure from './components/EarningStructure';
import ProfileShowcase from './components/ProfileShowcase';
import SignupForm from './components/SignupForm';
import WhatsAppCTA from './components/WhatsAppCTA';
import PlanSelection from './components/PlanSelection';
import UserDetailsForm from './components/UserDetailsForm';
import PaymentInstructions from './components/PaymentInstructions';
import SuccessPage from './components/SuccessPage';

type Step = 'landing' | 'plans' | 'details' | 'payment' | 'success';

interface UserDetails {
  fullName: string;
  email: string;
  phoneNumber: string;
  username: string;
}

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('landing');
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);

  const handleGetStarted = () => {
    setCurrentStep('plans');
  };

  const handleSelectPlan = (plan: any) => {
    setSelectedPlan(plan);
    setCurrentStep('details');
  };

  const handleUserDetails = (details: UserDetails) => {
    setUserDetails(details);
    setCurrentStep('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentStep('success');
  };

  const handleStartOver = () => {
    setCurrentStep('landing');
    setSelectedPlan(null);
    setUserDetails(null);
  };

  const handleBackToPlans = () => {
    setCurrentStep('plans');
  };

  const handleBackToDetails = () => {
    setCurrentStep('details');
  };

  if (currentStep === 'plans') {
    return (
      <div className="min-h-screen bg-black">
        <PlanSelection onSelectPlan={handleSelectPlan} />
        <WhatsAppCTA />
      </div>
    );
  }

  if (currentStep === 'details' && selectedPlan) {
    return (
      <div className="min-h-screen bg-black">
        <UserDetailsForm 
          selectedPlan={selectedPlan}
          onSubmit={handleUserDetails}
          onBack={handleBackToPlans}
        />
        <WhatsAppCTA />
      </div>
    );
  }

  if (currentStep === 'payment' && selectedPlan && userDetails) {
    return (
      <div className="min-h-screen bg-black">
        <PaymentInstructions 
          userDetails={userDetails}
          selectedPlan={selectedPlan}
          onBack={handleBackToDetails}
          onComplete={handlePaymentComplete}
        />
        <WhatsAppCTA />
      </div>
    );
  }

  if (currentStep === 'success' && selectedPlan && userDetails) {
    return (
      <div className="min-h-screen bg-black">
        <SuccessPage 
          userDetails={userDetails}
          selectedPlan={selectedPlan}
          onStartOver={handleStartOver}
        />
        <WhatsAppCTA />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Hero onGetStarted={handleGetStarted} />
      <AlexaAI />
      <FlyerShowcase />
      <EarningStructure />
      <ProfileShowcase />
      <SignupForm onGetStarted={handleGetStarted} />
      <WhatsAppCTA />
    </div>
  );
}

export default App;