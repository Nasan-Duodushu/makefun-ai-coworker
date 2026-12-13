// Working From Home — an entry for the AI Coworker One-Liner Sprint.
// The joke treats hallucination as the AI equivalent of calling in sick:
// no body to be ill, so the errors do the staying-home for him.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const punchline =
  "HR said my AI coworker gets no sick days, so now he just hallucinates from home.";

class EntryWriter {
  readonly text: string;
  constructor(text: string) {
    this.text = text;
  }

  async emit(directory: string): Promise<void> {
    if (this.text.length < 1 || this.text.length > 120) {
      throw new Error(`line is ${this.text.length} chars, gate is 1-120`);
    }
    await mkdir(directory, { recursive: true });
    const bytes = new TextEncoder().encode(this.text + "\n");
    await writeFile(join(directory, "entry.txt"), bytes);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await new EntryWriter(punchline).emit(outputDir);
console.log(`${punchline.length} chars written to ${outputDir}/entry.txt`);
