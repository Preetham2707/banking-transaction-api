export const INITIAL_BANK_DATA = {
  personas: {
    alex_morgan: {
      id: 'alex_morgan',
      role: 'customer',
      name: 'Alex Morgan',
      email: 'alex.morgan@techcorp.io',
      phone: '+1 (555) 382-9102',
      address: '742 Evergreen Terrace, San Francisco, CA',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      kycStatus: 'Verified',
      creditScore: 785,
      tier: 'Platinum Select',
      accounts: [
        {
          id: 'acc_chk_101',
          name: 'Everyday Checking',
          type: 'Checking',
          accountNumber: '4829104821',
          iban: 'US89 AURA 0004 8291 0482 101',
          routingNumber: '121000358',
          balance: 24850.40,
          currency: 'USD',
          apy: 0.05,
          isPrimary: true
        },
        {
          id: 'acc_sav_202',
          name: 'High-Yield Reserve',
          type: 'Savings',
          accountNumber: '9201948271',
          iban: 'US89 AURA 0009 2019 4827 102',
          routingNumber: '121000358',
          balance: 142500.00,
          currency: 'USD',
          apy: 4.85,
          isPrimary: false
        },
        {
          id: 'acc_inv_303',
          name: 'Global Tech ETF Portfolio',
          type: 'Investment',
          accountNumber: '3391028472',
          iban: 'US89 AURA 0003 3910 2847 203',
          routingNumber: '121000358',
          balance: 68320.15,
          currency: 'USD',
          apy: 8.20,
          isPrimary: false
        },
        {
          id: 'acc_fd_404',
          name: 'Fixed Deposit (12-Mo)',
          type: 'Fixed Deposit',
          accountNumber: '7729103948',
          iban: 'US89 AURA 0007 7291 0394 804',
          routingNumber: '121000358',
          balance: 25000.00,
          currency: 'USD',
          apy: 5.25,
          isPrimary: false,
          maturityDate: '2027-04-15'
        }
      ]
    },
    elena_rostova: {
      id: 'elena_rostova',
      role: 'customer',
      name: 'Elena Rostova',
      email: 'e.rostova@hyperion-ventures.com',
      phone: '+1 (555) 902-1144',
      address: '100 Wall Street, Suite 400, New York, NY',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      kycStatus: 'Verified',
      creditScore: 820,
      tier: 'Private Wealth VIP',
      accounts: [
        {
          id: 'acc_vip_1',
          name: 'Corporate Operations',
          type: 'Checking',
          accountNumber: '8820194822',
          iban: 'US89 AURA 0008 8201 9482 201',
          routingNumber: '121000358',
          balance: 1240500.00,
          currency: 'USD',
          apy: 0.10,
          isPrimary: true
        },
        {
          id: 'acc_vip_2',
          name: 'Treasury Reserve',
          type: 'Savings',
          accountNumber: '9920148293',
          iban: 'US89 AURA 0009 9201 4829 302',
          routingNumber: '121000358',
          balance: 3500000.00,
          currency: 'USD',
          apy: 5.10,
          isPrimary: false
        }
      ]
    },
    admin_manager: {
      id: 'admin_manager',
      role: 'admin',
      name: 'Sarah Jenkins',
      title: 'Senior Vice President of Operations & Compliance',
      email: 's.jenkins@auravault.bank',
      phone: '+1 (800) 555-AURA',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
    }
  },

  cards: [
    {
      id: 'crd_01',
      customerId: 'alex_morgan',
      cardNumber: '4532890123948812',
      cardHolder: 'ALEX MORGAN',
      expiry: '09/28',
      cvv: '842',
      type: 'Visa Platinum Debit',
      style: 'bank-card-emerald',
      isFrozen: false,
      dailyLimit: 5000,
      spentToday: 420.50,
      pin: '4892',
      allowContactless: true,
      allowOnline: true,
      allowAtm: true
    },
    {
      id: 'crd_02',
      customerId: 'alex_morgan',
      cardNumber: '5412759302914029',
      cardHolder: 'ALEX MORGAN',
      expiry: '04/29',
      cvv: '193',
      type: 'Mastercard World Black Credit',
      style: 'bank-card-black',
      isFrozen: false,
      dailyLimit: 15000,
      spentToday: 1250.00,
      pin: '1029',
      allowContactless: true,
      allowOnline: true,
      allowAtm: true
    },
    {
      id: 'crd_03',
      customerId: 'elena_rostova',
      cardNumber: '3782822491028374',
      cardHolder: 'ELENA ROSTOVA',
      expiry: '12/30',
      cvv: '901',
      type: 'Amex Centurion VIP',
      style: 'bank-card-purple',
      isFrozen: false,
      dailyLimit: 100000,
      spentToday: 4500.00,
      pin: '7732',
      allowContactless: true,
      allowOnline: true,
      allowAtm: true
    }
  ],

  transactions: [
    {
      id: 'tx_1001',
      customerId: 'alex_morgan',
      accountId: 'acc_chk_101',
      type: 'Credit',
      category: 'Salary & Income',
      merchant: 'TechCorp International Inc.',
      amount: 8750.00,
      date: '2026-08-01T09:30:00Z',
      status: 'Completed',
      description: 'Bi-weekly Direct Deposit Payroll'
    },
    {
      id: 'tx_1002',
      customerId: 'alex_morgan',
      accountId: 'acc_chk_101',
      type: 'Debit',
      category: 'Shopping & Tech',
      merchant: 'Apple Store Regent Street',
      amount: 1499.00,
      date: '2026-08-02T14:15:00Z',
      status: 'Completed',
      description: 'MacBook Air M3 Purchase'
    },
    {
      id: 'tx_1003',
      customerId: 'alex_morgan',
      accountId: 'acc_sav_202',
      type: 'Credit',
      category: 'Interest Earned',
      merchant: 'Aura High-Yield Credit',
      amount: 572.40,
      date: '2026-08-01T00:01:00Z',
      status: 'Completed',
      description: 'Monthly Compound Interest Credit (4.85% APY)'
    },
    {
      id: 'tx_1004',
      customerId: 'alex_morgan',
      accountId: 'acc_chk_101',
      type: 'Debit',
      category: 'Transfer Out',
      merchant: 'Wire to Marcus Vance',
      amount: 650.00,
      date: '2026-08-03T11:20:00Z',
      status: 'Completed',
      description: 'P2P Transfer for Shared Studio Rent'
    },
    {
      id: 'tx_1005',
      customerId: 'alex_morgan',
      accountId: 'acc_chk_101',
      type: 'Debit',
      category: 'Utilities & Subscriptions',
      merchant: 'Amazon AWS Cloud Services',
      amount: 84.50,
      date: '2026-08-04T08:05:00Z',
      status: 'Completed',
      description: 'Monthly Cloud Infrastructure Billing'
    },
    {
      id: 'tx_1006',
      customerId: 'alex_morgan',
      accountId: 'acc_chk_101',
      type: 'Debit',
      category: 'Dining & Food',
      merchant: 'Nobu Japanese Dining',
      amount: 285.00,
      date: '2026-08-04T20:45:00Z',
      status: 'Completed',
      description: 'Team Celebration Dinner'
    }
  ],

  loans: [
    {
      id: 'ln_501',
      customerId: 'alex_morgan',
      type: 'Auto Loan',
      totalPrincipal: 25000,
      remainingBalance: 18400,
      interestRate: 5.2,
      monthlyPayment: 475.20,
      tenureMonths: 60,
      startDate: '2025-01-10',
      nextPaymentDate: '2026-08-15',
      status: 'Active'
    }
  ],

  pendingLoans: [
    {
      id: 'pln_901',
      customerId: 'alex_morgan',
      customerName: 'Alex Morgan',
      creditScore: 785,
      type: 'Personal Expansion Loan',
      amount: 15000,
      purpose: 'Home Studio & Audio Workstation Upgrade',
      tenureMonths: 36,
      requestedDate: '2026-08-04T16:20:00Z',
      annualIncome: 145000,
      status: 'Pending Review'
    },
    {
      id: 'pln_902',
      customerId: 'elena_rostova',
      customerName: 'Elena Rostova',
      creditScore: 820,
      type: 'Commercial Real Estate Mortgage',
      amount: 450000,
      purpose: 'New Innovation Hub Office Space Acquisition',
      tenureMonths: 120,
      requestedDate: '2026-08-05T10:05:00Z',
      annualIncome: 920000,
      status: 'Pending Review'
    }
  ],

  savingsVaults: [
    {
      id: 'vlt_01',
      customerId: 'alex_morgan',
      title: 'Emergency Safety Net',
      category: 'Security',
      targetAmount: 50000,
      currentAmount: 38500,
      deadline: '2026-12-31',
      color: '#10b981',
      icon: 'ShieldCheck'
    },
    {
      id: 'vlt_02',
      customerId: 'alex_morgan',
      title: 'Tokyo & Kyoto Expedition',
      category: 'Travel',
      targetAmount: 8500,
      currentAmount: 6200,
      deadline: '2027-03-20',
      color: '#3b82f6',
      icon: 'Plane'
    },
    {
      id: 'vlt_03',
      customerId: 'alex_morgan',
      title: 'Next-Gen EV Deposit',
      category: 'Vehicle',
      targetAmount: 15000,
      currentAmount: 4800,
      deadline: '2027-06-15',
      color: '#8b5cf6',
      icon: 'Zap'
    }
  ],

  auditLogs: [
    {
      id: 'log_301',
      timestamp: '2026-08-05T16:22:10Z',
      action: 'High-Value Wire Request Initiated',
      user: 'Elena Rostova',
      ip: '192.168.1.104 (San Francisco, US)',
      severity: 'Normal',
      status: 'Verified',
      details: 'Wire transfer $250,000.00 to Hyperion Escrow Corp'
    },
    {
      id: 'log_302',
      timestamp: '2026-08-05T14:10:05Z',
      action: 'Card Limit Adjusted',
      user: 'Alex Morgan',
      ip: '10.0.4.52 (Mobile App)',
      severity: 'Normal',
      status: 'Success',
      details: 'Daily spending limit increased to $15,000.00'
    },
    {
      id: 'log_303',
      timestamp: '2026-08-05T11:05:44Z',
      action: 'Multiple Invalid PIN Attempts Blocked',
      user: 'System Sentinel',
      ip: '185.220.101.4 (Frankfurt, DE)',
      severity: 'High Risk',
      status: 'Flagged',
      details: 'Automated AML Sentinel temporarily locked external API token'
    }
  ],

  bankSettings: {
    bankName: 'Aura Vault Commercial Trust',
    routingNumber: '121000358',
    savingsApy: 4.85,
    autoLoanApr: 5.20,
    mortgageApr: 6.40,
    internationalWireFee: 15.00,
    maxDailyWireLimit: 100000.00,
    systemStatus: 'Operational 99.99%'
  }
};
