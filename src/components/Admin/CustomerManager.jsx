import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency } from '../../utils/formatters';
import { Users, Search, Lock, Unlock, ShieldCheck, Mail, Phone, Building } from 'lucide-react';

export default function CustomerManager() {
  const { bankData, toggleCustomerKYCStatus } = useBank();
  const [searchTerm, setSearchTerm] = useState('');

  const customerList = Object.values(bankData.personas).filter(p => p.role === 'customer');
  const filteredCustomers = customerList.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Customer Accounts Directory</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            Inspect client accounts, balances, credit scores, and manage KYC compliance access.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
          <input 
            type="text" 
            placeholder="Search by client name or email..." 
            className="form-input"
            style={{ paddingLeft: '36px', width: '280px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Customer Table */}
      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Client Tier</th>
                <th>Linked Accounts</th>
                <th>Aggregate Balance</th>
                <th>Credit Score</th>
                <th>KYC Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => {
                const totalBal = customer.accounts.reduce((sum, a) => sum + a.balance, 0);
                const isFrozen = customer.kycStatus === 'Suspended/Frozen';
                return (
                  <tr key={customer.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img 
                          src={customer.avatar} 
                          alt={customer.name} 
                          style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} 
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: '#f8fafc' }}>{customer.name}</div>
                          <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{customer.email}</div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`badge ${customer.tier?.includes('VIP') ? 'badge-purple' : 'badge-emerald'}`}>
                        {customer.tier || 'Standard'}
                      </span>
                    </td>

                    <td>
                      <span style={{ fontWeight: 600, color: '#f8fafc' }}>
                        {customer.accounts.length} Accounts
                      </span>
                    </td>

                    <td>
                      <span style={{ fontWeight: 800, color: '#10b981' }}>
                        {formatCurrency(totalBal)}
                      </span>
                    </td>

                    <td>
                      <span style={{ fontWeight: 700, color: '#3b82f6' }}>
                        {customer.creditScore || 750}
                      </span>
                    </td>

                    <td>
                      <span className={`badge ${isFrozen ? 'badge-rose' : 'badge-emerald'}`}>
                        {customer.kycStatus}
                      </span>
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={() => toggleCustomerKYCStatus(customer.id)}
                        className={`btn btn-sm ${isFrozen ? 'btn-primary' : 'btn-danger'}`}
                      >
                        {isFrozen ? <Unlock size={14} /> : <Lock size={14} />}
                        {isFrozen ? 'Unfreeze' : 'Freeze Client'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
