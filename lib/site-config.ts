export const siteConfig = {
  name: "CARVILDC",
  hours: "L-V 9:00 AM A 6:00 PM",
  address: "Doctor Durán #85 Colonia Doctores",
  email: "fj.gallardo@carvildc.com",
  phone: "5555783380",
  whatsappUrl: "https://wa.me/525555783380",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: readonly { label: string; href: string }[];
};

export const navItems: readonly NavItem[] = [
  { label: "INICIO", href: "/" },
  // TODO: agregar el resto de líneas de producto cuando el equipo las entregue.
  {
    label: "PRODUCTOS",
    href: "/products",
    children: [{ label: "CATÁLOGO", href: "/catalog" }],
  },
  { label: "POR QUÉ ELEGIRNOS", href: "/#por-que-elegirnos" },
  { label: "CONTACTO", href: "/#contacto" },
];

/** Los enlaces de ancla (`/#contacto`) nunca marcan estado activo. */
export function isNavItemActive(href: string, pathname: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Sin rutas propias todavía: se definen cuando el equipo de producto
// decida si estas páginas se construyen. Por ahora son solo texto.
export const footerColumns: readonly {
  title: string;
  href?: string;
  items: readonly string[];
}[] = [
  {
    title: "AYUDA",
    href: siteConfig.whatsappUrl,
    items: ["Términos y Condiciones", "Política de Privacidad"],
  },
];

export const footerTagline =
  "Explora nuestros catálogos con gran variedad de productos ¡Encuentra lo que buscas en un solo lugar!";

// La empresa por ahora solo tiene Facebook; X e Instagram quedan ocultos hasta que existan esos perfiles.
export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/19EWr6nuoN/?mibextid=wwXIfr",
  },
] as const;
