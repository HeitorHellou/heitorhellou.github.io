import type { Metadata } from "next";
import { renderMarkdown } from "@/lib/markdown";
import { FontPicker } from "./components/FontPicker";
import { fontOptions } from "./fonts";

export const metadata: Metadata = {
  title: "Font comparison",
  robots: { index: false },
};

const sampleEssay = `
## On reading machines and the shapes of words

When we read fluently we do not read letters. The eye lands two or three
times per line, takes in a handful of words as whole shapes, and jumps on.
Anything that makes those shapes more distinct makes reading faster and less
tiring; anything that makes them uniform does the opposite. This is the core
of the case against monospace for long-form text, and it is a fair case —
but it is an argument about defaults, not about limits.

A monospace page can be tuned. Give the line some air, hold it to a
comfortable measure, and choose a face that was drawn for sentences rather
than source code, and the texture changes completely. The question stops
being whether the font is fixed-width and starts being whether the
typesetting respects the reader.

There is also something the terminal aesthetic gets right that polished
sites often lose: honesty about structure. A page set in monospace does not
pretend to be paper. It admits it is a program's output, and for writing
about software that admission feels less like a costume and more like a
uniform.

### What to look for while you read this

- Do the words feel like shapes, or like rows of characters?
- After three paragraphs, are your eyes drifting back to re-find lines?
- Does **bold** stand out without shouting, and does _italic_ survive at all?
- Does \`inline code\` still read as code when everything is monospace?

\`\`\`ts
export function measure(line: string): number {
  return line.length;
}
\`\`\`

> A good rule: the font may be from the terminal, but the typesetting is
> from the library.

Read this whole page once in each font before deciding. First impressions
reward novelty; the winner is the one you forget you are reading.
`;

export default async function FontComparisonPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight">Font comparison</h1>
      <FontPicker
        options={fontOptions}
        html={await renderMarkdown(sampleEssay)}
      />
    </div>
  );
}
