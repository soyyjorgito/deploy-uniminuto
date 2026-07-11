import Image from "next/image";
import Container from "@/components/ui/Container";
import XIcon from "@/components/icons/XIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import FacebookIcon from "@/components/icons/FacebookIcon";
import { footerColumns, footerTagline, siteConfig, socialLinks } from "@/lib/site-config";

const socialIcons = {
  "X (Twitter)": XIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
} as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Image
            src="/ecommerce-logo-white.svg"
            alt="CARVILDC"
            width={131}
            height={86}
            unoptimized
          />
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-bold tracking-wide text-white">
              {column.href ? (
                <a
                  href={column.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-75"
                >
                  {column.title}
                </a>
              ) : (
                column.title
              )}
            </h3>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-slate-300">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-start-4">
          <p className="text-sm text-slate-300">{footerTagline}</p>

          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcons[label];
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-8 items-center justify-center rounded-full bg-white text-brand-navy transition-opacity hover:opacity-75"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex justify-center py-6 text-sm text-slate-300">
          <p>
            {siteConfig.name} © {year}, Todos los derechos reservados.
          </p>
        </Container>
      </div>
    </footer>
  );
}
