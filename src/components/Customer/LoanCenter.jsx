import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency, calculateCreditScoreColor } from '../../utils/formatters';
import { 
  Calculator, 
  FileText, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Send,
  Building,
  Car,
  UserCheck
} from 'lucide-react';

export default function LoanCenter() {
  const { currentPersona, bankData, applyForLoan } = useBank();

  // Loan Calculator State
  const [calcAmount, setCalcAmount] = useState(25000);
  const [calcTenure, setCalcTenure] = useState(36); // months
  const [calcType, setCalcType] = useState('Personal Expansion Loan');

  // Application Modal State
  const [showAppModal, setShowAppModal] = useState(false);
  const [loanPurpose, setLoanPurpose] = useState('');
  const [annualIncome, setAnnualIncome] = useState('145000');

  // Filter Active & Pending Loans for current user
  const userActiveLoans = bankData.loans.filter(l => l.customerId === currentPersona.id);
  const userPendingLoans = bankData.pendingLoans.filter(l => l.customerId === currentPersona.id);

  // Interest Rates based on Type
  const apr = calcType.includes('Mortgage') 
    ? bankData.bankSettings.mortgageApr 
    : calcType.includes('Auto') 
      ? bankData.bankSettings.autoLoanApr 
      : 7.50;

  // EMI Formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = apr / 12 / 100;
  const emi = Math.round((calcAmount * monthlyRate * Math.pow(1 + monthlyRate, calcTenure)) / (Math.pow(1 + monthlyRate, calcTenure) - 1));
  const totalRepayment = emi * calcTenure;
  const totalInterest = totalRepayment - calcAmount;

  const scoreInfo = calculateCreditScoreColor(currentPersona.creditScore || 785);

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!loanPurpose) return;
    
    applyForLoan({
      type: calcType,
      amount: calcAmount,
      tenureMonths: calcTenure,
      purpose: loanPurpose,
      annualIncome: annualIncome
    });

    setShowAppModal(false);
    setLoanPurpose('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header & Credit Score Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Loans & Credit Financing Center</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            Instant credit line eligibility, loan simulator & direct underwriting application.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', uppercase: true }}>FICO Credit Score</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: scoreInfo.color }}>
              {currentPersona.creditScore || 785} ({scoreInfo.label})
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Calculator & Active Loans */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '28px' }}>
        
        {/* Left Column: Interactive Loan Simulator */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calculator size={20} color="#10b981" /> Interactive Loan Calculator
          </h3>

          <div className="form-group">
            <label className="form-label">Loan Product Type</label>
            <select 
              value={calcType}
              onChange={(e) => setCalcType(e.target.value)}
              className="form-select"
            >
              <option value="Personal Expansion Loan">Personal Expansion Loan (7.50% APR)</option>
              <option value="Auto Purchase Loan">Auto Purchase Loan ({bankData.bankSettings.autoLoanApr}% APR)</option>
              <option value="Commercial Real Estate Mortgage">Commercial Mortgage ({bankData.bankSettings.mortgageApr}% APR)</option>
            </select>
          </div>

          {/* Amount Slider */}
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>Requested Loan Principal</span>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#10b981' }}>
                {formatCurrency(calcAmount)}
              </span>
            </div>
            <input 
              type="range"
              min="5000"
              max="500000"
              step="5000"
              value={calcAmount}
              onChange={(e) => setCalcAmount(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
              <span>$5,000</span>
              <span>$500,000</span>
            </div>
          </div>

          {/* Tenure Slider */}
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>Repayment Duration</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#3b82f6' }}>
                {calcTenure} Months ({Math.round(calcTenure/12)} Years)
              </span>
            </div>
            <input 
              type="range"
              min="12"
              max="120"
              step="12"
              value={calcTenure}
              onChange={(e) => setCalcTenure(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#3b82f6', cursor: 'pointer' }}
            />
          </div>

          {/* EMI Output Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,130,246,0.1))',
            border: '1px solid rgba(16,185,129,0.3)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', uppercase: true }}>Estimated Monthly EMI</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981' }}>
                  {formatCurrency(emi)} <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>/mo</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Total Interest: {formatCurrency(totalInterest)}</span>
                <div style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600, marginTop: '2px' }}>
                  Total Repayment: {formatCurrency(totalRepayment)}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setShowAppModal(true)} 
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
          >
            <Send size={18} /> Apply for Loan Now
          </button>
        </div>

        {/* Right Column: Active & Pending Loans List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Pending Applications */}
          {userPendingLoans.length > 0 && (
            <div className="glass-panel" style={{ padding: '20px', border: '1px solid rgba(245,158,11,0.3)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f59e0b', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} /> Pending Bank Underwriting Queue ({userPendingLoans.length})
              </h4>
              {userPendingLoans.map(pln => (
                <div key={pln.id} className="glass-card" style={{ padding: '14px', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#f8fafc' }}>
                    <span>{pln.type}</span>
                    <span style={{ color: '#10b981' }}>{formatCurrency(pln.amount)}</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                    Purpose: {pln.purpose} • Requested for {pln.tenureMonths} mos
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Active Loans */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
              Active Facility Loans ({userActiveLoans.length})
            </h3>

            {userActiveLoans.length === 0 ? (
              <div style={{ padding: '30px 0', textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
                No active loans currently outstanding.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {userActiveLoans.map(loan => (
                  <div key={loan.id} className="glass-card" style={{ padding: '18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <div>
                        <span className="badge badge-blue">{loan.type}</span>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc', marginTop: '6px' }}>
                          {formatCurrency(loan.remainingBalance)} <span style={{ fontSize: '0.75rem', color: '#64748b' }}>rem. of {formatCurrency(loan.totalPrincipal)}</span>
                        </div>
                      </div>
                      <span className="badge badge-emerald">Active</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8', marginTop: '8px' }}>
                      <span>Interest Rate: {loan.interestRate}% APR</span>
                      <span>Next Payment: {loan.nextPaymentDate} ({formatCurrency(loan.monthlyPayment)})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Loan Application Modal */}
      {showAppModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 style={{ color: '#f8fafc' }}>Submit Official Loan Application</h3>
              <button onClick={() => setShowAppModal(false)} className="btn btn-secondary btn-sm">X</button>
            </div>
            <form onSubmit={handleSubmitApplication}>
              <div className="modal-body">
                <div style={{ padding: '12px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', marginBottom: '16px', fontSize: '0.85rem', color: '#10b981' }}>
                  Applying for <strong>{calcType}</strong> of <strong>{formatCurrency(calcAmount)}</strong> for {calcTenure} months.
                </div>

                <div className="form-group">
                  <label className="form-label">Loan Purpose & Use of Funds</label>
                  <input 
                    type="text"
                    placeholder="e.g. Home Studio Expansion or Equipment Purchase"
                    className="form-input"
                    value={loanPurpose}
                    onChange={(e) => setLoanPurpose(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Verified Annual Income ($)</label>
                  <input 
                    type="number"
                    className="form-input"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowAppModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Transmit to Underwriter Queue</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
