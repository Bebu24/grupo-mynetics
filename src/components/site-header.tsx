"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const link = "rounded-lg px-3 py-2 transition-colors hover:bg-mist hover:text-blue";

export function SiteHeader() {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 8,
    () => false,
  );

  return (
    <header className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? "shadow-header" : ""}`}>
      <div className="mx-auto flex h-20 max-w-[1760px] items-center justify-between gap-4 px-5 md:h-24 md:px-10 lg:px-16">
        <a href="#inicio" className="shrink-0">
          <Image src="/logo/logo.svg" alt={site.name} width={450} height={121} loading="eager" className="h-11 w-auto md:h-16" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 text-[15px] font-medium text-ink md:gap-2 md:text-base">
          <a href="#fibra-optica" className={`hidden md:block ${link}`}>
            Fibra Óptica
          </a>
          <a href="#servicios" className={link}>
            Servicios
          </a>
          <a href="#nosotros" className={`hidden sm:block ${link}`}>
            Nosotros
          </a>
          <a href="#contacto" className={link}>
            Contacto
          </a>
          <a
            href="#contacto"
            className="ml-2 hidden rounded-xl bg-blue px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-deep lg:inline-block"
          >
            Solicitar Asesoría
          </a>
        </nav>
      </div>
    </header>
  );
}
