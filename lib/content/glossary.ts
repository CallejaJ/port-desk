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
    term: "Abandonment / Abandono",
    cat: "customs",
    def: {
      en: "The holder gives up goods to the State with customs consent, to avoid paying duties, or destroys them under supervision (art. 199 UCC). It is common with goods that are not worth clearing.",
      es: "El titular cede la mercancía al Estado con autorización de la aduana para no pagar derechos, o la destruye bajo vigilancia (art. 199 CAU). Es frecuente con mercancía que no compensa despachar.",
    },
  },
  {
    term: "Access2Markets",
    cat: "trade",
    def: {
      en: "European Commission portal that shows, for each product and country, the import duty, taxes, rules of origin, procedures and requirements for EU exports and imports.",
      es: "Portal de la Comisión Europea que muestra, por producto y país, el arancel, los impuestos, las reglas de origen, los trámites y los requisitos para exportar desde la UE e importar en ella.",
    },
  },
  {
    term: "Ad valorem duty",
    cat: "tax",
    def: {
      en: "Duty expressed as a percentage of the customs value, the most common type in the Common Customs Tariff. Example: 4.5% on a customs value of EUR 10,000 is EUR 450.",
      es: "Derecho expresado como porcentaje del valor en aduana, el tipo más frecuente del Arancel Aduanero Común. Ejemplo: un 4,5% sobre un valor en aduana de 10.000 EUR son 450 EUR.",
    },
  },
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
    term: "Assist / Prestación",
    cat: "customs",
    def: {
      en: "Goods or services the buyer supplies free or at reduced cost for producing the imported goods, such as moulds, tools or designs made outside the EU. Their value is added (art. 71(1)(b) UCC).",
      es: "Bienes o servicios que el comprador aporta gratis o a precio reducido para fabricar la mercancía importada, como moldes, herramientas o diseños hechos fuera de la UE. Su valor se suma (art. 71.1.b CAU).",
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
    term: "Authorised consignee / Destinatario autorizado",
    cat: "customs",
    def: {
      en: "Trader allowed to receive goods under transit at its own premises and end the procedure there, without taking them to the customs office of destination.",
      es: "Operador autorizado a recibir mercancía en tránsito en sus propias instalaciones y ultimar allí el régimen, sin llevarla a la aduana de destino.",
    },
  },
  {
    term: "Authorised consignor / Expedidor autorizado",
    cat: "customs",
    def: {
      en: "Trader allowed to start a transit movement from its own premises, with pre-authenticated documents, without presenting the goods at the customs office of departure.",
      es: "Operador autorizado a iniciar un tránsito desde sus propias instalaciones, con documentos preautenticados, sin presentar la mercancía en la aduana de partida.",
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
    term: "Bank guarantee / Aval bancario",
    cat: "trade",
    def: {
      en: "Bank promise to pay a beneficiary if its client does not meet an obligation, for example customs duty, an advance payment or contract performance. Customs accepts it as a guarantee for deferred payment.",
      es: "Promesa de un banco de pagar a un beneficiario si su cliente incumple una obligación, por ejemplo derechos de aduana, un anticipo o la ejecución de un contrato. La aduana lo admite como garantía para el pago aplazado.",
    },
  },
  {
    term: "Bayplan / Plano de estiba",
    cat: "port",
    def: {
      en: "Plan showing the position of each container on board by bay, row and tier. The terminal uses it to sequence crane moves; weights come from the VGM.",
      es: "Plano que muestra la posición de cada contenedor a bordo por bahía, fila y altura. La terminal lo usa para ordenar los movimientos de las grúas; los pesos salen del VGM.",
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
    term: "Berth / Atraque",
    cat: "port",
    def: {
      en: "Place along the quay where a ship moors to load and discharge. The terminal assigns a berth window, and a delay outside it can push the vessel to the back of the queue.",
      es: "Lugar del muelle donde amarra el buque para cargar y descargar. La terminal asigna una ventana de atraque, y un retraso fuera de ella puede mandar el buque al final de la cola.",
    },
  },
  {
    term: "Bill of exchange / Letra de cambio",
    cat: "trade",
    def: {
      en: "Written order by the seller to the buyer, or to a bank, to pay a set amount on demand or at a future date. It is often used with documentary collections against acceptance.",
      es: "Orden escrita del vendedor al comprador, o a un banco, para pagar un importe a la vista o en una fecha futura. Se usa a menudo en remesas documentarias contra aceptación.",
    },
  },
  {
    term: "Blank sailing",
    cat: "transport",
    def: {
      en: "Scheduled voyage that a carrier cancels or that skips a port, usually to cut capacity when demand falls. Cargo rolls to the next sailing.",
      es: "Salida programada que la naviera cancela o en la que omite un puerto, normalmente para reducir capacidad cuando cae la demanda. La carga pasa a la siguiente salida.",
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
    term: "Booking / Reserva",
    cat: "transport",
    def: {
      en: "Reservation of space on a vessel, flight or truck. For sea freight the carrier confirms the vessel, cut-offs and the depot where the shipper picks up the empty container.",
      es: "Reserva de espacio en un buque, vuelo o camión. En marítimo la naviera confirma el buque, los cut-offs y el depósito donde el cargador recoge el contenedor vacío.",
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
    term: "Bunkering / Suministro de combustible",
    cat: "port",
    def: {
      en: "Supply of fuel to ships, by barge, truck or pipeline. Algeciras is one of the largest bunkering ports in Europe, and LNG and methanol are growing.",
      es: "Suministro de combustible a buques, por gabarra, camión o tubería. Algeciras es uno de los mayores puertos de bunkering de Europa, y crecen el GNL y el metanol.",
    },
  },
  {
    term: "Call-off stock / Stock en consigna",
    cat: "trade",
    def: {
      en: "Goods moved to a warehouse in the buyer's Member State and taken out by the buyer when needed. A VAT simplification lets the transfer count as a supply only when the buyer takes them, within 12 months.",
      es: "Mercancía trasladada a un almacén en el Estado del comprador, que la retira cuando la necesita. Una simplificación del IVA hace que la entrega se produzca solo cuando el comprador la retira, en un máximo de 12 meses.",
    },
  },
  {
    term: "Capitanía Marítima",
    cat: "port",
    def: {
      en: "Spanish maritime administration office in each main port, under the Directorate General of Merchant Shipping. It handles maritime safety, ship dispatch and pollution control.",
      es: "Oficina de la administración marítima española en cada puerto principal, dependiente de la Dirección General de la Marina Mercante. Se ocupa de la seguridad marítima, el despacho de buques y la contaminación.",
    },
  },
  {
    term: "Cash in advance / Pago anticipado",
    cat: "trade",
    def: {
      en: "The buyer pays all or part of the price before the goods are shipped. It removes the seller's risk and moves it to the buyer, common with new customers or custom-made goods.",
      es: "El comprador paga todo o parte del precio antes del envío. Elimina el riesgo del vendedor y lo traslada al comprador; habitual con clientes nuevos o mercancía hecha a medida.",
    },
  },
  {
    term: "Cash to master",
    cat: "port",
    def: {
      en: "Cash the agent delivers to the master at the master's request, for crew wages or expenses on board. The master signs a receipt, and the amount goes to the disbursement account.",
      es: "Efectivo que el consignatario entrega al capitán a petición de este, para salarios de la tripulación o gastos a bordo. El capitán firma un recibo y el importe se carga en la cuenta de escala.",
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
    term: "CDS",
    cat: "customs",
    def: {
      en: "Customs Decisions System: EU platform where traders apply for and manage authorisations such as inward processing, customs warehousing, simplified declarations or guarantees.",
      es: "Customs Decisions System: plataforma de la UE donde los operadores solicitan y gestionan autorizaciones como perfeccionamiento activo, depósito aduanero, declaraciones simplificadas o garantías.",
    },
  },
  {
    term: "Centralised clearance / Despacho centralizado",
    cat: "customs",
    def: {
      en: "Lets a trader declare at the customs office where it is established while the goods are presented at another office, even in another Member State (art. 179 UCC).",
      es: "Permite declarar en la aduana donde está establecido el operador mientras la mercancía se presenta en otra aduana, incluso de otro Estado miembro (art. 179 CAU).",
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
    term: "CFS",
    cat: "port",
    def: {
      en: "Container Freight Station: warehouse where LCL cargo is loaded into or unloaded from shared containers. Import groupage is usually cleared and collected there.",
      es: "Container Freight Station: almacén donde se consolida o desconsolida la carga LCL en contenedores compartidos. El grupaje de importación suele despacharse y recogerse allí.",
    },
  },
  {
    term: "Chain transaction / Venta en cadena",
    cat: "trade",
    def: {
      en: "Successive sales of the same goods with a single transport. For VAT, the transport and the exemption are attributed to only one of the sales in the chain.",
      es: "Ventas sucesivas de la misma mercancía con un solo transporte. A efectos de IVA, el transporte y la exención se atribuyen a una sola de las ventas de la cadena.",
    },
  },
  {
    term: "Chamber of Commerce / Cámara de Comercio",
    cat: "trade",
    def: {
      en: "Spanish chambers issue non-preferential certificates of origin, ATA Carnets and legalise commercial documents for export, and offer training and foreign trade advice.",
      es: "Las cámaras españolas emiten certificados de origen no preferencial y cuadernos ATA, legalizan documentos comerciales para la exportación y ofrecen formación y asesoramiento en comercio exterior.",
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
    term: "Charter party / Póliza de fletamento",
    cat: "transport",
    def: {
      en: "Contract to hire a whole ship or part of it, used for bulk cargo. It sets the freight, laytime, demurrage and who pays for loading and discharge.",
      es: "Contrato para fletar un buque entero o parte de él, propio del granel. Fija el flete, la plancha, las demoras y quién paga la carga y la descarga.",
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
    term: "CISG / Convención de Viena",
    cat: "trade",
    def: {
      en: "UN Convention on Contracts for the International Sale of Goods (Vienna, 1980), in force in Spain since 1991. It applies by default to sales between parties in contracting states unless the contract excludes it.",
      es: "Convención de la ONU sobre los Contratos de Compraventa Internacional de Mercaderías (Viena, 1980), vigente en España desde 1991. Se aplica por defecto entre partes de Estados contratantes salvo que el contrato la excluya.",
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
    term: "Clean B/L / Conocimiento limpio",
    cat: "transport",
    def: {
      en: "Bill of lading with no clause stating damage or defects in the goods or packaging. Letters of credit normally require a clean on board bill of lading.",
      es: "Conocimiento de embarque sin cláusulas que indiquen daños o defectos en la mercancía o el embalaje. Los créditos documentarios suelen exigir un conocimiento limpio a bordo.",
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
    term: "Commercial agent / Agente comercial",
    cat: "trade",
    def: {
      en: "Independent intermediary who negotiates sales on behalf of the principal, for a commission, without buying the goods. In Spain the relationship is governed by Ley 12/1992.",
      es: "Intermediario independiente que negocia ventas por cuenta del principal a cambio de una comisión, sin comprar la mercancía. En España la relación se rige por la Ley 12/1992.",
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
    term: "Computed value / Valor calculado",
    cat: "customs",
    def: {
      en: "Valuation method built from the cost of materials and manufacture, plus the producer's profit and general expenses and the transport to the EU border (art. 74(2)(d) UCC).",
      es: "Método de valoración construido con el coste de materiales y fabricación, más el beneficio y gastos generales del productor y el transporte hasta la frontera de la UE (art. 74.2.d CAU).",
    },
  },
  {
    term: "Confirmed L/C / Crédito confirmado",
    cat: "trade",
    def: {
      en: "Letter of credit to which a second bank, usually in the seller's country, adds its own payment undertaking. It covers the risk of the issuing bank or the buyer's country.",
      es: "Crédito documentario al que un segundo banco, normalmente del país del vendedor, añade su propio compromiso de pago. Cubre el riesgo del banco emisor o del país del comprador.",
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
    term: "Consolidator / Consolidador",
    cat: "transport",
    def: {
      en: "Forwarder or NVOCC that groups cargo from several shippers into full containers or air pallets and issues its own house bills to each shipper.",
      es: "Transitario o NVOCC que agrupa carga de varios cargadores en contenedores completos o palés aéreos y emite su propio conocimiento house a cada uno.",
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
    term: "Container scanner / Escáner",
    cat: "port",
    def: {
      en: "X-ray or gamma-ray equipment that customs uses to check containers without opening them. A scan is a common first step on the orange or red channel.",
      es: "Equipo de rayos X o gamma con el que la aduana revisa contenedores sin abrirlos. El escaneo es un primer paso habitual en el circuito naranja o rojo.",
    },
  },
  {
    term: "Container seal / Precinto",
    cat: "transport",
    def: {
      en: "Numbered bolt seal fitted to the container doors after loading. High-security seals follow ISO 17712, and the number must match the B/L and the summary declaration.",
      es: "Precinto numerado que se coloca en las puertas del contenedor tras la carga. Los de alta seguridad cumplen ISO 17712, y su número debe coincidir con el B/L y la declaración sumaria.",
    },
  },
  {
    term: "Container yard / Patio",
    cat: "port",
    def: {
      en: "Terminal area where containers wait between the ship and the truck or train. Import boxes stay there until release and pick-up; storage beyond the free days is charged.",
      es: "Zona de la terminal donde los contenedores esperan entre el buque y el camión o el tren. Los de importación permanecen allí hasta el levante y la recogida; el almacenaje tras los días libres se cobra.",
    },
  },
  {
    term: "Countervailing duty / Derecho compensatorio",
    cat: "tax",
    def: {
      en: "Extra duty that offsets a subsidy granted by the exporting country (Regulation (EU) 2016/1037). Like anti-dumping, it is listed in TARIC and often depends on an additional code.",
      es: "Derecho adicional que neutraliza una subvención concedida por el país exportador (Reglamento (UE) 2016/1037). Como el antidumping, figura en TARIC y suele depender de un código adicional.",
    },
  },
  {
    term: "Crew change / Cambio de tripulación",
    cat: "port",
    def: {
      en: "Embarkation and disembarkation of seafarers during a call. The agent handles crew lists, passports, visas, transport and the notification to the border police.",
      es: "Embarque y desembarque de marinos durante una escala. El consignatario gestiona las listas de tripulantes, pasaportes, visados, traslados y el aviso a la policía de fronteras.",
    },
  },
  {
    term: "Cross-docking",
    cat: "transport",
    def: {
      en: "Goods unloaded from one vehicle are sorted and reloaded onto another with little or no storage time, used to split or combine shipments fast.",
      es: "La mercancía descargada de un vehículo se clasifica y se carga en otro casi sin almacenaje; sirve para dividir o agrupar envíos con rapidez.",
    },
  },
  {
    term: "Cumulation / Acumulación",
    cat: "customs",
    def: {
      en: "Rule that lets materials originating in a partner country count as originating in the country of final production. It can be bilateral, diagonal (as in PEM) or full.",
      es: "Regla que permite considerar originarios del país de fabricación final los materiales originarios de un país socio. Puede ser bilateral, diagonal (como en PEM) o total.",
    },
  },
  {
    term: "Customs clearance / Despacho aduanero",
    cat: "customs",
    def: {
      en: "All the formalities to place goods under a customs procedure: declaration, documents, risk analysis, possible control, payment or guarantee of duties and release.",
      es: "Conjunto de trámites para incluir la mercancía en un régimen aduanero: declaración, documentos, análisis de riesgo, posible control, pago o garantía de derechos y levante.",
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
    term: "Deductive method / Método deductivo",
    cat: "customs",
    def: {
      en: "Valuation method based on the resale price in the EU of the same or similar goods, minus profit, general expenses, transport and duties after import (art. 74(2)(c) UCC).",
      es: "Método de valoración basado en el precio de reventa en la UE de mercancías idénticas o similares, menos beneficio, gastos generales, transporte y derechos tras la importación (art. 74.2.c CAU).",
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
    term: "Discrepancy / Discrepancia",
    cat: "trade",
    def: {
      en: "Difference between the documents presented and the letter of credit terms, such as a late shipment date or a wrong description. The bank may refuse to pay until the buyer waives it.",
      es: "Diferencia entre los documentos presentados y las condiciones del crédito, como una fecha de embarque tardía o una descripción errónea. El banco puede negarse a pagar hasta que el comprador la acepte.",
    },
  },
  {
    term: "Distance sales threshold",
    cat: "tax",
    def: {
      en: "EU-wide limit of EUR 10,000 a year of intra-EU B2C distance sales and certain services. Above it, VAT is due in the customer's Member State, usually declared through the OSS.",
      es: "Umbral comunitario de 10.000 EUR anuales de ventas a distancia intracomunitarias B2C y ciertos servicios. Por encima, el IVA se devenga en el Estado del cliente y se declara normalmente por la OSS.",
    },
  },
  {
    term: "Distributor / Distribuidor",
    cat: "trade",
    def: {
      en: "Company that buys goods from the manufacturer and resells them in its own name and at its own risk in a territory. Unlike an agent, it sets its own resale prices.",
      es: "Empresa que compra la mercancía al fabricante y la revende en su nombre y por su cuenta en un territorio. A diferencia del agente, fija sus propios precios de reventa.",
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
    term: "Draught / Calado",
    cat: "port",
    def: {
      en: "Depth of the ship's hull below the waterline. The port's water depth at the berth limits which ships can call and how full they can load.",
      es: "Profundidad del casco del buque bajo la línea de flotación. El calado disponible en el muelle limita qué buques pueden escalar y con cuánta carga.",
    },
  },
  {
    term: "Drop shipping",
    cat: "trade",
    def: {
      en: "The seller takes the customer's order but the supplier ships directly to the customer. In cross-border e-commerce it affects who is the importer and where VAT is due.",
      es: "El vendedor recibe el pedido, pero el proveedor envía directamente al cliente. En el comercio electrónico transfronterizo influye en quién es el importador y dónde se devenga el IVA.",
    },
  },
  {
    term: "Dry port / Puerto seco",
    cat: "port",
    def: {
      en: "Inland terminal linked to a seaport by rail, where containers can be cleared and stored away from the quay, for example Coslada (Madrid) or Zaragoza.",
      es: "Terminal interior conectada a un puerto marítimo por ferrocarril, donde los contenedores pueden despacharse y almacenarse lejos del muelle, por ejemplo Coslada (Madrid) o Zaragoza.",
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
    term: "DUE",
    cat: "port",
    def: {
      en: "Documento Único de Escala: single electronic request the shipping agent files with the Port Authority and the Capitanía Marítima before a call, asking for the berth and the pilotage, towage and mooring services.",
      es: "Documento Único de Escala: solicitud electrónica única que el consignatario presenta ante la Autoridad Portuaria y la Capitanía Marítima antes de una escala, para pedir atraque y los servicios de practicaje, remolque y amarre.",
    },
  },
  {
    term: "Duty relief / Franquicia aduanera",
    cat: "tax",
    def: {
      en: "Exemption from import duty in specific cases listed in Regulation (EC) 1186/2009, such as personal property on change of residence, samples of negligible value or goods for charities.",
      es: "Exención de derechos de importación en los casos tasados del Reglamento (CE) 1186/2009, como bienes personales por traslado de residencia, muestras de valor insignificante o mercancías para organismos benéficos.",
    },
  },
  {
    term: "e-CMR",
    cat: "transport",
    def: {
      en: "Electronic version of the CMR consignment note under the 2008 Additional Protocol, which Spain has ratified. It has the same legal value as the paper note.",
      es: "Versión electrónica de la carta de porte CMR según el Protocolo Adicional de 2008, ratificado por España. Tiene el mismo valor jurídico que la carta de papel.",
    },
  },
  {
    term: "EIDR / Inscripción en los registros",
    cat: "customs",
    def: {
      en: "Entry in the declarant's records: an authorised trader places goods under a procedure by recording them in its own system and sends the declaration data afterwards (art. 182 UCC).",
      es: "Inscripción en los registros del declarante: el operador autorizado incluye la mercancía en un régimen anotándola en su propio sistema y envía los datos de la declaración después (art. 182 CAU).",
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
    term: "Empty depot / Depósito de vacíos",
    cat: "port",
    def: {
      en: "Yard where shipping lines store, inspect and repair empty containers. Importers return empties there, and exporters pick them up before loading.",
      es: "Patio donde las navieras almacenan, revisan y reparan los contenedores vacíos. Los importadores devuelven allí los vacíos y los exportadores los recogen antes de cargar.",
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
    term: "EU Customs Single Window / Ventanilla única aduanera",
    cat: "customs",
    def: {
      en: "EU framework (Regulation (EU) 2022/2399) that lets customs check non-customs certificates, such as health or CITES documents, automatically against the declaration.",
      es: "Marco de la UE (Reglamento (UE) 2022/2399) que permite a la aduana verificar de forma automática certificados no aduaneros, como sanitarios o CITES, contra la declaración.",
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
    term: "Euro pallet / Europalé",
    cat: "transport",
    def: {
      en: "Standard wooden pallet of 1,200 x 800 mm, the base unit for European road freight. Pallets for export outside the EU must be heat-treated and marked under ISPM 15.",
      es: "Palé de madera estándar de 1.200 x 800 mm, unidad básica del transporte por carretera en Europa. Los palés que salen de la UE deben estar tratados térmicamente y marcados según la NIMF 15.",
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
    term: "Excise number / CAE",
    cat: "tax",
    def: {
      en: "Código de Actividad y Establecimiento: number that identifies each Spanish establishment authorised for excise goods, such as a tax warehouse or registered consignee. It appears on every EMCS movement.",
      es: "Código de Actividad y Establecimiento: número que identifica cada establecimiento español autorizado en impuestos especiales, como un depósito fiscal o un destinatario registrado. Figura en cada envío de EMCS.",
    },
  },
  {
    term: "Explanatory notes / Notas explicativas",
    cat: "customs",
    def: {
      en: "Official guidance on the scope of each heading: the WCO notes for the HS and the Commission notes for the CN. They are not binding law but carry great weight in classification.",
      es: "Guía oficial sobre el alcance de cada partida: las notas de la OMA para el SA y las de la Comisión para la NC. No son norma vinculante, pero pesan mucho en la clasificación.",
    },
  },
  {
    term: "Export credit insurance / Seguro de crédito",
    cat: "trade",
    def: {
      en: "Insurance against the buyer's non-payment for commercial or political reasons. In Spain CESCE covers risks on behalf of the State, alongside private insurers.",
      es: "Seguro frente al impago del comprador por causas comerciales o políticas. En España CESCE cubre riesgos por cuenta del Estado, junto a las aseguradoras privadas.",
    },
  },
  {
    term: "Export exemption / Exención en exportación",
    cat: "tax",
    def: {
      en: "Goods dispatched outside the EU are VAT exempt (art. 21 LIVA). The proof is the export declaration with the exit confirmed in AES; without it the seller must charge Spanish VAT.",
      es: "Las mercancías enviadas fuera de la UE están exentas de IVA (art. 21 LIVA). La prueba es la declaración de exportación con la salida confirmada en AES; sin ella el vendedor debe repercutir IVA español.",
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
    term: "Factoring",
    cat: "trade",
    def: {
      en: "Sale or assignment of short-term trade invoices to a factor, which advances cash and collects from the buyers. With recourse the seller keeps the default risk; without recourse the factor takes it.",
      es: "Cesión de facturas comerciales a corto plazo a una entidad de factoring, que anticipa el importe y cobra a los compradores. Con recurso el vendedor mantiene el riesgo de impago; sin recurso lo asume la entidad.",
    },
  },
  {
    term: "FAL forms / Formularios FAL",
    cat: "port",
    def: {
      en: "IMO standard forms for every port call under the FAL Convention: FAL 1 General Declaration, FAL 2 Cargo Declaration, FAL 3 Ship's Stores, FAL 4 Crew's Effects, FAL 5 Crew List, FAL 6 Passenger List and FAL 7 Dangerous Goods.",
      es: "Formularios normalizados de la OMI para cada escala según el Convenio FAL: FAL 1 Declaración General, FAL 2 Declaración de carga, FAL 3 Provisiones de a bordo, FAL 4 Efectos de la tripulación, FAL 5 Lista de tripulantes, FAL 6 Lista de pasajeros y FAL 7 Mercancías peligrosas.",
    },
  },
  {
    term: "Fallback method / Último recurso",
    cat: "customs",
    def: {
      en: "Last valuation method, used when none of the others works: customs uses reasonable means based on data available in the EU, with flexible application of the earlier methods (art. 74(3) UCC).",
      es: "Último método de valoración, cuando ninguno de los anteriores sirve: la aduana usa medios razonables con datos disponibles en la UE, aplicando con flexibilidad los métodos previos (art. 74.3 CAU).",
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
    term: "FIO / FIOS / FIOST",
    cat: "transport",
    def: {
      en: "Free In and Out (Stowed, Trimmed): bulk charter terms under which the cargo side, not the ship, pays for loading, discharge, stowage and trimming.",
      es: "Free In and Out (Stowed, Trimmed): condiciones de fletamento de granel en las que la carga, no el buque, paga la carga, descarga, estiba y trimado.",
    },
  },
  {
    term: "Flat rack / Open top",
    cat: "transport",
    def: {
      en: "Special containers for cargo that does not fit a standard box: the flat rack has no sides or roof, and the open top has a removable roof for loading by crane from above.",
      es: "Contenedores especiales para carga que no cabe en uno estándar: el flat rack no tiene laterales ni techo, y el open top tiene techo desmontable para cargar con grúa desde arriba.",
    },
  },
  {
    term: "Forfaiting",
    cat: "trade",
    def: {
      en: "A bank buys the exporter's medium-term receivables, such as accepted bills or deferred L/C payments, without recourse. The exporter gets cash now and passes the credit risk to the bank.",
      es: "Un banco compra sin recurso los créditos a medio plazo del exportador, como letras aceptadas o pagos aplazados de un crédito. El exportador cobra ya y traslada el riesgo de crédito al banco.",
    },
  },
  {
    term: "Forward contract / Seguro de cambio",
    cat: "trade",
    def: {
      en: "Agreement with a bank to buy or sell a currency at a fixed rate on a future date. It locks in the euro value of a USD purchase or sale and removes exchange rate risk.",
      es: "Acuerdo con un banco para comprar o vender divisa a un tipo fijo en una fecha futura. Asegura el contravalor en euros de una compra o venta en dólares y elimina el riesgo de tipo de cambio.",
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
    term: "Gate in / Gate out",
    cat: "port",
    def: {
      en: "Moments when a container enters or leaves the terminal through the truck or rail gate. The export gate in must happen before the cut-off, and the import gate out needs release and a delivery order.",
      es: "Momentos en que el contenedor entra o sale de la terminal por la puerta de camiones o tren. La entrada de exportación debe hacerse antes del cut-off, y la salida de importación exige levante y orden de entrega.",
    },
  },
  {
    term: "General average / Avería gruesa",
    cat: "transport",
    def: {
      en: "Sacrifice or expense made to save the ship and cargo, such as jettison or salvage, shared by all cargo owners in proportion to value under the York-Antwerp Rules. Cargo insurance covers it.",
      es: "Sacrificio o gasto hecho para salvar el buque y la carga, como echazón o salvamento, que se reparte entre todos los cargadores en proporción a su valor según las Reglas de York-Amberes. El seguro de mercancía lo cubre.",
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
    term: "Groupage / Grupaje",
    cat: "transport",
    def: {
      en: "Shipment of several small consignments from different shippers combined in one container or truck by a forwarder, each paying for its share of space.",
      es: "Envío de varias partidas pequeñas de distintos cargadores agrupadas en un contenedor o camión por un transitario; cada una paga su parte del espacio.",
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
    term: "Hague-Visby Rules / Reglas de La Haya-Visby",
    cat: "transport",
    def: {
      en: "Convention on bills of lading that governs the sea carrier's liability. It limits compensation to 666.67 SDR per package or 2 SDR per kg gross, whichever is higher.",
      es: "Convenio sobre conocimientos de embarque que regula la responsabilidad del porteador marítimo. Limita la indemnización a 666,67 DEG por bulto o 2 DEG por kg bruto, lo que sea mayor.",
    },
  },
  {
    term: "Hinterland",
    cat: "port",
    def: {
      en: "Inland area a port serves for imports and exports. Rail links and dry ports widen it, for example Valencia and Algeciras reaching Madrid and Zaragoza.",
      es: "Área interior que un puerto abastece en importación y exportación. Los enlaces ferroviarios y los puertos secos la amplían, como Valencia y Algeciras al llegar a Madrid y Zaragoza.",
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
    term: "Hydrocarbon tax / Impuesto sobre hidrocarburos",
    cat: "tax",
    def: {
      en: "Spanish excise duty on fuels and other energy products, charged per 1,000 litres or per tonne. On import it is paid with the customs declaration unless the fuel enters a tax warehouse.",
      es: "Impuesto especial español sobre carburantes y otros productos energéticos, por cada 1.000 litros o tonelada. En la importación se paga con la declaración aduanera salvo que entre en un depósito fiscal.",
    },
  },
  {
    term: "ICC / CCI",
    cat: "trade",
    def: {
      en: "International Chamber of Commerce, based in Paris. It publishes the Incoterms rules, UCP 600, URC 522 and other standard rules used in international trade.",
      es: "Cámara de Comercio Internacional, con sede en París. Publica las reglas Incoterms, las UCP 600, las URC 522 y otras reglas estándar del comercio internacional.",
    },
  },
  {
    term: "ICEX",
    cat: "trade",
    def: {
      en: "ICEX España Exportación e Inversiones: public agency that supports Spanish companies abroad with market studies, trade fairs and the network of Economic and Commercial Offices.",
      es: "ICEX España Exportación e Inversiones: entidad pública que apoya a las empresas españolas en el exterior con estudios de mercado, ferias y la red de Oficinas Económicas y Comerciales.",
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
    term: "IMO number / Número OMI",
    cat: "port",
    def: {
      en: "Seven-digit number that identifies a ship for life, regardless of changes of name or flag. Summary declarations and port calls refer to it.",
      es: "Número de siete dígitos que identifica a un buque de por vida, aunque cambie de nombre o bandera. Las declaraciones sumarias y las escalas se refieren a él.",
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
    term: "International sales contract / Contrato de compraventa internacional",
    cat: "trade",
    def: {
      en: "Agreement that sets the goods, price, Incoterms rule, payment, delivery date, applicable law and disputes. The Incoterms rule covers delivery, costs and risk only, not title or payment.",
      es: "Acuerdo que fija la mercancía, el precio, la regla Incoterms, el pago, la fecha de entrega, la ley aplicable y la resolución de conflictos. La regla Incoterms solo cubre entrega, costes y riesgo, no la propiedad ni el pago.",
    },
  },
  {
    term: "Intra-EU acquisition / Adquisición intracomunitaria",
    cat: "tax",
    def: {
      en: "Purchase of goods transported from another Member State into Spain. The Spanish buyer self-assesses the VAT in its return (art. 13 LIVA); there is no customs declaration because the goods are already in the Union.",
      es: "Compra de mercancía transportada desde otro Estado miembro a España. El comprador español autoliquida el IVA en su declaración (art. 13 LIVA); no hay declaración aduanera porque la mercancía ya está en la Unión.",
    },
  },
  {
    term: "Intra-EU supply / Entrega intracomunitaria",
    cat: "tax",
    def: {
      en: "Sale of goods transported from Spain to a business in another Member State. It is VAT exempt (art. 25 LIVA) when the buyer has a valid VAT number in VIES and the transport is proven.",
      es: "Venta de mercancía transportada desde España a una empresa de otro Estado miembro. Está exenta de IVA (art. 25 LIVA) si el comprador tiene NIF-IVA válido en VIES y se prueba el transporte.",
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
    term: "ISBP",
    cat: "trade",
    def: {
      en: "International Standard Banking Practice: ICC publication that details how banks check each document presented under a UCP 600 letter of credit, such as the bill of lading, invoice and insurance.",
      es: "Práctica Bancaria Internacional Estándar: publicación de la CCI que detalla cómo revisan los bancos cada documento presentado con un crédito UCP 600, como el conocimiento de embarque, la factura o el seguro.",
    },
  },
  {
    term: "ISO tank / Flexitank",
    cat: "transport",
    def: {
      en: "Ways to carry liquids in container size: the ISO tank is a steel tank in a 20-foot frame, while the flexitank is a single-use bladder fitted inside a standard 20-foot container.",
      es: "Formas de transportar líquidos en formato contenedor: el ISO tank es una cisterna de acero en un bastidor de 20 pies, y el flexitank una bolsa de un solo uso que se monta dentro de un contenedor de 20 pies.",
    },
  },
  {
    term: "ISPM 15 / NIMF 15",
    cat: "transport",
    def: {
      en: "International standard for wood packaging such as pallets and crates: the wood must be heat-treated or fumigated and carry the IPPC mark, or it can be refused at destination.",
      es: "Norma internacional para embalajes de madera como palés y cajas: la madera debe estar tratada térmicamente o fumigada y llevar la marca IPPC, o puede rechazarse en destino.",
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
    term: "Known consignor / Expedidor conocido",
    cat: "transport",
    def: {
      en: "Shipper approved under the EU air cargo security rules (Regulation (EU) 2015/1998) whose cargo can be loaded on aircraft without further screening. In Spain AESA grants the status.",
      es: "Expedidor aprobado según las normas de seguridad de la carga aérea de la UE (Reglamento (UE) 2015/1998) cuya carga puede embarcarse sin más controles. En España lo concede AESA.",
    },
  },
  {
    term: "Lashing / Trincaje",
    cat: "port",
    def: {
      en: "Securing containers on deck with rods and twistlocks, or securing cargo inside a container with straps and blocking, so it does not move at sea.",
      es: "Sujeción de los contenedores en cubierta con barras y twistlocks, o de la carga dentro del contenedor con cinchas y calzos, para que no se mueva en la travesía.",
    },
  },
  {
    term: "Late payment interest / Interés de demora",
    cat: "tax",
    def: {
      en: "Interest charged on duty or tax paid late or recovered after clearance. In Spain the rate is set each year in the State Budget Act and applies from the end of the payment period.",
      es: "Interés que se cobra sobre derechos o impuestos pagados tarde o recaudados tras el despacho. En España el tipo lo fija cada año la Ley de Presupuestos y se aplica desde el fin del plazo de pago.",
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
    term: "Letter of indemnity / Carta de garantía",
    cat: "transport",
    def: {
      en: "Undertaking by the receiver, often backed by a bank, that lets the carrier deliver without the original bill of lading and protects it against claims from the rightful holder.",
      es: "Compromiso del receptor, a menudo avalado por un banco, que permite a la naviera entregar sin el conocimiento original y la protege frente a reclamaciones del legítimo tenedor.",
    },
  },
  {
    term: "Letter of protest / Carta de protesta",
    cat: "port",
    def: {
      en: "Written statement by the master, the agent or the receiver that records a delay, damage or disagreement during the call, to reserve rights for a later claim.",
      es: "Escrito del capitán, el consignatario o el receptor que deja constancia de un retraso, daño o desacuerdo durante la escala, para reservar derechos ante una reclamación posterior.",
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
    term: "Liner terms",
    cat: "transport",
    def: {
      en: "Freight condition under which the carrier's rate includes loading and discharge costs at the terminal. It is the norm in container shipping, with THC sometimes billed separately.",
      es: "Condición de flete en la que la tarifa de la naviera incluye los costes de carga y descarga en la terminal. Es la norma en contenedores, aunque el THC a veces se factura aparte.",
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
    term: "Maritime Declaration of Health / Declaración Marítima de Sanidad",
    cat: "port",
    def: {
      en: "Statement by the master on the state of health on board, sent before arrival to Sanidad Exterior. It reports illness, deaths or suspected outbreaks during the voyage.",
      es: "Declaración del capitán sobre el estado de salud a bordo, enviada antes de la llegada a Sanidad Exterior. Informa de enfermedades, fallecimientos o sospechas de brotes durante el viaje.",
    },
  },
  {
    term: "MARPOL waste fee / Tarifa MARPOL",
    cat: "port",
    def: {
      en: "Fixed fee every ship pays at Spanish ports for the reception of its waste under MARPOL, whether it delivers waste or not, to discourage dumping at sea.",
      es: "Tarifa fija que paga todo buque en los puertos españoles por la recepción de sus desechos según MARPOL, los entregue o no, para desincentivar los vertidos en el mar.",
    },
  },
  {
    term: "Meursing table / Elemento agrícola",
    cat: "tax",
    def: {
      en: "Table used to calculate the agricultural component of the duty on processed food such as biscuits or chocolate, based on milk fat, milk protein, starch and sugar content. It produces a 7xxx additional code.",
      es: "Tabla para calcular el elemento agrícola del derecho sobre alimentos transformados, como galletas o chocolate, según su contenido en grasa y proteína de leche, almidón y azúcar. Da un código adicional 7xxx.",
    },
  },
  {
    term: "Modelo 303",
    cat: "tax",
    def: {
      en: "Spanish periodic VAT return. Businesses in the deferred import VAT scheme declare and deduct the import VAT in this same return instead of paying it at customs.",
      es: "Autoliquidación periódica del IVA en España. Las empresas acogidas al IVA diferido a la importación declaran y deducen en ella el IVA de importación en lugar de pagarlo en aduana.",
    },
  },
  {
    term: "Modelo 349",
    cat: "tax",
    def: {
      en: "Spanish recapitulative statement of intra-EU operations: supplies, acquisitions and services with businesses in other Member States, filed monthly or quarterly with the AEAT.",
      es: "Declaración recapitulativa española de operaciones intracomunitarias: entregas, adquisiciones y servicios con empresas de otros Estados miembros, presentada mensual o trimestralmente ante la AEAT.",
    },
  },
  {
    term: "Montreal Convention / Convenio de Montreal",
    cat: "transport",
    def: {
      en: "Treaty on international air carriage. It limits the airline's liability for cargo to 26 SDR per kg since 28 December 2024, unless a higher value was declared.",
      es: "Tratado sobre el transporte aéreo internacional. Limita la responsabilidad de la aerolínea por la carga a 26 DEG por kg desde el 28 de diciembre de 2024, salvo valor declarado superior.",
    },
  },
  {
    term: "Mooring / Amarre",
    cat: "port",
    def: {
      en: "Service of securing the ship's lines to the bollards on the quay on arrival and releasing them on departure, provided by licensed mooring companies.",
      es: "Servicio de fijar los cabos del buque a los noráis del muelle al llegar y soltarlos al salir, prestado por empresas de amarre con licencia.",
    },
  },
  {
    term: "Motorways of the sea / Autopistas del mar",
    cat: "transport",
    def: {
      en: "Short sea and Ro-Ro links within the EU TEN-T network that move trucks and trailers by ship, for example Valencia to Italy, as an alternative to long road legs.",
      es: "Enlaces de transporte marítimo de corta distancia y Ro-Ro dentro de la red TEN-T que llevan camiones y remolques en barco, por ejemplo de Valencia a Italia, como alternativa a largos trayectos por carretera.",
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
    term: "Non-preferential origin / Origen no preferencial",
    cat: "customs",
    def: {
      en: "Origin used for anti-dumping duties, quotas, embargoes and labelling. Goods take the origin of the country where they underwent their last substantial transformation (art. 60 UCC).",
      es: "Origen que se usa para derechos antidumping, contingentes, embargos y etiquetado. La mercancía es originaria del país donde sufrió su última transformación sustancial (art. 60 CAU).",
    },
  },
  {
    term: "Notice of readiness / NOR",
    cat: "port",
    def: {
      en: "Notice from the master that the ship has arrived and is ready to load or discharge. The agent or the receiver accepts and signs it, and under a charter party laytime starts to count from it.",
      es: "Aviso del capitán de que el buque ha llegado y está listo para cargar o descargar. El consignatario o el receptor lo aceptan y lo firman, y en un fletamento la plancha empieza a contar desde él.",
    },
  },
  {
    term: "Notify party",
    cat: "transport",
    def: {
      en: "Party named on the bill of lading that the carrier informs when the goods arrive, often the buyer or its customs agent when the B/L is made out to order of a bank.",
      es: "Parte indicada en el conocimiento de embarque a la que la naviera avisa de la llegada; suele ser el comprador o su agente de aduanas cuando el B/L está a la orden de un banco.",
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
    term: "Office of entry / Aduana de entrada",
    cat: "customs",
    def: {
      en: "First customs office where the goods arrive in the EU. The ENS is risk-assessed for it, and the goods are presented there and placed in temporary storage.",
      es: "Primera aduana por la que llega la mercancía a la UE. Para ella se analiza el riesgo de la ENS, y allí se presenta la mercancía y queda en depósito temporal.",
    },
  },
  {
    term: "Office of exit / Aduana de salida",
    cat: "customs",
    def: {
      en: "Last customs office before the goods leave the EU, usually the port or airport of loading. It confirms the exit in AES, which proves the export for VAT.",
      es: "Última aduana antes de que la mercancía salga de la UE, normalmente el puerto o aeropuerto de carga. Confirma la salida en AES, lo que prueba la exportación a efectos de IVA.",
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
    term: "Open account / Cuenta abierta",
    cat: "trade",
    def: {
      en: "The seller ships and sends the documents directly to the buyer, who pays later on agreed terms, for example 60 days from invoice. Cheapest method, but all the payment risk stays with the seller.",
      es: "El vendedor envía la mercancía y los documentos directamente al comprador, que paga después en el plazo pactado, por ejemplo a 60 días fecha factura. Es el medio más barato, pero todo el riesgo de impago es del vendedor.",
    },
  },
  {
    term: "OSS / Ventanilla única",
    cat: "tax",
    def: {
      en: "One Stop Shop: lets a seller declare the VAT on intra-EU distance sales of goods and on B2C services in all Member States through one quarterly return in its own country.",
      es: "Ventanilla única: permite declarar en un solo modelo trimestral, en el propio país, el IVA de las ventas a distancia intracomunitarias de bienes y de los servicios B2C de todos los Estados miembros.",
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
    term: "Particular average / Avería simple",
    cat: "transport",
    def: {
      en: "Loss or damage that affects only one owner's goods and is not shared, for example a wet container. It is claimed from the carrier or the cargo insurer.",
      es: "Pérdida o daño que afecta solo a la mercancía de un propietario y no se reparte, por ejemplo un contenedor mojado. Se reclama al porteador o a la aseguradora.",
    },
  },
  {
    term: "PDA / FDA",
    cat: "port",
    def: {
      en: "Proforma and Final Disbursement Account: the agent's estimate before the call, and the final settlement after it, of port fees, pilotage, towage, mooring, agency fee and other call expenses.",
      es: "Proforma y Final Disbursement Account: la estimación del consignatario antes de la escala, y la liquidación final después, de tasas portuarias, practicaje, remolque, amarre, honorarios de agencia y demás gastos de la escala.",
    },
  },
  {
    term: "Pilotage / Practicaje",
    cat: "port",
    def: {
      en: "Service in which a local pilot boards the ship and guides it in and out of port. It is compulsory in Spanish ports above certain sizes and is charged to the ship.",
      es: "Servicio en el que un práctico local sube a bordo y guía al buque en la entrada y salida del puerto. Es obligatorio en los puertos españoles a partir de cierto tamaño y se cobra al buque.",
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
    term: "Plastic packaging tax / Impuesto sobre envases de plástico",
    cat: "tax",
    def: {
      en: "Spanish tax of EUR 0.45 per kg of non-recycled plastic in single-use packaging, in force since 1 January 2023 (Ley 7/2022). It also applies to imported packaging and to the packaging of imported goods.",
      es: "Impuesto español de 0,45 EUR por kg de plástico no reciclado en envases no reutilizables, vigente desde el 1 de enero de 2023 (Ley 7/2022). Grava también los envases importados y los que acompañan a la mercancía importada.",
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
    term: "Port call / Escala",
    cat: "port",
    def: {
      en: "Each stop a ship makes at a port on its rotation. The shipping agent files the arrival documents and the terminal books the berth for that call.",
      es: "Cada parada que hace un buque en un puerto de su rotación. El consignatario presenta los documentos de llegada y la terminal reserva el atraque para esa escala.",
    },
  },
  {
    term: "Port clearance / Despacho de salida",
    cat: "port",
    def: {
      en: "Authorisation from the Capitanía Marítima for the ship to leave port, after checking certificates, crew and pending fees or detentions. Without it the ship cannot sail.",
      es: "Autorización de la Capitanía Marítima para que el buque salga del puerto, tras comprobar certificados, tripulación y tasas o detenciones pendientes. Sin ella el buque no puede zarpar.",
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
    term: "Port concession / Concesión portuaria",
    cat: "port",
    def: {
      en: "Long-term right granted by the Port Authority to a company to occupy public port land and operate a terminal or warehouse, in exchange for an occupancy and activity fee.",
      es: "Derecho a largo plazo que la Autoridad Portuaria otorga a una empresa para ocupar dominio público portuario y explotar una terminal o almacén, a cambio de tasas de ocupación y actividad.",
    },
  },
  {
    term: "Port State Control / Control del Estado rector",
    cat: "port",
    def: {
      en: "Inspection of foreign ships in port to check safety, pollution and crew rules. In Europe it is coordinated under the Paris MoU, and deficient ships can be detained.",
      es: "Inspección de buques extranjeros en puerto para comprobar las normas de seguridad, contaminación y tripulación. En Europa se coordina con el Memorando de París, y los buques deficientes pueden quedar detenidos.",
    },
  },
  {
    term: "Post-clearance control / Control a posteriori",
    cat: "customs",
    def: {
      en: "Check carried out by customs after release, on the declarant's books and records, to verify value, classification or origin. It can lead to post-clearance recovery or a refund.",
      es: "Comprobación que hace la aduana tras el levante, sobre los libros y registros del declarante, para verificar valor, clasificación u origen. Puede acabar en una contracción a posteriori o en una devolución.",
    },
  },
  {
    term: "Post-clearance recovery / Contracción a posteriori",
    cat: "tax",
    def: {
      en: "Customs claims duty that was not charged at clearance, for example after an audit finds a wrong code or value. The debt can be notified up to three years after it arose (art. 103 UCC).",
      es: "La aduana reclama derechos que no se cobraron en el despacho, por ejemplo tras una auditoría que detecta un código o valor erróneo. La deuda puede notificarse hasta tres años después de nacer (art. 103 CAU).",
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
    term: "Pre-lodged declaration / Declaración anticipada",
    cat: "customs",
    def: {
      en: "Customs declaration filed before the goods arrive (art. 171 UCC). Customs can risk-assess it in advance, and release can follow as soon as the goods are presented.",
      es: "Declaración aduanera presentada antes de que llegue la mercancía (art. 171 CAU). La aduana puede analizar el riesgo por adelantado y conceder el levante en cuanto se presente la mercancía.",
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
    term: "Prohibitions and restrictions / Prohibiciones y restricciones",
    cat: "customs",
    def: {
      en: "Non-tax rules customs enforces at the border, such as health, safety, CITES, dual-use, cultural goods or sanctions. They apply whatever the duty rate (art. 134 UCC).",
      es: "Normas no tributarias que la aduana aplica en frontera, como sanidad, seguridad, CITES, doble uso, bienes culturales o sanciones. Se aplican sea cual sea el tipo de derechos (art. 134 CAU).",
    },
  },
  {
    term: "Puertos del Estado",
    cat: "port",
    def: {
      en: "Spanish public body that coordinates the 28 Port Authorities that manage the 46 ports of general interest, under the Ministry of Transport.",
      es: "Organismo público español que coordina las 28 Autoridades Portuarias que gestionan los 46 puertos de interés general, dependiente del Ministerio de Transportes.",
    },
  },
  {
    term: "Re-export / Reexportación",
    cat: "customs",
    def: {
      en: "Non-Union goods leave the EU from temporary storage, a special procedure or a free zone. A re-export declaration or notification is required (art. 270 UCC).",
      es: "La mercancía no de la Unión sale de la UE desde el depósito temporal, un régimen especial o una zona franca. Requiere declaración o notificación de reexportación (art. 270 CAU).",
    },
  },
  {
    term: "Reach stacker",
    cat: "port",
    def: {
      en: "Mobile machine with a telescopic boom that lifts and stacks containers, used in smaller terminals, depots and rail yards.",
      es: "Máquina móvil con brazo telescópico que levanta y apila contenedores; se usa en terminales pequeñas, depósitos y terminales ferroviarias.",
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
    term: "Related parties / Partes vinculadas",
    cat: "customs",
    def: {
      en: "Buyer and seller linked by ownership, control or employment (art. 127 DA). The transaction value is still accepted if the relationship did not influence the price.",
      es: "Comprador y vendedor unidos por propiedad, control o relación laboral (art. 127 DA). El valor de transacción se acepta igualmente si la vinculación no ha influido en el precio.",
    },
  },
  {
    term: "Release for free circulation / Despacho a libre práctica",
    cat: "customs",
    def: {
      en: "Procedure that gives non-Union goods the status of Union goods: commercial policy measures apply and import duties are paid (art. 201 UCC). VAT is due unless procedure 42 or a tax warehouse applies.",
      es: "Régimen que da a la mercancía no de la Unión el estatuto de mercancía de la Unión: se aplican las medidas de política comercial y se pagan los derechos (art. 201 CAU). El IVA se devenga salvo régimen 42 o depósito.",
    },
  },
  {
    term: "Repayment and remission / Devolución y condonación",
    cat: "tax",
    def: {
      en: "Refund or waiver of import duty already paid or owed, for example for overcharged duty, defective goods or an error by customs (arts. 116 to 121 UCC). The request is usually due within three years.",
      es: "Reembolso o condonación de derechos ya pagados o adeudados, por ejemplo por derechos cobrados de más, mercancía defectuosa o error de la aduana (arts. 116 a 121 CAU). La solicitud suele presentarse en tres años.",
    },
  },
  {
    term: "Returned goods relief / Mercancías de retorno",
    cat: "tax",
    def: {
      en: "Union goods exported and re-imported unchanged within three years are released without import duty (art. 203 UCC). The export declaration or an INF 3 information sheet proves it.",
      es: "Las mercancías de la Unión exportadas que vuelven sin transformar en un plazo de tres años se despachan sin derechos de importación (art. 203 CAU). Se prueba con la declaración de exportación o el boletín INF 3.",
    },
  },
  {
    term: "Reverse charge / Inversión del sujeto pasivo",
    cat: "tax",
    def: {
      en: "The buyer, not the seller, accounts for the VAT on a supply, for example services from an EU supplier or certain domestic supplies (art. 84 LIVA). The buyer declares output and input VAT in the same return.",
      es: "El comprador, no el vendedor, liquida el IVA de la operación, por ejemplo en servicios de un proveedor de otro Estado miembro o en ciertas entregas interiores (art. 84 LIVA). Declara IVA devengado y soportado en la misma autoliquidación.",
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
    term: "Royalties / Cánones",
    cat: "customs",
    def: {
      en: "Licence fees for patents, trademarks or designs that the buyer pays as a condition of the sale. They are added to the customs value when related to the imported goods (art. 71(1)(c) UCC).",
      es: "Pagos por licencias de patentes, marcas o diseños que el comprador abona como condición de la venta. Se suman al valor en aduana si se refieren a la mercancía importada (art. 71.1.c CAU).",
    },
  },
  {
    term: "RTG / Straddle carrier",
    cat: "port",
    def: {
      en: "Yard equipment for stacking containers: the RTG is a rubber-tyred gantry spanning several rows, and the straddle carrier is a vehicle that drives over a row and lifts one box.",
      es: "Equipos de patio para apilar contenedores: la RTG es una grúa pórtico sobre neumáticos que abarca varias filas, y la straddle carrier un vehículo que pasa por encima de una fila y levanta un contenedor.",
    },
  },
  {
    term: "Rules of origin / Reglas de origen",
    cat: "customs",
    def: {
      en: "Product-specific conditions that a good must meet to count as originating in a country, such as a change of tariff heading, a maximum share of non-originating materials or a specific process.",
      es: "Condiciones específicas por producto que debe cumplir una mercancía para considerarse originaria de un país, como un cambio de partida, un porcentaje máximo de materiales no originarios o un proceso concreto.",
    },
  },
  {
    term: "Safeguard measure / Medida de salvaguardia",
    cat: "tax",
    def: {
      en: "Temporary restriction, usually a tariff quota with an extra duty above it, applied when a surge of imports harms EU producers, as with steel products (Regulation (EU) 2015/478).",
      es: "Restricción temporal, normalmente un contingente con derecho adicional fuera de él, aplicada cuando un aumento de importaciones perjudica a los productores de la UE, como en el acero (Reglamento (UE) 2015/478).",
    },
  },
  {
    term: "Sanctions / Medidas restrictivas",
    cat: "trade",
    def: {
      en: "EU restrictive measures against countries, entities or people, such as export bans, asset freezes and import bans, for example on Russia. Exporters must screen buyers and goods before each sale.",
      es: "Medidas restrictivas de la UE contra países, entidades o personas, como prohibiciones de exportar, congelación de activos o vetos a la importación, por ejemplo frente a Rusia. Hay que revisar compradores y mercancías antes de cada venta.",
    },
  },
  {
    term: "Sanidad Exterior",
    cat: "port",
    def: {
      en: "Spanish border health service of the Ministry of Health. In port it receives the Maritime Declaration of Health and can grant free pratique, and it inspects food and goods subject to health control.",
      es: "Servicio español de sanidad en frontera del Ministerio de Sanidad. En el puerto recibe la Declaración Marítima de Sanidad y puede conceder la libre plática, e inspecciona alimentos y mercancías sujetos a control sanitario.",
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
    term: "Security notification / Notificación de protección",
    cat: "port",
    def: {
      en: "Pre-arrival information required by the ISPS Code: the ship's security level, its valid certificate and its last ten port calls. The shipping agent sends it to the port before arrival.",
      es: "Información previa a la llegada que exige el Código PBIP (ISPS): nivel de protección del buque, certificado vigente y sus diez últimas escalas. El consignatario la envía al puerto antes de la llegada.",
    },
  },
  {
    term: "Ship chandler / Proveedor de buques",
    cat: "port",
    def: {
      en: "Company that supplies ships in port with provisions, stores, spare parts and other goods, delivered alongside with a delivery note signed on board.",
      es: "Empresa que suministra a los buques en puerto víveres, pertrechos, repuestos y otros bienes, entregados al costado con un albarán firmado a bordo.",
    },
  },
  {
    term: "Ship delivery note / Albarán de suministro",
    cat: "port",
    def: {
      en: "Receipt for spare parts, stores or supplies delivered to the ship. The master or the chief officer signs it on board, and the supplier invoices against it.",
      es: "Recibo de los repuestos, provisiones o suministros entregados al buque. Lo firma a bordo el capitán o el primer oficial, y el proveedor factura contra él.",
    },
  },
  {
    term: "Shipped on board",
    cat: "transport",
    def: {
      en: "Notation on the bill of lading confirming that the goods were loaded on a named vessel on a given date. Under FOB, CFR and CIF it marks when the risk passed to the buyer.",
      es: "Anotación en el conocimiento de embarque que confirma la carga en un buque concreto en una fecha. En FOB, CFR y CIF marca el momento en que el riesgo pasa al comprador.",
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
    term: "Shipping alliance / Alianza naviera",
    cat: "transport",
    def: {
      en: "Agreement between container lines to share vessels and schedules. Since 2025 the main ones are Gemini (Maersk, Hapag-Lloyd), Ocean Alliance and Premier Alliance; MSC sails alone.",
      es: "Acuerdo entre navieras para compartir buques y rotaciones. Desde 2025 las principales son Gemini (Maersk, Hapag-Lloyd), Ocean Alliance y Premier Alliance; MSC opera en solitario.",
    },
  },
  {
    term: "Shipping line / Naviera",
    cat: "transport",
    def: {
      en: "Ocean carrier that operates regular container services between ports, issues the master bill of lading and owns or leases the containers.",
      es: "Transportista marítimo que opera servicios regulares de contenedores entre puertos, emite el conocimiento master y es propietario o arrendatario de los contenedores.",
    },
  },
  {
    term: "Shore power / OPS",
    cat: "port",
    def: {
      en: "Onshore Power Supply: electricity from the quay that lets a ship switch off its engines at berth. From 2030 container and passenger ships must use it in TEN-T ports under FuelEU Maritime.",
      es: "Onshore Power Supply: suministro eléctrico desde el muelle que permite al buque apagar sus motores atracado. Desde 2030 los portacontenedores y buques de pasaje deben usarlo en los puertos TEN-T según FuelEU Maritime.",
    },
  },
  {
    term: "SII",
    cat: "tax",
    def: {
      en: "Suministro Inmediato de Información: Spanish system for reporting VAT invoice records to the AEAT within four working days. It is compulsory for large companies and for the monthly VAT refund scheme.",
      es: "Suministro Inmediato de Información: sistema español para enviar los registros de facturas a la AEAT en cuatro días hábiles. Es obligatorio para grandes empresas y para quienes están en el régimen de devolución mensual.",
    },
  },
  {
    term: "Simplified declaration / Declaración simplificada",
    cat: "customs",
    def: {
      en: "Customs declaration lodged with some data or documents missing, followed by a supplementary declaration within a set period (art. 166 UCC). It needs an authorisation for regular use.",
      es: "Declaración aduanera presentada sin algunos datos o documentos, seguida de una declaración complementaria en el plazo fijado (art. 166 CAU). Su uso regular requiere autorización.",
    },
  },
  {
    term: "Smuggling / Contrabando",
    cat: "customs",
    def: {
      en: "Bringing goods in or out without declaring them or evading controls. Under Ley Orgánica 12/1995 it is a crime from EUR 150,000 for general goods and a lower amount for tobacco; below that it is an administrative infringement.",
      es: "Introducir o sacar mercancía sin declararla o eludiendo los controles. Según la Ley Orgánica 12/1995 es delito desde 150.000 EUR en mercancía general y una cuantía menor en tabaco; por debajo es infracción administrativa.",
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
    term: "Special procedures / Regímenes especiales",
    cat: "customs",
    def: {
      en: "Customs procedures that suspend or reduce duties: transit, storage (customs warehouse and free zone), specific use (temporary admission and end use) and processing (inward and outward).",
      es: "Regímenes aduaneros que suspenden o reducen derechos: tránsito, depósito (depósito aduanero y zona franca), destino especial (importación temporal y destino final) y perfeccionamiento (activo y pasivo).",
    },
  },
  {
    term: "Specific duty / Derecho específico",
    cat: "tax",
    def: {
      en: "Duty expressed as an amount per unit of quantity, for example EUR per 100 kg net or per hectolitre. Some goods combine an ad valorem and a specific duty, with or without a minimum.",
      es: "Derecho expresado como importe por unidad de cantidad, por ejemplo euros por 100 kg netos o por hectolitro. Algunas mercancías combinan un derecho ad valorem y uno específico, con o sin mínimo.",
    },
  },
  {
    term: "Standby letter of credit",
    cat: "trade",
    def: {
      en: "Bank undertaking that pays only if the applicant fails to perform, for example does not pay an open account invoice. It works as a guarantee and is usually subject to ISP98 or UCP 600.",
      es: "Compromiso bancario que solo se paga si el ordenante incumple, por ejemplo si no paga una factura en cuenta abierta. Funciona como una garantía y suele someterse a ISP98 o a las UCP 600.",
    },
  },
  {
    term: "Statement of Facts / SOF",
    cat: "port",
    def: {
      en: "Time log of the port call: arrival, NOR tendered, berthing, start and end of operations, stoppages and departure. The master and the shipping agent sign it, and it is the basis for laytime and demurrage.",
      es: "Registro de horas de la escala: llegada, entrega del NOR, atraque, inicio y fin de operaciones, paradas y salida. Lo firman el capitán y el consignatario, y sirve de base para calcular la plancha y las demoras.",
    },
  },
  {
    term: "Statement on origin / Declaración de origen",
    cat: "customs",
    def: {
      en: "Origin text written on the invoice or another commercial document by the exporter. Many agreements accept it from REX-registered exporters, or from any exporter for shipments up to EUR 6,000.",
      es: "Texto de origen que el exportador escribe en la factura u otro documento comercial. Muchos acuerdos la admiten de exportadores registrados en REX, o de cualquier exportador para envíos de hasta 6.000 EUR.",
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
    term: "STS crane / Grúa pórtico",
    cat: "port",
    def: {
      en: "Ship-to-shore gantry crane that lifts containers between the vessel and the quay. Terminal productivity is measured in moves per crane per hour.",
      es: "Grúa pórtico de muelle que mueve los contenedores entre el buque y el muelle. La productividad de la terminal se mide en movimientos por grúa y hora.",
    },
  },
  {
    term: "Supplier's declaration / Declaración del proveedor",
    cat: "customs",
    def: {
      en: "Statement by an EU supplier on the preferential origin of the goods it sells, which the exporter uses to prove origin. A long-term declaration can cover up to two years.",
      es: "Declaración de un proveedor de la UE sobre el origen preferencial de la mercancía que vende, que el exportador usa para justificar el origen. Una declaración de larga duración puede cubrir hasta dos años.",
    },
  },
  {
    term: "Swap body / Caja móvil",
    cat: "transport",
    def: {
      en: "Interchangeable load unit that can be left on its legs and moved between truck and rail. It is not stackable like a container, but is wider inside for euro pallets.",
      es: "Unidad de carga intercambiable que puede dejarse sobre sus patas y pasar del camión al tren. No es apilable como un contenedor, pero es más ancha por dentro para europalés.",
    },
  },
  {
    term: "T-1 ship fee / Tasa del buque",
    cat: "port",
    def: {
      en: "Spanish port fee charged to the ship for using the port waters and berths, based on gross tonnage and time at berth (RDL 2/2011). T-3 is charged on the cargo.",
      es: "Tasa portuaria española que paga el buque por usar las aguas y muelles del puerto, según su arqueo bruto y el tiempo de atraque (RDL 2/2011). La T-3 grava la mercancía.",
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
    term: "Tariff classification / Clasificación arancelaria",
    cat: "customs",
    def: {
      en: "Assigning goods their code in the nomenclature, using the General Interpretative Rules, section and chapter notes and explanatory notes. It drives duty, VAT, measures and statistics.",
      es: "Asignar a la mercancía su código en la nomenclatura con las Reglas Generales Interpretativas, las notas de sección y capítulo y las notas explicativas. De él dependen derechos, IVA, medidas y estadística.",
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
    term: "Tautliner / Lona",
    cat: "transport",
    def: {
      en: "Road semi-trailer with curtain sides that open for side loading by forklift, the standard European truck for palletised goods, about 13.6 m long and 33 euro pallets.",
      es: "Semirremolque con lonas laterales correderas que permiten cargar con carretilla por el costado; el camión europeo estándar para palés, de unos 13,6 m y 33 europalés.",
    },
  },
  {
    term: "Tax representative / Representante fiscal",
    cat: "tax",
    def: {
      en: "Person established in Spain who acts for a non-EU business in its VAT obligations. Non-EU sellers usually need one to import in their own name and recover import VAT.",
      es: "Persona establecida en España que actúa en nombre de una empresa no comunitaria en sus obligaciones de IVA. Los vendedores no comunitarios suelen necesitarlo para importar a su nombre y recuperar el IVA.",
    },
  },
  {
    term: "Tax warehouse / Depósito fiscal",
    cat: "tax",
    def: {
      en: "Authorised premises where excise goods such as fuel, alcohol or tobacco are produced, held or received with the excise duty suspended (Ley 38/1992). Movements between them travel under EMCS.",
      es: "Establecimiento autorizado donde productos sujetos a impuestos especiales, como carburantes, alcohol o tabaco, se fabrican, almacenan o reciben con el impuesto suspendido (Ley 38/1992). Sus envíos circulan con EMCS.",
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
    term: "Terminal operator / Terminal",
    cat: "port",
    def: {
      en: "Company that runs a container or bulk terminal under a concession: it loads and discharges ships, stores cargo and hands it over to trucks and trains, and charges THC.",
      es: "Empresa que explota una terminal de contenedores o graneles en concesión: carga y descarga buques, almacena la mercancía, la entrega a camiones y trenes y cobra el THC.",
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
    term: "Third-country duty / Derecho convencional",
    cat: "tax",
    def: {
      en: "The standard EU duty rate that applies to goods from WTO members without a preference (MFN rate). It is the rate shown in the CN and the starting point before any preference or suspension.",
      es: "El tipo normal de la UE para mercancías de miembros de la OMC sin preferencia (tipo NMF). Es el que figura en la NC y el punto de partida antes de aplicar preferencias o suspensiones.",
    },
  },
  {
    term: "Towage / Remolque",
    cat: "port",
    def: {
      en: "Tugs that push or pull the ship during berthing and unberthing. It is a port technical-nautical service, together with pilotage and mooring.",
      es: "Remolcadores que empujan o tiran del buque durante el atraque y desatraque. Es un servicio técnico-náutico del puerto, junto al practicaje y el amarre.",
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
    term: "Transaction value / Valor de transacción",
    cat: "customs",
    def: {
      en: "Price actually paid or payable for the goods when sold for export to the EU, adjusted by the additions and deductions of arts. 71 and 72 UCC. It is the main customs valuation method (art. 70 UCC).",
      es: "Precio efectivamente pagado o por pagar por la mercancía vendida para su exportación a la UE, ajustado con las adiciones y deducciones de los arts. 71 y 72 CAU. Es el método principal de valoración (art. 70 CAU).",
    },
  },
  {
    term: "Transfer pricing / Precios de transferencia",
    cat: "trade",
    def: {
      en: "Prices charged between companies of the same group. Tax authorities check them against the arm's length principle, and customs checks whether the relationship influenced the customs value.",
      es: "Precios entre empresas de un mismo grupo. Hacienda los revisa con el principio de plena competencia y la aduana comprueba si la vinculación ha influido en el valor en aduana.",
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
    term: "Transit time / Tiempo de tránsito",
    cat: "transport",
    def: {
      en: "Days from departure at origin to arrival at destination. For sea freight it is quoted port to port and does not include customs clearance or inland legs.",
      es: "Días desde la salida en origen hasta la llegada a destino. En marítimo se da de puerto a puerto y no incluye el despacho aduanero ni los tramos terrestres.",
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
    term: "Triangular operation / Operación triangular",
    cat: "trade",
    def: {
      en: "Chain of three businesses in three Member States where the goods go directly from the first to the last. A VAT simplification spares the middle company from registering in the destination country.",
      es: "Cadena de tres empresas en tres Estados miembros en la que la mercancía va directamente del primero al último. Una simplificación del IVA evita que la empresa intermedia tenga que registrarse en destino.",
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
    term: "UCP 600",
    cat: "trade",
    def: {
      en: "ICC Uniform Customs and Practice for Documentary Credits, in force since 2007. Almost every letter of credit is issued subject to them; they set how banks examine documents and when they must pay.",
      es: "Reglas y Usos Uniformes de la CCI relativos a los Créditos Documentarios, vigentes desde 2007. Casi todos los créditos se emiten sometidos a ellas; fijan cómo examinan los bancos los documentos y cuándo deben pagar.",
    },
  },
  {
    term: "ULD",
    cat: "transport",
    def: {
      en: "Unit Load Device: an air cargo pallet or container shaped to fit the aircraft hold. Forwarders build cargo on ULDs before handing it to the airline.",
      es: "Unit Load Device: palé o contenedor aéreo con la forma de la bodega del avión. Los transitarios montan la carga en ULD antes de entregarla a la aerolínea.",
    },
  },
  {
    term: "URC 522",
    cat: "trade",
    def: {
      en: "ICC Uniform Rules for Collections, which govern documentary collections: the banks' duties when they release documents against payment or acceptance, without any payment undertaking of their own.",
      es: "Reglas Uniformes de la CCI relativas a las Cobranzas, que regulan las remesas documentarias: las obligaciones de los bancos al entregar documentos contra pago o aceptación, sin compromiso propio de pago.",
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
    term: "VAT warehouse / Depósito distinto del aduanero",
    cat: "tax",
    def: {
      en: "Spanish VAT suspension arrangement for listed goods held in an authorised warehouse (art. 24 and Annex LIVA). VAT is paid when the goods leave it for consumption.",
      es: "Régimen español de suspensión del IVA para los bienes del Anexo de la LIVA almacenados en un depósito autorizado (art. 24 LIVA). El IVA se paga cuando la mercancía sale al consumo.",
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
  {
    term: "VIES",
    cat: "tax",
    def: {
      en: "VAT Information Exchange System: the European Commission database that confirms whether an EU VAT number is valid for intra-EU operations. Check it before invoicing an exempt intra-EU supply.",
      es: "Sistema de Intercambio de Información sobre el IVA: base de datos de la Comisión que confirma si un NIF-IVA es válido para operaciones intracomunitarias. Conviene comprobarlo antes de facturar una entrega exenta.",
    },
  },
  {
    term: "Voyage charter / Time charter",
    cat: "transport",
    def: {
      en: "Voyage charter: the owner carries a cargo between named ports for a freight per tonne. Time charter: the charterer hires the ship for a period and pays hire per day plus fuel and port costs.",
      es: "Fletamento por viaje: el armador transporta una carga entre puertos concretos por un flete por tonelada. Por tiempo: el fletador arrienda el buque durante un periodo y paga un alquiler diario más combustible y gastos de puerto.",
    },
  },
  {
    term: "VTS",
    cat: "port",
    def: {
      en: "Vessel Traffic Service: shore-based radar and radio centre that monitors and guides ship traffic in port approaches and busy straits such as Gibraltar.",
      es: "Vessel Traffic Service: centro de radar y radio en tierra que vigila y orienta el tráfico de buques en las entradas a puerto y en estrechos concurridos como Gibraltar.",
    },
  },
  {
    term: "Waste notification / Notificación de residuos",
    cat: "port",
    def: {
      en: "Pre-arrival notice under MARPOL and Directive (EU) 2019/883 of the waste the ship will deliver at the port reception facility and the waste kept on board.",
      es: "Aviso previo a la llegada, según MARPOL y la Directiva (UE) 2019/883, de los residuos que el buque entregará en la instalación de recepción del puerto y de los que mantiene a bordo.",
    },
  },
];
