import type { L } from "../types";

export interface GlossaryEntry {
  term: string;
  def: L;
}

/** Port, customs and trade terms, sorted alphabetically by term. */
export const GLOSSARY: GlossaryEntry[] = [
  { term: "ADT", def: { en: "Almacén de Depósito Temporal: authorised facility where goods wait under customs supervision for up to 90 days.", es: "Almacén de Depósito Temporal: instalación autorizada donde la mercancía espera bajo vigilancia aduanera hasta 90 días." } },
  { term: "AES / ECS2", def: { en: "Automated Export System: the EU export and exit system, run in Spain by the AEAT.", es: "Sistema automatizado de exportación de la UE, gestionado en España por la AEAT." } },
  { term: "B/L", def: { en: "Bill of lading: receipt, contract of carriage and document of title for sea freight.", es: "Conocimiento de embarque: recibo, contrato de transporte y título de propiedad en marítimo." } },
  { term: "BCP", def: { en: "Border Control Post (PCF in Spain) where veterinary and plant health checks are done before customs release.", es: "Puesto de Control Fronterizo (PCF) donde se hacen los controles veterinarios y fitosanitarios antes del levante." } },
  { term: "CBAM", def: { en: "Carbon Border Adjustment Mechanism: carbon price on imports of steel, aluminium, cement, fertilisers, hydrogen and electricity.", es: "Mecanismo de Ajuste en Frontera por Carbono: precio del carbono para importaciones de acero, aluminio, cemento, fertilizantes, hidrógeno y electricidad." } },
  { term: "CN / NC", def: { en: "Combined Nomenclature: the EU 8-digit goods code built on the 6-digit HS.", es: "Nomenclatura Combinada: código de 8 dígitos de la UE construido sobre el SA de 6 dígitos." } },
  { term: "Consignee", def: { en: "Party to whom the goods are shipped. In Spanish ports, the 'consignatario' is the shipping agent of the vessel, a different role.", es: "Destinatario de la mercancía. En los puertos españoles, el consignatario es el agente del buque, un papel distinto." } },
  { term: "Demurrage / Detention", def: { en: "Demurrage: charge for containers kept in the terminal beyond free time. Detention: charge for keeping them outside the terminal.", es: "Demora (demurrage): cargo por dejar el contenedor en la terminal más allá de los días libres. Detención (detention): por tenerlo fuera de la terminal." } },
  { term: "DSDT", def: { en: "Declaración Sumaria de Depósito Temporal: Spanish temporary storage declaration, being replaced by the G4 message.", es: "Declaración Sumaria de Depósito Temporal: declaración española de depósito temporal, sustituida por el mensaje G4." } },
  { term: "DUA / SAD", def: { en: "Documento Único Administrativo: the customs declaration for import, export and transit.", es: "Documento Único Administrativo: la declaración aduanera de importación, exportación y tránsito." } },
  { term: "ENS", def: { en: "Entry Summary Declaration: safety and security data filed in ICS2 before goods reach the EU.", es: "Declaración sumaria de entrada: datos de seguridad que se presentan en ICS2 antes de que la mercancía llegue a la UE." } },
  { term: "EORI", def: { en: "Economic Operators Registration and Identification number, needed for any customs formality in the EU.", es: "Número de registro e identificación de operadores económicos, necesario para cualquier trámite aduanero en la UE." } },
  { term: "EXS", def: { en: "Exit Summary Declaration, used when goods leave the EU without an export declaration.", es: "Declaración sumaria de salida, cuando la mercancía sale de la UE sin declaración de exportación." } },
  { term: "G3 / G4 / G5", def: { en: "AEAT messages: G3 presentation of goods, G4 temporary storage declaration, G5 movements between storage facilities.", es: "Mensajes de la AEAT: G3 presentación de mercancías, G4 declaración de depósito temporal, G5 movimientos entre almacenes." } },
  { term: "HS / SA", def: { en: "Harmonized System of the World Customs Organization: the 6-digit code shared worldwide.", es: "Sistema Armonizado de la Organización Mundial de Aduanas: código de 6 dígitos común en todo el mundo." } },
  { term: "ICS2", def: { en: "Import Control System 2: the EU pre-arrival safety and security system for all transport modes.", es: "Import Control System 2: sistema de la UE de seguridad previa a la llegada para todos los modos de transporte." } },
  { term: "IOSS", def: { en: "Import One-Stop Shop: lets sellers collect VAT at checkout on B2C goods up to EUR 150.", es: "Ventanilla única de importación: permite cobrar el IVA en la venta B2C de productos hasta 150 EUR." } },
  { term: "Levante", def: { en: "Release: the moment customs lets the declarant dispose of the goods.", es: "Momento en que la aduana permite al declarante disponer de la mercancía." } },
  { term: "Manifest", def: { en: "List of all cargo on a vessel or aircraft. In Spain the sea manifest is sent through the port single window.", es: "Lista de toda la carga del buque o aeronave. En España el manifiesto marítimo se envía por la ventanilla única portuaria." } },
  { term: "MRN", def: { en: "Movement Reference Number: unique number customs gives to each accepted declaration.", es: "Número de referencia del movimiento que la aduana asigna a cada declaración admitida." } },
  { term: "NCTS", def: { en: "New Computerised Transit System for T1/T2 transit declarations; Phase 6 adds the option of carrying ENS data.", es: "Nuevo sistema informatizado de tránsito para declaraciones T1/T2; la fase 6 permite incluir los datos de la ENS." } },
  { term: "PLACI", def: { en: "Pre-Loading Advance Cargo Information: minimum air ENS data sent before loading.", es: "Información anticipada previa a la carga: datos mínimos de la ENS aérea antes de cargar." } },
  { term: "REX", def: { en: "Registered Exporter system: lets exporters certify preferential origin on the invoice.", es: "Sistema de exportador registrado: permite acreditar el origen preferencial en la factura." } },
  { term: "SOIVRE", def: { en: "Spanish inspection service for quality checks on fruit, vegetables and some industrial products.", es: "Servicio español de inspección de calidad de frutas, hortalizas y algunos productos industriales." } },
  { term: "TARIC", def: { en: "Integrated Tariff of the EU: 10-digit codes with all measures (duties, quotas, anti-dumping, controls).", es: "Arancel Integrado de la UE: códigos de 10 dígitos con todas las medidas (derechos, contingentes, antidumping, controles)." } },
  { term: "THC", def: { en: "Terminal Handling Charges: terminal costs to load or unload a container at origin or destination.", es: "Gastos de manipulación en terminal para cargar o descargar el contenedor en origen o destino." } },
  { term: "Transit T1 / T2", def: { en: "Moves goods under duty suspension between two customs offices: T1 for non-Union goods, T2 for Union goods.", es: "Mueve mercancía con derechos suspendidos entre dos aduanas: T1 para mercancía no de la Unión, T2 para la de la Unión." } },
  { term: "VGM", def: { en: "Verified Gross Mass of a container, mandatory before loading under SOLAS.", es: "Masa bruta verificada del contenedor, obligatoria antes de cargar según SOLAS." } },
];
