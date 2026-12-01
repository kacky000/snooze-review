import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A 1-star review of Planet Earth. Limit: under 160 characters.
const LIMIT = 159;
const text = "★☆☆☆☆ Stayed 34 years. The bed only became comfortable in the nine minutes after the alarm went off, every single day. Mornings: do not book.";

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters, outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
