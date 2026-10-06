import { PhotoCarousel } from "@/components/photo-carousel";
import type { Service } from "@/content/services";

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
        <h2
          id={titleId}
          className="font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.25rem] lg:whitespace-nowrap lg:text-[clamp(1.75rem,2.55vw,2.75rem)]"
        >
          {service.name}
        </h2>
        {(service.intro || hasGroups) && (
          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-16">
            {service.intro && <p className="text-lg leading-relaxed text-ink-soft lg:col-span-5">{service.intro}</p>}
            {hasGroups && (
              <div className={`grid gap-10 xl:grid-cols-2 xl:gap-x-12 ${service.intro ? "lg:col-span-7" : "lg:col-span-12"}`}>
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
        )}
        <PhotoCarousel photos={service.photos} label={service.name} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
