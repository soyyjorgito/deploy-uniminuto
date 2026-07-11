import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-blue lg:flex lg:min-h-screen lg:items-center">
      <video
        className="absolute inset-0 size-full origin-top-left scale-[1.15] object-cover"
        src="/Background-loop-hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

      <Container className="relative py-20 lg:py-28">
        <div className="flex flex-col items-start gap-5 lg:-mr-40">
          <p className="text-xl font-bold tracking-wide text-white sm:text-3xl lg:text-4xl">
            SOLUCIONES AVANZADAS
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
            PARA AGUA Y
            <br />
            CONTRA INCENDIO
          </h1>
          <p className="max-w-2xl text-sm text-white/90 sm:text-base lg:text-lg">
            Ofrecemos toda la gama de racores y adaptadores para aplicaciones de alta presión,
            especialmente diseñado para igualar el rendimiento de nuestras válvulas y tubos
          </p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/70 bg-brand-green-dark px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon className="size-5" />
            COTIZAR AHORA POR WHATSAPP
          </a>
        </div>
      </Container>
    </section>
  );
}
