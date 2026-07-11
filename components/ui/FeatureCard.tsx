import Image from "next/image";

export type FeatureCardProps = {
  imageSrc: string;
  title: string;
  description: string;
  priority?: boolean;
};

export default function FeatureCard({
  imageSrc,
  title,
  description,
  priority = false,
}: FeatureCardProps) {
  return (
    <article className="flex flex-col items-center gap-6 rounded-2xl bg-white p-6 text-center shadow-[0_2px_16px_rgba(0,0,0,0.08)] sm:p-8">
      <Image
        src={imageSrc}
        alt=""
        aria-hidden="true"
        width={250}
        height={250}
        priority={priority}
        className="size-32 object-contain sm:size-40 lg:size-50"
      />

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-bold tracking-wide text-neutral-900 uppercase">{title}</h3>
        <p className="text-sm text-neutral-600">{description}</p>
      </div>
    </article>
  );
}
