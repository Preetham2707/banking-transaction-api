import React from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency } from '../../utils/formatters';
import { 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  ShoppingBag,
  Zap,
  Coffee,
  Briefcase
} from 'lucide-react';

export default function AnalyticsView() {
  const { currentPersona, bankData } = useBank();

  const userTxs = bankData.transactions.filter(t => t.customerId === currentPersona.id);

  const totalCredits = userTxs.filter(t => t.type === 'Credit').reduce((sum, t) => sum + t.amount, 0);
  const totalDebits = userTxs.filter(t => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0);
  const netSavings = totalCredits - totalDebits;

  // Category breakdown
  const categoryTotals = {};
  userTxs.filter(t => t.type === 'Debit').forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Financial Analytics & Insights</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Monthly spending distribution, income trends, and category breakdowns.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid-3">
        <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', uppercase: true }}>Total Monthly Inflow</span>
            <TrendingUp size={20} color="#10b981" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc', marginTop: '6px' }}>
            {formatCurrency(totalCredits)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#10b981' }}>+12% vs last month</span>
        </div>

        <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid #f43f5e' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', uppercase: true }}>Total Monthly Outflow</span>
            <TrendingDown size={20} color="#f43f5e" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc', marginTop: '6px' }}>
            {formatCurrency(totalDebits)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Within target budget</span>
        </div>

        <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid #3b82f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', uppercase: true }}>Net Surplus Cashflow</span>
            <DollarSign size={20} color="#3b82f6" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#3b82f6', marginTop: '6px' }}>
            {formatCurrency(netSavings)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#10b981' }}>Retained for wealth growth</span>
        </div>
      </div>

      {/* Spending Category Visual Bar Grid */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <PieChart size={20} color="#10b981" /> Expense Category Breakdown
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {Object.entries(categoryTotals).map(([cat, amt]) => {
            const percent = totalDebits > 0 ? Math.round((amt / totalDebits) * 100) : 0;
            return (
              <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600 }}>
                  <span>{cat}</span>
                  <span>{formatCurrency(amt)} ({percent}%)</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #3b82f6)', borderRadius: '10px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
