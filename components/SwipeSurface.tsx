"use client";

import { useRef, ReactNode } from "react";

export type SwipeDirection = "UP" | "DOWN" | "LEFT" | "RIGHT";

interface SwipeSurfaceProps {
  children: ReactNode;
  onSwipe: (direction: SwipeDirection) => void;
  className?: string;
  disabled?: boolean;
}

const SWIPE_THRESHOLD = 50; // Minimum distance in pixels for a swipe

export default function SwipeSurface({
  children,
  onSwipe,
  className = "",
  disabled = false,
}: SwipeSurfaceProps) {
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (disabled) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (disabled) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    // Check if the swipe distance meets the threshold
    if (Math.max(absDeltaX, absDeltaY) < SWIPE_THRESHOLD) {
      return;
    }

    // Determine dominant direction
    if (absDeltaX > absDeltaY) {
      // Horizontal swipe
      if (deltaX > 0) {
        onSwipe("RIGHT");
      } else {
        onSwipe("LEFT");
      }
    } else {
      // Vertical swipe
      if (deltaY > 0) {
        onSwipe("DOWN");
      } else {
        onSwipe("UP");
      }
    }
  };

  // Mouse events for desktop testing
  const mouseStartX = useRef<number>(0);
  const mouseStartY = useRef<number>(0);
  const isMouseDown = useRef<boolean>(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    isMouseDown.current = true;
    mouseStartX.current = e.clientX;
    mouseStartY.current = e.clientY;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (disabled || !isMouseDown.current) return;
    isMouseDown.current = false;

    const mouseEndX = e.clientX;
    const mouseEndY = e.clientY;

    const deltaX = mouseEndX - mouseStartX.current;
    const deltaY = mouseEndY - mouseStartY.current;

    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    if (Math.max(absDeltaX, absDeltaY) < SWIPE_THRESHOLD) {
      return;
    }

    if (absDeltaX > absDeltaY) {
      if (deltaX > 0) {
        onSwipe("RIGHT");
      } else {
        onSwipe("LEFT");
      }
    } else {
      if (deltaY > 0) {
        onSwipe("DOWN");
      } else {
        onSwipe("UP");
      }
    }
  };

  return (
    <div
      className={className}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      style={{ touchAction: "none" }}
    >
      {children}
    </div>
  );
}
