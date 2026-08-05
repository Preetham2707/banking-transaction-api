import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Sliders, Save, ShieldCheck, DollarSign, Percent } from 'lucide-react';

export default function SystemSettings() {
  const { bankData, updateBankSettings } = useBank();

  const [savingsApy, setSavingsApy] = useState(bankData.bankSettings.savingsApy);
  const [autoLoanApr, setAutoLoanApr] = useState(bankData.bankSettings.autoLoanApr);
  const [mortgageApr, setMortgageApr] = useState(bankData.bankSettings.mortgageApr);
  const [wireFee, setWireFee] = useState(bankData.bankSettings.internationalWireFee);
  const [dailyWireLimit, setDailyWireLimit] = useState(bankData.bankSettings.maxDailyWireLimit);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBankSettings({
      savingsApy: parseFloat(savingsApy),
      autoLoanApr: parseFloat(autoLoanApr),
      mortgageApr: parseFloat(mortgageApr),
      internationalWireFee: parseFloat(wireFee),
      maxDailyWireLimit: parseFloat(dailyWireLimit)
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>System Rate & Fee Configurator</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Adjust bank APY yields, commercial loan APRs, wire fees and transaction limits.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '32px', maxWidth: '750px' }}>
        <form onSubmit={handleSubmit}>
          
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Percent size={18} color="#10b981" /> Benchmark Yields & Lending APRs
          </h3>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">Savings APY (%)</label>
              <input 
                type="number"
                step="0.01"
                className="form-input"
                value={savingsApy}
                onChange={(e) => setSavingsApy(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Auto Loan APR (%)</label>
              <input 
                type="number"
                step="0.01"
                className="form-input"
                value={autoLoanApr}
                onChange={(e) => setAutoLoanApr(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mortgage APR (%)</label>
              <input 
                type="number"
                step="0.01"
                className="form-input"
                value={mortgageApr}
                onChange={(e) => setMortgageApr(e.target.value)}
                required
              />
            </div>
          </div>

          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', margin: '24px 0 20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <DollarSign size={18} color="#3b82f6" /> Wire Fees & Liquidity Limits
          </h3>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">International Wire Fee ($)</label>
              <input 
                type="number"
                step="0.50"
                className="form-input"
                value={wireFee}
                onChange={(e) => setWireFee(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Daily Wire Limit ($)</label>
              <input 
                type="number"
                step="5000"
                className="form-input"
                value={dailyWireLimit}
                onChange={(e) => setDailyWireLimit(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '24px', width: '100%' }}>
            <Save size={18} /> Apply Rate Changes Globally
          </button>
        </form>
      </div>

    </div>
  );
}
