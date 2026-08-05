import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency, formatDate, calculateCreditScoreColor } from '../../utils/formatters';
import { CheckSquare, CheckCircle, XCircle, FileText, User, ShieldCheck } from 'lucide-react';

export default function LoanApprovals() {
  const { bankData, approveLoan, rejectLoan } = useBank();
  
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [notes, setNotes] = useState('');

  const pendingLoans = bankData.pendingLoans;

  const handleApprove = (loanId) => {
    approveLoan(loanId, notes);
    setSelectedLoan(null);
    setNotes('');
  };

  const handleReject = (loanId) => {
    rejectLoan(loanId, notes);
    setSelectedLoan(null);
    setNotes('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Loan Underwriting & Approval Engine</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Evaluate pending credit requests, review risk matrices, and authorize direct treasury disbursements.
        </p>
      </div>

      {/* Pending Applications List */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
          Pending Underwriting Applications Queue ({pendingLoans.length})
        </h3>

        {pendingLoans.length === 0 ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748b' }}>
            No pending loan applications awaiting review.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {pendingLoans.map(loan => {
              const score = calculateCreditScoreColor(loan.creditScore);
              return (
                <div 
                  key={loan.id} 
                  className="glass-card" 
                  style={{
                    padding: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="badge badge-purple">{loan.type}</span>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Requested {formatDate(loan.requestedDate)}</span>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginTop: '6px' }}>
                      {loan.customerName}
                    </h4>

                    <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '2px' }}>
                      Purpose: <em>"{loan.purpose}"</em> • Duration: {loan.tenureMonths} Months
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', uppercase: true }}>Credit FICO</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: score.color }}>
                        {loan.creditScore} ({score.label})
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', uppercase: true }}>Requested Amount</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981' }}>
                        {formatCurrency(loan.amount)}
                      </div>
                    </div>

                    <button onClick={() => setSelectedLoan(loan)} className="btn btn-primary">
                      Review & Decision
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Decision Modal */}
      {selectedLoan && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 style={{ color: '#f8fafc' }}>Underwriting Decision: #{selectedLoan.id}</h3>
              <button onClick={() => setSelectedLoan(null)} className="btn btn-secondary btn-sm">X</button>
            </div>
            <div className="modal-body">
              <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', marginBottom: '16px' }}>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Applicant Name: <strong style={{ color: '#fff' }}>{selectedLoan.customerName}</strong></div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '4px' }}>Facility Amount: <strong style={{ color: '#10b981' }}>{formatCurrency(selectedLoan.amount)}</strong></div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '4px' }}>Annual Income: <strong>{formatCurrency(selectedLoan.annualIncome)}</strong></div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '4px' }}>Credit FICO Score: <strong style={{ color: '#3b82f6' }}>{selectedLoan.creditScore}</strong></div>
              </div>

              <div className="form-group">
                <label className="form-label">Underwriter Assessment Rationale / Notes</label>
                <textarea 
                  rows={3}
                  placeholder="e.g. Standard underwriting clearance based on verified debt-to-income ratio."
                  className="form-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => handleReject(selectedLoan.id)} className="btn btn-danger">
                <XCircle size={16} /> Decline Application
              </button>
              <button onClick={() => handleApprove(selectedLoan.id)} className="btn btn-primary">
                <CheckCircle size={16} /> Approve & Disburse Principal
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
