import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { 
  ShieldCheck, 
  Bell, 
  RefreshCw, 
  ChevronDown, 
  UserCheck, 
  Building2, 
  Crown,
  Activity,
  X
} from 'lucide-react';

export default function Navbar() {
  const { 
    currentPersona, 
    currentPersonaId, 
    setCurrentPersonaId, 
    bankData, 
    notifications,
    removeNotification,
    resetSystemData 
  } = useBank();

  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', padding: '14px 28px', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand & Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)'
            }}>
              <ShieldCheck size={26} color="#042f20" strokeWidth={2.5} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#f8fafc', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                BANK OF TRUST <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '20px', background: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)', fontWeight: 700 }}>COMMERCIAL</span>
              </h2>
              <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={12} color="#10b981" /> {bankData.bankSettings.systemStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Right Tools: Switcher & Notifications & Reset */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* Quick System Reset */}
          <button 
            onClick={resetSystemData} 
            className="btn btn-secondary btn-sm"
            title="Reset Mock Demo State"
            style={{ color: '#94a3b8' }}
          >
            <RefreshCw size={14} /> Reset Data
          </button>

          {/* Notifications Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="btn btn-secondary btn-sm"
              style={{ position: 'relative', padding: '8px 12px' }}
            >
              <Bell size={16} />
              {notifications.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                width: '320px',
                padding: '16px',
                background: '#0f172a',
                zIndex: 100
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#f8fafc' }}>Activity Feed</h4>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{notifications.length} items</span>
                </div>
                {notifications.length === 0 ? (
                  <div style={{ padding: '20px 0', textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
                    No recent alert events
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
                    {notifications.map(n => (
                      <div key={n.id} style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.03)',
                        borderLeft: `3px solid ${n.type === 'error' ? '#ef4444' : n.type === 'warning' ? '#f59e0b' : '#10b981'}`,
                        fontSize: '0.8rem',
                        position: 'relative'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <span style={{ color: '#e2e8f0', paddingRight: '12px' }}>{n.message}</span>
                          <button onClick={() => removeNotification(n.id)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Persona Switcher Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowPersonaMenu(!showPersonaMenu)}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '6px 14px',
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.15)'
              }}
            >
              <img 
                src={currentPersona.avatar} 
                alt={currentPersona.name}
                style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {currentPersona.name}
                  {currentPersona.role === 'admin' ? (
                    <Crown size={14} color="#f59e0b" />
                  ) : currentPersona.id === 'elena_rostova' ? (
                    <Building2 size={14} color="#8b5cf6" />
                  ) : (
                    <UserCheck size={14} color="#10b981" />
                  )}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                  {currentPersona.role === 'admin' ? 'Bank Admin' : currentPersona.tier || 'Customer'}
                </div>
              </div>
              <ChevronDown size={14} color="#94a3b8" />
            </button>

            {showPersonaMenu && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '54px',
                right: 0,
                width: '260px',
                padding: '10px',
                background: '#0f172a',
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                zIndex: 100
              }}>
                <div style={{ padding: '8px 12px', fontSize: '0.7rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                  Switch Role / Persona
                </div>
                
                {Object.values(bankData.personas).map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setCurrentPersonaId(p.id);
                      setShowPersonaMenu(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px',
                      borderRadius: '8px',
                      background: p.id === currentPersonaId ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                      border: p.id === currentPersonaId ? '1px solid rgba(16, 185, 129, 0.3)' : 'none',
                      color: '#f8fafc',
                      cursor: 'pointer',
                      textAlign: 'left',
                      marginBottom: '4px'
                    }}
                  >
                    <img src={p.avatar} alt={p.name} style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                        {p.role === 'admin' ? 'Manager View' : p.tier || 'Customer View'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
