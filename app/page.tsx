"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SwipeSurface, { SwipeDirection } from "@/components/SwipeSurface";
import { rounds, OutcomeDirection } from "@/lib/rounds";
import {
  getBalance,
  setBalance,
  getSettings,
  getRoundIndex,
  setRoundIndex,
} from "@/lib/storage";

type GameState = "READY" | "REVEALED";
type UserPrediction = "UP" | "DOWN" | null;

export default function GamePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [gameState, setGameState] = useState<GameState>("READY");
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [balance, setBalanceState] = useState(100);
  const [userPrediction, setUserPrediction] = useState<UserPrediction>(null);
  const [outcome, setOutcome] = useState<"WIN" | "LOSE" | null>(null);
  const [amountChanged, setAmountChanged] = useState(0);

  // Load state from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const storedBalance = getBalance();
    const storedRoundIndex = getRoundIndex();
    setBalanceState(storedBalance);
    setCurrentRoundIndex(storedRoundIndex % rounds.length);
  }, []);

  const currentRound = rounds[currentRoundIndex];

  const handleSwipe = (direction: SwipeDirection) => {
    if (gameState === "READY") {
      // Only accept UP/DOWN swipes in READY state
      if (direction === "UP" || direction === "DOWN") {
        handleBet(direction);
      }
    } else if (gameState === "REVEALED") {
      // Only accept LEFT/RIGHT swipes in REVEALED state
      if (direction === "RIGHT") {
        handleNextRound();
      } else if (direction === "LEFT") {
        router.push("/account");
      }
    }
  };

  const handleBet = (prediction: OutcomeDirection) => {
    const settings = getSettings();

    // Check if balance is sufficient
    if (balance < settings.stakeLossAmount) {
      alert("Insufficient balance. Please reset in Account.");
      return;
    }

    setUserPrediction(prediction);

    // Determine outcome
    const isWin = prediction === currentRound.outcomeDirection;
    const newOutcome = isWin ? "WIN" : "LOSE";
    const amount = isWin ? settings.stakeWinAmount : -settings.stakeLossAmount;

    setOutcome(newOutcome);
    setAmountChanged(amount);

    // Update balance
    const newBalance = balance + amount;
    setBalanceState(newBalance);
    setBalance(newBalance);

    // Transition to REVEALED state
    setGameState("REVEALED");
  };

  const handleNextRound = () => {
    const settings = getSettings();

    // Check if balance is sufficient for next round
    if (balance < settings.stakeLossAmount) {
      alert("Insufficient balance. Reset in Account to continue playing.");
      router.push("/account");
      return;
    }

    // Move to next round
    const nextIndex = (currentRoundIndex + 1) % rounds.length;
    setCurrentRoundIndex(nextIndex);
    setRoundIndex(nextIndex);

    // Reset state
    setGameState("READY");
    setUserPrediction(null);
    setOutcome(null);
    setAmountChanged(0);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const currentImage =
    gameState === "READY" ? currentRound.beforeImage : currentRound.afterImage;

  return (
    <SwipeSurface
      onSwipe={handleSwipe}
      className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col"
    >
      {/* Balance chip - top right */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-green-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          ${balance.toFixed(2)}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 space-y-6">
        {/* Chart image */}
        <div className="relative w-full max-w-md aspect-[4/3] bg-white rounded-lg shadow-2xl overflow-hidden">
          <img
            key={currentImage}
            src={currentImage}
            alt={gameState === "READY" ? "Chart before" : "Chart after"}
            className="w-full h-full object-contain transition-opacity duration-300"
          />
        </div>

        {/* Instruction text */}
        <div className="text-center space-y-2 max-w-md">
          {gameState === "READY" ? (
            <p className="text-white text-lg px-6">
              Swipe <span className="font-bold text-green-400">UP</span> if you
              think the market goes up from here.
              <br />
              Swipe <span className="font-bold text-red-400">DOWN</span> if you
              think it goes down from here.
            </p>
          ) : (
            <div className="space-y-4">
              <div
                className={`text-4xl font-bold ${
                  outcome === "WIN" ? "text-green-400" : "text-red-400"
                }`}
              >
                {outcome === "WIN" ? "YOU WON!" : "YOU LOST!"}
              </div>
              <div
                className={`text-2xl font-semibold ${
                  outcome === "WIN" ? "text-green-300" : "text-red-300"
                }`}
              >
                {amountChanged > 0 ? "+" : ""}${Math.abs(amountChanged).toFixed(2)}
              </div>
              <div className="text-white text-base mt-6 space-y-2">
                <p>
                  Swipe <span className="font-bold text-blue-400">RIGHT</span>{" "}
                  to play next round
                </p>
                <p>
                  Swipe <span className="font-bold text-yellow-400">LEFT</span>{" "}
                  for Account/Settings
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Round indicator */}
      <div className="text-center pb-6 text-gray-400 text-sm">
        Round {currentRoundIndex + 1} of {rounds.length}
      </div>
    </SwipeSurface>
  );
}
