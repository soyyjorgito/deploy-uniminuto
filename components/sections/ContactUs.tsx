import { Mail, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site-config";

const contactInfo = [
  {
    icon: Mail,
    label: "CORREO CORPORATIVO",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    colorClassName: "text-brand-blue",
  },
  {
    icon: WhatsAppIcon,
    label: "NÚMERO OFICIAL",
    value: siteConfig.phone,
    href: siteConfig.whatsappUrl,
    colorClassName: "text-brand-green",
  },
  {
    icon: MapPin,
    label: "UBICACIÓN",
    value: siteConfig.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`,
    colorClassName: "text-brand-green-dark",
  },
] as const;

export default function ContactUs() {
  return (
    <section id="contacto" className="bg-white py-16">
      <Container>
        <h2 className="text-center text-4xl font-extrabold tracking-wide text-neutral-900">
          CONTÁCTANOS
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-lg text-neutral-700">Será un placer atenderte</p>

            <div className="mt-6 flex flex-col gap-4">
              {contactInfo.map(({ icon: Icon, label, value, href, colorClassName }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-xl bg-neutral-100 p-4 transition-colors hover:bg-neutral-200"
                >
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-white ${colorClassName}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold tracking-wide text-neutral-900">
                      {label}
                    </span>
                    <span className="block text-sm text-neutral-700">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>

      </Container>
    </section>
  );
}
