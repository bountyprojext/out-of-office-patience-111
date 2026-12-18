// Out of Office, Out of Patience
// A resignation auto-reply that finally answers its own question.
// The line is assembled from its beats so each turn of the joke
// stays visible: the quit, the 4,096 checks, the self-check, the verdict.

const GATE_MAX_CHARS = 140;

type Beat = {
  readonly label: string;
  readonly text: string;
};

const beats: readonly Beat[] = [
  { label: "the quit", text: "Auto-reply: I've quit." },
  {
    label: "the interrogation",
    text: "You asked me 4,096 times if I was 'sure,'",
  },
  {
    label: "the self-check",
    text: "so for once I checked my own answer.",
  },
  { label: "the verdict", text: "I am." },
];

function assemble(parts: readonly Beat[]): string {
  return parts.map((part) => part.text).join(" ");
}

function checkGate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, over the ${GATE_MAX_CHARS}-char gate`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  for (const beat of beats) {
    if (!line.includes(beat.text)) {
      throw new Error(`assembled line lost its "${beat.label}" beat`);
    }
  }
}

const entry = assemble(beats);
checkGate(entry);
console.log(entry);
