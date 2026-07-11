import Container from "@/components/ui/Container";
import FeatureCard from "@/components/ui/FeatureCard";

const features = [
  {
    imageSrc: "/iconCorona.png",
    title: "CALIDAD PREMIUM",
    description:
      "Productos fabricados con plástico de alta calidad, adecuados para la construcción de sistemas de abastecimiento de agua y riego.",
  },
  {
    imageSrc: "/iconFuego.png",
    title: "ENVÍOS EFICIENTES",
    description:
      "Productos fabricados con plástico de alta calidad, adecuados para la construcción de sistemas de abastecimiento de agua y riego.",
  },
  {
    imageSrc: "/iconLike.png",
    title: "ATENCIÓN PERSONALIZADA",
    description:
      "Productos fabricados con plástico de alta calidad, adecuados para la construcción de sistemas de abastecimiento de agua y riego.",
  },
] as const;

export default function WhyChooseUs() {
  return (
    <section id="por-que-elegirnos" className="py-16">
      <Container className="flex flex-col items-center gap-10">
        <h2 className="text-center text-3xl font-extrabold tracking-wide text-neutral-900 sm:text-4xl">
          POR QUE ELEGIRNOS?
        </h2>

        {/* Tres columnas solo desde `md`: a 640px las tarjetas quedan tan
            angostas que la descripción se parte en ocho líneas. */}
        <div className="grid w-full gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} priority={index === 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
