import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { StatsBand } from "@/components/stats-band";
import { ServicesOverview } from "@/components/services-overview";
import { ServiceSection } from "@/components/service-section";
import { FiberSection } from "@/components/fiber-section";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { LeadDrawer } from "@/components/lead-drawer";
import { leadStyles } from "@/components/lead-theme";
import { site } from "@/content/site";
import { services } from "@/content/services";

const fiber = services.find((service) => service.variant === "fiber");
const standard = services.filter((service) => service.variant !== "fiber");

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <StatsBand />
        <ServicesOverview />
        {fiber && <FiberSection service={fiber} />}
        {standard.map((service, i) => (
          <ServiceSection key={service.slug} service={service} tone={i % 2 === 0 ? "white" : "mist"} />
        ))}
        <Contact />
      </main>
      <SiteFooter />
      <LeadDrawer styles={leadStyles} company={site.legalName} />
    </>
  );
}
