import { CategoryTag } from "@/components/category-tag";
import { FiberNetwork } from "@/components/fiber-network";
import { categoryName, type Service } from "@/content/services";

export function FiberSection({ service }: { service: Service }) {
  const titleId = `${service.slug}-titulo`;
  const items = service.groups.flatMap((group) => group.items);
  return (
    <section id={service.slug} aria-labelledby={titleId} className="on-dark bg-navy text-white">
      <div className="mx-auto grid max-w-[1760px] items-center gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-5">
          <CategoryTag dark>{categoryName(service.category)}</CategoryTag>
          <h2 id={titleId} className="mt-5 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
            {service.name}
          </h2>
          {service.intro && <p className="mt-5 text-lg leading-relaxed text-white/70">{service.intro}</p>}
          <ul className="mt-8 grid gap-3">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-[17px] leading-snug text-white/90">
                <span aria-hidden="true" className="mt-[0.35em] size-2.5 shrink-0 rounded-full border-2 border-sky" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[32px] bg-white/[0.04] p-4 ring-1 ring-white/10 sm:p-8">
            <FiberNetwork className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
