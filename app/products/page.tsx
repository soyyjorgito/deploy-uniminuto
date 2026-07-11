import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Productos — CARVILDC",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Container className="py-16">
        <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
      </Container>
    </main>
  );
}
