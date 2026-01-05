"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SwipeSurface, { SwipeDirection } from "@/components/SwipeSurface";
import {
  getBalance,
  resetBalance,
  getSettings,
  setSettings,
  DEFAULT_STAKE_WIN,
  DEFAULT_STAKE_LOSS,
} from "@/lib/storage";

export default function AccountPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [balance, setBalance] = useState(100);
  const [stakeWin, setStakeWin] = useState(DEFAULT_STAKE_WIN);
  const [stakeLoss, setStakeLoss] = useState(DEFAULT_STAKE_LOSS);

  useEffect(() => {
    setMounted(true);
    const storedBalance = getBalance();
    const storedSettings = getSettings();
    setBalance(storedBalance);
    setStakeWin(storedSettings.stakeWinAmount);
    setStakeLoss(storedSettings.stakeLossAmount);
  }, []);

  const handleSwipe = (direction: SwipeDirection) => {
    if (direction === "RIGHT") {
      router.push("/");
    }
  };

  const handleResetBalance = () => {
    resetBalance();
    setBalance(100);
  };

  const handleSaveSettings = () => {
    setSettings({
      stakeWinAmount: stakeWin,
      stakeLossAmount: stakeLoss,
    });
    alert("Settings saved!");
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <SwipeSurface
      onSwipe={handleSwipe}
      className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col"
    >
      <div className="max-w-md mx-auto w-full p-6 space-y-8">
        {/* Header */}
        <div className="text-center pt-8">
          <h1 className="text-3xl font-bold text-white mb-2">Account</h1>
          <p className="text-gray-400 text-sm">
            Swipe <span className="font-bold text-blue-400">RIGHT</span> to
            return to game
          </p>
        </div>

        {/* Balance Section */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-4">Balance</h2>
          <div className="flex items-center justify-between mb-4">
            <div className="text-4xl font-bold text-green-400">
              ${balance.toFixed(2)}
            </div>
          </div>
          <button
            onClick={handleResetBalance}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Reset Balance to $100
          </button>
        </div>

        {/* Settings Section */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-4">Settings</h2>

          <div className="space-y-4">
            {/* Stake Win Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Standard Stake Win Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={stakeWin}
                onChange={(e) => setStakeWin(parseFloat(e.target.value) || 0)}
                className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Stake Loss Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Standard Stake Loss Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={stakeLoss}
                onChange={(e) => setStakeLoss(parseFloat(e.target.value) || 0)}
                className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handleSaveSettings}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-3">
            How to Play
          </h2>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Swipe UP to predict market goes up</li>
            <li>• Swipe DOWN to predict market goes down</li>
            <li>• Win: +${stakeWin.toFixed(2)}</li>
            <li>• Lose: -${stakeLoss.toFixed(2)}</li>
            <li>• After result, swipe RIGHT for next round</li>
            <li>• Or swipe LEFT to return here</li>
          </ul>
        </div>
      </div>
    </SwipeSurface>
  );
}
