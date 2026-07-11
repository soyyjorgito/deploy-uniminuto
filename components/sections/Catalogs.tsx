import Link from "next/link";
import CatalogCard from "@/components/ui/CatalogCard";
import Container from "@/components/ui/Container";
import { catalogGroups } from "@/lib/catalogs";

export default function Catalogs() {
  return (
    <section>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-wide text-neutral-900 sm:text-3xl">
            CATÁLOGOS
          </h2>
          <Link
            href="/catalog"
            className="inline-flex shrink-0 items-center rounded-full bg-brand-green-dark px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            VER TODO
          </Link>
        </div>

        {catalogGroups.map((group) => (
          <div key={group.title} className="mt-10">
            <h3 className="text-lg font-bold tracking-wide text-neutral-900">{group.title}</h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <CatalogCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
