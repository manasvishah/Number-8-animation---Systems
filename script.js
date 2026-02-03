"use strict";

const segments = [
  "seg0",
  "seg1",
  "seg2",
  "seg3",
  "seg4",
  "seg5",
  "seg6"
].map(id => document.getElementById(id));

const display = document.getElementById("display");

const frequency = 400;
let counter = 0;

// Generate all 128 combinations (0000000 → 1111111)
const sequence = Array.from({ length: 128 }, (_, i) =>
  i.toString(2).padStart(7, "0")
);

function clearSegments() {
  segments.forEach(seg => seg.classList.remove("active"));
}

function step() {
  clearSegments();

  const bits = sequence[counter];
  display.textContent = bits;

  // Map each bit to its corresponding segment
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === "1") {
      segments[i].classList.add("active");
    }
  }

  counter = (counter + 1) % sequence.length;
  setTimeout(step, frequency);
}

step();
