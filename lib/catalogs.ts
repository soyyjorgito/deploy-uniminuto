export type CatalogSpec = {
  label: string;
  value: string;
};

export type CatalogItem = {
  /** Título principal impreso en la portada, p. ej. "TUBERÍA". */
  title: string;
  /** Segunda línea de la portada, p. ej. "CONTRA INCENDIO". */
  subtitle?: string;
  /** Portada del catálogo. */
  imageSrc: string;
  /** Texto del botón: casi siempre "DESCARGAR CATÁLOGO". */
  downloadLabel: string;
  /** TODO: apuntar a los PDF reales de cada catálogo cuando el equipo los entregue; por ahora todos usan un PDF de prueba. */
  downloadHref: string;
  specs: readonly CatalogSpec[];
};

export type CatalogGroup = {
  title: string;
  items: readonly CatalogItem[];
};

/**
 * Etiquetas de la ficha que se revela al hacer hover sobre la tarjeta.
 * Los valores llegan vacíos: el equipo de producto aún no entrega los datos.
 * La tarjeta renderiza lo que reciba, así que agregar, quitar o reordenar
 * campos aquí basta para cambiar la ficha — no hay que tocar el componente.
 */
const specLabels = [
  "Tipo de producto",
  "Material de fabricación",
  "Compatibilidad",
  "Capacidad de presión",
  "Rango de medidas",
  "Colores disponibles",
  "Certificaciones",
  "Seguridad",
  "Aplicaciones principales",
] as const;

// TODO: reemplazar por los datos reales de cada catálogo.
const emptySpecs = (): CatalogSpec[] => specLabels.map((label) => ({ label, value: "" }));

export const catalogGroups: readonly CatalogGroup[] = [
  {
    title: "TUBERÍAS",
    items: [
      {
        title: "VÁLVULAS",
        subtitle: "PE-PVC",
        imageSrc: "/valvulasPePvc.png",
        downloadLabel: "DESCARGAR CATÁLOGO",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
      {
        title: "TUBERÍA",
        subtitle: "CONTRA INCENDIO",
        imageSrc: "/tuberiaContraIncendio.png",
        downloadLabel: "DESCARGAR FICHA TÉCNICA",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
      {
        title: "T-PLAST",
        subtitle: "(TRANSITION)",
        imageSrc: "/t-plast.png",
        downloadLabel: "DESCARGAR CATÁLOGO",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
    ],
  },
  {
    title: "PLÁSTICOS",
    items: [
      {
        title: "PLAST",
        imageSrc: "/plast.png",
        downloadLabel: "DESCARGAR CATÁLOGO",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
      {
        title: "PREMIUM PLAST",
        imageSrc: "/premiumPlast.png",
        downloadLabel: "DESCARGAR CATÁLOGO",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
      {
        title: "PLAST UNIVERSAL",
        imageSrc: "/plastUniversal.png",
        downloadLabel: "DESCARGAR CATÁLOGO",
        downloadHref: "/documento-prueba.pdf",
        specs: emptySpecs(),
      },
    ],
  },
];
