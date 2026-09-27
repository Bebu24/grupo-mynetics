import Image from "next/image";
import { categories } from "@/content/services";

export function ServicesOverview() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-mist">
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="servicios-titulo" className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
            Servicios
          </h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
            Estamos seguros de que podremos apoyarlos en los proyectos o contratos de infraestructura de sus sitios celulares.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <li key={category.id}>
              <a
                href={`#${category.target}`}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-line transition-shadow hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-line">
                  <Image
                    src={category.photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{category.name}</h3>
                  <p className="mt-2 flex-1 text-[16px] leading-relaxed text-ink-soft">{category.description}</p>
                  <span className="mt-5 text-[15px] font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition-colors group-hover:decoration-blue">
                    Ver servicio
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
