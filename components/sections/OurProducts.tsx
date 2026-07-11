import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const products = [
  { label: "Tubería contra incendio", src: "/tuberia.png" },
  { label: "Válvulas", src: "/valvula.png" },
  { label: "Racores", src: "/plast.png" },
] as const;

export default function OurProducts() {
  return (
    <section className="bg-white py-16">
      <Container className="grid gap-8 lg:grid-cols-4 lg:items-center">
        <div className="flex flex-col items-start gap-4 lg:col-span-1">
          <h2 className="text-4xl leading-tight font-extrabold">
            <span className="text-brand-blue">NUESTROS</span>
            <br />
            <span className="text-neutral-900">PRODUCTOS</span>
          </h2>
          <p className="text-sm text-neutral-600">
            Soluciones avanzadas para agua y contra incendio.
          </p>
          <Link
            href="/products"
            className="mt-2 inline-flex items-center rounded-full bg-brand-green-dark px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            VER TODOS
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 lg:col-span-3">
          {products.map(({ label, src }) => (
            <div
              key={label}
              className="group relative aspect-square overflow-hidden bg-neutral-100"
            >
              <Image
                src={src}
                alt={label}
                fill
                sizes="(min-width: 1024px) 25vw, 33vw"
                className="object-cover"
              />
              {/* En pantallas táctiles no hay hover: la etiqueta va siempre
                  visible sobre un degradado al pie, para no tapar el producto.
                  Donde sí hay hover se conserva el velo completo al pasar el cursor. */}
              <div className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-black/85 via-black/30 to-transparent px-2 pb-2 text-center transition-all duration-300 [@media(hover:hover)]:items-center [@media(hover:hover)]:bg-none [@media(hover:hover)]:bg-black/0 [@media(hover:hover)]:pb-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:bg-black/80 [@media(hover:hover)]:group-hover:opacity-100">
                <span className="text-[11px] leading-tight font-bold tracking-wide text-white uppercase sm:text-sm">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
