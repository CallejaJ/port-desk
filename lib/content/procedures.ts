import type { L, Source } from "../types";

export interface CodeRow {
  code: string;
  text: L;
}

/** Most used requested-procedure codes (first two digits of box 1/10 of the DUA). */
export const PROCEDURE_CODES: CodeRow[] = [
  { code: "40", text: { en: "Release for free circulation and home use (duties and VAT paid)", es: "Despacho a libre práctica y a consumo (se pagan aranceles e IVA)" } },
  { code: "42", text: { en: "Free circulation with VAT exemption for an onward intra-EU supply", es: "Libre práctica con exención de IVA por entrega intracomunitaria posterior" } },
  { code: "61", text: { en: "Re-importation of returned goods with release for free circulation", es: "Reimportación de mercancías de retorno con despacho a libre práctica" } },
  { code: "71", text: { en: "Customs warehousing (duties suspended)", es: "Depósito aduanero (derechos suspendidos)" } },
  { code: "51", text: { en: "Inward processing (import, process, re-export)", es: "Perfeccionamiento activo (importar, transformar, reexportar)" } },
  { code: "53", text: { en: "Temporary admission (total or partial relief)", es: "Importación temporal (exención total o parcial)" } },
  { code: "10", text: { en: "Permanent export", es: "Exportación definitiva" } },
  { code: "21", text: { en: "Temporary export under outward processing", es: "Exportación temporal en perfeccionamiento pasivo" } },
  { code: "23", text: { en: "Temporary export for return unaltered", es: "Exportación temporal para retorno en el mismo estado" } },
  { code: "31", text: { en: "Re-export of non-Union goods", es: "Reexportación de mercancías no de la Unión" } },
];

/** Core concepts an import or export desk deals with daily. */
export interface Concept {
  term: L;
  text: L;
  legal: string;
}

export const CONCEPTS: Concept[] = [
  { term: { en: "EORI", es: "EORI" }, legal: "Art. 9 UCC", text: { en: "Mandatory identifier for anyone lodging customs declarations in the EU. In Spain it is the NIF with the ES prefix.", es: "Identificador obligatorio para presentar declaraciones aduaneras en la UE. En España es el NIF con el prefijo ES." } },
  { term: { en: "AEO / OEA", es: "OEA / AEO" }, legal: "Arts. 38-39 UCC", text: { en: "Authorised Economic Operator: AEOC (customs simplifications) and AEOS (security). Fewer controls, priority treatment and mutual recognition with partners such as Türkiye (from July 2026).", es: "Operador Económico Autorizado: OEAC (simplificaciones) y OEAS (seguridad). Menos controles, prioridad y reconocimiento mutuo con socios como Turquía (desde julio de 2026)." } },
  { term: { en: "Customs representation", es: "Representación aduanera" }, legal: "Art. 18 UCC", text: { en: "Direct: the representative acts in the name of the importer, who is the debtor. Indirect: acts in its own name and is jointly liable for the debt.", es: "Directa: el representante actúa en nombre del importador, que es el deudor. Indirecta: actúa en nombre propio y responde solidariamente de la deuda." } },
  { term: { en: "BTI / IAV", es: "IAV / BTI" }, legal: "Arts. 33-34 UCC", text: { en: "Binding Tariff Information: a classification decision binding in the whole EU for 3 years. Ask for one when a code is doubtful and the duty difference matters.", es: "Información Arancelaria Vinculante: decisión de clasificación vinculante en toda la UE durante 3 años. Pídela cuando el código sea dudoso y la diferencia de arancel importe." } },
  { term: { en: "Customs value", es: "Valor en aduana" }, legal: "Arts. 69-74 UCC", text: { en: "Transaction value plus transport and insurance up to EU entry (a CIF-type value at the border). Secondary methods apply only when there is no valid transaction value.", es: "Valor de transacción más transporte y seguro hasta la entrada en la UE (un valor tipo CIF en frontera). Los métodos secundarios solo se usan si no hay valor de transacción válido." } },
  { term: { en: "Preferential origin", es: "Origen preferencial" }, legal: "Arts. 64 UCC; FTA protocols", text: { en: "Lowers or removes duty under a trade agreement. Proven with EUR.1, EUR-MED or a statement on origin; above EUR 6,000 the exporter must be REX-registered or approved.", es: "Reduce o elimina el arancel por un acuerdo comercial. Se acredita con EUR.1, EUR-MED o una declaración de origen; por encima de 6.000 EUR el exportador debe estar registrado en REX o ser autorizado." } },
  { term: { en: "Non-preferential origin", es: "Origen no preferencial" }, legal: "Arts. 59-63 UCC", text: { en: "Decides anti-dumping duties, embargoes and origin marking. Based on last substantial transformation, not on trade agreements.", es: "Determina antidumping, embargos y marcado de origen. Se basa en la última transformación sustancial, no en acuerdos comerciales." } },
  { term: { en: "Customs debt and guarantee", es: "Deuda aduanera y garantía" }, legal: "Arts. 77, 89-100 UCC", text: { en: "The debt arises when the declaration is accepted. Comprehensive guarantees and deferred payment need authorisation; AEOs get reductions.", es: "La deuda nace al admitirse la declaración. Las garantías globales y el pago aplazado requieren autorización; los OEA obtienen reducciones." } },
  { term: { en: "Import VAT deferral (Spain)", es: "IVA diferido a la importación" }, legal: "Art. 167.Dos Ley 37/1992; art. 74 RIVA", text: { en: "Businesses filing monthly VAT returns can opt to pay import VAT in model 303 instead of at the border. The option is made in the census return (model 036) in November of the previous year.", es: "Las empresas con declaración mensual de IVA pueden optar por ingresar el IVA de importación en el modelo 303 en vez de en aduana. La opción se ejerce en el modelo 036 en noviembre del año anterior." } },
  { term: { en: "Incoterm ≠ customs", es: "Incoterm ≠ aduana" }, legal: "ICC Incoterms 2020", text: { en: "The Incoterm decides who pays and bears risk, not the customs value. Customs always rebuilds a value at the EU border, whatever rule the invoice uses.", es: "El Incoterm decide quién paga y asume el riesgo, no el valor en aduana. La aduana siempre reconstruye un valor en la frontera de la UE, use la factura la regla que use." } },
];

/** General Interpretative Rules of the Harmonized System, the method to classify any product. */
export const GIR: CodeRow[] = [
  { code: "RGI 1", text: { en: "Classification is decided by the wording of headings and section or chapter notes. Titles are only indicative.", es: "La clasificación la deciden los textos de las partidas y las notas de sección o capítulo. Los títulos son solo indicativos." } },
  { code: "RGI 2", text: { en: "2(a) incomplete or unassembled articles go with the complete article if they have its essential character. 2(b) mixtures are handled by rule 3.", es: "2 a) los artículos incompletos o sin montar van con el artículo completo si tienen su carácter esencial. 2 b) las mezclas se resuelven con la regla 3." } },
  { code: "RGI 3", text: { en: "When two headings fit: (a) the most specific, (b) essential character, (c) the heading that comes last in numerical order.", es: "Si encajan dos partidas: a) la más específica, b) el carácter esencial, c) la última en orden numérico." } },
  { code: "RGI 4", text: { en: "Goods that fit no heading go to the heading of the most akin goods.", es: "Lo que no encaja en ninguna partida va a la de los artículos con los que guarde mayor analogía." } },
  { code: "RGI 5", text: { en: "Cases and packing made for the article are classified with it.", es: "Los estuches y envases hechos para el artículo se clasifican con él." } },
  { code: "RGI 6", text: { en: "Subheadings are compared only with subheadings at the same level, applying rules 1 to 5.", es: "Las subpartidas solo se comparan con las del mismo nivel, aplicando las reglas 1 a 5." } },
];

/** Common TARIC measure types shown on a code's measures page. */
export const MEASURE_TYPES: CodeRow[] = [
  { code: "103", text: { en: "Third country duty (erga omnes)", es: "Derecho de terceros países (erga omnes)" } },
  { code: "142", text: { en: "Tariff preference under a trade agreement", es: "Preferencia arancelaria por acuerdo comercial" } },
  { code: "143", text: { en: "Preferential tariff quota", es: "Contingente arancelario preferencial" } },
  { code: "122", text: { en: "Non-preferential tariff quota", es: "Contingente arancelario no preferencial" } },
  { code: "112", text: { en: "Autonomous tariff suspension", es: "Suspensión arancelaria autónoma" } },
  { code: "551 / 552", text: { en: "Provisional / definitive anti-dumping duty (uses additional codes per producer)", es: "Antidumping provisional / definitivo (usa códigos adicionales por productor)" } },
  { code: "553 / 554", text: { en: "Provisional / definitive countervailing duty", es: "Derecho compensatorio provisional / definitivo" } },
];

/** Frequent document codes for DUA box 44 (Annex B, code list). */
export const DOCUMENT_CODES: CodeRow[] = [
  { code: "N380", text: { en: "Commercial invoice", es: "Factura comercial" } },
  { code: "N705", text: { en: "Bill of lading", es: "Conocimiento de embarque (B/L)" } },
  { code: "N740", text: { en: "Air waybill", es: "Conocimiento aéreo (AWB)" } },
  { code: "N730", text: { en: "Road consignment note (CMR)", es: "Carta de porte por carretera (CMR)" } },
  { code: "N954", text: { en: "EUR.1 movement certificate", es: "Certificado de circulación EUR.1" } },
  { code: "Y238", text: { en: "CBAM: importer has applied for authorised declarant status (valid until 30 Jun 2027)", es: "CBAM: el importador ha solicitado ser declarante autorizado (válido hasta el 30 jun 2027)" } },
];

export const PROCEDURE_SOURCES: Source[] = [
  { label: "EU TARIC consultation", url: "https://ec.europa.eu/taxation_customs/dds2/taric/taric_consultation.jsp" },
  { label: "Access2Markets", url: "https://trade.ec.europa.eu/access-to-markets/en/home" },
  { label: "AEAT: Aduanas", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas.html" },
];
