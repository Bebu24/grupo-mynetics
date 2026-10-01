import type { LeadStyles } from "@/components/lead-drawer";

export const leadStyles: LeadStyles = {
  panel: "bg-white text-ink",
  header: "bg-blue text-white",
  title: "font-display text-2xl font-semibold tracking-[-0.02em]",
  subtitle: "mt-2 text-[15px] text-white/80",
  close: "grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25",
  label: "text-[15px] font-medium text-ink",
  field:
    "w-full rounded-xl bg-mist px-4 py-3.5 text-[17px] text-ink outline-none ring-1 ring-inset ring-line transition-shadow focus:ring-2 focus:ring-blue",
  group: "rounded-xl bg-mist text-ink ring-1 ring-inset ring-line transition-shadow focus-within:ring-2 focus-within:ring-blue",
  prefix: "text-[17px] text-ink-soft",
  button:
    "w-full rounded-xl bg-blue px-7 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-blue-deep disabled:cursor-wait disabled:opacity-60",
  status: "text-[15px] text-ink-soft",
};
