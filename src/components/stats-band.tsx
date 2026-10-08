import { CountUp } from "@/components/count-up";
import { stats } from "@/content/site";

export function StatsBand() {
  return (
    <section aria-label="Experiencia" className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1760px] grid-cols-2 gap-y-10 px-5 py-14 md:px-10 md:py-16 lg:grid-cols-4 lg:px-16">
        {stats.map((stat, i) => (
          <div key={stat.label.join(" ")} className={`px-1 text-center ${i > 0 ? "lg:border-l lg:border-white/10" : ""}`}>
            <p className="font-display text-5xl font-semibold tracking-[-0.03em] md:text-6xl">
              <CountUp value={stat.value} prefix={stat.prefix} />
            </p>
            <p className="mt-3 text-[13px] leading-snug text-white/70 min-[400px]:text-[14px] sm:text-[15px]">
              <span className="whitespace-nowrap">{stat.label[0]}</span>
              <br />
              <span className="whitespace-nowrap">{stat.label[1]}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
