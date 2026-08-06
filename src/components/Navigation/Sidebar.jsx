import React from 'react';
import { useBank } from '../../context/BankContext';
import { 
  Home, 
  Wallet, 
  ArrowLeftRight, 
  CreditCard, 
  FileText, 
  Target, 
  QrCode, 
  PieChart, 
  Bot,
  Users,
  CheckSquare,
  ShieldAlert,
  Sliders
} from 'lucide-react';

export default function Sidebar() {
  const { isAdmin, activeTab, setActiveTab, bankData } = useBank();

  const customerNavItems = [
    { id: 'dashboard', label: 'Home Dashboard', icon: Home },
    { id: 'transfers', label: 'Payments & Transfers', icon: ArrowLeftRight },
    { id: 'cards', label: 'Card Command Hub', icon: CreditCard },
    { id: 'loans', label: 'Loans & Financing', icon: FileText, badge: bankData.loans.length },
    { id: 'savings', label: 'Savings Vaults', icon: Target },
    { id: 'atm', label: 'ATM & Check Deposit', icon: QrCode },
    { id: 'analytics', label: 'Financial Analytics', icon: PieChart },
    { id: 'chatbot', label: 'Aura AI Assistant', icon: Bot }
  ];

  const adminNavItems = [
    { id: 'admin-dashboard', label: 'Bank Overview', icon: Home },
    { id: 'admin-customers', label: 'Customer Accounts', icon: Users, badge: Object.keys(bankData.personas).length - 1 },
    { id: 'admin-loans', label: 'Loan Approvals', icon: CheckSquare, badge: bankData.pendingLoans.length },
    { id: 'admin-audit', label: 'Compliance & Audit', icon: ShieldAlert },
    { id: 'admin-settings', label: 'Rate Configurator', icon: Sliders }
  ];

  const currentNav = isAdmin ? adminNavItems : customerNavItems;

  return (
    <aside className="glass-panel" style={{
      width: '260px',
      borderRadius: 0,
      borderTop: 'none',
      borderBottom: 'none',
      borderLeft: 'none',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      minHeight: 'calc(100vh - 70px)'
    }}>
      <div style={{ padding: '0 12px 12px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {isAdmin ? 'BANK OF TRUST • ADMIN' : 'BANK OF TRUST • CUSTOMER'}
        </span>
      </div>

      {currentNav.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: '12px',
              border: isActive ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent',
              background: isActive ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 95, 70, 0.2))' : 'transparent',
              color: isActive ? '#f8fafc' : '#94a3b8',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              fontWeight: isActive ? 700 : 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon size={18} color={isActive ? '#10b981' : '#64748b'} />
              <span>{item.label}</span>
            </div>
            {item.badge !== undefined && item.badge > 0 && (
              <span className={`badge ${isActive ? 'badge-emerald' : 'badge-muted'}`} style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                {item.badge}
              </span>
            )}
          </button>
        );
      })}

      {/* Quick Help Card at Sidebar Bottom */}
      <div className="glass-card" style={{ marginTop: 'auto', padding: '16px', borderRadius: '14px', background: 'rgba(16, 22, 37, 0.8)' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981', marginBottom: '4px' }}>
          {isAdmin ? 'SECURITY AUDIT ACTIVE' : '24/7 CONCIERGE HELP'}
        </div>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>
          {isAdmin 
            ? 'All staff actions are logged to immutable ledger.' 
            : 'Need assistance? Tap Aura AI chatbot for instant support.'}
        </p>
      </div>
    </aside>
  );
}
