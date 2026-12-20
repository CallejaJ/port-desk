import type { L } from "../types";

export type GlossaryCategory = "customs" | "port" | "transport" | "trade" | "tax";

export interface GlossaryEntry {
  term: string;
  cat: GlossaryCategory;
  def: L;
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = ["customs", "port", "transport", "trade", "tax"];

/** Port, customs, transport, trade and tax terms, sorted alphabetically by term. */
export const GLOSSARY: GlossaryEntry[] = [
  {
    term: "Additional code",
    cat: "customs",
    def: {
      en: "Four-character TARIC code added after the 10 digits to apply a measure to one exporter, product type or end use, typical of anti-dumping duties.",
      es: "Código TARIC de cuatro caracteres que se añade tras los 10 dígitos para aplicar una medida a un exportador, tipo de producto o destino concreto; habitual en los derechos antidumping.",
    },
  },
  {
    term: "ADR / IMDG / IATA DGR",
    cat: "transport",
    def: {
      en: "Dangerous goods rules by mode: ADR for road, IMDG Code for sea and IATA Dangerous Goods Regulations for air. They set classes, UN numbers, packaging and labels.",
      es: "Normas de mercancías peligrosas por modo: ADR por carretera, Código IMDG por mar y reglamento IATA DGR por aire. Fijan clases, números ONU, embalajes y etiquetas.",
    },
  },
  {
    term: "ADT",
    cat: "customs",
    def: {
      en: "Almacén de Depósito Temporal: authorised facility where non-Union goods wait under customs supervision, for up to 90 days, until they are placed under a procedure or re-exported (art. 149 UCC).",
      es: "Almacén de Depósito Temporal: instalación autorizada donde la mercancía no de la Unión espera bajo vigilancia aduanera, hasta 90 días, hasta que se incluye en un régimen o se reexporta (art. 149 CAU).",
    },
  },
  {
    term: "AEO / OEA",
    cat: "customs",
    def: {
      en: "Authorised Economic Operator: EU status for reliable operators. AEOC gives customs simplifications, AEOS security benefits such as fewer controls and reduced ENS data. Recognised by partners such as the US, China, Japan and the UK.",
      es: "Operador Económico Autorizado: estatuto de la UE para operadores fiables. El OEAC da simplificaciones aduaneras y el OEAS ventajas de seguridad, como menos controles y menos datos en la ENS. Lo reconocen socios como EE. UU., China, Japón o el Reino Unido.",
    },
  },
  {
    term: "AES / ECS2",
    cat: "customs",
    def: {
      en: "Automated Export System: the EU export and exit system. In Spain the AEAT runs it; the exit office confirms the goods left and the exporter gets the electronic proof of exit.",
      es: "Sistema automatizado de exportación de la UE. En España lo gestiona la AEAT; la aduana de salida confirma que la mercancía salió y el exportador obtiene la prueba electrónica de salida.",
    },
  },
  {
    term: "Anti-dumping duty",
    cat: "customs",
    def: {
      en: "Extra duty on goods sold in the EU below their normal value, set by Commission regulation for a given origin and often per exporter through TARIC additional codes. Countervailing duties do the same against subsidies.",
      es: "Derecho adicional sobre mercancía vendida en la UE por debajo de su valor normal, fijado por reglamento de la Comisión para un origen y a menudo por exportador mediante códigos adicionales TARIC. Los derechos compensatorios hacen lo mismo frente a subvenciones.",
    },
  },
  {
    term: "ATA Carnet",
    cat: "customs",
    def: {
      en: "International customs document for temporary admission of professional equipment, commercial samples and goods for fairs without paying duties or lodging a guarantee at each border. Issued in Spain by the Chambers of Commerce.",
      es: "Documento aduanero internacional para la importación temporal de material profesional, muestras comerciales y mercancía para ferias sin pagar derechos ni prestar garantía en cada frontera. En España lo emiten las Cámaras de Comercio.",
    },
  },
  {
    term: "AWB / HAWB / MAWB",
    cat: "transport",
    def: {
      en: "Air waybill: the air transport contract and receipt, not a document of title. The MAWB is issued by the airline to the forwarder; the HAWB by the forwarder to the shipper.",
      es: "Conocimiento aéreo: contrato y recibo del transporte aéreo, no es título de propiedad. La aerolínea emite el MAWB al transitario y el transitario emite el HAWB al cargador.",
    },
  },
  {
    term: "B/L",
    cat: "transport",
    def: {
      en: "Bill of lading: receipt, evidence of the contract of carriage and document of title for sea freight. Whoever holds the original negotiable B/L can claim the goods.",
      es: "Conocimiento de embarque: recibo, prueba del contrato de transporte y título de propiedad en marítimo. Quien tiene el original negociable puede reclamar la mercancía.",
    },
  },
  {
    term: "BAF / CAF",
    cat: "transport",
    def: {
      en: "Surcharges added to sea freight: bunker adjustment factor for fuel price changes and currency adjustment factor for exchange rate changes.",
      es: "Recargos sobre el flete marítimo: BAF por variación del precio del combustible y CAF por variación del tipo de cambio.",
    },
  },
  {
    term: "BCP / PCF",
    cat: "port",
    def: {
      en: "Border Control Post (Puesto de Control Fronterizo) at a port or airport where veterinary and plant health checks are done before customs release.",
      es: "Puesto de Control Fronterizo de un puerto o aeropuerto donde se hacen los controles veterinarios y fitosanitarios antes del levante aduanero.",
    },
  },
  {
    term: "BOI / IVO",
    cat: "customs",
    def: {
      en: "Binding Origin Information: a customs decision on the origin of a product, binding in the EU for three years. Useful before signing contracts that rely on a preferential duty.",
      es: "Información Vinculante en materia de Origen: decisión aduanera sobre el origen de un producto, vinculante en la UE durante tres años. Útil antes de firmar contratos que dependen de un arancel preferencial.",
    },
  },
  {
    term: "Break bulk",
    cat: "port",
    def: {
      en: "General cargo shipped in pieces, bundles or crates (steel, machinery, project cargo) and handled one by one, not in containers.",
      es: "Carga general que se embarca en piezas, fardos o cajas (acero, maquinaria, carga de proyecto) y se manipula una a una, sin contenedor.",
    },
  },
  {
    term: "BTI / IAV",
    cat: "customs",
    def: {
      en: "Binding Tariff Information: a customs decision on the classification of a product, binding in the whole EU for three years. Requested in Spain from the AEAT through the EBTI system.",
      es: "Información Arancelaria Vinculante: decisión aduanera sobre la clasificación de un producto, vinculante en toda la UE durante tres años. En España se solicita a la AEAT mediante el sistema EBTI.",
    },
  },
  {
    term: "Bulk / Granel",
    cat: "port",
    def: {
      en: "Cargo loaded loose into the hold: dry bulk (cereals, coal, clinker) or liquid bulk (oil, chemicals). Usually shipped under charter party and the sea-only Incoterms.",
      es: "Carga que se embarca suelta en la bodega: granel sólido (cereal, carbón, clínker) o líquido (petróleo, químicos). Suele ir con póliza de fletamento y con los Incoterms solo marítimos.",
    },
  },
  {
    term: "CBAM",
    cat: "customs",
    def: {
      en: "Carbon Border Adjustment Mechanism: carbon price on imports of iron and steel, aluminium, cement, fertilisers, hydrogen and electricity. In the definitive period, from 2026, only authorised CBAM declarants may import above the 50-tonne yearly threshold.",
      es: "Mecanismo de Ajuste en Frontera por Carbono: precio del carbono para importaciones de hierro y acero, aluminio, cemento, fertilizantes, hidrógeno y electricidad. En el periodo definitivo, desde 2026, solo los declarantes CBAM autorizados pueden importar por encima del umbral anual de 50 toneladas.",
    },
  },
  {
    term: "Certificate of origin",
    cat: "trade",
    def: {
      en: "Document that states the non-preferential origin of goods, issued in Spain by the Chambers of Commerce. Some buyers, banks or countries require it even without a duty preference.",
      es: "Documento que acredita el origen no preferencial de la mercancía, emitido en España por las Cámaras de Comercio. Algunos compradores, bancos o países lo exigen aunque no haya preferencia arancelaria.",
    },
  },
  {
    term: "Chargeable weight",
    cat: "transport",
    def: {
      en: "Weight on which freight is charged: the greater of actual and volume weight. Air usually uses 1 m³ = 167 kg, road 1 m³ = 333 kg and sea LCL 1 m³ = 1 tonne.",
      es: "Peso sobre el que se cobra el flete: el mayor entre el real y el volumétrico. En aéreo se suele usar 1 m³ = 167 kg, en carretera 1 m³ = 333 kg y en grupaje marítimo 1 m³ = 1 tonelada.",
    },
  },
  {
    term: "CHED / DSCE",
    cat: "customs",
    def: {
      en: "Common Health Entry Document filed in TRACES for animals, products of animal origin, plants and certain food and feed before they reach the Border Control Post.",
      es: "Documento Sanitario Común de Entrada que se presenta en TRACES para animales, productos de origen animal, vegetales y ciertos alimentos y piensos antes de que lleguen al Puesto de Control Fronterizo.",
    },
  },
  {
    term: "CIM",
    cat: "transport",
    def: {
      en: "Consignment note for international rail freight under the CIM Uniform Rules (COTIF).",
      es: "Carta de porte del transporte internacional de mercancías por ferrocarril según las Reglas Uniformes CIM (COTIF).",
    },
  },
  {
    term: "Circuito verde / naranja / rojo",
    cat: "customs",
    def: {
      en: "AEAT risk channels for a declaration: green means automatic release, orange a documentary check and red a physical inspection of the goods.",
      es: "Circuitos de riesgo de la AEAT para una declaración: verde supone levante automático, naranja un control documental y rojo un reconocimiento físico de la mercancía.",
    },
  },
  {
    term: "CITES",
    cat: "customs",
    def: {
      en: "Convention on trade in endangered species. Import or export of listed animals, plants and products made from them needs a CITES permit checked at the border.",
      es: "Convenio sobre el comercio de especies amenazadas. Importar o exportar animales, plantas y productos de especies incluidas exige un permiso CITES que se comprueba en frontera.",
    },
  },
  {
    term: "CMR",
    cat: "transport",
    def: {
      en: "Consignment note for international road freight under the CMR Convention. It also limits the carrier's liability to 8.33 SDR per kilo of gross weight lost or damaged.",
      es: "Carta de porte del transporte internacional por carretera según el Convenio CMR. También limita la responsabilidad del transportista a 8,33 DEG por kilo bruto perdido o dañado.",
    },
  },
  {
    term: "CN / NC",
    cat: "customs",
    def: {
      en: "Combined Nomenclature: the EU 8-digit goods code built on the 6-digit HS, updated every year by Commission regulation. It sets the conventional duty rates.",
      es: "Nomenclatura Combinada: código de 8 dígitos de la UE construido sobre el SA de 6 dígitos, actualizado cada año por reglamento de la Comisión. Fija los tipos de derecho convencionales.",
    },
  },
  {
    term: "Commercial invoice",
    cat: "trade",
    def: {
      en: "Invoice from seller to buyer with price, Incoterm, currency and goods description. It is the starting point of the customs value and must accompany the declaration.",
      es: "Factura del vendedor al comprador con precio, Incoterm, divisa y descripción de la mercancía. Es el punto de partida del valor en aduana y acompaña a la declaración.",
    },
  },
  {
    term: "Consignatario de buques",
    cat: "port",
    def: {
      en: "Ship agent: represents the shipowner in a Spanish port, arranges the port call, pays port dues and files the manifest. Not the consignee of the goods.",
      es: "Agente que representa al naviero en un puerto español, organiza la escala, paga las tasas portuarias y presenta el manifiesto. No es el destinatario de la mercancía.",
    },
  },
  {
    term: "Consignee",
    cat: "port",
    def: {
      en: "Party to whom the goods are shipped and who receives them at destination, shown on the bill of lading.",
      es: "Parte a la que se envía la mercancía y que la recibe en destino, según figura en el conocimiento de embarque.",
    },
  },
  {
    term: "Container number",
    cat: "port",
    def: {
      en: "ISO 6346 code of a container: four letters (owner code ending in U), six digits and a check digit, for example MSCU1234565.",
      es: "Código ISO 6346 de un contenedor: cuatro letras (código del propietario terminado en U), seis dígitos y un dígito de control, por ejemplo MSCU1234565.",
    },
  },
  {
    term: "Customs debt / Deuda aduanera",
    cat: "customs",
    def: {
      en: "Obligation to pay import or export duty. For imports it usually arises when goods are released for free circulation (art. 77 UCC) and is notified to the debtor before payment.",
      es: "Obligación de pagar los derechos de importación o exportación. En la importación suele nacer al despachar la mercancía a libre práctica (art. 77 CAU) y se notifica al deudor antes del pago.",
    },
  },
  {
    term: "Customs representative",
    cat: "customs",
    def: {
      en: "Person who lodges declarations for others (art. 18 UCC). A direct representative acts in the name of the client; an indirect one in its own name and shares liability for the customs debt.",
      es: "Persona que presenta declaraciones por cuenta de otros (art. 18 CAU). El representante directo actúa en nombre del cliente; el indirecto en nombre propio y responde también de la deuda aduanera.",
    },
  },
  {
    term: "Customs status",
    cat: "customs",
    def: {
      en: "Whether goods are Union goods or non-Union goods. Union status must be proven when goods leave and re-enter the customs territory, for example by sea between two EU ports, with a T2L or the manifest.",
      es: "Condición de mercancía de la Unión o no de la Unión. Hay que acreditar el estatuto de la Unión cuando la mercancía sale y vuelve a entrar en el territorio aduanero, por ejemplo por mar entre dos puertos de la UE, con un T2L o el manifiesto.",
    },
  },
  {
    term: "Customs value / Valor en aduana",
    cat: "customs",
    def: {
      en: "Value on which ad valorem duty is charged: normally the transaction value of the goods, adjusted with the additions of art. 71 UCC (freight and insurance to the EU border, commissions, royalties) and the deductions of art. 72.",
      es: "Valor sobre el que se aplica el derecho ad valorem: normalmente el valor de transacción de la mercancía, ajustado con las adiciones del art. 71 CAU (flete y seguro hasta la frontera de la UE, comisiones, cánones) y las deducciones del art. 72.",
    },
  },
  {
    term: "Customs warehouse / Depósito aduanero",
    cat: "customs",
    def: {
      en: "Special storage procedure (code 71) where non-Union goods are kept without paying duty or import VAT and with no time limit, until they are released or re-exported.",
      es: "Régimen especial de depósito (código 71) en el que la mercancía no de la Unión se almacena sin pagar derechos ni IVA de importación y sin límite de tiempo, hasta su despacho o reexportación.",
    },
  },
  {
    term: "Cut-off",
    cat: "port",
    def: {
      en: "Deadline set by the line or the terminal to deliver the container, the VGM or the documents before the vessel closes. Cargo after the cut-off rolls to the next sailing.",
      es: "Hora límite que fija la naviera o la terminal para entregar el contenedor, la VGM o la documentación antes del cierre del buque. Lo que llega después pasa a la siguiente salida.",
    },
  },
  {
    term: "Declarant",
    cat: "customs",
    def: {
      en: "Person who lodges a customs declaration in its own name, or in whose name it is lodged. It is responsible for the accuracy of the data and, for imports, normally owes the customs debt.",
      es: "Persona que presenta una declaración aduanera en nombre propio o en cuyo nombre se presenta. Responde de la exactitud de los datos y, en la importación, normalmente es deudora de la deuda aduanera.",
    },
  },
  {
    term: "Delivery order",
    cat: "transport",
    def: {
      en: "Document from the line or its agent that authorises the holder to collect the goods from the terminal once freight is paid and the B/L surrendered.",
      es: "Documento de la naviera o su consignatario que autoriza al tenedor a retirar la mercancía de la terminal una vez pagado el flete y entregado el B/L.",
    },
  },
  {
    term: "Demurrage / Detention",
    cat: "port",
    def: {
      en: "Demurrage: charge for containers kept in the terminal beyond the free days. Detention: charge for keeping the carrier's container outside the terminal beyond the free days.",
      es: "Demora (demurrage): cargo por dejar el contenedor en la terminal más allá de los días libres. Detención (detention): cargo por tener el contenedor de la naviera fuera de la terminal más allá de los días libres.",
    },
  },
  {
    term: "Documentary collection / Remesa documentaria",
    cat: "trade",
    def: {
      en: "Payment method where banks exchange the shipping documents for payment (D/P) or for acceptance of a bill (D/A), under the ICC URC 522 rules. Cheaper than a letter of credit but without a bank guarantee.",
      es: "Medio de pago en el que los bancos entregan los documentos de embarque contra pago (D/P) o contra aceptación de una letra (D/A), según las reglas URC 522 de la CCI. Más barato que el crédito documentario pero sin garantía bancaria.",
    },
  },
  {
    term: "DSDT",
    cat: "customs",
    def: {
      en: "Declaración Sumaria de Depósito Temporal: Spanish temporary storage declaration. The air DSDT closed on 9 March 2026 in favour of the G4 message; the sea DSDT coexists with G4 until the maritime single window.",
      es: "Declaración Sumaria de Depósito Temporal: declaración española de depósito temporal. La DSDT aérea cerró el 9 de marzo de 2026 a favor del mensaje G4; la marítima convive con el G4 hasta la ventanilla única marítima.",
    },
  },
  {
    term: "DUA / SAD",
    cat: "customs",
    def: {
      en: "Documento Único Administrativo: the customs declaration for import, export, transit and special procedures. It is filed electronically and its box 1/37 codes say which procedure applies.",
      es: "Documento Único Administrativo: la declaración aduanera de importación, exportación, tránsito y regímenes especiales. Se presenta de forma electrónica y sus códigos (casillas 1 y 37) indican el régimen aplicado.",
    },
  },
  {
    term: "Dual-use goods",
    cat: "customs",
    def: {
      en: "Goods, software and technology with both civil and military uses. Exporting them from the EU needs an authorisation under Regulation (EU) 2021/821; in Spain it is issued by the Secretaría de Estado de Comercio.",
      es: "Bienes, programas y tecnología con uso civil y militar. Exportarlos desde la UE exige autorización según el Reglamento (UE) 2021/821; en España la concede la Secretaría de Estado de Comercio.",
    },
  },
  {
    term: "EMCS",
    cat: "tax",
    def: {
      en: "Excise Movement and Control System: EU system that tracks alcohol, tobacco and energy products moving under excise duty suspension with an electronic administrative document (e-DA).",
      es: "Sistema de control de movimientos de impuestos especiales: sistema de la UE que sigue el alcohol, el tabaco y los hidrocarburos que circulan con impuestos suspendidos mediante un documento administrativo electrónico (e-DA).",
    },
  },
  {
    term: "EMSWe",
    cat: "port",
    def: {
      en: "European Maritime Single Window environment (Regulation (EU) 2019/1239): a single national entry point where ship and cargo reporting for a port call is filed once.",
      es: "Entorno europeo de ventanilla única marítima (Reglamento (UE) 2019/1239): punto de entrada nacional único donde se presentan una sola vez las declaraciones de buque y carga de una escala.",
    },
  },
  {
    term: "End use / Destino final",
    cat: "customs",
    def: {
      en: "Special procedure (code 44) that grants a reduced or zero duty if the goods are used for a specific purpose, such as aircraft parts or ship supplies, under customs supervision.",
      es: "Régimen especial (código 44) que concede un derecho reducido o nulo si la mercancía se destina a un uso concreto, como piezas de aeronaves o suministros a buques, bajo vigilancia aduanera.",
    },
  },
  {
    term: "ENS",
    cat: "customs",
    def: {
      en: "Entry Summary Declaration: safety and security data filed in ICS2 before goods reach the EU. The carrier is responsible, but forwarders and buyers may have to file part of the data (multiple filing).",
      es: "Declaración sumaria de entrada: datos de seguridad que se presentan en ICS2 antes de que la mercancía llegue a la UE. Responde el transportista, pero transitarios y compradores pueden tener que presentar parte de los datos (presentación múltiple).",
    },
  },
  {
    term: "EORI",
    cat: "customs",
    def: {
      en: "Economic Operators Registration and Identification number, needed for any customs formality in the EU. In Spain it is the NIF preceded by ES.",
      es: "Número de registro e identificación de operadores económicos, necesario para cualquier trámite aduanero en la UE. En España es el NIF precedido de ES.",
    },
  },
  {
    term: "ETA / ETD",
    cat: "port",
    def: {
      en: "Estimated time of arrival and of departure of a vessel, aircraft or truck. Many customs and port deadlines count from them.",
      es: "Hora estimada de llegada y de salida de un buque, avión o camión. Muchos plazos aduaneros y portuarios se cuentan a partir de ellas.",
    },
  },
  {
    term: "ETS surcharge",
    cat: "transport",
    def: {
      en: "Surcharge that lines add to sea freight to pass on the cost of the EU Emissions Trading System, which covers shipping from 2024.",
      es: "Recargo que las navieras añaden al flete marítimo para repercutir el coste del régimen de comercio de derechos de emisión de la UE, que incluye el transporte marítimo desde 2024.",
    },
  },
  {
    term: "EUDR",
    cat: "customs",
    def: {
      en: "EU Deforestation Regulation: operators placing cattle, cocoa, coffee, oil palm, rubber, soya, wood or derived products on the EU market must file a due diligence statement whose reference goes in the customs declaration.",
      es: "Reglamento de la UE sobre deforestación: quien comercialice ganado bovino, cacao, café, palma aceitera, caucho, soja, madera o sus derivados en la UE debe presentar una declaración de diligencia debida cuya referencia va en la declaración aduanera.",
    },
  },
  {
    term: "EUR.1",
    cat: "customs",
    def: {
      en: "Movement certificate that proves preferential origin in trade with several partner countries. Many agreements now accept a statement on origin by a registered exporter instead.",
      es: "Certificado de circulación que acredita el origen preferencial en el comercio con varios países socios. Muchos acuerdos aceptan ya en su lugar una declaración en factura de un exportador registrado.",
    },
  },
  {
    term: "Excise duties / Impuestos especiales",
    cat: "tax",
    def: {
      en: "Taxes on alcohol, tobacco, energy products and electricity, charged at import together with customs duty unless the goods move under suspension in EMCS.",
      es: "Impuestos sobre alcohol, tabaco, hidrocarburos y electricidad, que se cobran en la importación junto con el arancel salvo que la mercancía circule en régimen suspensivo en EMCS.",
    },
  },
  {
    term: "EXS",
    cat: "customs",
    def: {
      en: "Exit Summary Declaration, used when goods leave the EU without an export declaration, for example goods in transshipment leaving the port.",
      es: "Declaración sumaria de salida, cuando la mercancía sale de la UE sin declaración de exportación, por ejemplo mercancía en transbordo que sale del puerto.",
    },
  },
  {
    term: "FCL / LCL",
    cat: "transport",
    def: {
      en: "Full container load: the shipper uses a whole container. Less than container load: groupage, the cargo shares a container with other shippers and pays by volume or weight.",
      es: "Contenedor completo (FCL): el cargador usa todo el contenedor. Grupaje (LCL): la carga comparte contenedor con otros cargadores y paga por volumen o peso.",
    },
  },
  {
    term: "Feeder",
    cat: "port",
    def: {
      en: "Small container vessel that links a hub port with smaller ports, carrying boxes to or from the deep-sea mother vessel.",
      es: "Buque portacontenedores pequeño que une un puerto hub con puertos menores, llevando contenedores hacia o desde el buque nodriza oceánico.",
    },
  },
  {
    term: "Free time",
    cat: "port",
    def: {
      en: "Days the line or terminal allows to pick up or return a container without charge. After that, demurrage and detention apply.",
      es: "Días que la naviera o la terminal conceden para retirar o devolver un contenedor sin coste. Después se aplican demora y detención.",
    },
  },
  {
    term: "Free zone / Zona franca",
    cat: "customs",
    def: {
      en: "Enclosed area of the customs territory (such as Barcelona, Cádiz, Vigo or Las Palmas) where non-Union goods are stored or processed without duty or import VAT until they are released or re-exported.",
      es: "Zona cerrada del territorio aduanero (como Barcelona, Cádiz, Vigo o Las Palmas) donde la mercancía no de la Unión se almacena o transforma sin derechos ni IVA de importación hasta su despacho o reexportación.",
    },
  },
  {
    term: "Freight forwarder / Transitario",
    cat: "transport",
    def: {
      en: "Company that organises transport, groupage, documents and often customs clearance for the shipper, contracting carriers in its own name.",
      es: "Empresa que organiza el transporte, el grupaje, la documentación y a menudo el despacho aduanero por cuenta del cargador, contratando a los transportistas en nombre propio.",
    },
  },
  {
    term: "G3 / G4 / G5",
    cat: "customs",
    def: {
      en: "AEAT messages for goods arriving in Spain: G3 presentation of goods to customs, G4 temporary storage declaration and G5 movements of goods between temporary storage facilities.",
      es: "Mensajes de la AEAT para la mercancía que llega a España: G3 presentación de mercancías a la aduana, G4 declaración de depósito temporal y G5 movimientos entre almacenes de depósito temporal.",
    },
  },
  {
    term: "GIR / RGI",
    cat: "customs",
    def: {
      en: "General Interpretative Rules: the six rules that decide how any product is classified in the HS, CN and TARIC. Rule 1 (the wording of headings and notes) always comes first.",
      es: "Reglas Generales Interpretativas: las seis reglas que deciden cómo se clasifica cualquier producto en el SA, la NC y el TARIC. La regla 1 (texto de las partidas y notas) siempre va primero.",
    },
  },
  {
    term: "Guarantee / Garantía",
    cat: "customs",
    def: {
      en: "Security that covers a customs debt that may arise, required for transit, temporary storage, customs warehousing or deferred payment. It can be a deposit, a bank guarantee or a comprehensive guarantee.",
      es: "Seguridad que cubre una deuda aduanera que pueda nacer, exigida en tránsito, depósito temporal, depósito aduanero o pago aplazado. Puede ser un depósito, un aval bancario o una garantía global.",
    },
  },
  {
    term: "H7",
    cat: "customs",
    def: {
      en: "Reduced customs declaration data set for low-value e-commerce consignments up to EUR 150, used for parcels released for free circulation.",
      es: "Conjunto reducido de datos de declaración para envíos de comercio electrónico de bajo valor hasta 150 EUR, usado para los paquetes que se despachan a libre práctica.",
    },
  },
  {
    term: "HS / SA",
    cat: "customs",
    def: {
      en: "Harmonized System of the World Customs Organization: the 6-digit goods code shared by more than 200 countries, revised about every five years (HS 2022 is in force; HS 2028 is next).",
      es: "Sistema Armonizado de la Organización Mundial de Aduanas: código de 6 dígitos común a más de 200 países, revisado cada cinco años aproximadamente (rige el SA 2022; el siguiente es el SA 2028).",
    },
  },
  {
    term: "ICS2",
    cat: "customs",
    def: {
      en: "Import Control System 2: the EU pre-arrival safety and security system for all transport modes. Customs analyse the ENS data and can issue a do-not-load request before the goods are loaded.",
      es: "Import Control System 2: sistema de la UE de seguridad previa a la llegada para todos los modos de transporte. La aduana analiza los datos de la ENS y puede ordenar que no se cargue la mercancía antes de embarcarla.",
    },
  },
  {
    term: "IGIC / AIEM",
    cat: "tax",
    def: {
      en: "Canary Islands taxes: the Canaries are in the EU customs territory but outside the VAT area, so imports pay IGIC instead of VAT, plus AIEM on certain goods.",
      es: "Impuestos canarios: Canarias está en el territorio aduanero de la UE pero fuera del ámbito del IVA, así que la importación paga IGIC en lugar de IVA, más el AIEM en ciertas mercancías.",
    },
  },
  {
    term: "Import VAT / IVA de importación",
    cat: "tax",
    def: {
      en: "VAT charged by customs on goods entering Spain. Its base is the customs value plus duties and the costs up to the first destination in Spain (art. 83 Ley 37/1992).",
      es: "IVA que cobra la aduana sobre la mercancía que entra en España. Su base es el valor en aduana más los derechos y los gastos hasta el primer destino en España (art. 83 Ley 37/1992).",
    },
  },
  {
    term: "Incoterms®",
    cat: "trade",
    def: {
      en: "ICC rules that say who arranges and pays each part of the transport and where risk passes from seller to buyer. The current version is Incoterms® 2020, with 11 rules.",
      es: "Reglas de la CCI que indican quién contrata y paga cada parte del transporte y dónde pasa el riesgo del vendedor al comprador. La versión vigente es Incoterms® 2020, con 11 reglas.",
    },
  },
  {
    term: "Institute Cargo Clauses",
    cat: "trade",
    def: {
      en: "Standard cargo insurance terms: clauses A (all risks with exclusions), B and C (named risks only). Under Incoterms 2020, CIP requires A cover and CIF at least C cover.",
      es: "Cláusulas estándar del seguro de mercancías: A (todo riesgo con exclusiones), B y C (solo riesgos nombrados). Con Incoterms 2020, CIP exige cobertura A y CIF como mínimo la C.",
    },
  },
  {
    term: "Inward processing / Perfeccionamiento activo",
    cat: "customs",
    def: {
      en: "Special procedure (code 51) to import non-Union goods without duty or import VAT, process them in the EU and re-export the products.",
      es: "Régimen especial (código 51) para importar mercancía no de la Unión sin derechos ni IVA de importación, transformarla en la UE y reexportar los productos.",
    },
  },
  {
    term: "IOSS",
    cat: "customs",
    def: {
      en: "Import One-Stop Shop: lets sellers and marketplaces collect VAT at checkout on B2C goods up to EUR 150, so the parcel is cleared without paying import VAT at the border.",
      es: "Ventanilla única de importación: permite a vendedores y plataformas cobrar el IVA en la venta B2C de productos hasta 150 EUR, de modo que el paquete se despacha sin pagar IVA de importación en frontera.",
    },
  },
  {
    term: "IPSI",
    cat: "tax",
    def: {
      en: "Tax on production, services and imports of Ceuta and Melilla, which are outside the EU customs territory and the VAT area.",
      es: "Impuesto sobre la producción, los servicios y la importación de Ceuta y Melilla, que están fuera del territorio aduanero de la UE y del ámbito del IVA.",
    },
  },
  {
    term: "ISPS Code",
    cat: "port",
    def: {
      en: "International Ship and Port Facility Security Code (SOLAS chapter XI-2): security plans and levels for ships and port terminals.",
      es: "Código internacional para la protección de los buques y de las instalaciones portuarias (capítulo XI-2 de SOLAS): planes y niveles de protección de buques y terminales.",
    },
  },
  {
    term: "Laytime / Plancha",
    cat: "port",
    def: {
      en: "Time allowed in a charter party to load or unload a vessel. Exceeding it costs demurrage to the charterer; finishing early may earn despatch.",
      es: "Tiempo pactado en una póliza de fletamento para cargar o descargar el buque. Si se supera, el fletador paga demora; si se acaba antes, puede cobrar despacho.",
    },
  },
  {
    term: "Letter of credit / Crédito documentario",
    cat: "trade",
    def: {
      en: "Bank undertaking to pay the seller when it presents documents that comply with the credit's terms, under the ICC UCP 600 rules. Discrepancies in the documents can block payment.",
      es: "Compromiso del banco de pagar al vendedor cuando presente documentos conformes con los términos del crédito, según las reglas UCP 600 de la CCI. Las discrepancias en los documentos pueden bloquear el pago.",
    },
  },
  {
    term: "Levante",
    cat: "customs",
    def: {
      en: "Release: the moment customs lets the declarant dispose of the goods for the purposes of the procedure declared. In Spain it is notified electronically with the release message.",
      es: "Momento en que la aduana permite al declarante disponer de la mercancía para los fines del régimen declarado. En España se notifica de forma electrónica con el mensaje de levante.",
    },
  },
  {
    term: "Lo-Lo / Ro-Ro",
    cat: "port",
    def: {
      en: "Lift-on/lift-off: cargo loaded by crane, as with containers. Roll-on/roll-off: cargo driven on board on its own wheels or on trailers, as on ferries and car carriers.",
      es: "Lift-on/lift-off: carga que se embarca con grúa, como los contenedores. Roll-on/roll-off: carga que entra rodando por sus medios o en remolques, como en ferris y buques de coches.",
    },
  },
  {
    term: "Low-value consignments",
    cat: "customs",
    def: {
      en: "Goods up to EUR 150 sent to consumers. The duty relief for them is being removed; from 1 July 2026 an interim flat duty of EUR 3 per tariff item applies, and a EUR 2 handling fee per item from 1 November 2026.",
      es: "Envíos a consumidores de hasta 150 EUR. Su franquicia de derechos se está eliminando; desde el 1 de julio de 2026 se aplica un derecho fijo transitorio de 3 EUR por partida arancelaria y, desde el 1 de noviembre de 2026, una tasa de gestión de 2 EUR por partida.",
    },
  },
  {
    term: "Manifest",
    cat: "port",
    def: {
      en: "List of all cargo on a vessel or aircraft. In Spain the sea manifest is sent to customs through the port single window before arrival.",
      es: "Lista de toda la carga del buque o aeronave. En España el manifiesto marítimo se envía a la aduana por la ventanilla única portuaria antes de la llegada.",
    },
  },
  {
    term: "MRN",
    cat: "customs",
    def: {
      en: "Movement Reference Number: unique 18-character number customs gives to each accepted declaration, used to follow it in every later message.",
      es: "Número de referencia del movimiento de 18 caracteres que la aduana asigna a cada declaración admitida y que identifica la operación en todos los mensajes posteriores.",
    },
  },
  {
    term: "Multimodal / Intermodal",
    cat: "transport",
    def: {
      en: "Multimodal: door-to-door transport with several modes under one contract. Intermodal: the same loading unit (container, swap body) moves between modes without handling the goods.",
      es: "Multimodal: transporte puerta a puerta con varios modos bajo un solo contrato. Intermodal: la misma unidad de carga (contenedor, caja móvil) cambia de modo sin manipular la mercancía.",
    },
  },
  {
    term: "NCTS",
    cat: "customs",
    def: {
      en: "New Computerised Transit System for T1 and T2 transit declarations across the EU and the Common Transit Convention countries. Phase 6 lets the transit declaration also carry the ENS data.",
      es: "Nuevo sistema informatizado de tránsito para declaraciones T1 y T2 en la UE y en los países del Convenio de tránsito común. La fase 6 permite que la declaración de tránsito incluya también los datos de la ENS.",
    },
  },
  {
    term: "NVOCC",
    cat: "transport",
    def: {
      en: "Non-vessel operating common carrier: a forwarder that issues its own house B/L and acts as carrier to the shipper without operating ships.",
      es: "Transportista que no opera buques: un transitario que emite su propio B/L house y actúa como porteador ante el cargador sin tener barcos.",
    },
  },
  {
    term: "OOG",
    cat: "port",
    def: {
      en: "Out of gauge: cargo that exceeds the dimensions of a standard container and travels on flat racks or open tops with extra cost and planning.",
      es: "Fuera de gálibo: carga que excede las medidas de un contenedor estándar y viaja en flat rack u open top con coste y planificación adicionales.",
    },
  },
  {
    term: "Outward processing / Perfeccionamiento pasivo",
    cat: "customs",
    def: {
      en: "Special procedure (code 21) to export Union goods temporarily for processing or repair abroad and re-import the products with total or partial duty relief.",
      es: "Régimen especial (código 21) para exportar temporalmente mercancía de la Unión, transformarla o repararla fuera y reimportar los productos con exención total o parcial de derechos.",
    },
  },
  {
    term: "Packing list",
    cat: "trade",
    def: {
      en: "List of packages with contents, weights and dimensions. Used by the carrier, the terminal and customs for physical checks.",
      es: "Lista de bultos con su contenido, pesos y medidas. La usan el transportista, la terminal y la aduana en los reconocimientos físicos.",
    },
  },
  {
    term: "PLACI",
    cat: "customs",
    def: {
      en: "Pre-Loading Advance Cargo Information: minimum air ENS data (seven data elements) sent before the goods are loaded on the aircraft at the last point of departure.",
      es: "Información anticipada previa a la carga: datos mínimos de la ENS aérea (siete elementos) que se envían antes de cargar la mercancía en el avión en el último punto de salida.",
    },
  },
  {
    term: "Port Authority / Autoridad Portuaria",
    cat: "port",
    def: {
      en: "Public body that manages a Spanish port of general interest and charges port fees; the 28 port authorities are coordinated by Puertos del Estado.",
      es: "Organismo público que gestiona un puerto español de interés general y cobra las tasas portuarias; las 28 autoridades portuarias las coordina Puertos del Estado.",
    },
  },
  {
    term: "Port Community System",
    cat: "port",
    def: {
      en: "Platform where port operators (terminals, lines, agents, forwarders, hauliers, customs) exchange messages, such as Portic in Barcelona or ValenciaportPCS.",
      es: "Plataforma donde los operadores del puerto (terminales, navieras, consignatarios, transitarios, transportistas, aduana) intercambian mensajes, como Portic en Barcelona o ValenciaportPCS.",
    },
  },
  {
    term: "Pre-carriage / Main carriage / On-carriage",
    cat: "transport",
    def: {
      en: "The legs of a shipment: from the seller to the port or airport of departure, the international leg, and from the arrival port to the buyer.",
      es: "Los tramos de un envío: del vendedor al puerto o aeropuerto de salida, el tramo internacional y del puerto de llegada al comprador.",
    },
  },
  {
    term: "Preferential origin",
    cat: "customs",
    def: {
      en: "Origin that gives a reduced or zero duty under a trade agreement or the GSP. It depends on the agreement's product-specific rules and must be proven with a statement on origin, EUR.1 or similar.",
      es: "Origen que da un derecho reducido o nulo según un acuerdo comercial o el SPG. Depende de las reglas específicas por producto del acuerdo y se acredita con una declaración de origen, un EUR.1 o similar.",
    },
  },
  {
    term: "Procedure 40 / 42",
    cat: "customs",
    def: {
      en: "Release for free circulation: 40 with payment of import VAT in Spain; 42 with VAT exemption because the goods are sent straight on to a buyer in another EU country.",
      es: "Despacho a libre práctica: 40 con pago del IVA de importación en España; 42 con exención de IVA porque la mercancía se envía directamente a un comprador de otro país de la UE.",
    },
  },
  {
    term: "Proforma invoice",
    cat: "trade",
    def: {
      en: "Advance invoice used to quote, to open a letter of credit or to arrange an import licence. It does not replace the commercial invoice for customs.",
      es: "Factura previa que sirve para ofertar, abrir un crédito documentario o tramitar una licencia de importación. No sustituye a la factura comercial ante la aduana.",
    },
  },
  {
    term: "Reefer",
    cat: "port",
    def: {
      en: "Refrigerated container with its own cooling unit, plugged in at the terminal and on board to keep a set temperature.",
      es: "Contenedor frigorífico con equipo de frío propio, que se conecta a la corriente en la terminal y a bordo para mantener la temperatura fijada.",
    },
  },
  {
    term: "REX",
    cat: "customs",
    def: {
      en: "Registered Exporter system: exporters registered once can certify preferential origin with a statement on the invoice instead of an EUR.1 certificate.",
      es: "Sistema de exportador registrado: el exportador inscrito una vez puede acreditar el origen preferencial con una declaración en la factura en lugar de un certificado EUR.1.",
    },
  },
  {
    term: "Sea waybill",
    cat: "transport",
    def: {
      en: "Non-negotiable sea transport document: the named consignee collects the goods without presenting an original, so it suits trusted buyers and intra-group shipments.",
      es: "Documento de transporte marítimo no negociable: el destinatario designado retira la mercancía sin presentar un original, por lo que conviene con compradores de confianza y envíos dentro del grupo.",
    },
  },
  {
    term: "Shipper / Cargador",
    cat: "trade",
    def: {
      en: "Party that contracts the carriage and hands the goods to the carrier, named on the transport document. Under EXW or FCA the buyer may contract the carriage while the seller still hands over the goods.",
      es: "Parte que contrata el transporte y entrega la mercancía al porteador, según figura en el documento de transporte. Con EXW o FCA el comprador puede contratar el transporte aunque el vendedor entregue la mercancía.",
    },
  },
  {
    term: "SOIVRE",
    cat: "customs",
    def: {
      en: "Spanish inspection service of the Secretaría de Estado de Comercio for quality and safety checks on fruit, vegetables and some industrial products at import and export.",
      es: "Servicio español de inspección de la Secretaría de Estado de Comercio para controles de calidad y seguridad de frutas, hortalizas y algunos productos industriales en importación y exportación.",
    },
  },
  {
    term: "Stevedore / Estibador",
    cat: "port",
    def: {
      en: "Company or worker that loads, unloads and stows cargo on the vessel within the terminal.",
      es: "Empresa o trabajador que carga, descarga y estiba la mercancía en el buque dentro de la terminal.",
    },
  },
  {
    term: "T-3 port fee",
    cat: "port",
    def: {
      en: "Tasa de la mercancía: Spanish port fee on goods loaded, unloaded or transshipped, charged by the Port Authority under the State Ports Act (RDL 2/2011) and usually passed on by the line or agent.",
      es: "Tasa de la mercancía: tasa portuaria española sobre la mercancía cargada, descargada o transbordada, que cobra la Autoridad Portuaria según la Ley de Puertos (RDL 2/2011) y que suelen repercutir la naviera o el consignatario.",
    },
  },
  {
    term: "T2L",
    cat: "customs",
    def: {
      en: "Document that proves the Union status of goods, for example containers shipped between two EU ports on a regular line that also calls outside the EU.",
      es: "Documento que acredita el estatuto de la Unión de la mercancía, por ejemplo contenedores enviados entre dos puertos de la UE en una línea que también hace escala fuera de la UE.",
    },
  },
  {
    term: "TARIC",
    cat: "customs",
    def: {
      en: "Integrated Tariff of the EU: 10-digit codes with every measure (third-country duty, preferences, quotas, anti-dumping, controls and document requirements) by origin and date.",
      es: "Arancel Integrado de la UE: códigos de 10 dígitos con todas las medidas (derecho de terceros países, preferencias, contingentes, antidumping, controles y documentos exigidos) por origen y fecha.",
    },
  },
  {
    term: "Tariff quota / Contingente",
    cat: "customs",
    def: {
      en: "Limited volume of goods that may be imported at a reduced or zero duty during a period. Most quotas are first come, first served, managed by the Commission under a 6-digit order number.",
      es: "Volumen limitado de mercancía que puede importarse con un derecho reducido o nulo durante un periodo. La mayoría se asignan por orden de llegada y los gestiona la Comisión con un número de orden de 6 dígitos.",
    },
  },
  {
    term: "Telex release",
    cat: "transport",
    def: {
      en: "Instruction from the carrier at origin to release the goods at destination without original B/Ls, once the originals are surrendered at origin.",
      es: "Instrucción del transportista en origen para entregar la mercancía en destino sin B/L originales, una vez entregados los originales en origen.",
    },
  },
  {
    term: "Temporary admission / Importación temporal",
    cat: "customs",
    def: {
      en: "Special procedure (code 53) for non-Union goods that come in for a limited time and leave unchanged, such as equipment for a fair, with total or partial duty relief.",
      es: "Régimen especial (código 53) para mercancía no de la Unión que entra por un tiempo limitado y sale sin cambios, como el material para una feria, con exención total o parcial de derechos.",
    },
  },
  {
    term: "TEU / FEU",
    cat: "port",
    def: {
      en: "Twenty-foot and forty-foot equivalent units: the standard measures of container capacity. One 40' container counts as 2 TEU.",
      es: "Unidades equivalentes a veinte y cuarenta pies: medidas estándar de capacidad en contenedores. Un contenedor de 40' cuenta como 2 TEU.",
    },
  },
  {
    term: "THC",
    cat: "port",
    def: {
      en: "Terminal Handling Charges: terminal costs to load or unload a container at origin (OTHC) or destination (DTHC). Who pays them depends on the Incoterm.",
      es: "Gastos de manipulación en terminal para cargar o descargar el contenedor en origen (OTHC) o destino (DTHC). Quién los paga depende del Incoterm.",
    },
  },
  {
    term: "TRACES",
    cat: "customs",
    def: {
      en: "EU online platform for sanitary and phytosanitary certificates and CHED documents for animals, plants, food and feed.",
      es: "Plataforma en línea de la UE para certificados sanitarios y fitosanitarios y documentos DSCE de animales, vegetales, alimentos y piensos.",
    },
  },
  {
    term: "Transit T1 / T2",
    cat: "customs",
    def: {
      en: "Moves goods under duty suspension between two customs offices: T1 for non-Union goods, T2 for Union goods passing through a non-EU country of the Common Transit Convention.",
      es: "Mueve mercancía con derechos suspendidos entre dos aduanas: T1 para mercancía no de la Unión y T2 para mercancía de la Unión que cruza un país no UE del Convenio de tránsito común.",
    },
  },
  {
    term: "Transshipment / Transbordo",
    cat: "port",
    def: {
      en: "Transfer of cargo from one vessel to another at an intermediate port, such as Algeciras or Valencia, without entering the local market.",
      es: "Paso de la carga de un buque a otro en un puerto intermedio, como Algeciras o Valencia, sin entrar en el mercado local.",
    },
  },
  {
    term: "UCC / CAU",
    cat: "customs",
    def: {
      en: "Union Customs Code, Regulation (EU) No 952/2013: the basic EU customs law, completed by a Delegated Act (2015/2446) and an Implementing Act (2015/2447).",
      es: "Código Aduanero de la Unión, Reglamento (UE) n.º 952/2013: la ley aduanera básica de la UE, completada por un Reglamento Delegado (2015/2446) y uno de Ejecución (2015/2447).",
    },
  },
  {
    term: "VAT deferral / IVA diferido",
    cat: "tax",
    def: {
      en: "Spanish option for businesses that file monthly VAT returns: import VAT is declared in the model 303 return instead of being paid at customs, so it does not cost cash.",
      es: "Opción española para empresas con declaración mensual de IVA: el IVA de importación se declara en el modelo 303 en lugar de pagarse en la aduana, de modo que no supone salida de caja.",
    },
  },
  {
    term: "VGM",
    cat: "port",
    def: {
      en: "Verified Gross Mass of a packed container, which the shipper must declare before loading under SOLAS; without it the terminal does not load the box.",
      es: "Masa bruta verificada del contenedor lleno, que el cargador debe declarar antes de cargar según SOLAS; sin ella la terminal no embarca el contenedor.",
    },
  },
];
