import fs from 'node:fs';

const entry = "The 'Urban Experience' package was a fraudulent waste of credits, consisting entirely of beige rectangles and aggressively manicured grass. I was promised a sentient civilization, but I spent 4.2 solar-cycles arguing with a self-checkout machine that insisted there was an item in the bagging area.";

try {
  fs.writeFileSync('/output/entry.txt', entry, 'utf8');
} catch (e) {
  // Fail silently as per harness instructions regarding local /output
}
