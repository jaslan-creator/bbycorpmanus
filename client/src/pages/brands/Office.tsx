import BrandTemplate from "../BrandTemplate";

export default function Office() {
  const brandData = {
    name: "BBY Office",
    logo: "/images/logo_bby_office.png",
    metaTitle: "BBY Office | Suministros de oficina al por mayor para empresas",
    metaDesc: "Artículos de oficina y escritorio al por mayor. Proveedor para distribuidores e instituciones. Fabricación directa con control de calidad.",
    h1: "Suministros de oficina al por mayor para empresas y distribuidores",
    h2: [
      "Proveedor institucional para oficina",
      "Artículos de escritorio para mayoristas",
      "Soluciones corporativas B2B LATAM"
    ],
    copy: `BBY Office es la solución integral para el abastecimiento de suministros de oficina y papelería corporativa. Nos especializamos en atender a distribuidores mayoristas, proveedores de canales institucionales (B2B) y grandes cadenas de suministros que requieren productos confiables, duraderos y con una excelente relación costo-beneficio.

Entendemos que la eficiencia en la oficina comienza con las herramientas correctas. Por eso, nuestro portafolio abarca desde lo esencial —bolígrafos, marcadores, correctores, notas adhesivas, clips y grapadoras— hasta soluciones de archivo, organización de escritorio y accesorios tecnológicos básicos. Cada producto es fabricado bajo estándares internacionales para asegurar su desempeño en el entorno laboral diario.

Nuestra ventaja competitiva radica en la conexión directa con los fabricantes en Asia y nuestra capacidad logística desde Panamá. Esto nos permite ofrecer precios de fábrica para grandes volúmenes y, al mismo tiempo, mantener un stock estratégico para reposiciones rápidas en la región.

Para los distribuidores que licitan contratos gubernamentales o corporativos, BBY Office ofrece la consistencia y la documentación técnica necesaria para ganar. Además, nuestra división OEM está lista para personalizar productos con tu marca corporativa, permitiéndote construir fidelidad y presencia en las oficinas de tus clientes.`
  };

  return <BrandTemplate brand={brandData} />;
}
