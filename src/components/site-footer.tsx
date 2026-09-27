import Image from "next/image";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-navy text-white/70">
      <div className="mx-auto flex max-w-[1760px] flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <Image src="/logo/logo.svg" alt={site.name} width={450} height={121} className="h-14 w-auto self-start md:self-auto" />
        <nav aria-label="Pie de página" className="flex gap-6 text-[15px] font-medium text-white">
          <a href="#nosotros" className="transition-colors hover:text-sky">
            Nosotros
          </a>
          <a href="#servicios" className="transition-colors hover:text-sky">
            Servicios
          </a>
          <a href="#contacto" className="transition-colors hover:text-sky">
            Contacto
          </a>
        </nav>
        <p className="text-[14px]">{site.legalName}</p>
      </div>
    </footer>
  );
}
