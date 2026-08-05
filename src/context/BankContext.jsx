import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_BANK_DATA } from '../data/mockBankData';
import { loadBankState, saveBankState, clearBankState } from '../utils/storage';

const BankContext = createContext();

export const BankProvider = ({ children }) => {
  const [bankData, setBankData] = useState(() => loadBankState(INITIAL_BANK_DATA));
  const [currentPersonaId, setCurrentPersonaId] = useState('alex_morgan');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [atmCode, setAtmCode] = useState(null);

  // Auto-save state to localStorage whenever bankData changes
  useEffect(() => {
    saveBankState(bankData);
  }, [bankData]);

  // Current persona object
  const currentPersona = bankData.personas[currentPersonaId] || bankData.personas['alex_morgan'];
  const isAdmin = currentPersona.role === 'admin';

  // Add toast notification helper
  const notify = (type, message) => {
    const newNotif = {
      id: Date.now() + Math.random(),
      type, // 'success' | 'error' | 'info' | 'warning'
      message,
      time: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 4)]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // 1. Transfer Funds (Internal, Wire, P2P)
  const transferFunds = ({ fromAccountId, toAccountId, recipientName, recipientIban, amount, memo, category = 'Transfer Out' }) => {
    const numAmount = parseFloat(amount);
    if (!fromAccountId || isNaN(numAmount) || numAmount <= 0) {
      notify('error', 'Invalid transfer details or amount.');
      return false;
    }

    let updatedPersonas = { ...bankData.personas };
    let senderAccount = null;

    // Find source account
    for (const pId in updatedPersonas) {
      const acc = updatedPersonas[pId].accounts.find(a => a.id === fromAccountId);
      if (acc) {
        senderAccount = acc;
        break;
      }
    }

    if (!senderAccount) {
      notify('error', 'Source account not found.');
      return false;
    }

    if (senderAccount.balance < numAmount) {
      notify('error', `Insufficient funds in ${senderAccount.name}. Balance: $${senderAccount.balance.toLocaleString()}`);
      return false;
    }

    // Deduct from sender
    senderAccount.balance -= numAmount;

    // Check if internal transfer to recipient account in system
    let recipientAccount = null;
    if (toAccountId) {
      for (const pId in updatedPersonas) {
        const acc = updatedPersonas[pId].accounts.find(a => a.id === toAccountId);
        if (acc) {
          recipientAccount = acc;
          recipientAccount.balance += numAmount;
          break;
        }
      }
    }

    // Create Transaction Log
    const newTxId = 'tx_' + Date.now();
    const dateNow = new Date().toISOString();
    
    const senderTx = {
      id: newTxId,
      customerId: currentPersonaId,
      accountId: fromAccountId,
      type: 'Debit',
      category: category,
      merchant: recipientName || (recipientAccount ? recipientAccount.name : 'Wire Recipient'),
      amount: numAmount,
      date: dateNow,
      status: 'Completed',
      description: memo || `Transfer to ${recipientIban || recipientName || 'External Account'}`
    };

    let newTxs = [senderTx, ...bankData.transactions];

    if (recipientAccount) {
      const recipientTx = {
        id: 'tx_' + (Date.now() + 1),
        customerId: recipientAccount.id.startsWith('acc_vip') ? 'elena_rostova' : 'alex_morgan',
        accountId: recipientAccount.id,
        type: 'Credit',
        category: 'Transfer In',
        merchant: currentPersona.name,
        amount: numAmount,
        date: dateNow,
        status: 'Completed',
        description: memo || `Transfer received from ${senderAccount.name}`
      };
      newTxs.unshift(recipientTx);
    }

    // Add Audit Log
    const newAuditLog = {
      id: 'log_' + Date.now(),
      timestamp: dateNow,
      action: 'Funds Transfer',
      user: currentPersona.name,
      ip: '192.168.1.100 (Web App)',
      severity: numAmount > 10000 ? 'High Risk' : 'Normal',
      status: 'Verified',
      details: `$${numAmount.toLocaleString()} transferred from ${senderAccount.name} to ${recipientName || 'External Account'}`
    };

    setBankData(prev => ({
      ...prev,
      personas: updatedPersonas,
      transactions: newTxs,
      auditLogs: [newAuditLog, ...prev.auditLogs]
    }));

    notify('success', `Successfully transferred $${numAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}!`);
    return true;
  };

  // 2. Card Management Functions
  const toggleCardFreeze = (cardId) => {
    setBankData(prev => {
      const updatedCards = prev.cards.map(c => {
        if (c.id === cardId) {
          const nextState = !c.isFrozen;
          notify(nextState ? 'warning' : 'success', `Card ending in ${c.cardNumber.slice(-4)} is now ${nextState ? 'FROZEN' : 'ACTIVE'}.`);
          return { ...c, isFrozen: nextState };
        }
        return c;
      });
      return { ...prev, cards: updatedCards };
    });
  };

  const updateCardLimit = (cardId, newLimit) => {
    setBankData(prev => {
      const updatedCards = prev.cards.map(c => {
        if (c.id === cardId) {
          notify('info', `Daily spending limit updated to $${parseFloat(newLimit).toLocaleString()}`);
          return { ...c, dailyLimit: parseFloat(newLimit) };
        }
        return c;
      });
      return { ...prev, cards: updatedCards };
    });
  };

  const updateCardPin = (cardId, newPin) => {
    setBankData(prev => {
      const updatedCards = prev.cards.map(c => {
        if (c.id === cardId) {
          notify('success', 'Security PIN updated successfully.');
          return { ...c, pin: newPin };
        }
        return c;
      });
      return { ...prev, cards: updatedCards };
    });
  };

  // 3. Digital Check Deposit Simulation
  const depositCheck = (accountId, amount, checkNumber, checkPayer) => {
    const numAmount = parseFloat(amount);
    if (!accountId || isNaN(numAmount) || numAmount <= 0) {
      notify('error', 'Please enter a valid check amount.');
      return false;
    }

    let updatedPersonas = { ...bankData.personas };
    let targetAccount = null;

    for (const pId in updatedPersonas) {
      const acc = updatedPersonas[pId].accounts.find(a => a.id === accountId);
      if (acc) {
        targetAccount = acc;
        acc.balance += numAmount;
        break;
      }
    }

    if (!targetAccount) {
      notify('error', 'Account not found.');
      return false;
    }

    const newTx = {
      id: 'tx_check_' + Date.now(),
      customerId: currentPersonaId,
      accountId: accountId,
      type: 'Credit',
      category: 'Mobile Check Deposit',
      merchant: checkPayer || 'Check Issuer',
      amount: numAmount,
      date: new Date().toISOString(),
      status: 'Completed',
      description: `Mobile Optical Deposit (Check #${checkNumber || '894021'})`
    };

    setBankData(prev => ({
      ...prev,
      personas: updatedPersonas,
      transactions: [newTx, ...prev.transactions]
    }));

    notify('success', `Check #${checkNumber || '894021'} of $${numAmount.toLocaleString()} deposited! Funds available immediately.`);
    return true;
  };

  // 4. Cardless ATM Cash Code Generator
  const generateATMCode = (accountId, amount) => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    setAtmCode({ code, amount, accountId, expiresAt });
    notify('info', `ATM Pickup Code generated: ${code}. Valid for 15 minutes.`);
  };

  // 5. Savings Vault Functions
  const createSavingsVault = (vaultData) => {
    const newVault = {
      id: 'vlt_' + Date.now(),
      customerId: currentPersonaId,
      title: vaultData.title,
      category: vaultData.category || 'General',
      targetAmount: parseFloat(vaultData.targetAmount),
      currentAmount: parseFloat(vaultData.initialDeposit || 0),
      deadline: vaultData.deadline,
      color: vaultData.color || '#10b981',
      icon: vaultData.icon || 'ShieldCheck'
    };

    // Deduct initial deposit if > 0 from primary account
    let updatedPersonas = { ...bankData.personas };
    if (newVault.currentAmount > 0) {
      const primaryAcc = updatedPersonas[currentPersonaId]?.accounts[0];
      if (primaryAcc && primaryAcc.balance >= newVault.currentAmount) {
        primaryAcc.balance -= newVault.currentAmount;
      }
    }

    setBankData(prev => ({
      ...prev,
      personas: updatedPersonas,
      savingsVaults: [...prev.savingsVaults, newVault]
    }));

    notify('success', `Savings Vault "${newVault.title}" created successfully!`);
    return true;
  };

  const depositToVault = (vaultId, fromAccountId, amount) => {
    const numAmount = parseFloat(amount);
    let updatedPersonas = { ...bankData.personas };
    let sourceAcc = null;

    for (const pId in updatedPersonas) {
      const acc = updatedPersonas[pId].accounts.find(a => a.id === fromAccountId);
      if (acc) {
        sourceAcc = acc;
        break;
      }
    }

    if (!sourceAcc || sourceAcc.balance < numAmount) {
      notify('error', 'Insufficient account balance to top up vault.');
      return false;
    }

    sourceAcc.balance -= numAmount;

    const updatedVaults = bankData.savingsVaults.map(v => {
      if (v.id === vaultId) {
        const nextAmount = v.currentAmount + numAmount;
        notify('success', `Added $${numAmount.toLocaleString()} to ${v.title}. Progress: ${Math.round((nextAmount / v.targetAmount)*100)}%`);
        return { ...v, currentAmount: nextAmount };
      }
      return v;
    });

    setBankData(prev => ({
      ...prev,
      personas: updatedPersonas,
      savingsVaults: updatedVaults
    }));
    return true;
  };

  // 6. Loan Application & Approval Workflow
  const applyForLoan = (loanForm) => {
    const newPendingLoan = {
      id: 'pln_' + Date.now(),
      customerId: currentPersonaId,
      customerName: currentPersona.name,
      creditScore: currentPersona.creditScore || 750,
      type: loanForm.type,
      amount: parseFloat(loanForm.amount),
      purpose: loanForm.purpose,
      tenureMonths: parseInt(loanForm.tenureMonths),
      requestedDate: new Date().toISOString(),
      annualIncome: parseFloat(loanForm.annualIncome || 120000),
      status: 'Pending Review'
    };

    setBankData(prev => ({
      ...prev,
      pendingLoans: [newPendingLoan, ...prev.pendingLoans]
    }));

    notify('info', 'Loan application submitted! Sent to Bank Manager review queue.');
    return true;
  };

  const approveLoan = (loanId, notes) => {
    const targetPending = bankData.pendingLoans.find(l => l.id === loanId);
    if (!targetPending) return;

    let updatedPersonas = { ...bankData.personas };
    const customer = updatedPersonas[targetPending.customerId];
    if (customer && customer.accounts.length > 0) {
      // Deposit loan principal into primary checking account
      customer.accounts[0].balance += targetPending.amount;
    }

    const newActiveLoan = {
      id: 'ln_' + Date.now(),
      customerId: targetPending.customerId,
      type: targetPending.type,
      totalPrincipal: targetPending.amount,
      remainingBalance: targetPending.amount,
      interestRate: targetPending.type.includes('Mortgage') ? bankData.bankSettings.mortgageApr : bankData.bankSettings.autoLoanApr,
      monthlyPayment: Math.round((targetPending.amount * 1.05) / targetPending.tenureMonths),
      tenureMonths: targetPending.tenureMonths,
      startDate: new Date().toISOString().split('T')[0],
      nextPaymentDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Active'
    };

    const newTx = {
      id: 'tx_loan_' + Date.now(),
      customerId: targetPending.customerId,
      accountId: customer.accounts[0].id,
      type: 'Credit',
      category: 'Loan Disbursement',
      merchant: 'Aura Vault Loan Treasury',
      amount: targetPending.amount,
      date: new Date().toISOString(),
      status: 'Completed',
      description: `Disbursement for Approved Loan #${loanId}`
    };

    setBankData(prev => ({
      ...prev,
      personas: updatedPersonas,
      pendingLoans: prev.pendingLoans.filter(l => l.id !== loanId),
      loans: [...prev.loans, newActiveLoan],
      transactions: [newTx, ...prev.transactions],
      auditLogs: [{
        id: 'log_' + Date.now(),
        timestamp: new Date().toISOString(),
        action: 'Loan Application Approved',
        user: currentPersona.name,
        ip: '10.0.1.4 (Admin Portal)',
        severity: 'Normal',
        status: 'Verified',
        details: `Approved $${targetPending.amount.toLocaleString()} for ${targetPending.customerName}. Rationale: ${notes || 'Standard Underwriting Cleared'}`
      }, ...prev.auditLogs]
    }));

    notify('success', `Approved $${targetPending.amount.toLocaleString()} loan for ${targetPending.customerName}! Funds disbursed.`);
  };

  const rejectLoan = (loanId, notes) => {
    const targetPending = bankData.pendingLoans.find(l => l.id === loanId);
    if (!targetPending) return;

    setBankData(prev => ({
      ...prev,
      pendingLoans: prev.pendingLoans.filter(l => l.id !== loanId),
      auditLogs: [{
        id: 'log_' + Date.now(),
        timestamp: new Date().toISOString(),
        action: 'Loan Application Rejected',
        user: currentPersona.name,
        ip: '10.0.1.4 (Admin Portal)',
        severity: 'Normal',
        status: 'Rejected',
        details: `Declined loan for ${targetPending.customerName}. Reason: ${notes || 'Risk Assessment Threshold Exceeded'}`
      }, ...prev.auditLogs]
    }));

    notify('warning', `Loan application for ${targetPending.customerName} rejected.`);
  };

  // 7. Admin Bank Settings & Rate Adjustments
  const updateBankSettings = (newSettings) => {
    setBankData(prev => ({
      ...prev,
      bankSettings: { ...prev.bankSettings, ...newSettings }
    }));
    notify('success', 'Bank interest rates and configuration updated.');
  };

  // 8. Admin Customer Lock Toggle
  const toggleCustomerKYCStatus = (customerId) => {
    setBankData(prev => {
      const updatedPersonas = { ...prev.personas };
      if (updatedPersonas[customerId]) {
        const current = updatedPersonas[customerId].kycStatus;
        const next = current === 'Verified' ? 'Suspended/Frozen' : 'Verified';
        updatedPersonas[customerId].kycStatus = next;
        notify(next === 'Verified' ? 'success' : 'danger', `Customer ${updatedPersonas[customerId].name} status changed to ${next}`);
      }
      return { ...prev, personas: updatedPersonas };
    });
  };

  // 9. Reset System State
  const resetSystemData = () => {
    clearBankState();
    setBankData(INITIAL_BANK_DATA);
    notify('info', 'Bank system reset to factory demonstration baseline.');
  };

  return (
    <BankContext.Provider value={{
      bankData,
      currentPersonaId,
      setCurrentPersonaId,
      currentPersona,
      isAdmin,
      activeTab,
      setActiveTab,
      notifications,
      notify,
      removeNotification,
      transferFunds,
      toggleCardFreeze,
      updateCardLimit,
      updateCardPin,
      depositCheck,
      generateATMCode,
      atmCode,
      setAtmCode,
      createSavingsVault,
      depositToVault,
      applyForLoan,
      approveLoan,
      rejectLoan,
      updateBankSettings,
      toggleCustomerKYCStatus,
      resetSystemData
    }}>
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => useContext(BankContext);
