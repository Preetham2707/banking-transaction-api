import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { formatCurrency } from '../../utils/formatters';
import { Bot, Send, User, Sparkles } from 'lucide-react';

export default function CustomerChatbot() {
  const { currentPersona, bankData } = useBank();

  const totalBalance = currentPersona.accounts.reduce((sum, a) => sum + a.balance, 0);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `Hello ${currentPersona.name}! I am your Aura AI Banking Assistant. How can I help you manage your wealth today?`
    }
  ]);

  const [input, setInput] = useState('');

  const quickPrompts = [
    'What is my total account balance?',
    'How do I freeze my debit card?',
    'What are current loan APY rates?',
    'How do I apply for a mortgage?'
  ];

  const handleSend = (userQuery) => {
    const textToSend = userQuery || input;
    if (!textToSend.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!userQuery) setInput('');

    // Generate intelligent AI response
    setTimeout(() => {
      let botReply = '';
      const q = textToSend.toLowerCase();

      if (q.includes('balance') || q.includes('money') || q.includes('worth')) {
        botReply = `Your total aggregate balance across ${currentPersona.accounts.length} active accounts is ${formatCurrency(totalBalance)}. Your primary Everyday Checking holds ${formatCurrency(currentPersona.accounts[0]?.balance || 0)}.`;
      } else if (q.includes('freeze') || q.includes('card') || q.includes('block')) {
        botReply = `To freeze your card instantly, navigate to the "Card Hub" tab in your sidebar. Click the "Freeze Card Now" toggle button to immediately lock all contactless and POS transactions.`;
      } else if (q.includes('rate') || q.includes('apy') || q.includes('interest')) {
        botReply = `Aura Vault currently offers ${bankData.bankSettings.savingsApy}% APY on High-Yield Savings, ${bankData.bankSettings.autoLoanApr}% APR on Auto Loans, and ${bankData.bankSettings.mortgageApr}% APR on Commercial Mortgages.`;
      } else if (q.includes('loan') || q.includes('mortgage') || q.includes('borrow')) {
        botReply = `You can check your credit eligibility and apply directly in our "Loans & Credit" tab. With a FICO credit score of ${currentPersona.creditScore || 785}, you qualify for preferred underwriting rates!`;
      } else {
        botReply = `Thank you for your question. As your AI financial assistant, I can help you inspect account balances, guide card security, estimate loan EMIs, or facilitate wire transfers. Feel free to tap any of our menu shortcuts!`;
      }

      const botMsg = { id: Date.now() + 1, sender: 'bot', text: botReply };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 140px)' }}>
      
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Bot size={24} color="#10b981" /> Aura AI Banking Assistant
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          Real-time automated financial concierge for balances, security, rates, and guidance.
        </p>
      </div>

      <div className="glass-panel" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '24px',
        overflow: 'hidden'
      }}>
        
        {/* Messages Feed */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          paddingRight: '8px',
          marginBottom: '20px'
        }}>
          {messages.map(msg => (
            <div 
              key={msg.id} 
              style={{
                display: 'flex',
                gap: '12px',
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '75%'
              }}
            >
              {msg.sender === 'bot' && (
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={18} color="#042f20" />
                </div>
              )}

              <div style={{
                padding: '14px 18px',
                borderRadius: '16px',
                background: msg.sender === 'user' 
                  ? 'linear-gradient(135deg, #10b981, #059669)' 
                  : 'rgba(255,255,255,0.05)',
                color: msg.sender === 'user' ? '#042f20' : '#f8fafc',
                fontWeight: msg.sender === 'user' ? 600 : 400,
                fontSize: '0.9rem',
                border: msg.sender === 'bot' ? '1px solid rgba(255,255,255,0.1)' : 'none',
                boxShadow: '0 4px 14px rgba(0,0,0,0.2)'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {quickPrompts.map((qp, idx) => (
            <button 
              key={idx} 
              onClick={() => handleSend(qp)}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.75rem', borderRadius: '20px' }}
            >
              <Sparkles size={12} color="#10b981" /> {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="text" 
            placeholder="Ask Aura AI about balances, transfers, rates or card security..." 
            className="form-input"
            style={{ flex: 1 }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Send size={18} />
          </button>
        </form>

      </div>

    </div>
  );
}
