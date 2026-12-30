// Coordinates must use one scale and one coordinate system within each check.
function isEquallySpaced(coordinates, tolerance = 1e-7) {
  if (coordinates.length < 3 || !coordinates.every(Number.isFinite)) return false;
  const sorted = [...coordinates].sort((a, b) => a - b);
  const spacing = (sorted.at(-1) - sorted[0]) / (sorted.length - 1);
  return spacing > tolerance
    && sorted.every((value, i) => Math.abs(value - sorted[0] - i * spacing) <= tolerance);
}

function vectorStartsAt([x, y], [px, py], tolerance = 1e-7) {
  return Math.abs(x - px) <= tolerance && Math.abs(y - py) <= tolerance;
}

// The caller chooses three positions at equal simulated time intervals.
function displacementRatio([x1, y1], [x2, y2], [x3, y3]) {
  const before = Math.hypot(x2 - x1, y2 - y1);
  const after = Math.hypot(x3 - x2, y3 - y2);
  return before > 0 && Number.isFinite(before) && Number.isFinite(after) ? after / before : NaN;
}

module.exports = { isEquallySpaced, vectorStartsAt, displacementRatio };
