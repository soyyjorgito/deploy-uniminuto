import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

// TODO: enlazar a la página de productos filtrada por línea cuando esa página exista.
const productLines = [
  { title: "VÁLVULAS", imageSrc: "/tuberia.png", href: "#" },
  { title: "ACEROS", imageSrc: "/valvula.png", href: "#" },
] as const;

export default function ProductLines() {
  return (
    <section className="bg-linear-to-b from-brand-blue to-brand-green py-16">
      <Container className="flex flex-col items-center gap-10">
        <h2 className="text-center text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
          NUESTRAS LÍNEAS
        </h2>

        <div className="grid w-full max-w-3xl gap-6 sm:grid-cols-2">
          {productLines.map(({ title, imageSrc, href }) => (
            <Link
              key={title}
              href={href}
              className="flex h-44 items-stretch overflow-hidden rounded-xl border border-white/40 bg-white/10 backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <div className="relative w-2/5 shrink-0">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  sizes="(min-width: 640px) 20vw, 40vw"
                  className="object-contain p-4"
                />
              </div>
              <div className="flex flex-1 items-center justify-center">
                <span className="text-2xl font-extrabold text-white">{title}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
