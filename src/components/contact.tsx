import { SignalWaves } from "@/components/signal-waves";
import { site, mailto } from "@/content/site";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-white">
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="on-blue relative isolate overflow-hidden rounded-[36px] bg-blue px-6 py-16 text-white md:px-14 md:py-24 lg:px-20">
          <SignalWaves className="pointer-events-none absolute -right-72 -top-72 -z-10 w-[60rem] max-w-none text-white/15" />
          <h2 id="contacto-titulo" className="font-display text-5xl font-semibold tracking-[-0.03em] md:text-7xl">
            Contacto
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80 md:text-xl">
            Escríbenos para solicitar información sobre cualquiera de nuestros servicios.
          </p>
          <a
            href={mailto}
            className="mt-10 inline-block break-all font-display text-3xl font-semibold underline decoration-white/35 decoration-2 underline-offset-[10px] transition-colors hover:decoration-white sm:text-5xl"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
