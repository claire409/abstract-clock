// ============================================================================
//  SIMPLE FLOWER CLOCK
//
//  HOUR    Count the open petals. Petal slots sit at the 12 clock positions,
//          and one petal opens per hour, clockwise from 1 o'clock.
//          At 12 the flower starts over with no petals.
//  MINUTE  The next petal grows inside its outline over the hour.
//          The three small dots inside the outline mark :15, :30 and :45.
//  SECOND  The dot moves once around the flower every minute.
// ============================================================================

const CX = 400, CY = 300;   // centre of the flower
const BASE = 46;            // petals start this far from the centre
const PETAL_L = 150;        // petal length
const PETAL_W = 56;         // petal width
const TRACK_R = 240;        // radius of the seconds dot's path

const BG = '#f6f1e9', PETAL = '#9370cc', DARK = '#3a3a3a';
const LINE = '#ddd3c6', NEXT = '#b5a696';

let lastMinute;

// setup() is called once at page-load
function setup() {
  const canvas = createCanvas(800, 600);
  if (document.getElementById('clock')) canvas.parent('clock');
  lastMinute = minute();
}

// draw() is called 60 times per second
function draw() {
  const hr = hour();
  const mn = minute();
  const sc = second();

  if (mn !== lastMinute) {          // print once, each time the minute changes
    console.log(mn);
    lastMinute = mn;
  }

  const open = hr % 12;                              // HOUR   → open petals, 0–11
  const growth = map(mn + sc / 60, 0, 60, 0, 1);     // MINUTE → size of the next petal
  const secAngle = map(sc, 0, 60, 0, TWO_PI);        // SECOND → angle of the dot
  const next = open + 1;                             // the petal that is growing

  background(BG);

  // the seconds track
  noFill();
  stroke(LINE);
  strokeWeight(1.5);
  circle(CX, CY, TRACK_R * 2);

  // outlines for the petals still to come; the next one is darker
  for (let k = next; k <= 12; k++) {
    stroke(k === next ? NEXT : LINE);
    strokeWeight(k === next ? 2 : 1.5);
    petal(k, 1);
  }

  // :15, :30, :45 dots inside the next outline
  noStroke();
  fill(NEXT);
  for (let q = 1; q <= 3; q++) {
    push();
    toSlot(next);
    circle(BASE + PETAL_L * q / 4, 0, 5);
    pop();
  }

  // open petals, then the growing one
  fill(PETAL);
  for (let k = 1; k <= open; k++) petal(k, 1);
  petal(next, growth);

  // centre
  fill(DARK);
  circle(CX, CY, 100);

  // seconds dot, starting at the top
  const a = secAngle - HALF_PI;
  circle(CX + TRACK_R * cos(a), CY + TRACK_R * sin(a), 14);
}

// move and turn the drawing so it points at k o'clock
function toSlot(k) {
  translate(CX, CY);
  rotate(map(k, 0, 12, 0, TWO_PI) - HALF_PI);
}

// one petal at k o'clock; size 1 is full, smaller sizes grow out from the base
function petal(k, size) {
  push();
  toSlot(k);
  translate(BASE, 0);
  scale(size);
  ellipse(PETAL_L / 2, 0, PETAL_L, PETAL_W);
  pop();
}
