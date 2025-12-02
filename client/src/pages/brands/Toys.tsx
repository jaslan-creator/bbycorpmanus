import BrandTemplate from "../BrandTemplate";

export default function Toys() {
  const brandData = {
    name: "BBY Toys",
    logo: "/images/logo_bby_toys.png",
    metaTitle: "BBY Toys | Juguetes educativos y creativos al por mayor",
    metaDesc: "Juguetes educativos, creativos y de aprendizaje al por mayor para distribuidores y cadenas retail. Fabricación directa desde Asia.",
    h1: "Juguetes educativos al por mayor para tiendas y distribuidores",
    h2: [
      "Proveedor de juguetes para retail",
      "Juguetes educativos y creativos",
      "Cumplimiento normativo & calidad"
    ],
    copy: `BBY Toys se dedica a inspirar el aprendizaje a través del juego. Somos proveedores mayoristas de juguetes educativos, creativos y didácticos, diseñados para estimular el desarrollo cognitivo y motriz de los niños. Atendemos a jugueterías, tiendas departamentales, cadenas de farmacias y distribuidores especializados en el mercado infantil de Latinoamérica.

Nuestra selección se aleja del juguete bélico o de licencia costosa para enfocarse en categorías de valor permanente: bloques de construcción, rompecabezas, juegos de mesa, kits de arte y manualidades, juguetes de rol (cocinitas, herramientas), instrumentos musicales básicos y juguetes de madera. Buscamos productos que los padres valoren por su aporte educativo y que los niños amen por su diversión.

La seguridad es nuestra prioridad absoluta. Trabajamos exclusivamente con fábricas certificadas que cumplen con las normativas internacionales de seguridad (EN71, ASTM). Supervisamos los materiales, pinturas y acabados para garantizar productos seguros y libres de tóxicos.

BBY Toys ofrece a los retailers la oportunidad de construir una categoría de juguetes rentable y diferenciada durante todo el año, no solo en Navidad. Con opciones de empaque atractivo y bilingüe (español/inglés), nuestros productos están listos para destacar en el estante y rotar eficientemente.`
  };

  return <BrandTemplate brand={brandData} />;
}
