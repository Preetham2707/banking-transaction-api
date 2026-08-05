const STORAGE_KEY = 'aura_vault_bank_state_v1';

export function loadBankState(initialData) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.error('Failed to load bank state from localStorage', err);
  }
  return initialData;
}

export function saveBankState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save bank state to localStorage', err);
  }
}

export function clearBankState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear bank state', err);
  }
}
