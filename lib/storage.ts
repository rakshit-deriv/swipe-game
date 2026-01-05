const BALANCE_KEY = "swipe_game_balance";
const SETTINGS_KEY = "swipe_game_settings";
const ROUND_INDEX_KEY = "swipe_game_round_index";

export const DEFAULT_BALANCE = 100;
export const DEFAULT_STAKE_WIN = 5.0;
export const DEFAULT_STAKE_LOSS = 5.1;

export interface GameSettings {
  stakeWinAmount: number;
  stakeLossAmount: number;
}

// Balance functions
export const getBalance = (): number => {
  if (typeof window === "undefined") return DEFAULT_BALANCE;

  const stored = localStorage.getItem(BALANCE_KEY);
  if (stored === null) {
    return DEFAULT_BALANCE;
  }
  return parseFloat(stored);
};

export const setBalance = (balance: number): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(BALANCE_KEY, balance.toString());
};

export const resetBalance = (): void => {
  setBalance(DEFAULT_BALANCE);
};

// Settings functions
export const getSettings = (): GameSettings => {
  if (typeof window === "undefined") {
    return {
      stakeWinAmount: DEFAULT_STAKE_WIN,
      stakeLossAmount: DEFAULT_STAKE_LOSS,
    };
  }

  const stored = localStorage.getItem(SETTINGS_KEY);
  if (stored === null) {
    return {
      stakeWinAmount: DEFAULT_STAKE_WIN,
      stakeLossAmount: DEFAULT_STAKE_LOSS,
    };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return {
      stakeWinAmount: DEFAULT_STAKE_WIN,
      stakeLossAmount: DEFAULT_STAKE_LOSS,
    };
  }
};

export const setSettings = (settings: GameSettings): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

// Round index functions
export const getRoundIndex = (): number => {
  if (typeof window === "undefined") return 0;

  const stored = localStorage.getItem(ROUND_INDEX_KEY);
  if (stored === null) {
    return 0;
  }
  return parseInt(stored, 10);
};

export const setRoundIndex = (index: number): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(ROUND_INDEX_KEY, index.toString());
};
