import type { L } from "../types";

export interface QuizQuestion {
  q: L;
  options: L[];
  /** Index of the correct option. */
  answer: number;
  why: L;
}

export const QUIZ: QuizQuestion[] = [
  {
    q: { en: "A container ship sails from Shanghai to Valencia. When must the ENS be filed?", es: "Un portacontenedores sale de Shanghái hacia Valencia. ¿Cuándo debe presentarse la ENS?" },
    options: [{ en: "24 hours before loading in Shanghai", es: "24 horas antes de la carga en Shanghái" }, { en: "4 hours before arrival in Valencia", es: "4 horas antes de llegar a Valencia" }, { en: "When the DUA is lodged", es: "Al presentar el DUA" }],
    answer: 0,
    why: { en: "Deep sea containerised cargo: 24 hours before loading at the foreign port (art. 105 DA).", es: "Contenedores de largo recorrido: 24 horas antes de cargar en el puerto extranjero (art. 105 DA)." },
  },
  {
    q: { en: "How long can goods stay in temporary storage?", es: "¿Cuánto tiempo puede estar la mercancía en depósito temporal?" },
    options: [{ en: "45 days", es: "45 días" }, { en: "90 days", es: "90 días" }, { en: "Without limit", es: "Sin límite" }],
    answer: 1,
    why: { en: "Art. 149 UCC: 90 days to give the goods a customs procedure or re-export them.", es: "Art. 149 CAU: 90 días para asignar un régimen aduanero o reexportar." },
  },
  {
    q: { en: "Goods bought FOB Ningbo. What does customs add to the invoice price?", es: "Compra FOB Ningbo. ¿Qué suma la aduana al precio de la factura?" },
    options: [{ en: "Nothing, FOB is the customs value", es: "Nada, FOB es el valor en aduana" }, { en: "Freight and insurance to the EU border", es: "Flete y seguro hasta la frontera de la UE" }, { en: "Freight to the buyer's warehouse", es: "Flete hasta el almacén del comprador" }],
    answer: 1,
    why: { en: "The EU customs value is a CIF-type value at the place of entry (art. 71(1)(e) UCC). Transport after entry goes to the VAT base instead.", es: "El valor en aduana de la UE es tipo CIF en el lugar de entrada (art. 71.1.e CAU). El transporte posterior va a la base del IVA." },
  },
  {
    q: { en: "How many digits does a TARIC code have in an import DUA?", es: "¿Cuántos dígitos tiene un código TARIC en un DUA de importación?" },
    options: [{ en: "6", es: "6" }, { en: "8", es: "8" }, { en: "10", es: "10" }],
    answer: 2,
    why: { en: "6 HS + 2 CN + 2 TARIC. Exports use the 8-digit CN code.", es: "6 SA + 2 NC + 2 TARIC. En exportación se usa la NC de 8 dígitos." },
  },
  {
    q: { en: "Which Incoterm is the only one where the seller unloads at destination?", es: "¿En qué Incoterm descarga el vendedor en destino?" },
    options: [{ en: "DAP", es: "DAP" }, { en: "DPU", es: "DPU" }, { en: "DDP", es: "DDP" }],
    answer: 1,
    why: { en: "DPU (Delivered at Place Unloaded) replaced DAT in 2020.", es: "DPU (Delivered at Place Unloaded) sustituyó a DAT en 2020." },
  },
  {
    q: { en: "A consumer orders 3 T-shirts and 1 watch from a non-EU shop for EUR 80 in December 2026. Flat duty?", es: "Un consumidor compra 3 camisetas y 1 reloj a una tienda de fuera de la UE por 80 EUR en diciembre de 2026. ¿Arancel fijo?" },
    options: [{ en: "EUR 0, under EUR 150", es: "0 EUR, no llega a 150" }, { en: "EUR 6", es: "6 EUR" }, { en: "EUR 12", es: "12 EUR" }],
    answer: 1,
    why: { en: "EUR 3 per distinct tariff item: T-shirts count once, the watch once. Plus EUR 2 handling fee per item since 1 Nov 2026.", es: "3 EUR por partida arancelaria distinta: las camisetas cuentan una vez y el reloj otra. Más 2 EUR de tasa por artículo desde el 1 nov 2026." },
  },
  {
    q: { en: "Which Incoterm requires ICC (A) all-risks insurance?", es: "¿Qué Incoterm exige un seguro ICC (A) a todo riesgo?" },
    options: [{ en: "CIF", es: "CIF" }, { en: "CIP", es: "CIP" }, { en: "DAP", es: "DAP" }],
    answer: 1,
    why: { en: "Since 2020, CIP requires ICC (A) and CIF keeps the minimum ICC (C).", es: "Desde 2020, CIP exige ICC (A) y CIF mantiene la mínima ICC (C)." },
  },
  {
    q: { en: "Which AEAT message replaced the air DSDT in 2026?", es: "¿Qué mensaje de la AEAT sustituyó a la DSDT aérea en 2026?" },
    options: [{ en: "G4", es: "G4" }, { en: "H7", es: "H7" }, { en: "EXS", es: "EXS" }],
    answer: 0,
    why: { en: "G4 is the temporary storage declaration; air DSDT closed on 9 Mar 2026.", es: "G4 es la declaración de depósito temporal; la DSDT aérea cerró el 9 mar 2026." },
  },
  {
    q: { en: "With indirect representation, who is liable for the customs debt?", es: "Con representación indirecta, ¿quién responde de la deuda aduanera?" },
    options: [{ en: "Only the importer", es: "Solo el importador" }, { en: "Only the representative", es: "Solo el representante" }, { en: "Both, jointly", es: "Ambos, solidariamente" }],
    answer: 2,
    why: { en: "The indirect representative acts in its own name and is a debtor together with the importer (art. 77(3) UCC).", es: "El representante indirecto actúa en nombre propio y es deudor junto al importador (art. 77.3 CAU)." },
  },
  {
    q: { en: "What proves the VAT exemption of an export from Spain?", es: "¿Qué justifica la exención de IVA de una exportación desde España?" },
    options: [{ en: "The commercial invoice", es: "La factura comercial" }, { en: "The exit confirmation in AES", es: "La confirmación de salida en AES" }, { en: "The bill of lading alone", es: "Solo el conocimiento de embarque" }],
    answer: 1,
    why: { en: "The exit notification closes the export declaration and supports art. 21 of the VAT Act.", es: "La notificación de salida cierra la exportación y justifica el art. 21 de la Ley del IVA." },
  },
  {
    q: { en: "Is the EUR 2 Union Handling Fee part of the import VAT base?", es: "¿La tasa de gestión de 2 EUR forma parte de la base del IVA de importación?" },
    options: [{ en: "Yes", es: "Sí" }, { en: "No", es: "No" }],
    answer: 1,
    why: { en: "AEAT guidance (Oct 2026): the handling fee is not part of the VAT base; the EUR 3 Union duty is.", es: "Según la AEAT (oct 2026): la tasa de gestión no forma parte de la base del IVA; el arancel de 3 EUR sí." },
  },
  {
    q: { en: "Why is FCA usually better than FOB for containers?", es: "¿Por qué suele ser mejor FCA que FOB con contenedores?" },
    options: [{ en: "It is cheaper by law", es: "Por ley es más barato" }, { en: "Risk passes when the box is handed over at the terminal, not on board", es: "El riesgo pasa al entregar el contenedor en la terminal, no a bordo" }, { en: "FOB is not valid for sea freight", es: "FOB no vale para marítimo" }],
    answer: 1,
    why: { en: "The seller loses control of the container at the terminal, days before it is loaded. FCA matches risk to that handover.", es: "El vendedor pierde el control del contenedor en la terminal, días antes de cargarlo. FCA hace coincidir el riesgo con esa entrega." },
  },
];
