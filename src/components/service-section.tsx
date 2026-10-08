import { PhotoCarousel } from "@/components/photo-carousel";
import type { Service } from "@/content/services";

type ServiceSectionProps = {
  service: Service;
  tone: "white" | "mist";
};

// With several groups, they share one row on wide screens; titles and lists line up across columns (subgrid).
const GROUP_COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "sm:grid-cols-2 xl:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

export function ServiceSection({ service, tone }: ServiceSectionProps) {
  const titleId = `${service.slug}-titulo`;
  const count = service.groups.length;
  return (
    <section id={service.slug} aria-labelledby={titleId} className={tone === "mist" ? "bg-mist" : "bg-white"}>
      <div className="mx-auto max-w-[1760px] px-5 py-20 md:px-10 md:py-24 lg:px-16">
        <h2
          id={titleId}
          className="font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] md:whitespace-nowrap md:text-[clamp(1.5rem,3.3vw,2.5rem)]"
        >
          {service.name}
        </h2>
        {service.intro && <p className="mt-6 max-w-[95ch] text-lg leading-relaxed text-ink-soft">{service.intro}</p>}
        {count === 1 && (
          <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:mt-10">
            {service.groups[0].items.map((item) => (
              <Item key={item} text={item} />
            ))}
          </ul>
        )}
        {count > 1 && (
          <div className={`mt-8 grid gap-x-10 gap-y-4 lg:mt-10 ${GROUP_COLUMNS[Math.min(count, 4)]}`}>
            {service.groups.map((group, i) => (
              <div key={group.title ?? i} className="row-span-2 grid grid-rows-subgrid">
                {group.title && <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-blue">{group.title}</h3>}
                <ul className="grid content-start gap-y-3 pb-6 xl:pb-0">
                  {group.items.map((item) => (
                    <Item key={item} text={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <PhotoCarousel photos={service.photos} label={service.name} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}

function Item({ text }: { text: string }) {
  return (
    <li className="flex gap-3 text-[17px] leading-snug">
      <span aria-hidden="true" className="mt-[0.35em] size-2.5 shrink-0 rounded-full border-2 border-blue" />
      <span>{text}</span>
    </li>
  );
}
