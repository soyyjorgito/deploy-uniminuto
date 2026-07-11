type LocationMapProps = {
  address: string;
  className?: string;
};

export default function LocationMap({ address, className = "" }: LocationMapProps) {
  return (
    <div className={`overflow-hidden rounded-xl ${className}`}>
      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
        title={`Ubicación: ${address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="size-full border-0"
      />
    </div>
  );
}
