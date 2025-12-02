import BrandTemplate from "../BrandTemplate";

export default function OEM() {
  const brandData = {
    name: "BBY OEM",
    logo: "/images/logo_bby_corp.png",
    metaTitle: "BBY OEM | Private Label y fabricación OEM para LATAM",
    metaDesc: "Desarrollo de marcas privadas, OEM/ODM, empaques y fabricación directa para mayoristas y cadenas en LATAM.",
    h1: "Private Label OEM/ODM para distribuidores y cadenas en LATAM",
    h2: [
      "Desarrollo de marca privada",
      "Fabricación directa desde Asia",
      "Control de calidad y logística integral"
    ],
    copy: `BBY OEM es la división de BBY Corp dedicada a convertir tu visión en realidad. Somos especialistas en Private Label (Marca Privada) y fabricación OEM/ODM, ofreciendo a distribuidores, cadenas de retail y emprendedores la infraestructura industrial necesaria para lanzar y escalar sus propias marcas sin la inversión de capital en maquinaria o plantas propias.

Entendemos que en el mercado actual, la marca propia es la clave para la rentabilidad y la diferenciación. Por eso, no solo fabricamos productos; desarrollamos soluciones integrales. Nuestro equipo de diseño y desarrollo de producto trabaja contigo desde la conceptualización: selección de materiales, diseño industrial, branding, diseño de empaques y cumplimiento de normativas locales.

Tenemos acceso privilegiado a una red de fábricas auditadas en Asia con las que mantenemos relaciones de largo plazo. Esto nos permite ofrecer MOQs (cantidades mínimas de pedido) flexibles y competitivos, abriendo la puerta a proyectos que antes eran inviables para empresas medianas.

Gestionamos todo el ciclo: negociación de costos, prototipado, producción masiva, control de calidad (QC) riguroso en línea y pre-embarque, y la logística de exportación hasta tu puerto de destino. Con BBY OEM, tienes un departamento de producción y comercio exterior completo a tu servicio, permitiéndote enfocarte en lo que mejor sabes hacer: vender y construir tu marca.`
  };

  return <BrandTemplate brand={brandData} />;
}
