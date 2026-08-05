import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency } from '../../utils/formatters';
import { 
  QrCode, 
  UploadCloud, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Key,
  Smartphone
} from 'lucide-react';

export default function DepositWithdrawalModal() {
  const { currentPersona, depositCheck, generateATMCode, atmCode } = useBank();
  
  const [tab, setTab] = useState('check'); // 'check' | 'atm'

  // Check Deposit State
  const [selectedAcc, setSelectedAcc] = useState(currentPersona.accounts[0]?.id || '');
  const [checkAmount, setCheckAmount] = useState('');
  const [checkNumber, setCheckNumber] = useState('');
  const [payerName, setPayerName] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedDone, setScannedDone] = useState(false);

  // ATM Generator State
  const [atmAcc, setAtmAcc] = useState(currentPersona.accounts[0]?.id || '');
  const [atmAmount, setAtmAmount] = useState('100');

  const handleSimulateScan = () => {
    if (!checkAmount) {
      alert('Please enter check amount first.');
      return;
    }
    setIsScanning(true);
    setScannedDone(false);
    setTimeout(() => {
      setIsScanning(false);
      setScannedDone(true);
    }, 2000);
  };

  const handleCheckSubmit = (e) => {
    e.preventDefault();
    if (!scannedDone) {
      alert('Please complete the optical check scan simulation first.');
      return;
    }

    const success = depositCheck(selectedAcc, checkAmount, checkNumber, payerName);
    if (success) {
      setCheckAmount('');
      setCheckNumber('');
      setPayerName('');
      setScannedDone(false);
    }
  };

  const handleGenerateATM = (e) => {
    e.preventDefault();
    generateATMCode(atmAcc, atmAmount);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Check Deposit & ATM Cash Code Generator</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Mobile optical check clearing & cardless emergency ATM cash extraction.
        </p>
      </div>

      {/* Tabs */}
      <div className="glass-panel" style={{ padding: '8px', display: 'flex', gap: '8px', maxWidth: '500px' }}>
        <button 
          onClick={() => setTab('check')}
          className={`btn ${tab === 'check' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
        >
          <UploadCloud size={16} /> Mobile Check Deposit
        </button>
        <button 
          onClick={() => setTab('atm')}
          className={`btn ${tab === 'atm' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
        >
          <QrCode size={16} /> Cardless ATM Pickup Code
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '32px', maxWidth: '750px' }}>
        
        {/* 1. Mobile Check Deposit Form */}
        {tab === 'check' && (
          <form onSubmit={handleCheckSubmit}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px' }}>
              Optical Character Recognition (OCR) Mobile Check Deposit
            </h3>

            <div className="form-group">
              <label className="form-label">Deposit To Account</label>
              <select 
                className="form-select"
                value={selectedAcc}
                onChange={(e) => setSelectedAcc(e.target.value)}
              >
                {currentPersona.accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} — Balance: {formatCurrency(acc.balance)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Check Face Amount ($)</label>
                <input 
                  type="number"
                  step="0.01"
                  placeholder="e.g. 1250.00"
                  className="form-input"
                  value={checkAmount}
                  onChange={(e) => setCheckAmount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Check Serial # (Bottom MICR)</label>
                <input 
                  type="text"
                  placeholder="894021"
                  className="form-input"
                  value={checkNumber}
                  onChange={(e) => setCheckNumber(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Payer / Issuer Name</label>
              <input 
                type="text"
                placeholder="e.g. Global Tech Payroll Solutions Inc."
                className="form-input"
                value={payerName}
                onChange={(e) => setPayerName(e.target.value)}
              />
            </div>

            {/* Check Image Scanner Mock */}
            <div style={{
              margin: '20px 0',
              padding: '24px',
              border: '2px dashed rgba(255,255,255,0.15)',
              borderRadius: '16px',
              textAlign: 'center',
              background: 'rgba(0,0,0,0.2)'
            }}>
              {isScanning ? (
                <div style={{ color: '#10b981' }}>
                  <Clock size={32} className="spin" style={{ marginBottom: '8px' }} />
                  <div style={{ fontWeight: 700 }}>Performing Optical Laser Scanning & Fraud Check...</div>
                </div>
              ) : scannedDone ? (
                <div style={{ color: '#10b981' }}>
                  <CheckCircle size={32} style={{ marginBottom: '8px' }} />
                  <div style={{ fontWeight: 700 }}>MICR Routing & Signature Verified! Ready to Credit.</div>
                </div>
              ) : (
                <div>
                  <UploadCloud size={32} color="#64748b" style={{ marginBottom: '8px' }} />
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '12px' }}>
                    Front & Back Check Image Scanning Simulator
                  </div>
                  <button type="button" onClick={handleSimulateScan} className="btn btn-secondary btn-sm">
                    Simulate Camera Check Capture
                  </button>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg" 
              style={{ width: '100%' }}
              disabled={!scannedDone}
            >
              Confirm Instant Check Deposit
            </button>
          </form>
        )}

        {/* 2. Cardless ATM Pickup Code Generator */}
        {tab === 'atm' && (
          <form onSubmit={handleGenerateATM}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
              Generate Emergency Cardless ATM Cash Withdrawal Code
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '20px' }}>
              Withdraw physical cash at any Aura Vault ATM by entering your generated 6-digit one-time PIN.
            </p>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Withdraw From Account</label>
                <select 
                  className="form-select"
                  value={atmAcc}
                  onChange={(e) => setAtmAcc(e.target.value)}
                >
                  {currentPersona.accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} — Balance: {formatCurrency(acc.balance)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Withdrawal Amount ($)</label>
                <select 
                  className="form-select"
                  value={atmAmount}
                  onChange={(e) => setAtmAmount(e.target.value)}
                >
                  <option value="20">$20 Cash</option>
                  <option value="50">$50 Cash</option>
                  <option value="100">$100 Cash</option>
                  <option value="200">$200 Cash</option>
                  <option value="500">$500 Cash</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-blue btn-lg" style={{ width: '100%', marginTop: '16px' }}>
              <Key size={18} /> Generate 6-Digit One-Time ATM Code
            </button>

            {atmCode && (
              <div style={{
                marginTop: '24px',
                padding: '24px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.15))',
                border: '1px solid rgba(16,185,129,0.3)',
                textAlign: 'center'
              }}>
                <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Active ATM One-Time Token</span>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '0.3em', color: '#10b981', fontFamily: 'monospace', margin: '8px 0' }}>
                  {atmCode.code}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#e2e8f0' }}>
                  Amount Reserved: <strong>${atmCode.amount}</strong> • Valid for 15 Minutes
                </div>
              </div>
            )}
          </form>
        )}

      </div>

    </div>
  );
}
