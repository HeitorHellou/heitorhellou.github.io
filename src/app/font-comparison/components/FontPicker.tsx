"use client";

import { useState } from "react";
import type { FontOption } from "../fonts";

type FontPickerProps = {
  options: FontOption[];
  html: string;
};

export function FontPicker({ options, html }: FontPickerProps) {
  const [selected, setSelected] = useState(options[0]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.label}
            onClick={() => setSelected(option)}
            className={`rounded border px-3 py-1 text-sm ${
              option.label === selected.label
                ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                : "border-zinc-300 hover:border-zinc-500 dark:border-zinc-700 dark:hover:border-zinc-400"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Reading in: {selected.label}
      </p>
      <div
        className={`${selected.className} prose prose-zinc prose-lg dark:prose-invert`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
