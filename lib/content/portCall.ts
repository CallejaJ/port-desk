import type { L } from "../types";

export interface PortCallStep {
  /** Short label drawn in the diagram box. */
  label: L;
  /** Who receives or signs it, drawn under the label. */
  who: L;
}

export interface PortCallPhase {
  title: L;
  /** Where the work happens. */
  where: L;
  steps: PortCallStep[];
}

/** What the shipping agent (consignatario) handles in one port call, in order. */
export const PORT_CALL: PortCallPhase[] = [
  {
    title: { en: "Before arrival", es: "Antes de la llegada" },
    where: { en: "Ashore, electronic filings", es: "En tierra, por vía electrónica" },
    steps: [
      { label: { en: "ETA confirmed", es: "ETA confirmada" }, who: { en: "Shipping line and master", es: "Naviera y capitán" } },
      { label: { en: "DUE: berth and services", es: "DUE: atraque y servicios" }, who: { en: "Port Authority and Capitanía Marítima", es: "Autoridad Portuaria y Capitanía Marítima" } },
      { label: { en: "IMO FAL forms 1 to 7", es: "Formularios FAL 1 a 7 de la OMI" }, who: { en: "Ship, cargo, stores, crew, passengers", es: "Buque, carga, provisiones, tripulación, pasaje" } },
      { label: { en: "Maritime Declaration of Health", es: "Declaración Marítima de Sanidad" }, who: { en: "Sanidad Exterior", es: "Sanidad Exterior" } },
      { label: { en: "ISPS security notification", es: "Notificación de protección ISPS" }, who: { en: "Security level and last port calls", es: "Nivel de protección y últimas escalas" } },
      { label: { en: "MARPOL waste notification", es: "Notificación de residuos MARPOL" }, who: { en: "Waste to deliver in port", es: "Residuos que se descargarán" } },
      { label: { en: "Cargo manifest and ENS", es: "Manifiesto de carga y ENS" }, who: { en: "Customs", es: "Aduana" } },
    ],
  },
  {
    title: { en: "On board", es: "A bordo" },
    where: { en: "Signed during the call", es: "Se firma durante la escala" },
    steps: [
      { label: { en: "Notice of Readiness (NOR)", es: "Notice of Readiness (NOR)" }, who: { en: "Master; agent or receiver signs", es: "Capitán; lo firma el consignatario o receptor" } },
      { label: { en: "Statement of Facts (SOF)", es: "Statement of Facts (SOF)" }, who: { en: "Master and agent sign", es: "Firman capitán y consignatario" } },
      { label: { en: "Supply delivery notes", es: "Albaranes de suministro" }, who: { en: "Master or chief officer signs", es: "Firma el capitán o el primer oficial" } },
      { label: { en: "Crew change", es: "Cambio de tripulación" }, who: { en: "Crew lists, passports, visas", es: "Listas, pasaportes y visados" } },
      { label: { en: "Letters of protest", es: "Cartas de protesta" }, who: { en: "Delays, damage, disagreements", es: "Retrasos, daños o desacuerdos" } },
      { label: { en: "Cash to master", es: "Cash to master" }, who: { en: "Receipt for cash handed over", es: "Recibo del efectivo entregado" } },
    ],
  },
  {
    title: { en: "Departure", es: "A la salida" },
    where: { en: "Closing the call", es: "Cierre de la escala" },
    steps: [
      { label: { en: "Port clearance", es: "Despacho de salida" }, who: { en: "Capitanía Marítima: no clearance, no sailing", es: "Capitanía Marítima: sin él no zarpa" } },
      { label: { en: "PDA / FDA settlement", es: "Liquidación PDA / FDA" }, who: { en: "Port fees and call expenses", es: "Tasas portuarias y gastos de la escala" } },
    ],
  },
];
