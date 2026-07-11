"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import MobileMenu from "@/components/layout/MobileMenu";
import { isNavItemActive, navItems, type NavItem } from "@/lib/site-config";

function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const hasChildren = (item.children?.length ?? 0) > 0;

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={`flex cursor-pointer items-center gap-1 transition-colors hover:text-brand-green ${
          active ? "text-brand-green" : "text-neutral-900"
        }`}
      >
        {item.label}
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 min-w-52 rounded-md border border-neutral-200 bg-white py-2 shadow-lg">
          {hasChildren ? (
            item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-green"
              >
                {child.label}
              </Link>
            ))
          ) : (
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-green"
            >
              VER TODOS
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  // El menú móvil se cierra desde `onClose`, que cada link invoca al navegar.
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="bg-white">
      <Container className="flex h-20 items-center justify-between mt-5 mb-5">
        <Link href="/" className="shrink-0">
          <Image
            src="/ecommerce-logo.svg"
            alt="CARVILDC"
            width={131}
            height={86}
            priority
            unoptimized
          />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 text-sm font-bold tracking-wide md:flex"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item.href, pathname);

            if (item.children) {
              return <DesktopDropdown key={item.href} item={item} active={active} />;
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors hover:text-brand-green ${
                  active ? "text-brand-green" : "text-neutral-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="cursor-pointer text-neutral-900 md:hidden"
        >
          {mobileOpen ? (
            <X className="size-7" aria-hidden="true" />
          ) : (
            <Menu className="size-7" aria-hidden="true" />
          )}
        </button>
      </Container>

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </div>
  );
}
