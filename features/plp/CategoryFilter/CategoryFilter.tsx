"use client";

import type { ChangeEvent } from "react";
import type { CategoryFilterProps } from "./CategoryFilter.types";

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  function handleCategoryChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextValue = event.target.value;
    onChange(nextValue === "" ? null : nextValue);
  }

  return (
    <label className="flex max-w-xs flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
      Category
      <select
        className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        value={value ?? ""}
        onChange={handleCategoryChange}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
