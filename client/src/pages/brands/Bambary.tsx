import BrandTemplate from "../BrandTemplate";

export default function Bambary() {
  const brandData = {
    name: "Bambary",
    logo: "/images/logo_bambary.png",
    metaTitle: "Bambary | Papelería y manualidades premium para distribuidores",
    metaDesc: "Línea premium de papelería y manualidades. Catálogo creativo con alta demanda para distribuidores, librerías y tiendas especializadas.",
    h1: "Papelería y manualidades premium para distribuidores",
    h2: [
      "Marca premium del grupo BBY Corp",
      "Materiales creativos y escolares de alta calidad",
      "Alta rotación en librerías y craft stores"
    ],
    copy: `Bambary es la joya de la corona de BBY Corp. Es nuestra marca propia premium, nacida para satisfacer a un consumidor cada vez más exigente que busca diseño, calidad superior y una experiencia estética en sus materiales de papelería y manualidades. Bambary no es solo un producto; es una invitación a crear con estilo.

Dirigida a librerías boutique, tiendas de arte, concept stores y cadenas de retail que buscan elevar su ticket promedio, Bambary ofrece colecciones curadas con tendencias globales de color y diseño. Desde cuadernos con acabados de lujo y papeles especiales, hasta sets de caligrafía, marcadores de arte y accesorios de escritorio de diseño, cada artículo Bambary está pensado para inspirar.

A diferencia de las líneas de volumen, Bambary se enfoca en los detalles: el gramaje del papel, la textura de las cubiertas, la paleta de colores de temporada y el empaque "gift-ready". Es la marca ideal para el segmento "back-to-school" adolescente y universitario, así como para el mercado de "home office" y "journaling" que sigue creciendo en la región.

Como distribuidor, Bambary te ofrece márgenes saludables y una marca que construye lealtad. Al ser una marca exclusiva de BBY Corp, garantizamos la continuidad del suministro y la renovación constante de las colecciones para mantener el interés de tus clientes siempre vivo.`
  };

  return <BrandTemplate brand={brandData} />;
}
