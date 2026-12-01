// Standup alibi: one line for a missed meeting.
// The alibi is the Wi-Fi password itself — it rotated overnight, and the
// new one is written on the whiteboard in the very meeting the speaker
// missed. The password is the excuse, the meeting is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The Wi-Fi password rotated overnight, and the new one is on the whiteboard in the meeting I missed.";

// Gate: the sealed scorer only judges /output/entry.txt of 1-180 chars.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line length ${LINE.length} outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
