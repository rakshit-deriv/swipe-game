# Swipe Game

A mobile-first prediction game built with Next.js, TypeScript, and Tailwind CSS. Players predict market movements by swiping, earning or losing money based on their accuracy.

## Features

- **Gesture-Based Gameplay**: Swipe up/down to predict, left/right to navigate
- **Real-time Balance Tracking**: Watch your balance grow or shrink with each prediction
- **Persistent Settings**: Configure stake amounts and save preferences
- **Mobile-Optimized**: Designed for touch devices with responsive layouts
- **10 Pre-loaded Rounds**: Complete dataset with chart visualizations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

For best experience, open on a mobile device or use your browser's device emulation (F12 → Toggle Device Toolbar in Chrome).

## How to Play

### Gameplay Screen (/)

1. **View the Chart**: A trading chart is displayed showing historical price movement
2. **Make Your Prediction**:
   - Swipe **UP** if you think the market will go up
   - Swipe **DOWN** if you think the market will go down
3. **See the Result**: The chart extends to reveal what actually happened
4. **Check Your Winnings**:
   - **WIN**: Earn $5.00 (default)
   - **LOSE**: Lose $5.10 (default)
5. **Continue Playing**:
   - Swipe **RIGHT** to play the next round
   - Swipe **LEFT** to view Account/Settings

### Account/Settings Screen (/account)

- View your current balance
- Adjust stake win amount (how much you earn on wins)
- Adjust stake loss amount (how much you lose on losses)
- Reset your balance back to $100
- Swipe **RIGHT** to return to gameplay

## Gesture Controls

| State | Gesture | Action |
|-------|---------|--------|
| Before Bet | Swipe UP | Predict market goes up |
| Before Bet | Swipe DOWN | Predict market goes down |
| After Result | Swipe RIGHT | Next round |
| After Result | Swipe LEFT | Open Account/Settings |
| Account Page | Swipe RIGHT | Return to game |

**Desktop Testing**: You can also click and drag to simulate swipes on desktop browsers.

## Adding Your Own Chart Images

### Method 1: Replace SVG Files

1. Navigate to `/public/rounds/`
2. Replace the existing SVG files with your own images:
   - `round1_before.svg` → `round1_before.png` (or .jpg, .svg)
   - `round1_after.svg` → `round1_after.png`
   - Continue for rounds 2-10
3. Update `/lib/rounds.ts` to reference your new file extensions if needed

### Method 2: Add New Rounds

1. Add your images to `/public/rounds/`:
   - `round11_before.png`
   - `round11_after.png`
2. Update `/lib/rounds.ts`:
```typescript
{
  id: 11,
  beforeImage: "/rounds/round11_before.png",
  afterImage: "/rounds/round11_after.png",
  outcomeDirection: "UP", // or "DOWN"
}
```

### Regenerate Placeholder SVGs

To regenerate the placeholder SVG charts:
```bash
node scripts/generate-svgs.js
```

## Project Structure

```
swipe-game/
├── app/
│   ├── page.tsx              # Main gameplay page
│   ├── account/
│   │   └── page.tsx          # Account/Settings page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   └── SwipeSurface.tsx      # Swipe detection component
├── lib/
│   ├── rounds.ts             # Round data definitions
│   └── storage.ts            # localStorage utilities
├── public/
│   └── rounds/               # Chart images (SVG)
├── scripts/
│   └── generate-svgs.js      # SVG generation script
└── README.md
```

## Configuration

### Default Settings

Located in `/lib/storage.ts`:
- `DEFAULT_BALANCE`: $100
- `DEFAULT_STAKE_WIN`: $5.00
- `DEFAULT_STAKE_LOSS`: $5.10

### Round Data

Located in `/lib/rounds.ts`:
- Define rounds with before/after images
- Set outcome direction ("UP" or "DOWN")
- Rounds loop infinitely during gameplay

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: localStorage (browser-based)
- **Gestures**: Custom touch/mouse event handlers

## Game Rules

1. Starting balance: $100
2. Each round requires a prediction (UP or DOWN)
3. Correct prediction: +$5.00 (configurable)
4. Wrong prediction: -$5.10 (configurable)
5. Game blocks new rounds if balance < loss amount
6. Balance and settings persist across browser sessions
7. Rounds cycle indefinitely

## Edge Cases Handled

- **Insufficient Balance**: Game prevents betting when balance is too low
- **Invalid Swipes**: Ignores swipes in wrong direction for current state
- **State Management**: Prevents double-betting on same round
- **Mobile Scrolling**: Disabled during gameplay to prevent conflicts
- **Browser Refresh**: Balance and settings restored from localStorage

## Mobile Testing

Tested and optimized for:
- iOS Safari
- Android Chrome
- Responsive design for various screen sizes

## Build for Production

```bash
npm run build
npm start
```

## License

This is a prototype project. Feel free to modify and extend as needed.

## Troubleshooting

**Swipes not working?**
- Ensure you're swiping with enough distance (50px minimum)
- Try using Chrome DevTools device emulation
- Check that JavaScript is enabled

**Balance not persisting?**
- Check that localStorage is enabled in your browser
- Private/Incognito mode may not persist data

**Images not loading?**
- Verify files exist in `/public/rounds/`
- Check file extensions match those in `/lib/rounds.ts`
- Run `node scripts/generate-svgs.js` to regenerate placeholders
