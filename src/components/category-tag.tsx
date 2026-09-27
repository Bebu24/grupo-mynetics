export function CategoryTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-medium ${
        dark ? "bg-white/10 text-white/85" : "bg-blue/10 text-blue"
      }`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
      {children}
    </p>
  );
}
