import { CategoryTag } from "@/components/category-tag";
import { PhotoCarousel } from "@/components/photo-carousel";
import { categoryName, type Service } from "@/content/services";

type ServiceSectionProps = {
  service: Service;
  tone: "white" | "mist";
};

export function ServiceSection({ service, tone }: ServiceSectionProps) {
  const titleId = `${service.slug}-titulo`;
  const hasGroups = service.groups.length > 0;
  const single = service.groups.length === 1;
  return (
    <section id={service.slug} aria-labelledby={titleId} className={tone === "mist" ? "bg-mist" : "bg-white"}>
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-24 lg:px-16">
        <div className={`grid gap-10 ${hasGroups ? "lg:grid-cols-12 lg:gap-16" : ""}`}>
          <div className={hasGroups ? "lg:col-span-5" : "max-w-3xl"}>
            <CategoryTag>{categoryName(service.category)}</CategoryTag>
            <h2 id={titleId} className="mt-5 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-5xl">
              {service.name}
            </h2>
            {service.intro && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{service.intro}</p>}
          </div>
          {hasGroups && (
            <div className="grid gap-10 lg:col-span-7 xl:grid-cols-2 xl:gap-x-12">
              {service.groups.map((group, i) => (
                <div key={group.title ?? i} className={single ? "xl:col-span-2" : ""}>
                  {group.title && <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-blue">{group.title}</h3>}
                  <ul className={`grid gap-x-10 gap-y-3 ${group.title ? "mt-4" : ""} ${single ? "sm:grid-cols-2" : ""}`}>
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[17px] leading-snug">
                        <span aria-hidden="true" className="mt-[0.35em] size-2.5 shrink-0 rounded-full border-2 border-blue" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
        <PhotoCarousel photos={service.photos} label={service.name} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
