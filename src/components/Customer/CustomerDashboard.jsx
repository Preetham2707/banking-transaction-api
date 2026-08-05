import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency, formatDate, formatTime } from '../../utils/formatters';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Send, 
  QrCode, 
  ShieldAlert, 
  PlusCircle,
  Copy,
  Check,
  Search,
  SlidersHorizontal,
  Wallet,
  Building,
  Briefcase
} from 'lucide-react';

export default function CustomerDashboard() {
  const { currentPersona, bankData, setActiveTab, transferFunds } = useBank();
  const [copiedAcc, setCopiedAcc] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Quick Inline Transfer State
  const [quickAmount, setQuickAmount] = useState('');
  const [quickRecipient, setQuickRecipient] = useState('');
  const [quickAccount, setQuickAccount] = useState(currentPersona.accounts[0]?.id || '');

  // Calculate Net Worth
  const totalBalance = currentPersona.accounts.reduce((sum, acc) => sum + acc.balance, 0);

  // Filter Customer Transactions
  const customerTxs = bankData.transactions.filter(t => t.customerId === currentPersona.id);
  const filteredTxs = customerTxs.filter(tx => {
    const matchesSearch = tx.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopyAcc = (accNo) => {
    navigator.clipboard.writeText(accNo);
    setCopiedAcc(accNo);
    setTimeout(() => setCopiedAcc(null), 2000);
  };

  const handleQuickTransfer = (e) => {
    e.preventDefault();
    if (!quickAmount || !quickRecipient) return;
    
    const success = transferFunds({
      fromAccountId: quickAccount,
      recipientName: quickRecipient,
      amount: quickAmount,
      memo: 'Quick P2P Instant Transfer'
    });

    if (success) {
      setQuickAmount('');
      setQuickRecipient('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner: Total Wealth & Action Shortcuts */}
      <div className="glass-panel" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, rgba(16,22,37,0.9), rgba(15,23,42,0.95))',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        boxShadow: '0 0 35px rgba(16, 185, 129, 0.08)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Aggregate Net Worth
            </span>
            <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: '#f8fafc', margin: '4px 0 10px 0' }}>
              {formatCurrency(totalBalance)}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="badge badge-emerald">
                <TrendingUp size={14} /> +4.85% APY Portfolio Growth
              </span>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Primary Routing: {bankData.bankSettings.routingNumber}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={() => setActiveTab('transfers')} className="btn btn-primary">
              <Send size={16} /> Transfer Funds
            </button>
            <button onClick={() => setActiveTab('atm')} className="btn btn-blue">
              <QrCode size={16} /> Deposit Check
            </button>
            <button onClick={() => setActiveTab('cards')} className="btn btn-secondary">
              <CreditCardIcon size={16} /> Manage Cards
            </button>
            <button onClick={() => setActiveTab('loans')} className="btn btn-secondary">
              <PlusCircle size={16} /> Apply Loan
            </button>
          </div>
        </div>
      </div>

      {/* Account Cards Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>Active Accounts ({currentPersona.accounts.length})</h3>
          <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600, cursor: 'pointer' }} onClick={() => setActiveTab('transfers')}>
            View All Account Statements →
          </span>
        </div>

        <div className="grid-4">
          {currentPersona.accounts.map((acc, index) => {
            const colors = [
              'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,95,70,0.3))',
              'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(30,58,138,0.3))',
              'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(76,29,149,0.3))',
              'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(120,53,15,0.3))'
            ];
            const borderColors = [
              'rgba(16,185,129,0.3)',
              'rgba(59,130,246,0.3)',
              'rgba(139,92,246,0.3)',
              'rgba(245,158,11,0.3)'
            ];

            return (
              <div 
                key={acc.id} 
                className="glass-card" 
                style={{
                  padding: '20px',
                  background: colors[index % colors.length],
                  border: `1px solid ${borderColors[index % borderColors.length]}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '160px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                      {acc.type}
                    </span>
                    {acc.isPrimary && (
                      <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>Primary</span>
                    )}
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc', marginTop: '4px' }}>
                    {acc.name}
                  </h4>
                </div>

                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '12px 0 6px 0' }}>
                    {formatCurrency(acc.balance, acc.currency)}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#94a3b8' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      ACC #{acc.accountNumber.slice(-4)}
                      <button 
                        onClick={() => handleCopyAcc(acc.accountNumber)}
                        style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: 0 }}
                      >
                        {copiedAcc === acc.accountNumber ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                      </button>
                    </span>
                    <span style={{ color: '#10b981', fontWeight: 600 }}>{acc.apy}% APY</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid: Transactions Feed & Quick Send Widget */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* Recent Transactions */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>Recent Activity Feed</h3>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ position: 'relative' }}>
                <Search size={14} color="#64748b" style={{ position: 'absolute', left: '10px', top: '10px' }} />
                <input 
                  type="text" 
                  placeholder="Search merchant..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '30px', fontSize: '0.8rem', padding: '6px 12px 6px 30px', width: '160px' }}
                />
              </div>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="form-select"
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                <option value="All">All Categories</option>
                <option value="Salary & Income">Salary & Income</option>
                <option value="Shopping & Tech">Shopping</option>
                <option value="Utilities & Subscriptions">Utilities</option>
                <option value="Dining & Food">Dining</option>
                <option value="Transfer Out">Transfers</option>
              </select>
            </div>
          </div>

          {/* Transactions List */}
          {filteredTxs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
              No transactions matching search criteria.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredTxs.map(tx => (
                <div 
                  key={tx.id} 
                  className="glass-card" 
                  style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '14px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: tx.type === 'Credit' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {tx.type === 'Credit' ? (
                        <ArrowDownLeft size={20} color="#10b981" />
                      ) : (
                        <ArrowUpRight size={20} color="#f43f5e" />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>
                        {tx.merchant}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        {tx.category} • {formatDate(tx.date)} at {formatTime(tx.date)}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontSize: '1rem',
                      fontWeight: 800,
                      color: tx.type === 'Credit' ? '#10b981' : '#f8fafc'
                    }}>
                      {tx.type === 'Credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </div>
                    <span className="badge badge-emerald" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side Widget: Instant P2P Quick Send */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={18} color="#10b981" /> Instant P2P Quick Send
            </h3>

            <form onSubmit={handleQuickTransfer}>
              <div className="form-group">
                <label className="form-label">Pay From Account</label>
                <select 
                  className="form-select"
                  value={quickAccount}
                  onChange={(e) => setQuickAccount(e.target.value)}
                >
                  {currentPersona.accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} (${acc.balance.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Recipient Name / Phone / Tag</label>
                <input 
                  type="text" 
                  placeholder="e.g. Marcus Vance or @marcus"
                  className="form-input"
                  value={quickRecipient}
                  onChange={(e) => setQuickRecipient(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  placeholder="0.00"
                  className="form-input"
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                <Send size={16} /> Send Payment Instantly
              </button>
            </form>
          </div>

          {/* Financial Health Widget */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
              Financial Health Snapshot
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                  <span>Monthly Budget ($5,000 Cap)</span>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>38% Used</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: '38%', height: '100%', background: '#10b981' }} />
                </div>
              </div>

              <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <span style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: 700 }}>Smart Vault Tip:</span>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>
                  You earned $572.40 in High-Yield APY interest this month!
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// Helper icon component
function CreditCardIcon({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}
