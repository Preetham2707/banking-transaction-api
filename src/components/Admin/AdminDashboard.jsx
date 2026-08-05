import React from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  Building2, 
  Users, 
  CheckSquare, 
  ShieldAlert, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowUpRight
} from 'lucide-react';

export default function AdminDashboard() {
  const { bankData, setActiveTab } = useBank();

  // Aggregate stats across all customers
  let totalDeposits = 0;
  let activeAccountsCount = 0;
  Object.values(bankData.personas).forEach(p => {
    if (p.accounts) {
      activeAccountsCount += p.accounts.length;
      p.accounts.forEach(a => {
        totalDeposits += a.balance;
      });
    }
  });

  const pendingLoansValue = bankData.pendingLoans.reduce((sum, l) => sum + l.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{
        padding: '28px',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(15,23,42,0.95))',
        border: '1px solid rgba(139, 92, 246, 0.3)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="badge badge-purple" style={{ marginBottom: '8px' }}>Executive Management Portal</span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#f8fafc', margin: '4px 0' }}>
              Bank Operations & Liquidity Command
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
              Real-time monitoring of commercial deposits, underwriting approvals & security compliance.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setActiveTab('admin-loans')} className="btn btn-primary">
              <CheckSquare size={16} /> Review Loan Queue ({bankData.pendingLoans.length})
            </button>
            <button onClick={() => setActiveTab('admin-settings')} className="btn btn-secondary">
              Configure Interest Rates
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid-4">
        
        <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', uppercase: true, fontWeight: 700 }}>Total Customer Deposits</span>
            <DollarSign size={18} color="#10b981" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 4px 0' }}>
            {formatCurrency(totalDeposits)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#10b981' }}>Across {activeAccountsCount} active accounts</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #3b82f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', uppercase: true, fontWeight: 700 }}>Underwriting Requests</span>
            <CheckSquare size={18} color="#3b82f6" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 4px 0' }}>
            {formatCurrency(pendingLoansValue)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#3b82f6' }}>{bankData.pendingLoans.length} Applications Pending</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #8b5cf6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', uppercase: true, fontWeight: 700 }}>Registered Clients</span>
            <Users size={18} color="#8b5cf6" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 4px 0' }}>
            {Object.keys(bankData.personas).length - 1} Verified Clients
          </div>
          <span style={{ fontSize: '0.75rem', color: '#8b5cf6' }}>100% KYC Verified</span>
        </div>

        <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', uppercase: true, fontWeight: 700 }}>System Health Score</span>
            <Activity size={18} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 4px 0' }}>
            99.99% Operational
          </div>
          <span style={{ fontSize: '0.75rem', color: '#10b981' }}>0 Critical Security Breaches</span>
        </div>

      </div>

      {/* Main Grid: Pending Approvals & Audit Feed */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Pending Loan Approvals Quick Box */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
              Pending Underwriting Queue ({bankData.pendingLoans.length})
            </h3>
            <span style={{ fontSize: '0.8rem', color: '#10b981', cursor: 'pointer', fontWeight: 600 }} onClick={() => setActiveTab('admin-loans')}>
              Manage All →
            </span>
          </div>

          {bankData.pendingLoans.length === 0 ? (
            <div style={{ padding: '30px 0', textAlign: 'center', color: '#64748b' }}>
              All loan applications processed!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bankData.pendingLoans.map(loan => (
                <div key={loan.id} className="glass-card" style={{ padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>{loan.customerName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{loan.type} • FICO {loan.creditScore}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#10b981' }}>{formatCurrency(loan.amount)}</div>
                    <span className="badge badge-amber" style={{ fontSize: '0.65rem' }}>Review Pending</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Real-time Security Log */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
              Recent Compliance & Audit Events
            </h3>
            <span style={{ fontSize: '0.8rem', color: '#3b82f6', cursor: 'pointer', fontWeight: 600 }} onClick={() => setActiveTab('admin-audit')}>
              View Full Audit Log →
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {bankData.auditLogs.slice(0, 4).map(log => (
              <div key={log.id} style={{
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.03)',
                borderLeft: `3px solid ${log.severity === 'High Risk' ? '#ef4444' : '#10b981'}`,
                fontSize: '0.8rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f8fafc', fontWeight: 600 }}>
                  <span>{log.action}</span>
                  <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>{formatDate(log.timestamp)}</span>
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '2px' }}>
                  {log.user} • {log.details}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
