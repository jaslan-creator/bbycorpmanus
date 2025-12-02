import BrandTemplate from "../BrandTemplate";

export default function School() {
  const brandData = {
    name: "BBY School",
    logo: "/images/logo_bby_school.png",
    metaTitle: "BBY School | Proveedor mayorista de artículos escolares y papelería",
    metaDesc: "Artículos escolares al por mayor con precios competitivos y fabricación directa desde Asia. Catálogo para distribuidores, librerías y cadenas retail.",
    h1: "Artículos escolares y papelería al por mayor para distribuidores en LATAM",
    h2: [
      "Proveedor escolar con fabricación directa",
      "Papelería mayorista para librerías y cadenas",
      "Soluciones back-to-school para mayoristas"
    ],
    copy: `BBY School es la marca especializada de BBY Corp dedicada al abastecimiento de artículos escolares y papelería para distribuidores mayoristas en toda Latinoamérica. Nuestro objetivo es ofrecer productos escolares con calidad confiable, precios competitivos y una operación ágil que permita a nuestros aliados abastecerse sin complicaciones, tanto por contenedor directo desde Asia como a través de nuestro hub logístico en Panamá.

Trabajamos con fábricas auditadas, control de calidad en origen y un modelo de consolidación por puerto que permite reducir costos y asegurar la estabilidad del inventario. Esto nos convierte en un socio ideal para librerías, papelerías, cadenas retail, supermercados y distribuidores que buscan surtido escolar completo y buena rotación durante la temporada alta.

El catálogo de BBY School incluye cuadernos, blocks, lápices, bolígrafos, marcadores, estuches, reglas, kits escolares y artículos esenciales para back-to-school. Nuestros MOQ accesibles y nuestra capacidad de private label (OEM/ODM) ofrecen además la oportunidad de crear marcas escolares propias adaptadas a las necesidades de cada país.

Con BBY School puedes abastecer tu negocio con precios directos de fábrica, sin intermediarios y con una estructura optimizada para el canal mayorista latinoamericano. Ya sea que necesites un contenedor por campaña, reposición continua o el desarrollo de tu propia marca escolar, BBY School tiene la capacidad y los procesos para acompañarte.`
  };

  return <BrandTemplate brand={brandData} />;
}
