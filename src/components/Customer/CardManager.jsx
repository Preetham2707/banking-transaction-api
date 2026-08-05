import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { maskCardNumber, formatCardNumber, formatCurrency } from '../../utils/formatters';
import { 
  CreditCard, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Wifi, 
  Sliders, 
  Key, 
  ShieldCheck,
  RotateCw,
  Plus
} from 'lucide-react';

export default function CardManager() {
  const { currentPersona, bankData, toggleCardFreeze, updateCardLimit, updateCardPin } = useBank();
  
  const customerCards = bankData.cards.filter(c => c.customerId === currentPersona.id);
  const [selectedCardId, setSelectedCardId] = useState(customerCards[0]?.id || '');
  const [showCvv, setShowCvv] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Modal states for PIN update
  const [showPinModal, setShowPinModal] = useState(false);
  const [newPinInput, setNewPinInput] = useState('');

  const selectedCard = customerCards.find(c => c.id === selectedCardId) || customerCards[0];

  if (!selectedCard) {
    return <div style={{ padding: '30px', color: '#94a3b8' }}>No active debit or credit cards linked to this account profile.</div>;
  }

  const handleLimitSliderChange = (e) => {
    updateCardLimit(selectedCard.id, e.target.value);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (newPinInput.length !== 4) {
      alert('PIN must be exactly 4 digits.');
      return;
    }
    updateCardPin(selectedCard.id, newPinInput);
    setShowPinModal(false);
    setNewPinInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>Card Command Hub</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            Instant freeze security, daily spending limit controls, CVV reveal & contactless toggles.
          </p>
        </div>
      </div>

      {/* Card Selector Pills */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {customerCards.map(c => (
          <button
            key={c.id}
            onClick={() => {
              setSelectedCardId(c.id);
              setShowCvv(false);
              setIsFlipped(false);
            }}
            className={`btn ${c.id === selectedCard.id ? 'btn-primary' : 'btn-secondary'}`}
          >
            <CreditCard size={16} /> {c.type} (•• {c.cardNumber.slice(-4)})
          </button>
        ))}
      </div>

      {/* Card Visualizer & Controls Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        
        {/* Left Column: Interactive Card Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          
          {/* Card Container with Flip Action */}
          <div 
            style={{
              perspective: '1000px',
              width: '100%',
              maxWidth: '380px',
              cursor: 'pointer'
            }}
            onClick={() => setIsFlipped(!isFlipped)}
            title="Click to flip card"
          >
            <div style={{
              position: 'relative',
              width: '100%',
              height: '230px',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
            }}>
              
              {/* FRONT SIDE OF CARD */}
              <div 
                className={`bank-card ${selectedCard.style} ${selectedCard.isFrozen ? 'bank-card-frozen' : ''}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.08em' }}>
                    {selectedCard.type.toUpperCase()}
                  </span>
                  <Wifi size={22} color="rgba(255,255,255,0.7)" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div className="card-chip" />
                  {selectedCard.isFrozen && (
                    <span className="badge badge-rose" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Lock size={12} /> FROZEN
                    </span>
                  )}
                </div>

                <div>
                  <div style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    color: '#ffffff',
                    fontFamily: 'monospace',
                    marginBottom: '10px'
                  }}>
                    {showCvv ? formatCardNumber(selectedCard.cardNumber) : maskCardNumber(selectedCard.cardNumber)}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
                    <div>
                      <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Card Holder</div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{selectedCard.cardHolder}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Expires</div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{selectedCard.expiry}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* BACK SIDE OF CARD */}
              <div 
                className={`bank-card ${selectedCard.style} ${selectedCard.isFrozen ? 'bank-card-frozen' : ''}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '20px 0'
                }}
              >
                <div style={{ width: '100%', height: '42px', background: '#000' }} />
                
                <div style={{ padding: '0 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ flex: 1, height: '34px', background: '#fff', opacity: 0.8, borderRadius: '4px' }} />
                  <div style={{
                    background: '#fff',
                    color: '#000',
                    fontWeight: 800,
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontFamily: 'monospace',
                    fontSize: '0.9rem'
                  }}>
                    {showCvv ? selectedCard.cvv : '•••'}
                  </div>
                </div>

                <div style={{ padding: '0 20px', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', textAlign: 'center' }}>
                  Aura Vault Commercial Trust • Authorized Signature Required
                </div>
              </div>

            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#94a3b8' }}>
            <RotateCw size={14} color="#10b981" /> Click card image above to flip & view magnetic bar
          </div>
        </div>

        {/* Right Column: Card Controls & Security Settings */}
        <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
              Security & Usage Controls
            </h3>
            <button 
              onClick={() => toggleCardFreeze(selectedCard.id)}
              className={`btn ${selectedCard.isFrozen ? 'btn-primary' : 'btn-danger'}`}
            >
              {selectedCard.isFrozen ? <Unlock size={16} /> : <Lock size={16} />}
              {selectedCard.isFrozen ? 'Unfreeze Card' : 'Freeze Card Now'}
            </button>
          </div>

          {/* Daily Limit Control Slider */}
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>Daily Spending Limit</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10b981' }}>
                {formatCurrency(selectedCard.dailyLimit)}
              </span>
            </div>

            <input 
              type="range"
              min="500"
              max="25000"
              step="500"
              value={selectedCard.dailyLimit}
              onChange={handleLimitSliderChange}
              style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>
              <span>Spent Today: {formatCurrency(selectedCard.spentToday)}</span>
              <span>Max Cap: $25,000</span>
            </div>
          </div>

          {/* Quick Actions List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            
            {/* Show CVV / Card Number Toggle */}
            <div className="glass-card" style={{ padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {showCvv ? <EyeOff size={18} color="#f59e0b" /> : <Eye size={18} color="#10b981" />}
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>Reveal Card Details & CVV</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Unmask full 16 digits and CVV number</div>
                </div>
              </div>
              <button onClick={() => setShowCvv(!showCvv)} className="btn btn-secondary btn-sm">
                {showCvv ? 'Mask' : 'Reveal'}
              </button>
            </div>

            {/* Change Security PIN */}
            <div className="glass-card" style={{ padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Key size={18} color="#3b82f6" />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>ATM / POS Security PIN</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Current PIN set to ••••</div>
                </div>
              </div>
              <button onClick={() => setShowPinModal(true)} className="btn btn-secondary btn-sm">
                Update PIN
              </button>
            </div>

            {/* Contactless Toggle */}
            <div className="glass-card" style={{ padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Wifi size={18} color="#10b981" />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>NFC Contactless Tap Payments</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Enable tap-to-pay on terminal machines</div>
                </div>
              </div>
              <span className="badge badge-emerald">Enabled</span>
            </div>

          </div>

        </div>
      </div>

      {/* PIN Update Modal */}
      {showPinModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 style={{ color: '#f8fafc' }}>Update 4-Digit Card PIN</h3>
              <button onClick={() => setShowPinModal(false)} className="btn btn-secondary btn-sm">X</button>
            </div>
            <form onSubmit={handlePinSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Enter New 4-Digit PIN</label>
                  <input 
                    type="password"
                    maxLength={4}
                    placeholder="e.g. 4892"
                    className="form-input"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowPinModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save New PIN</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
