import React, { useState } from 'react';
import { BankProvider, useBank } from './context/BankContext';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navigation/Navbar';
import Sidebar from './components/Navigation/Sidebar';

// Customer Components
import CustomerDashboard from './components/Customer/CustomerDashboard';
import TransferModal from './components/Customer/TransferModal';
import CardManager from './components/Customer/CardManager';
import LoanCenter from './components/Customer/LoanCenter';
import SavingsVaults from './components/Customer/SavingsVaults';
import DepositWithdrawalModal from './components/Customer/DepositWithdrawalModal';
import AnalyticsView from './components/Customer/AnalyticsView';
import CustomerChatbot from './components/Customer/CustomerChatbot';

// Admin Components
import AdminDashboard from './components/Admin/AdminDashboard';
import CustomerManager from './components/Admin/CustomerManager';
import LoanApprovals from './components/Admin/LoanApprovals';
import ComplianceLogs from './components/Admin/ComplianceLogs';
import SystemSettings from './components/Admin/SystemSettings';

function MainAppContent() {
  const { activeTab, isAdmin } = useBank();
  const [showSplash, setShowSplash] = useState(true);

  const renderContent = () => {
    // Admin Routes
    if (isAdmin) {
      switch (activeTab) {
        case 'admin-dashboard':
          return <AdminDashboard />;
        case 'admin-customers':
          return <CustomerManager />;
        case 'admin-loans':
          return <LoanApprovals />;
        case 'admin-audit':
          return <ComplianceLogs />;
        case 'admin-settings':
          return <SystemSettings />;
        default:
          return <AdminDashboard />;
      }
    }

    // Customer Routes
    switch (activeTab) {
      case 'dashboard':
        return <CustomerDashboard />;
      case 'transfers':
        return <TransferModal />;
      case 'cards':
        return <CardManager />;
      case 'loans':
        return <LoanCenter />;
      case 'savings':
        return <SavingsVaults />;
      case 'atm':
        return <DepositWithdrawalModal />;
      case 'analytics':
        return <AnalyticsView />;
      case 'chatbot':
        return <CustomerChatbot />;
      default:
        return <CustomerDashboard />;
    }
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <div className="app-container">
        <Navbar />
        <div className="main-wrapper">
          <Sidebar />
          <main className="content-area">
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BankProvider>
      <MainAppContent />
    </BankProvider>
  );
}
