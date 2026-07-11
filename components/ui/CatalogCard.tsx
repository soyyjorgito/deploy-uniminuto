import { Download } from "lucide-react";
import Image from "next/image";
import type { CatalogItem } from "@/lib/catalogs";

function DownloadButton({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      download
      className="flex items-stretch overflow-hidden rounded-full border border-brand-green-dark text-brand-green-dark transition-opacity hover:opacity-80"
    >
      <span className="flex-1 px-5 py-3 text-center text-sm font-medium tracking-wide">
        {label}
      </span>
      <span className="flex items-center bg-brand-green-dark px-5 text-white">
        <Download className="size-5" aria-hidden="true" />
      </span>
    </a>
  );
}

export default function CatalogCard({
  title,
  subtitle,
  imageSrc,
  downloadLabel,
  downloadHref,
  specs,
}: CatalogItem) {
  const fullName = subtitle ? `${title} ${subtitle}` : title;

  return (
    <article className="group relative flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-[0_2px_16px_rgba(0,0,0,0.08)]">
      {/* Portada: el PNG solo trae el producto recortado, así que la barra
          azul, la verde, el título y el logo se componen aquí. */}
      <div className="group/portada relative aspect-3/4 overflow-hidden rounded-lg border border-neutral-200 bg-linear-to-br from-white to-neutral-200 shadow-[0_4px_14px_rgba(0,0,0,0.18)] perspective-[1600px]">
        <div className="absolute inset-x-0 top-0 h-2.5 bg-brand-navy" />
        {/* La franja verde se corta donde arranca el doblez (mismo 40%), en
            diagonal para acompañar el borde del doblez en vez de cortarlo. */}
        <div className="absolute right-[40%] bottom-0 left-0 h-2.5 bg-brand-green [clip-path:polygon(0_0,100%_0,calc(100%_-_10px)_100%,0_100%)]" />

        {/* Doblez de página: cubre la esquina inferior derecha. La sombra usa
            drop-shadow (no box-shadow) para que siga la silueta del PNG y no
            su caja rectangular. */}
        <Image
          src="/doblesPagina.png"
          alt=""
          width={156}
          height={164}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 w-[42%] [filter:drop-shadow(-1px_3px_4px_rgba(0,0,0,0.30))]"
        />

        <div className="flex h-full flex-col px-4 pt-8 pb-6">
          <div className="text-center leading-tight text-neutral-900">
            <p className="text-2xl font-extrabold tracking-tight">{title}</p>
            {subtitle ? <p className="text-xl font-medium">{subtitle}</p> : null}
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              src={imageSrc}
              alt={fullName}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-contain"
            />
          </div>

          <div className="relative z-10 flex justify-end">
            <Image
              src="/ecommerce-logo.svg"
              alt=""
              width={64}
              height={42}
              unoptimized
              className="h-auto w-16"
            />
          </div>
        </div>

        {/* Ficha técnica: se revela como una hoja que se pasa desde el doblez
            (esquina inferior derecha) al hacer hover o al enfocar el botón de
            descarga con el teclado. Ambas señales se limitan a dispositivos con
            hover: en táctil, tocar «descargar» enfoca el enlace y la ficha
            taparía la portada justo sobre el elemento recién tocado. */}
        <div className="invisible absolute inset-0 z-20 flex origin-bottom-right flex-col rounded-lg bg-white p-4 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backface-hidden transform-[rotate3d(1,-1,0,115deg)] transition-[transform,opacity,visibility] duration-500 ease-out group-hover/portada:visible group-hover/portada:opacity-100 group-hover/portada:transform-[rotate3d(1,-1,0,0deg)] [@media(hover:hover)]:group-focus-within:visible [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-focus-within:transform-[rotate3d(1,-1,0,0deg)]">
          <h4 className="text-center text-sm font-bold tracking-wide text-brand-green-dark uppercase">
            {fullName}
          </h4>

          <dl className="mt-4 flex-1 space-y-2 overflow-y-auto text-sm text-neutral-700">
            {specs.map(({ label, value }) => (
              <div key={label}>
                <dt className="inline font-bold text-neutral-900">{label}:</dt>{" "}
                <dd className="inline">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="text-center text-sm font-bold tracking-wide text-neutral-900 uppercase">
        {fullName}
      </p>

      <DownloadButton label={downloadLabel} href={downloadHref} />
    </article>
  );
}
