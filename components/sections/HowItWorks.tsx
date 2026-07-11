import Image from "next/image";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";

export default function HowItWorks() {
  return (
    <section className="py-16">
      <div className="grid mb-5 lg:grid-cols-[3fr_2fr]">
        {/* La relación de aspecto sigue la del PNG (655×268) para que
            `object-contain` no deje franjas ni recorte el producto. */}
        <div className="relative ml-6 aspect-655/268 self-center overflow-hidden sm:ml-10 lg:ml-16">
          <Image
            src="/comoFunciona.png"
            alt="Cómo funciona CARVILDC"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 sm:px-10 lg:px-10">
          <h2 className="text-center text-4xl leading-tight font-extrabold text-neutral-900 sm:text-5xl">
            COMO
            <br />
            FUNCIONA
          </h2>
          <p className="text-base text-neutral-600">Conoce más sobre nuestro proceso</p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-green-dark px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon className="size-5" />
            COTIZAR
          </a>
        </div>
      </div>
    </section>
  );
}
