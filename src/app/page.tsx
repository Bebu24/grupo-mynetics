import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { StatsBand } from "@/components/stats-band";
import { About } from "@/components/about";
import { ServicesOverview } from "@/components/services-overview";
import { ServiceSection } from "@/components/service-section";
import { FiberSection } from "@/components/fiber-section";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { services } from "@/content/services";

const standard = services.filter((service) => service.variant !== "fiber");

function toneOf(slug: string) {
  return standard.findIndex((service) => service.slug === slug) % 2 === 0 ? "white" : "mist";
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <StatsBand />
        <About />
        <ServicesOverview />
        {services.map((service) =>
          service.variant === "fiber" ? (
            <FiberSection key={service.slug} service={service} />
          ) : (
            <ServiceSection key={service.slug} service={service} tone={toneOf(service.slug)} />
          ),
        )}
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
