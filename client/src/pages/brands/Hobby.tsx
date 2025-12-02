import BrandTemplate from "../BrandTemplate";

export default function Hobby() {
  const brandData = {
    name: "BBY Hobby",
    logo: "/images/logo_bby_hobby.png",
    metaTitle: "BBY Hobby | Mayorista de manualidades y artículos DIY para LATAM",
    metaDesc: "Materiales de manualidades al por mayor: foami, papeles, pintura, pinceles y kits DIY. Abastecimiento directo desde Asia para distribuidores.",
    h1: "Materiales de manualidades y DIY al por mayor para distribuidores",
    h2: [
      "Proveedor mayorista de foam, papeles y arte",
      "Kits creativos y manualidades para tiendas",
      "Abastecimiento directo para craft stores"
    ],
    copy: `BBY Hobby es tu socio estratégico para el abastecimiento de materiales de manualidades, arte y proyectos DIY (Do It Yourself). Entendemos que el mercado de la creatividad exige variedad, color y tendencia, por lo que desarrollamos un portafolio dinámico que cubre las necesidades de papelerías, tiendas de manualidades y cadenas de retail en toda Latinoamérica.

Nuestra oferta incluye desde materiales base como foami (goma eva), cartulinas especiales, papeles texturizados y fieltros, hasta herramientas de corte, pegamentos, pinceles, pinturas acrílicas y kits completos para proyectos escolares o profesionales. Todo fabricado bajo estrictos controles de calidad en Asia y disponible para consolidación o despacho rápido desde Panamá.

Nos enfocamos en ofrecer productos con alta rotación y márgenes atractivos para el distribuidor. Ya sea que busques abastecer tu negocio para la temporada escolar, navideña o para el mercado de hobbistas profesionales, BBY Hobby te conecta directamente con la fábrica, eliminando intermediarios innecesarios y garantizando precios competitivos.

Además, ofrecemos la posibilidad de desarrollar productos bajo tu propia marca (Private Label), permitiéndote diferenciarte en tu mercado local con empaques personalizados y especificaciones a medida. Con BBY Hobby, la creatividad es un negocio rentable y escalable.`
  };

  return <BrandTemplate brand={brandData} />;
}
