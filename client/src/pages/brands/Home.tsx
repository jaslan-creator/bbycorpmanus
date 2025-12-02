import BrandTemplate from "../BrandTemplate";

export default function Home() {
  const brandData = {
    name: "BBY Home",
    logo: "/images/logo_bby_home.png",
    metaTitle: "BBY Home | Artículos de hogar y organización al por mayor",
    metaDesc: "Productos de cocina, organización y hogar al por mayor para supermercados y distribuidores. Fabricación directa desde Asia.",
    h1: "Artículos de hogar, cocina y organización al por mayor",
    h2: [
      "Proveedor mayorista para supermercados",
      "Línea de hogar con fabricación directa",
      "Organización y cocina para distribuidores"
    ],
    copy: `BBY Home transforma espacios con soluciones prácticas, estéticas y funcionales. Somos la división de BBY Corp especializada en el desarrollo y fabricación de artículos para el hogar, cocina y organización, dirigida exclusivamente a supermercados, tiendas departamentales, cadenas de retail y distribuidores mayoristas en Latinoamérica.

Nuestro catálogo se centra en las categorías de mayor volumen y rotación: organizadores de cocina, contenedores herméticos, utensilios de preparación, accesorios de baño, soluciones de almacenamiento para clóset y lavandería, y pequeños artículos de decoración funcional. Diseñamos productos que combinan utilidad diaria con un diseño moderno y atractivo para el consumidor final.

Al trabajar directamente con fábricas especializadas en plásticos, metales y textiles en Asia, garantizamos costos de producción optimizados y una calidad constante. Nuestro equipo de control de calidad inspecciona cada lote antes del embarque, asegurando que recibas mercancía lista para la venta, sin sorpresas ni mermas.

BBY Home es la respuesta para los retailers que buscan renovar sus lineales con productos de tendencia y precio accesible. Ofrecemos flexibilidad en los pedidos, consolidación de múltiples SKUs en un solo contenedor y la opción de desarrollar colecciones exclusivas bajo tu propia marca (OEM), dándote el control total sobre tu oferta de valor en la categoría de hogar.`
  };

  return <BrandTemplate brand={brandData} />;
}
