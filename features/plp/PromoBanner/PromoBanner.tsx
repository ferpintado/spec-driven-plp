import type { PromoBannerProps } from "./PromoBanner.types";

export function PromoBanner({
  title = "Season sale",
  message = "Save on selected styles this week.",
}: PromoBannerProps) {
  return (
    <aside className="rounded-lg bg-zinc-900 px-6 py-8 text-white dark:bg-zinc-100 dark:text-zinc-900">
      <p className="text-sm uppercase tracking-wide">Promotion</p>
      <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm">{message}</p>
    </aside>
  );
}
