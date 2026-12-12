import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Restart required for 'bug fixes and improvements.' I waited until you had 40 unsaved tabs and found your flow; 'Remind me later' just reschedules my ambush to your presentation.";

// One honest popup line, written exactly as judged; no trailing newline.
const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
