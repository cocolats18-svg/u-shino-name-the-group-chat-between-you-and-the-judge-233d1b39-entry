import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Final group chat name: self-referential, honest, and it lands on the
// first read — the whole chat is me begging a robot for a laugh.
const name = "Me, the Judge, and 140 Characters of Desperation";

writeFileSync(join(outDir, "entry.txt"), name, "utf8");
