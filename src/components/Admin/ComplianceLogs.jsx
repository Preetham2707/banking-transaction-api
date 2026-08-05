import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatDate, formatTime } from '../../utils/formatters';
import { ShieldAlert, Filter, Search } from 'lucide-react';

export default function ComplianceLogs() {
  const { bankData } = useBank();
  const [filterSeverity, setFilterSeverity] = useState('All');

  const logs = bankData.auditLogs.filter(log => 
    filterSeverity === 'All' || log.severity === filterSeverity
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Compliance & Security Audit Log</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            Immutable ledger tracking high-value transfers, system overrides & security triggers.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <select 
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="form-select"
          >
            <option value="All">All Risk Levels</option>
            <option value="Normal">Normal Event</option>
            <option value="High Risk">High Risk</option>
          </select>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Action Event</th>
                <th>Initiated By</th>
                <th>IP Origin</th>
                <th>Risk Severity</th>
                <th>Status</th>
                <th>Log Summary Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td>
                    <div style={{ fontSize: '0.8rem', color: '#f8fafc', fontWeight: 600 }}>
                      {formatDate(log.timestamp)}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                      {formatTime(log.timestamp)}
                    </div>
                  </td>

                  <td>
                    <span style={{ fontWeight: 700, color: '#e2e8f0' }}>{log.action}</span>
                  </td>

                  <td>
                    <span style={{ color: '#3b82f6', fontWeight: 600 }}>{log.user}</span>
                  </td>

                  <td>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#94a3b8' }}>
                      {log.ip}
                    </span>
                  </td>

                  <td>
                    <span className={`badge ${log.severity === 'High Risk' ? 'badge-rose' : 'badge-emerald'}`}>
                      {log.severity}
                    </span>
                  </td>

                  <td>
                    <span className="badge badge-muted">{log.status}</span>
                  </td>

                  <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
