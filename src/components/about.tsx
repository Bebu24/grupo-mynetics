import { SignalWaves } from "@/components/signal-waves";
import { intro, pillars, vision, mission, values } from "@/content/about";

export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="bg-white">
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="nosotros-titulo" className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
              ¿Quiénes somos?
            </h2>
            <p className="mt-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">{intro}</p>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-3xl bg-mist p-6 md:p-8">
                <h3 className="flex items-center gap-3 font-display text-xl font-semibold tracking-[-0.01em]">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-signal ring-4 ring-signal/15" />
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="on-blue relative isolate mt-16 overflow-hidden rounded-[32px] bg-blue p-8 text-white md:mt-20 md:p-12 lg:p-16">
          <SignalWaves className="pointer-events-none absolute -bottom-80 -right-64 -z-10 w-[50rem] max-w-none text-white/15" />
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            <div>
              <h3 className="font-display text-2xl font-semibold">Visión</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{vision}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">Misión</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{mission}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">Valores</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {values.map((value) => (
                  <li key={value} className="rounded-full bg-white/12 px-4 py-2 text-[15px] font-medium">
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
