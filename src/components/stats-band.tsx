import { CountUp } from "@/components/count-up";
import { stats } from "@/content/site";

export function StatsBand() {
  return (
    <section aria-label="Experiencia" className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1760px] grid-cols-2 gap-y-10 px-5 py-14 md:px-10 md:py-16 lg:grid-cols-4 lg:px-16">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`pr-6 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-10" : ""}`}>
            <p className="font-display text-5xl font-semibold tracking-[-0.03em] md:text-6xl">
              <CountUp value={stat.value} prefix={stat.prefix} />
            </p>
            <p className="mt-3 max-w-[24ch] text-[15px] leading-snug text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
