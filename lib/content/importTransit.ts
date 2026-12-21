import type { ProcessPhase } from "../types";

/**
 * Customs path of goods unloaded in a Spanish port: arrival and temporary
 * storage, then either release for free circulation or Union transit (T1).
 * Articles refer to the Union Customs Code (Regulation (EU) 952/2013).
 */
export const IMPORT_TRANSIT: ProcessPhase[] = [
  {
    title: { en: "Arrival in port", es: "Llegada a puerto" },
    where: { en: "Temporary storage, up to 90 days", es: "Depósito temporal, hasta 90 días" },
    steps: [
      { label: { en: "Arrival notification", es: "Notificación de llegada" }, who: { en: "Carrier, in ICS2 (art. 133)", es: "Transportista, en ICS2 (art. 133)" } },
      { label: { en: "Presentation of the goods (G3)", es: "Presentación de la mercancía (G3)" }, who: { en: "Customs office of entry (art. 139)", es: "Aduana de entrada (art. 139)" } },
      { label: { en: "Temporary storage declaration", es: "Declaración de depósito temporal" }, who: { en: "DSDT / G4, storage holder (art. 145)", es: "DSDT / G4, titular del ADT (art. 145)" } },
      { label: { en: "Goods in the ADT", es: "Mercancía en el ADT" }, who: { en: "90 days to choose a procedure (art. 149)", es: "90 días para asignar un régimen (art. 149)" } },
    ],
  },
  {
    title: { en: "Import here", es: "Importar aquí" },
    where: { en: "Release for free circulation", es: "Despacho a libre práctica" },
    steps: [
      { label: { en: "Customs declaration (DUA H1)", es: "Declaración aduanera (DUA H1)" }, who: { en: "Importer or representative (art. 158)", es: "Importador o representante (art. 158)" } },
      { label: { en: "Risk analysis: green, orange, red", es: "Análisis de riesgo: verde, naranja, rojo" }, who: { en: "Customs assigns the channel", es: "La aduana asigna el circuito" } },
      { label: { en: "Document or physical check", es: "Control documental o físico" }, who: { en: "Customs, BCP, SOIVRE, health (art. 188)", es: "Aduana, PCF, SOIVRE, sanidad (art. 188)" } },
      { label: { en: "Duty and VAT paid or secured", es: "Derechos e IVA: pago o garantía" }, who: { en: "Importer; VAT deferral if registered", es: "Importador; IVA diferido si está inscrito" } },
      { label: { en: "Release (levante)", es: "Levante" }, who: { en: "Customs (art. 194)", es: "Aduana (art. 194)" } },
      { label: { en: "Gate out of the terminal", es: "Salida de la terminal" }, who: { en: "With release and delivery order", es: "Con levante y orden de entrega" } },
    ],
  },
  {
    title: { en: "Or move in transit", es: "O seguir en tránsito" },
    where: { en: "Union transit T1, duties suspended", es: "Tránsito de la Unión T1, sin pagar derechos" },
    steps: [
      { label: { en: "Transit declaration T1 in NCTS", es: "Declaración de tránsito T1 en NCTS" }, who: { en: "Holder of the procedure (art. 226)", es: "Titular del régimen (art. 226)" } },
      { label: { en: "Guarantee for duty and VAT", es: "Garantía de derechos e IVA" }, who: { en: "Holder: individual or comprehensive", es: "Titular: individual o global" } },
      { label: { en: "Release for transit", es: "Levante para tránsito" }, who: { en: "Office of departure: MRN, seals, time limit", es: "Aduana de partida: MRN, precintos, plazo" } },
      { label: { en: "Carriage with the TAD", es: "Transporte con el DAT" }, who: { en: "Carrier, by the prescribed route", es: "Transportista, por la ruta prescrita" } },
      { label: { en: "Arrival at destination", es: "Llegada a destino" }, who: { en: "Office of destination or authorised consignee", es: "Aduana de destino o destinatario autorizado" } },
      { label: { en: "Procedure ended, guarantee released", es: "Ultimación y liberación de la garantía" }, who: { en: "Then a new procedure: import, warehouse", es: "Luego otro régimen: importación, depósito" } },
    ],
  },
];
