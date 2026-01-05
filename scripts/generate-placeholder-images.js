const fs = require('fs');
const path = require('path');

const roundsDir = path.join(__dirname, '..', 'public', 'rounds');

// Ensure directory exists
if (!fs.existsSync(roundsDir)) {
  fs.mkdirSync(roundsDir, { recursive: true });
}

// Generate SVG chart images
function generateChartSVG(roundId, isBefore, direction) {
  const width = 800;
  const height = 600;
  const padding = 60;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  // Generate random-looking price points
  const points = [];
  let currentPrice = 100 + Math.random() * 50;
  const numPoints = 50;

  for (let i = 0; i < numPoints; i++) {
    const x = padding + (i / (numPoints - 1)) * chartWidth;
    const volatility = 5;
    currentPrice += (Math.random() - 0.5) * volatility;
    currentPrice = Math.max(50, Math.min(150, currentPrice));
    const y = padding + chartHeight - ((currentPrice - 50) / 100) * chartHeight;
    points.push({ x, y });
  }

  // If this is "after", add a few more points in the specified direction
  if (!isBefore) {
    const lastPoint = points[points.length - 1];
    const additionalPoints = 5;

    for (let i = 1; i <= additionalPoints; i++) {
      const x = lastPoint.x + (i / additionalPoints) * (chartWidth * 0.15);
      let y;

      if (direction === 'UP') {
        y = lastPoint.y - (i / additionalPoints) * (chartHeight * 0.15);
      } else {
        y = lastPoint.y + (i / additionalPoints) * (chartHeight * 0.15);
      }

      points.push({ x, y });
    }
  }

  // Create path string
  const pathData = points.map((p, i) =>
    `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
  ).join(' ');

  const markerX = isBefore ? points[points.length - 1].x : points[numPoints - 1].x;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="${width}" height="${height}" fill="#1a1a2e"/>

  <!-- Grid lines -->
  ${[0, 1, 2, 3, 4].map(i => {
    const y = padding + (i / 4) * chartHeight;
    return `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#2a2a3e" stroke-width="1"/>`;
  }).join('\n  ')}

  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => {
    const x = padding + (i / 10) * chartWidth;
    return `<line x1="${x}" y1="${padding}" x2="${x}" y2="${height - padding}" stroke="#2a2a3e" stroke-width="1"/>`;
  }).join('\n  ')}

  <!-- Chart line -->
  <path d="${pathData}" fill="none" stroke="#00ff88" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Decision point marker (vertical line) -->
  ${isBefore ? `<line x1="${markerX}" y1="${padding}" x2="${markerX}" y2="${height - padding}" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="5,5"/>` : ''}

  <!-- Axes -->
  <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#ffffff" stroke-width="2"/>
  <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#ffffff" stroke-width="2"/>

  <!-- Labels -->
  <text x="${width / 2}" y="${height - 20}" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="14">Time</text>
  <text x="20" y="${height / 2}" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="14" transform="rotate(-90, 20, ${height / 2})">Price</text>

  <!-- Title -->
  <text x="${width / 2}" y="30" fill="#ffffff" text-anchor="middle" font-family="Arial" font-size="18" font-weight="bold">
    Round ${roundId} - ${isBefore ? 'Prediction Point' : 'Result'}
  </text>

  ${isBefore ? `<text x="${width / 2}" y="55" fill="#ff6b6b" text-anchor="middle" font-family="Arial" font-size="14">
    Make your prediction here!
  </text>` : ''}
</svg>`;
}

// Define rounds with directions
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

// Generate all images
roundsData.forEach(round => {
  const beforeSVG = generateChartSVG(round.id, true, round.direction);
  const afterSVG = generateChartSVG(round.id, false, round.direction);

  fs.writeFileSync(
    path.join(roundsDir, `round${round.id}_before.png`),
    beforeSVG
  );

  fs.writeFileSync(
    path.join(roundsDir, `round${round.id}_after.png`),
    afterSVG
  );
});

console.log('✓ Generated placeholder chart images for all rounds');
