// Cut the ink plate once, in units of shadow radii. A fixed seed keeps the
// grain attached to the drawing, even across a replay or orientation change.
export function randomSource() {
  let seed = 1591;
  return () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
}

export function engrave(width: number) {
  const paper = typeof document === 'undefined' ? new OffscreenCanvas(width, width / 2) : document.createElement('canvas');
  paper.width = width;
  paper.height = width / 2;
  const c = paper.getContext('2d')!;
  const r = randomSource();
  const tau = 2 * Math.PI;
  const ink = '#fff1d2';
  const black = '#050504';
  const scale = width / 11;
  c.translate(width / 2, width / 4);
  c.scale(scale, scale);
  c.fillStyle = ink;
  c.lineCap = 'round';

  function dot(x: number, y: number, size: number, alpha: number) {
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(x, y, size, 0, tau);
    c.fill();
  }

  // Dry-point corona, with broken circular hatching and flecks of ink.
  for (let i = 0; i < 26000; i++) {
    const a = r() * tau;
    const d = 1 + r() ** 2 * 1.6;
    dot(Math.cos(a) * d, Math.sin(a) * d, .0018 + r() * .004, r() * (2.6 - d) * .53);
  }
  c.strokeStyle = ink;
  for (let i = 0; i < 950; i++) {
    const a = r() * tau;
    const d = 1 + r() ** 2 * 1.22;
    c.globalAlpha = (.12 + .68 * r()) * Math.exp((1 - d) * 3);
    c.lineWidth = .0015 + r() * .005;
    c.beginPath();
    c.arc(0, 0, d, a, a + .01 + r() * .42);
    c.stroke();
  }
  c.globalAlpha = 1;
  c.fillStyle = black;
  c.beginPath();
  c.arc(0, 0, 1, 0, tau);
  c.fill();
  c.lineWidth = .013;
  c.stroke();
  c.fillStyle = ink;

  // A family of orbits: rear light climbs over the shadow, its fainter
  // second image curls below, and the foreground cuts across both.
  type Orbit = (x: number, depth: number) => number;
  const back: Orbit = (x, t) => {
    const d = 1.036 + .45 * t;
    const arc = d * d - .94 * x * x;
    // Smoothly continue the circular image into the disk's two wings.
    return -Math.sqrt(.5 * (arc + Math.sqrt(arc * arc + .56))) - t * .12 - .008 * x;
  };
  const under: Orbit = (x, t) => -back(x, t * .46) * .99;
  const front: Orbit = (x, t) =>
    (.12 + t * .32) / Math.sqrt(1 + x * x * .78) + t * .16 - .016 * x;

  function ribbon(orbit: Orbit, strength: number, strands: number) {
    // Long burin strokes, then short tapered slivers between them.
    for (let i = 0; i < strands; i++) {
      const t = (i % 81) / 80;
      const phase = r() * tau;
      const start = i < 81 ? -5.5 : r() * 10 - 5.5;
      const length = i < 81 ? 11 : .08 + r() ** 2 * 2.6;
      const weight = (.003 + .013 * r() ** 2) * (i < 81 ? .72 : 1);
      const light = (.12 + .88 * (1 - t) ** 2) * (.5 + .5 * r());
      c.globalAlpha = Math.min(1, light * strength);
      c.strokeStyle = i > 81 && r() < .18 ? black : ink;
      c.lineWidth = weight;
      c.beginPath();
      for (let x = start; x < start + length; x += .032) {
        const ripple = Math.sin(x * 3 + t * 13) * .012 + Math.sin(7 * x + phase) * .005;
        c.lineTo(x, orbit(x, t) + ripple + .003 * Math.sin(x * 17 + phase));
      }
      c.stroke();
    }
    // Banks of slanted hatch marks track the local tangent of the orbit.
    for (let j = 0; j < 48; j++) {
      const start = r() * 7 - 3.5;
      const depth = r() * .84 + .14;
      c.strokeStyle = j % 3 === 0 ? black : ink;
      for (let k = 0; k < 24; k++) {
        const x = start + k * .016;
        c.globalAlpha = r() * .48 * Math.sin(k * Math.PI / 24);
        c.lineWidth = .004;
        c.beginPath();
        c.moveTo(x, orbit(x, depth));
        c.lineTo(x + .034, orbit(x + .034, depth + .14));
        c.stroke();
      }
    }
    for (let i = 0; i < strands * 24; i++) {
      const x = (r() - .5) * 10;
      const t = r() ** 2;
      const y = orbit(x, t) + (r() - .5) * r() ** 3 * .66;
      if (y < .06 && x * x + y * y < .99) continue;
      dot(x, y, .0018 + r() ** 2 * .0048, Math.min(1, strength * r() * .9));
    }
  }
  ribbon(under, .49, 430);
  ribbon(back, 1.22, 850);
  ribbon(front, 1.52, 1150);
  return paper;
}
