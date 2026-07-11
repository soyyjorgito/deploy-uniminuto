import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Catálogo — CARVILDC",
};

export default function CatalogPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Container className="py-16">
        <h1 className="text-3xl font-bold tracking-tight">Catálogo</h1>
      </Container>
    </main>
  );
}
