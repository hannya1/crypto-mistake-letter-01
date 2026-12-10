// Replaying the click over cold toast makes the sting concrete; one lesson separates a new decision from wanting a loss back.
// Shared experience brings warmth, and the closing releases the pressure to recover, giving the letter a clear turn and ending.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const LETTER = `Hey,
I know you keep replaying that click, as if you could reach back through the screen and stop your hand. My first crypto loss had me doing that over cold toast the next morning. It hurt to lose the money; it hurt more to think I'd been a fool.

What I wish I'd learned sooner: wanting the money back isn't a reason to make the next trade. That feeling can make any promise sound convincing. For today, instead of trading, write down what you would tell a friend who made that same click.

I can't make the missing money small. But you can be sore about this and still trust yourself to learn. You're still the same friend to me.

You don't owe today a comeback.`;

function validate(letter: string): void {
  if (letter.trim().length === 0) throw new Error("Letter must not be only whitespace.");
  if (letter !== letter.trim()) throw new Error("Letter must not start or end with whitespace.");
  if (/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/u.test(letter)) {
    throw new Error("Letter must not contain control characters other than newline.");
  }
  const count = Array.from(letter).length;
  if (count > 700) throw new Error("Letter must be at most 700 characters.");
  if (count < 1) throw new Error("Letter must contain at least one character.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LETTER);
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), LETTER, "utf8");
console.log(`${Array.from(LETTER).length} characters`);
console.log(LETTER);
