import type { L, Source } from "../types";

/** One step of the import or export customs flow. */
export interface FlowStep {
  id: string;
  title: L;
  who: L;
  when: L;
  what: L;
  /** Legal reference (UCC = Reg. 952/2013, DA = Delegated Reg. 2015/2446, IA = Implementing Reg. 2015/2447). */
  legal: string;
  /** IT system or message used in Spain or the EU. */
  system: string;
}

export const IMPORT_FLOW: FlowStep[] = [
  {
    id: "ens",
    title: { en: "Entry summary declaration (ENS)", es: "Declaración sumaria de entrada (ENS)" },
    who: { en: "Carrier; house filers (freight forwarder, NVOCC, postal operator) under multiple filing", es: "Transportista; y, en presentación múltiple, transitario, NVOCC u operador postal" },
    when: { en: "Before loading or before arrival, depending on mode (see table below)", es: "Antes de la carga o antes de la llegada, según el modo (ver tabla)" },
    what: { en: "Safety and security data (parties, 6-digit HS code, goods description, route) for EU risk analysis. Can trigger referrals or a Do Not Load order.", es: "Datos de protección y seguridad (partes, código SA de 6 dígitos, descripción, ruta) para el análisis de riesgos de la UE. Puede generar requerimientos o una orden de no cargar." },
    legal: "Art. 127 UCC; arts. 105-109 DA",
    system: "ICS2 (STI / STP)",
  },
  {
    id: "arrival",
    title: { en: "Arrival notification", es: "Notificación de llegada" },
    who: { en: "Operator of the vessel or aircraft", es: "Operador del buque o aeronave" },
    when: { en: "On arrival at the first EU port or airport", es: "A la llegada al primer puerto o aeropuerto de la UE" },
    what: { en: "Tells customs the means of transport has arrived so the ENS lifecycle can close.", es: "Informa a la aduana de que el medio de transporte ha llegado y cierra el ciclo de la ENS." },
    legal: "Art. 133 UCC",
    system: "ICS2",
  },
  {
    id: "presentation",
    title: { en: "Presentation of goods", es: "Presentación de las mercancías" },
    who: { en: "Whoever brings the goods in or takes charge of them", es: "Quien introduce las mercancías o se hace cargo de ellas" },
    when: { en: "Immediately on arrival at the customs office or approved place", es: "Inmediatamente a la llegada a la aduana o lugar autorizado" },
    what: { en: "Formal notice that the goods are at customs' disposal. In Spain it is the G3 message.", es: "Aviso formal de que las mercancías están a disposición de la aduana. En España es el mensaje G3." },
    legal: "Art. 139 UCC",
    system: "AEAT G3",
  },
  {
    id: "tsd",
    title: { en: "Temporary storage declaration (DSDT / G4)", es: "Declaración de depósito temporal (DSDT / G4)" },
    who: { en: "Holder of the temporary storage facility, carrier or their representative", es: "Titular del almacén de depósito temporal, transportista o su representante" },
    when: { en: "No later than presentation; in practice lodged before arrival", es: "Como tarde en la presentación; en la práctica antes de la llegada" },
    what: { en: "Lists the goods placed in temporary storage. Air DSDT closed on 9 Mar 2026 (G4 only); sea still accepts DSDT or G4 until the EU maritime single window applies.", es: "Relaciona las mercancías que quedan en depósito temporal. La DSDT aérea cerró el 9 mar 2026 (solo G4); en marítimo conviven DSDT y G4 hasta que se aplique la ventanilla única marítima europea." },
    legal: "Arts. 145-146 UCC",
    system: "AEAT G4, G5 (movements), DSDT EDIFACT (sea)",
  },
  {
    id: "storage",
    title: { en: "Temporary storage (ADT)", es: "Depósito temporal (ADT)" },
    who: { en: "Authorised temporary storage facility", es: "Almacén de depósito temporal autorizado" },
    when: { en: "Maximum 90 days from presentation", es: "Máximo 90 días desde la presentación" },
    what: { en: "Goods wait here, under customs supervision, until they get a customs procedure or are re-exported.", es: "La mercancía espera aquí, bajo vigilancia aduanera, hasta recibir un régimen aduanero o reexportarse." },
    legal: "Arts. 147-149 UCC",
    system: "AEAT ADT",
  },
  {
    id: "declaration",
    title: { en: "Customs declaration (DUA / SAD)", es: "Declaración aduanera (DUA)" },
    who: { en: "Importer (declarant) or customs representative, direct or indirect", es: "Importador (declarante) o representante aduanero, directo o indirecto" },
    when: { en: "Within the 90 days of temporary storage; can be lodged before arrival", es: "Dentro de los 90 días de depósito temporal; puede presentarse antes de la llegada" },
    what: { en: "Places the goods under a procedure (e.g. 40 00 release for free circulation) with the 10-digit TARIC code, customs value, origin and documents. Data set H1 standard, H6 postal, H7 low value.", es: "Asigna un régimen (p. ej. 40 00 despacho a libre práctica) con el código TARIC de 10 dígitos, valor en aduana, origen y documentos. Conjunto de datos H1 estándar, H6 postal, H7 bajo valor." },
    legal: "Arts. 158-172 UCC; Annex B DA/IA",
    system: "AEAT DUA import (CAU)",
  },
  {
    id: "control",
    title: { en: "Risk analysis and controls", es: "Análisis de riesgo y controles" },
    who: { en: "Customs and border agencies (health, plant health, SOIVRE)", es: "Aduana y servicios de inspección en frontera (sanidad, fitosanidad, SOIVRE)" },
    when: { en: "After acceptance of the declaration", es: "Tras la admisión de la declaración" },
    what: { en: "Spain assigns a circuit: green (automatic release), orange (documentary check) or red (physical inspection).", es: "España asigna circuito: verde (levante automático), naranja (control documental) o rojo (reconocimiento físico)." },
    legal: "Arts. 46, 188-189 UCC",
    system: "AEAT",
  },
  {
    id: "release",
    title: { en: "Payment and release (levante)", es: "Pago y levante" },
    who: { en: "Debtor of the customs debt", es: "Deudor de la deuda aduanera" },
    when: { en: "Once duties are paid or guaranteed", es: "Una vez pagados o garantizados los derechos" },
    what: { en: "Duties are paid or covered by a guarantee; import VAT can be deferred to the VAT return in Spain if you opted for it.", es: "Se pagan o garantizan los derechos; en España el IVA de importación puede diferirse a la autoliquidación si se ha optado." },
    legal: "Arts. 77, 108, 194 UCC; art. 167.Dos Ley IVA",
    system: "AEAT",
  },
  {
    id: "post",
    title: { en: "Post-clearance", es: "Control a posteriori" },
    who: { en: "Customs and the declarant", es: "Aduana y declarante" },
    when: { en: "Up to 3 years after the customs debt arose", es: "Hasta 3 años desde que nació la deuda aduanera" },
    what: { en: "Amendments, repayments and audits. Keep invoices, transport documents and origin proofs for at least that period.", es: "Rectificaciones, devoluciones y auditorías. Conserva facturas, documentos de transporte y pruebas de origen al menos ese plazo." },
    legal: "Arts. 48, 103, 173 UCC",
    system: "AEAT",
  },
];

export const EXPORT_FLOW: FlowStep[] = [
  {
    id: "exp-dec",
    title: { en: "Export declaration", es: "Declaración de exportación" },
    who: { en: "Exporter or representative, at the office where the exporter is established or goods are packed", es: "Exportador o representante, en la aduana donde está establecido o se embala la mercancía" },
    when: { en: "Before the goods leave; it also carries the pre-departure safety data", es: "Antes de la salida; incluye los datos de seguridad previos" },
    what: { en: "Procedure 10 (permanent export), 31 (re-export) or 21/23 (temporary). Data set B1.", es: "Régimen 10 (exportación definitiva), 31 (reexportación) o 21/23 (temporal). Conjunto de datos B1." },
    legal: "Arts. 263, 269 UCC",
    system: "AEAT AES (ECS2)",
  },
  {
    id: "exp-present",
    title: { en: "Presentation at the office of exit", es: "Presentación en la aduana de salida" },
    who: { en: "Carrier or exporter", es: "Transportista o exportador" },
    when: { en: "When goods reach the port, airport or land border", es: "Cuando la mercancía llega al puerto, aeropuerto o frontera" },
    what: { en: "The office of exit checks the goods against the declaration (MRN).", es: "La aduana de salida coteja la mercancía con la declaración (MRN)." },
    legal: "Arts. 267, 332-333 IA",
    system: "AEAT AES",
  },
  {
    id: "exp-exit",
    title: { en: "Exit confirmation", es: "Confirmación de salida" },
    who: { en: "Office of exit to office of export", es: "Aduana de salida a aduana de exportación" },
    when: { en: "When the goods physically leave the EU", es: "Cuando la mercancía sale físicamente de la UE" },
    what: { en: "The exit notification is the proof that supports the VAT exemption of the export.", es: "La notificación de salida es la prueba que justifica la exención de IVA de la exportación." },
    legal: "Art. 334 IA; art. 21 Ley IVA",
    system: "AEAT AES",
  },
];

/** ENS filing deadlines by transport mode (arts. 105-109 DA). */
export interface EnsDeadline {
  mode: L;
  deadline: L;
}

export const ENS_DEADLINES: EnsDeadline[] = [
  { mode: { en: "Sea, containers (deep sea)", es: "Marítimo, contenedores (largo recorrido)" }, deadline: { en: "24 hours before loading at the port of departure", es: "24 horas antes de la carga en el puerto de salida" } },
  { mode: { en: "Sea, bulk and break bulk", es: "Marítimo, granel y carga fraccionada" }, deadline: { en: "4 hours before arrival at the first EU port", es: "4 horas antes de la llegada al primer puerto de la UE" } },
  { mode: { en: "Sea, short sea shipping", es: "Marítimo, transporte marítimo de corta distancia" }, deadline: { en: "2 hours before arrival", es: "2 horas antes de la llegada" } },
  { mode: { en: "Air, pre-loading (PLACI)", es: "Aéreo, antes de la carga (PLACI)" }, deadline: { en: "Minimum data set as soon as possible, at the latest before loading", es: "Conjunto mínimo de datos lo antes posible, como tarde antes de la carga" } },
  { mode: { en: "Air, complete ENS", es: "Aéreo, ENS completa" }, deadline: { en: "Short haul (under 4 h): at actual take-off. Long haul: 4 hours before arrival", es: "Corto recorrido (menos de 4 h): al despegue. Largo recorrido: 4 horas antes de la llegada" } },
  { mode: { en: "Rail", es: "Ferrocarril" }, deadline: { en: "2 hours before arrival (1 hour if the trip from the last station takes under 2 hours)", es: "2 horas antes de la llegada (1 hora si el trayecto desde la última estación dura menos de 2 horas)" } },
  { mode: { en: "Road", es: "Carretera" }, deadline: { en: "1 hour before arrival", es: "1 hora antes de la llegada" } },
];

/** Customs declaration data sets (Annex B of DA/IA). */
export interface DataSet {
  code: string;
  use: L;
}

export const DATA_SETS: DataSet[] = [
  { code: "H1", use: { en: "Release for free circulation and end-use", es: "Despacho a libre práctica y destino final" } },
  { code: "H2", use: { en: "Customs warehousing", es: "Depósito aduanero" } },
  { code: "H3", use: { en: "Temporary admission", es: "Importación temporal" } },
  { code: "H4", use: { en: "Inward processing", es: "Perfeccionamiento activo" } },
  { code: "H5", use: { en: "Trade with special fiscal territories", es: "Comercio con territorios fiscales especiales" } },
  { code: "H6", use: { en: "Postal traffic, release for free circulation", es: "Tráfico postal, despacho a libre práctica" } },
  { code: "H7", use: { en: "Low-value consignments up to EUR 150", es: "Envíos de bajo valor hasta 150 EUR" } },
  { code: "B1", use: { en: "Export and re-export", es: "Exportación y reexportación" } },
  { code: "B2", use: { en: "Outward processing", es: "Perfeccionamiento pasivo" } },
  { code: "B3", use: { en: "Customs warehousing of Union goods", es: "Depósito aduanero de mercancías de la Unión" } },
  { code: "B4", use: { en: "Dispatch to special fiscal territories", es: "Envío a territorios fiscales especiales" } },
];

export const DECLARATION_SOURCES: Source[] = [
  { label: "European Commission: ICS2", url: "https://taxation-customs.ec.europa.eu/customs-4/customs-security/ics2_en" },
  { label: "AEAT: Depósito temporal de mercancías", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/entrada-salida-mercancias/deposito-temporal-mercancias.html" },
  { label: "AEAT: DSDT (DA01)", url: "https://sede.agenciatributaria.gob.es/Sede/procedimientos/DA01.shtml" },
  { label: "Reg. (EU) 952/2013 (UCC)", url: "https://eur-lex.europa.eu/eli/reg/2013/952/oj" },
];
