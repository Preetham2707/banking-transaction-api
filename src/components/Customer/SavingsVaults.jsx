import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { 
  Target, 
  Plus, 
  ShieldCheck, 
  Plane, 
  Zap, 
  Lock, 
  ArrowUpRight,
  TrendingUp,
  DollarSign
} from 'lucide-react';

export default function SavingsVaults() {
  const { currentPersona, bankData, createSavingsVault, depositToVault } = useBank();
  
  const userVaults = bankData.savingsVaults.filter(v => v.customerId === currentPersona.id);

  // New Vault Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [initialDeposit, setInitialDeposit] = useState('');
  const [deadline, setDeadline] = useState('2027-01-01');
  const [color, setColor] = useState('#10b981');

  // Top Up Modal State
  const [selectedVault, setSelectedVault] = useState(null);
  const [topUpAmount, setTopUpAmount] = useState('');
  const [fromAccount, setFromAccount] = useState(currentPersona.accounts[0]?.id || '');

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!title || !targetAmount) return;
    
    createSavingsVault({
      title,
      targetAmount,
      initialDeposit: initialDeposit || 0,
      deadline,
      color
    });

    setShowCreateModal(false);
    setTitle('');
    setTargetAmount('');
    setInitialDeposit('');
  };

  const handleTopUpSubmit = (e) => {
    e.preventDefault();
    if (!selectedVault || !topUpAmount) return;

    depositToVault(selectedVault.id, fromAccount, topUpAmount);
    setSelectedVault(null);
    setTopUpAmount('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Goal Savings Vaults</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            Set dedicated target savings pots with automated APY compounding and progress tracking.
          </p>
        </div>

        <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
          <Plus size={18} /> Create Savings Vault
        </button>
      </div>

      {/* Vault Cards Grid */}
      <div className="grid-3">
        {userVaults.map(vault => {
          const percent = Math.min(100, Math.round((vault.currentAmount / vault.targetAmount) * 100));
          return (
            <div 
              key={vault.id} 
              className="glass-panel" 
              style={{
                padding: '24px',
                borderTop: `4px solid ${vault.color}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: `${vault.color}20`,
                    border: `1px solid ${vault.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Target size={22} color={vault.color} />
                  </div>
                  <span className="badge badge-emerald">{percent}% Reached</span>
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc' }}>{vault.title}</h3>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>
                  Target Date: {formatDate(vault.deadline)}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', margin: '16px 0 8px 0' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Saved Balance</span>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>
                      {formatCurrency(vault.currentAmount)}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                    Goal: {formatCurrency(vault.targetAmount)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden', marginBottom: '16px' }}>
                  <div style={{ width: `${percent}%`, height: '100%', background: vault.color, borderRadius: '10px', transition: 'width 0.4s ease' }} />
                </div>

                <button 
                  onClick={() => setSelectedVault(vault)} 
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                >
                  <Plus size={14} /> Add Money to Vault
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Vault Modal */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 style={{ color: '#f8fafc' }}>Create New Savings Vault Goal</h3>
              <button onClick={() => setShowCreateModal(false)} className="btn btn-secondary btn-sm">X</button>
            </div>
            <form onSubmit={handleCreateSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Vault Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Dream House Downpayment" 
                    className="form-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Target Goal Amount ($)</label>
                    <input 
                      type="number" 
                      placeholder="10000" 
                      className="form-input"
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Initial Deposit ($)</label>
                    <input 
                      type="number" 
                      placeholder="500" 
                      className="form-input"
                      value={initialDeposit}
                      onChange={(e) => setInitialDeposit(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Target Target Date</label>
                    <input 
                      type="date" 
                      className="form-input"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Accent Theme Color</label>
                    <select 
                      className="form-select"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                    >
                      <option value="#10b981">Emerald Green</option>
                      <option value="#3b82f6">Electric Blue</option>
                      <option value="#8b5cf6">Royal Violet</option>
                      <option value="#f59e0b">Warm Amber</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Create Vault</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Top Up Modal */}
      {selectedVault && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 style={{ color: '#f8fafc' }}>Top Up "{selectedVault.title}"</h3>
              <button onClick={() => setSelectedVault(null)} className="btn btn-secondary btn-sm">X</button>
            </div>
            <form onSubmit={handleTopUpSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">From Account</label>
                  <select 
                    className="form-select"
                    value={fromAccount}
                    onChange={(e) => setFromAccount(e.target.value)}
                  >
                    {currentPersona.accounts.map(acc => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} — {formatCurrency(acc.balance)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Deposit Amount ($)</label>
                  <input 
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="form-input"
                    value={topUpAmount}
                    onChange={(e) => setTopUpAmount(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setSelectedVault(null)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Deposit to Vault</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
