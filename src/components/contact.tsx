import { ContactForm } from "@/components/contact-form";
import { SignalWaves } from "@/components/signal-waves";
import { site, mailto } from "@/content/site";

const formStyles = {
  label: "text-[15px] font-medium text-white/85",
  field:
    "w-full rounded-xl bg-white px-4 py-3.5 text-[17px] text-ink outline-none ring-1 ring-inset ring-white/40 transition-shadow focus:ring-2 focus:ring-navy",
  button:
    "rounded-xl bg-navy px-7 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-60",
  status: "text-[15px] text-white/90",
};

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-white">
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="on-blue relative isolate overflow-hidden rounded-[36px] bg-blue px-6 py-16 text-white md:px-14 md:py-20 lg:px-16">
          <SignalWaves className="pointer-events-none absolute -right-72 -top-72 -z-10 w-[60rem] max-w-none text-white/15" />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 id="contacto-titulo" className="font-display text-5xl font-semibold tracking-[-0.03em] md:text-7xl">
                Contacto
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-white/80 md:text-xl">
                Escríbenos para solicitar información sobre cualquiera de nuestros servicios.
              </p>
              <p className="mt-10 text-[15px] text-white/70">También puedes escribir a</p>
              <a
                href={mailto}
                className="mt-2 inline-block break-all font-display text-2xl font-semibold underline decoration-white/35 decoration-2 underline-offset-8 transition-colors hover:decoration-white md:text-3xl"
              >
                {site.email}
              </a>
            </div>
            <div className="lg:col-span-7">
              <ContactForm styles={formStyles} email={site.email} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
