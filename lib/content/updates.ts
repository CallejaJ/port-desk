import type { L, Source } from "../types";

export type UpdateArea = "ecommerce" | "security" | "spain" | "environment" | "reform" | "agreements";

/** A dated regulatory change, each backed by an official source. */
export interface RegUpdate {
  date: string;
  area: UpdateArea;
  title: L;
  impact: L;
  source: Source;
}

/** Changes that affect EU and Spanish import/export work, newest last. Reviewed 2026-12-20. */
export const UPDATES: RegUpdate[] = [
  {
    date: "2026-01-01", area: "environment",
    title: { en: "CBAM enters its definitive period", es: "El CBAM entra en su periodo definitivo" },
    impact: { en: "Importers of iron and steel, aluminium, cement, fertilisers, hydrogen and electricity need authorised CBAM declarant status, unless below 50 tonnes a year (not for electricity or hydrogen). First annual declaration due 30 Sep 2027.", es: "Los importadores de hierro y acero, aluminio, cemento, fertilizantes, hidrógeno y electricidad necesitan ser declarante CBAM autorizado, salvo por debajo de 50 toneladas al año (no aplica a electricidad ni hidrógeno). Primera declaración anual: 30 sep 2027." },
    source: { label: "MITECO: Declarantes autorizados CBAM", url: "https://www.miteco.gob.es/ca/cambio-climatico/temas/cbam/periodo-definitivo/autorizacion-de-declarantes-cbam.html" },
  },
  {
    date: "2026-03-09", area: "spain",
    title: { en: "Air DSDT closed: temporary storage only via G3/G4", es: "Cierre de la DSDT aérea: depósito temporal solo con G3/G4" },
    impact: { en: "Air cargo in Spain must use the G3 presentation and G4 temporary storage declaration. Sea cargo can still use the DSDT until the EU maritime single window applies.", es: "La carga aérea en España debe usar la presentación G3 y la declaración de depósito temporal G4. En marítimo se puede seguir usando la DSDT hasta que se aplique la ventanilla única marítima europea." },
    source: { label: "AEAT: guías técnicas de depósito temporal", url: "https://sede.agenciatributaria.gob.es/Sede/en_gb/aduanas/novedades/2026/febrero/3/actualizacion-guias-tecnicas-deposito-temporal-marzo_.html" },
  },
  {
    date: "2026-03-26", area: "reform",
    title: { en: "Political agreement on the Union Customs Code reform", es: "Acuerdo político sobre la reforma del Código Aduanero de la Unión" },
    impact: { en: "Creates the EU Customs Authority (Lille) and the EU Customs Data Hub. Platforms selling from outside the EU become deemed importers. Trust and Check traders get fewer controls.", es: "Crea la Autoridad Aduanera de la UE (Lille) y el Centro de Datos Aduaneros. Las plataformas que venden desde fuera de la UE pasan a ser importadores. Los operadores Trust and Check tendrán menos controles." },
    source: { label: "European Parliament press release", url: "https://www.europarl.europa.eu/news/en/press-room/20260323IPR38815/deal-reached-on-union-customs-code-reform" },
  },
  {
    date: "2026-04-10", area: "agreements",
    title: { en: "EU-UK agreement on Gibraltar applies", es: "Se aplica el acuerdo UE-Reino Unido sobre Gibraltar" },
    impact: { en: "New customs arrangements for goods moving between Gibraltar and Spain. Check the AEAT guidance before routing goods through La Línea.", es: "Nuevas reglas aduaneras para la mercancía entre Gibraltar y España. Revisa las instrucciones de la AEAT antes de mover mercancía por La Línea." },
    source: { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
  },
  {
    date: "2026-06-01", area: "security",
    title: { en: "ICS2: valid ENS required for every mode", es: "ICS2: ENS válida obligatoria en todos los modos" },
    impact: { en: "Temporary derogations for road and rail via NCTS Phase 6 end. Every consignment entering the EU needs an ENS filed in ICS2 or combined with transit in opt-in countries.", es: "Terminan las excepciones temporales de carretera y ferrocarril con NCTS fase 6. Todo envío que entre en la UE necesita una ENS en ICS2 o combinada con el tránsito en los países adheridos." },
    source: { label: "European Commission: ICS2", url: "https://taxation-customs.ec.europa.eu/customs-4/customs-security/ics2_en" },
  },
  {
    date: "2026-06-01", area: "agreements",
    title: { en: "Digital ATA carnet (eATA)", es: "Cuaderno ATA digital (eATA)" },
    impact: { en: "ATA carnets for temporary admission of samples, fairs and professional equipment can be digital in the EU, Norway, Switzerland and the UK.", es: "Los cuadernos ATA para muestras, ferias y material profesional pueden ser digitales en la UE, Noruega, Suiza y Reino Unido." },
    source: { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
  },
  {
    date: "2026-07-01", area: "ecommerce",
    title: { en: "EUR 150 duty relief ends: flat EUR 3 duty per item", es: "Fin de la franquicia de 150 EUR: arancel fijo de 3 EUR por artículo" },
    impact: { en: "Low-value B2C consignments pay EUR 3 per distinct tariff item until 1 Jul 2028, whatever the VAT scheme (IOSS or not). Goods with preferential origin declared in H1 are excluded.", es: "Los envíos B2C de bajo valor pagan 3 EUR por cada partida arancelaria distinta hasta el 1 jul 2028, con o sin IOSS. Se excluyen los productos con origen preferencial declarados en H1." },
    source: { label: "European Commission: temporary flat duty", url: "https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en" },
  },
  {
    date: "2026-07-28", area: "agreements",
    title: { en: "EU-Türkiye mutual recognition of AEO", es: "Reconocimiento mutuo OEA UE-Turquía" },
    impact: { en: "AEO status is recognised on both sides: fewer controls and faster clearance on EU-Türkiye flows.", es: "El estatus OEA se reconoce en ambos lados: menos controles y despacho más rápido en los flujos UE-Turquía." },
    source: { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
  },
  {
    date: "2026-10-16", area: "spain",
    title: { en: "Union duty (F00) is part of the import VAT base", es: "El derecho de la Unión (F00) forma parte de la base del IVA" },
    impact: { en: "In H7 declarations the EUR 3 duty is added to the VAT base. The handling fee is not.", es: "En las declaraciones H7 los 3 EUR de arancel se suman a la base del IVA. La tasa de gestión no." },
    source: { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
  },
  {
    date: "2026-11-01", area: "ecommerce",
    title: { en: "Union Handling Fee of EUR 2 per item", es: "Tasa de gestión de la Unión de 2 EUR por artículo" },
    impact: { en: "Applies to each item sent directly to an EU consumer from outside the EU, whatever its value. Paid by the platform or seller, not refundable, and outside the VAT base.", es: "Se aplica a cada artículo enviado directamente a un consumidor de la UE desde fuera, sea cual sea su valor. La paga la plataforma o el vendedor, no se devuelve y no forma parte de la base del IVA." },
    source: { label: "Revenue (IE): Union Handling Fee", url: "https://www.revenue.ie/en/customs/individuals/union-handling-fee/index.aspx" },
  },
  {
    date: "2026-12-16", area: "environment",
    title: { en: "CBAM: code Y238 extended to 30 Jun 2027", es: "CBAM: el código Y238 se prorroga hasta el 30 jun 2027" },
    impact: { en: "Importers that applied for CBAM authorisation and are still waiting can keep declaring Y238 in the DUA.", es: "Los importadores que solicitaron la autorización CBAM y siguen esperando pueden seguir declarando Y238 en el DUA." },
    source: { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
  },
  {
    date: "2026-12-30", area: "environment",
    title: { en: "EUDR applies to large and medium operators", es: "El EUDR se aplica a operadores grandes y medianos" },
    impact: { en: "Cattle, cocoa, coffee, oil palm, rubber, soya and wood need a due diligence statement by the first placer on the market. Micro and small operators: 29 Jun 2027.", es: "Ganado bovino, cacao, café, palma, caucho, soja y madera necesitan declaración de diligencia debida de quien los introduce por primera vez. Micro y pequeñas empresas: 29 jun 2027." },
    source: { label: "European Commission: EUDR", url: "https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en" },
  },
  {
    date: "2028-07-01", area: "ecommerce",
    title: { en: "Flat EUR 3 duty ends; normal duties via the Data Hub", es: "Fin del arancel fijo de 3 EUR; derechos normales vía Data Hub" },
    impact: { en: "Planned date for the e-commerce part of the EU Customs Data Hub. From then on, low-value goods pay the normal duty of their tariff code.", es: "Fecha prevista para la parte de comercio electrónico del Centro de Datos. Desde entonces, los envíos de bajo valor pagan el arancel normal de su código." },
    source: { label: "European Commission: temporary flat duty", url: "https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en" },
  },
];
