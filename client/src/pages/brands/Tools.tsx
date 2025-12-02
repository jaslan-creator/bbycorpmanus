import BrandTemplate from "../BrandTemplate";

export default function Tools() {
  const brandData = {
    name: "BBY Tools",
    logo: "/images/logo_bby_tools.png",
    metaTitle: "BBY Tools | Herramientas ligeras y DIY al por mayor",
    metaDesc: "Herramientas, DIY y ferretería ligera al por mayor con fabricación directa desde Asia. Ideal para ferreterías y distribuidores.",
    h1: "Herramientas livianas y DIY al por mayor para ferreterías",
    h2: [
      "Proveedor de ferretería ligera para distribuidores",
      "DIY y herramientas económicas para retail",
      "Fabricación directa y consolidación por puerto"
    ],
    copy: `BBY Tools equipa a ferreterías, home centers y distribuidores mayoristas con una línea completa de herramientas manuales y accesorios de ferretería ligera. Nos enfocamos en el segmento de "Do It Yourself" (Bricolaje) y uso semiprofesional, ofreciendo productos que equilibran durabilidad, ergonomía y precio competitivo.

Nuestro catálogo incluye herramientas esenciales como destornilladores, alicates, llaves ajustables, martillos, cintas métricas, niveles, cutters y sets de herramientas multipropósito. También abarcamos consumibles de alta rotación como cintas adhesivas técnicas, abrasivos, brocas y elementos de fijación básica.

Fabricamos en plantas especializadas en Asia que cumplen con normativas de dureza y resistencia, asegurando que cada herramienta BBY Tools responda bien al trabajo para el que fue diseñada. Nuestro modelo de negocio elimina los sobrecostos de las marcas tradicionales, permitiendo a nuestros clientes obtener márgenes superiores sin sacrificar la calidad percibida por el usuario final.

Ya sea para armar un lineal de ferretería en un supermercado o para abastecer una red de ferreterías locales, BBY Tools ofrece soluciones de empaque (blíster, hang tag, caja exhibidora) listas para el punto de venta. También desarrollamos líneas privadas para cadenas que buscan potenciar su propia marca de herramientas.`
  };

  return <BrandTemplate brand={brandData} />;
}
