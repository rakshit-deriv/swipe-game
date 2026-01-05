const fs = require('fs');
const path = require('path');

const roundsDir = path.join(__dirname, '..', 'public', 'rounds');

if (!fs.existsSync(roundsDir)) {
  fs.mkdirSync(roundsDir, { recursive: true });
}

const roundsData = [
  { id: 1, direction: 'UP' },
  { id: 2, direction: 'DOWN' },
  { id: 3, direction: 'UP' },
  { id: 4, direction: 'UP' },
  { id: 5, direction: 'DOWN' },
  { id: 6, direction: 'UP' },
  { id: 7, direction: 'DOWN' },
  { id: 8, direction: 'UP' },
  { id: 9, direction: 'DOWN' },
  { id: 10, direction: 'UP' },
];

function generateRandomPath(numPoints, endY) {
  let points = [];
  let y = 400;

  for (let i = 0; i < numPoints; i++) {
    const x = 60 + (i / (numPoints - 1)) * 540;
    y += (Math.random() - 0.5) * 40;
    y = Math.max(100, Math.min(500, y));
    points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }

  return points.join(' ');
}

function generateBeforeSVG(roundId) {
  const path = generateRandomPath(10, null);

  return `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#1a1a2e"/>
  <line x1="60" y1="120" x2="740" y2="120" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="255" x2="740" y2="255" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="390" x2="740" y2="390" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="525" x2="740" y2="525" stroke="#2a2a3e" stroke-width="1"/>
  ${[0,1,2,3,4,5,6,7,8,9,10].map(i => {
    const x = 60 + (i / 10) * 680;
    return `<line x1="${x}" y1="60" x2="${x}" y2="540" stroke="#2a2a3e" stroke-width="1"/>`;
  }).join('\n  ')}
  <path d="${path}" fill="none" stroke="#00ff88" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="600" y1="60" x2="600" y2="540" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="5,5"/>
  <line x1="60" y1="60" x2="60" y2="540" stroke="#ffffff" stroke-width="2"/>
  <line x1="60" y1="540" x2="740" y2="540" stroke="#ffffff" stroke-width="2"/>
  <text x="400" y="580" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="14">Time</text>
  <text x="400" y="30" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="18" font-weight="bold">Round ${roundId} - Make Your Prediction</text>
  <text x="400" y="55" fill="#ff6b6b" text-anchor="middle" font-family="Arial" font-size="14">What happens next?</text>
</svg>`;
}

function generateAfterSVG(roundId, direction) {
  const basePath = generateRandomPath(10, null);
  const lastMatch = basePath.match(/L ([\d.]+) ([\d.]+)$/);
  const lastX = parseFloat(lastMatch[1]);
  const lastY = parseFloat(lastMatch[2]);

  const extension = direction === 'UP'
    ? ` L ${lastX + 60} ${lastY - 80} L ${lastX + 120} ${lastY - 140}`
    : ` L ${lastX + 60} ${lastY + 80} L ${lastX + 120} ${lastY + 140}`;

  const fullPath = basePath + extension;
  const color = direction === 'UP' ? '#00ff88' : '#ff4444';

  return `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#1a1a2e"/>
  <line x1="60" y1="120" x2="740" y2="120" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="255" x2="740" y2="255" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="390" x2="740" y2="390" stroke="#2a2a3e" stroke-width="1"/>
  <line x1="60" y1="525" x2="740" y2="525" stroke="#2a2a3e" stroke-width="1"/>
  ${[0,1,2,3,4,5,6,7,8,9,10].map(i => {
    const x = 60 + (i / 10) * 680;
    return `<line x1="${x}" y1="60" x2="${x}" y2="540" stroke="#2a2a3e" stroke-width="1"/>`;
  }).join('\n  ')}
  <path d="${fullPath}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="60" y1="60" x2="60" y2="540" stroke="#ffffff" stroke-width="2"/>
  <line x1="60" y1="540" x2="740" y2="540" stroke="#ffffff" stroke-width="2"/>
  <text x="400" y="580" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="14">Time</text>
  <text x="400" y="30" fill="${color}" text-anchor="middle" font-family="Arial" font-size="18" font-weight="bold">Round ${roundId} - Market Went ${direction}!</text>
</svg>`;
}

// Generate all SVG files
roundsData.forEach(round => {
  const beforeSVG = generateBeforeSVG(round.id);
  const afterSVG = generateAfterSVG(round.id, round.direction);

  fs.writeFileSync(
    path.join(roundsDir, `round${round.id}_before.svg`),
    beforeSVG
  );

  fs.writeFileSync(
    path.join(roundsDir, `round${round.id}_after.svg`),
    afterSVG
  );

  console.log(`✓ Generated round ${round.id} (${round.direction})`);
});

console.log('\n✓ All placeholder chart images generated!');
