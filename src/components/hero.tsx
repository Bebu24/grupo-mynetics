import Image from "next/image";
import type { CSSProperties } from "react";
import seccionMonopolo from "@/assets/fotos/seccion-monopolo.webp";
import monopoloAntenas from "@/assets/fotos/monopolo-antenas.webp";
import { SignalWaves } from "@/components/signal-waves";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative isolate overflow-hidden bg-white">
      <SignalWaves className="pointer-events-none absolute -right-72 -top-48 -z-10 w-[58rem] max-w-none text-blue/15 md:-right-40 lg:-right-24" />
      <div className="mx-auto grid max-w-[1760px] grid-cols-1 items-center gap-14 px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-16">
        <div className="lg:col-span-7">
          <h1
            id="inicio-titulo"
            className="rise font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[3rem] lg:text-[3.6rem]"
            style={delay(0.05)}
          >
            Instalación y Mantenimiento de Torres de Telecomunicaciones y Sitios Celulares
          </h1>
          <p className="rise mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-soft md:text-xl" style={delay(0.15)}>
            Fibra óptica, telecomunicaciones, electromecánica y obra civil con cobertura geográfica nacional.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={delay(0.25)}>
            <a
              href="#contacto"
              className="rounded-xl bg-blue px-6 py-4 text-[17px] font-semibold text-white shadow-lift transition-colors hover:bg-blue-deep"
            >
              Solicitar Asesoría
            </a>
            <a
              href="#servicios"
              className="rounded-xl border border-line bg-white px-6 py-4 text-[17px] font-semibold text-ink transition-colors hover:border-blue hover:text-blue"
            >
              Ver Servicios
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
          <div className="unveil relative ml-auto aspect-[3/4] w-[76%] overflow-hidden rounded-full shadow-lift" style={delay(0.1)}>
            <Image
              src={seccionMonopolo}
              alt="Grúa izando una sección de monopolo"
              fill
              sizes="(min-width: 1024px) 28vw, 70vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
          <div
            className="unveil absolute bottom-4 left-0 aspect-square w-[42%] overflow-hidden rounded-full border-[6px] border-white shadow-lift"
            style={delay(0.3)}
          >
            <Image src={monopoloAntenas} alt="Monopolo con antenas instaladas" fill sizes="20vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
