"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import { isNavItemActive, navItems } from "@/lib/site-config";

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      className="border-t border-neutral-200 bg-white pb-4 md:hidden"
    >
      <Container>
        <nav
          aria-label="Navegación principal móvil"
          className="flex flex-col text-sm font-bold tracking-wide"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item.href, pathname);
            const linkClass = `py-3 transition-colors hover:text-brand-green ${
              active ? "text-brand-green" : "text-neutral-900"
            }`;

            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              );
            }

            const expanded = openAccordion === item.href;

            return (
              <div key={item.href} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenAccordion(expanded ? null : item.href)}
                  className={`flex cursor-pointer items-center justify-between ${linkClass}`}
                >
                  {item.label}
                  <ChevronDown
                    className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div className="flex flex-col pl-4 font-medium">
                    {item.children.length > 0 ? (
                      item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className="py-2 text-neutral-700 transition-colors hover:text-brand-green"
                        >
                          {child.label}
                        </Link>
                      ))
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="py-2 text-neutral-700 transition-colors hover:text-brand-green"
                      >
                        VER TODOS
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </Container>
    </div>
  );
}
