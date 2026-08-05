import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency } from '../../utils/formatters';
import { 
  ArrowLeftRight, 
  Send, 
  Globe, 
  DollarSign, 
  CheckCircle, 
  RefreshCw,
  Building2,
  Users
} from 'lucide-react';

export default function TransferModal() {
  const { currentPersona, bankData, transferFunds } = useBank();
  const [transferType, setTransferType] = useState('internal'); // 'internal' | 'wire' | 'p2p' | 'fx'

  // Form State
  const [fromAccountId, setFromAccountId] = useState(currentPersona.accounts[0]?.id || '');
  const [toAccountId, setToAccountId] = useState(currentPersona.accounts[1]?.id || '');
  const [amount, setAmount] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientIban, setRecipientIban] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [bankName, setBankName] = useState('');
  const [memo, setMemo] = useState('');

  // FX Converter State
  const [fxAmount, setFxAmount] = useState('1000');
  const [fxSourceCurrency, setFxSourceCurrency] = useState('USD');
  const [fxTargetCurrency, setFxTargetCurrency] = useState('EUR');

  const rates = {
    USD: 1.0,
    EUR: 0.915,
    GBP: 0.785,
    JPY: 154.20,
    CAD: 1.365
  };

  const handleInternalTransfer = (e) => {
    e.preventDefault();
    if (fromAccountId === toAccountId) {
      alert('Source and destination accounts must be different.');
      return;
    }
    const success = transferFunds({
      fromAccountId,
      toAccountId,
      amount,
      memo: memo || 'Internal Account Transfer',
      category: 'Internal Transfer'
    });
    if (success) {
      setAmount('');
      setMemo('');
    }
  };

  const handleWireTransfer = (e) => {
    e.preventDefault();
    const success = transferFunds({
      fromAccountId,
      recipientName,
      recipientIban,
      amount,
      memo: `SWIFT: ${swiftCode} | ${bankName} | ${memo}`,
      category: 'International Wire Out'
    });
    if (success) {
      setAmount('');
      setRecipientName('');
      setRecipientIban('');
      setSwiftCode('');
      setBankName('');
      setMemo('');
    }
  };

  const convertedValue = (parseFloat(fxAmount || 0) * (rates[fxTargetCurrency] / rates[fxSourceCurrency])).toFixed(2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Page Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Transfers & Global Wire Hub</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Execute intra-bank transfers, international SWIFT wires, or calculate live FX rates.
        </p>
      </div>

      {/* Transfer Type Tab Bar */}
      <div className="glass-panel" style={{ padding: '8px', display: 'flex', gap: '8px', maxWidth: '640px' }}>
        <button 
          onClick={() => setTransferType('internal')}
          className={`btn ${transferType === 'internal' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
        >
          <ArrowLeftRight size={16} /> Between My Accounts
        </button>
        <button 
          onClick={() => setTransferType('wire')}
          className={`btn ${transferType === 'wire' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
        >
          <Globe size={16} /> Wire / SWIFT
        </button>
        <button 
          onClick={() => setTransferType('fx')}
          className={`btn ${transferType === 'fx' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1 }}
        >
          <RefreshCw size={16} /> FX Currency Exchange
        </button>
      </div>

      {/* Main Transfer Form Box */}
      <div className="glass-panel" style={{ padding: '32px', maxWidth: '800px' }}>
        
        {/* 1. Internal Transfer Form */}
        {transferType === 'internal' && (
          <form onSubmit={handleInternalTransfer}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px' }}>
              Transfer Between My Accounts
            </h3>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Transfer From Account</label>
                <select 
                  className="form-select"
                  value={fromAccountId}
                  onChange={(e) => setFromAccountId(e.target.value)}
                >
                  {currentPersona.accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} — {formatCurrency(acc.balance)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Transfer To Account</label>
                <select 
                  className="form-select"
                  value={toAccountId}
                  onChange={(e) => setToAccountId(e.target.value)}
                >
                  {currentPersona.accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} — {formatCurrency(acc.balance)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Amount ($)</label>
              <input 
                type="number"
                step="0.01"
                placeholder="0.00"
                className="form-input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Reference Note / Memo (Optional)</label>
              <input 
                type="text"
                placeholder="e.g. Monthly Savings Top Up"
                className="form-input"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
              <span style={{ fontSize: '0.8rem', color: '#10b981' }}>
                <CheckCircle size={14} style={{ display: 'inline', marginRight: '4px' }} /> Zero fee instant internal transfer
              </span>
              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={18} /> Confirm Internal Transfer
              </button>
            </div>
          </form>
        )}

        {/* 2. External Wire Transfer Form */}
        {transferType === 'wire' && (
          <form onSubmit={handleWireTransfer}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc' }}>
                International Wire & SWIFT Transfer
              </h3>
              <span className="badge badge-amber">
                Fee: ${bankData.bankSettings.internationalWireFee}
              </span>
            </div>

            <div className="form-group">
              <label className="form-label">Source Account</label>
              <select 
                className="form-select"
                value={fromAccountId}
                onChange={(e) => setFromAccountId(e.target.value)}
              >
                {currentPersona.accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} — {formatCurrency(acc.balance)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Beneficiary Full Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Hyperion Real Estate Corp"
                  className="form-input"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">IBAN / Account Number</label>
                <input 
                  type="text"
                  placeholder="DE89 3704 0044 0532 0130 00"
                  className="form-input"
                  value={recipientIban}
                  onChange={(e) => setRecipientIban(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">SWIFT / BIC Code</label>
                <input 
                  type="text"
                  placeholder="DBEKDEFFXXX"
                  className="form-input"
                  value={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Destination Bank Name</label>
                <input 
                  type="text"
                  placeholder="Deutsche Bank Frankfurt"
                  className="form-input"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Wire Amount ($ USD)</label>
              <input 
                type="number"
                step="0.01"
                placeholder="0.00"
                className="form-input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
                Daily Wire Limit: ${bankData.bankSettings.maxDailyWireLimit.toLocaleString()}
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '16px' }}>
              <Globe size={18} /> Transmit Wire Order
            </button>
          </form>
        )}

        {/* 3. FX Currency Calculator */}
        {transferType === 'fx' && (
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px' }}>
              Real-Time Foreign Exchange (FX) Converter
            </h3>

            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div className="form-group">
                <label className="form-label">You Send</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="number"
                    value={fxAmount}
                    onChange={(e) => setFxAmount(e.target.value)}
                    className="form-input"
                    style={{ flex: 1 }}
                  />
                  <select 
                    value={fxSourceCurrency} 
                    onChange={(e) => setFxSourceCurrency(e.target.value)}
                    className="form-select"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="JPY">JPY</option>
                    <option value="CAD">CAD</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Recipient Receives (Est.)</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text"
                    readOnly
                    value={convertedValue}
                    className="form-input"
                    style={{ flex: 1, background: 'rgba(16,185,129,0.1)', color: '#10b981', fontWeight: 800 }}
                  />
                  <select 
                    value={fxTargetCurrency} 
                    onChange={(e) => setFxTargetCurrency(e.target.value)}
                    className="form-select"
                  >
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="GBP">GBP</option>
                    <option value="JPY">JPY</option>
                    <option value="CAD">CAD</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', marginTop: '20px' }}>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
                <span>Interbank Benchmark Rate:</span>
                <span style={{ color: '#f8fafc', fontWeight: 600 }}>
                  1 {fxSourceCurrency} = {(rates[fxTargetCurrency] / rates[fxSourceCurrency]).toFixed(4)} {fxTargetCurrency}
                </span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
