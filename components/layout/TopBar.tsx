import { Mail, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export default function TopBar() {
  return (
    <div className="bg-brand-green-dark text-white">
      <Container className="flex h-10 items-center justify-center gap-6 text-xs md:justify-between">
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
            className="transition-opacity hover:opacity-75"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label={`Escríbenos a ${siteConfig.email}`}
            className="transition-opacity hover:opacity-75"
          >
            <Mail className="size-5" aria-hidden="true" />
          </a>
          <span className="ml-2">
            Horario de atención: <strong className="font-bold">{siteConfig.hours}</strong>
          </span>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <MapPin className="size-4" aria-hidden="true" />
          <span>
            Dirección: <strong className="font-bold">{siteConfig.address}</strong>
          </span>
        </div>
      </Container>
    </div>
  );
}
