export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  formOptionValue: string;
  summary: string;
  items: string[];
  highlightTag?: string;
  highlightNote?: string;
  image?: string;
  imageAlt?: string;
  iconName: 'wrench' | 'caravan' | 'fileCheck' | 'globe' | 'clipboardList' | 'shieldCheck';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Deportivos y Aero' | 'Suspensión y Llantas' | 'Camper y Autocaravanas' | 'Importación' | 'Frenada';
  description: string;
  scopeSummary: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPANY_CONFIG = {
  brandName: 'VECTOR PLUS INGENIERÍA',
  shortBrand: 'Vector Plus',
  tagline: 'Ingeniería de Homologaciones y Automoción',
  email: 'vectorpingenieria@gmail.com',
  phoneDisplay: '655 094 099',
  phoneHref: 'tel:+34655094099',
  whatsappHref:
    'https://wa.me/34655094099?text=Hola%20Vector%20Plus%20Ingenier%C3%ADa%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20una%20homologaci%C3%B3n.',
  reducedSheetTurnaround: '4 horas',
  logoHorizontal: '/assets/aistudio/logo-vector-plus-nuevo.jpg',
  logoIcon: '/assets/aistudio/logo-vector-plus-pequeno.jpg',
};

export const HERO_CONTENT = {
  headline: 'TU VEHÍCULO, LEGAL Y HOMOLOGADO.',
  subtitle:
    'Homologaciones y reformas de vehículos con y sin proyecto técnico: te asesoramos, preparamos la documentación y te acompañamos en el paso por ITV.',
  primaryCta: 'SOLICITAR PRESUPUESTO',
  secondaryCta: 'CONSULTAR SERVICIOS',
  heroImage: '/src/assets/images/hero_modified_coupe_1797432615602.jpg',
  heroImageAlt:
    'Vehículo deportivo modificado con alerón de carbono, llantas forjadas y suspensión rebajada en estudio técnico de ingeniería',
  advantages: [
    {
      title: 'Atención personalizada',
      detail: 'Trato directo con el equipo técnico para estudiar las particularidades de tu vehículo.',
    },
    {
      title: 'Gestión técnica especializada',
      detail: 'Análisis riguroso de viabilidad conforme a la normativa vigente de reformas.',
    },
    {
      title: 'Tramitación de documentación',
      detail: 'Preparamos y coordinamos los documentos técnicos requeridos para tu expediente.',
    },
    {
      title: 'Asesoramiento durante todo el proceso',
      detail: 'Acompañamiento técnico claro desde la consulta inicial hasta la inspección ITV.',
    },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'reformas-vehiculos',
    number: '01',
    title: 'HOMOLOGACIÓN DE REFORMAS DE VEHÍCULOS',
    shortTitle: 'Reformas de Vehículos',
    formOptionValue: 'Homologación de reformas de vehículos',
    summary:
      'Estudio técnico y gestión documental para legalizar modificaciones mecánicas, dinámicas y exteriores en turismos, todoterrenos y vehículos comerciales.',
    image: '/src/assets/images/suspension_coilover_detail_1797432616946.jpg',
    imageAlt: 'Detalle técnico de suspensión roscada, llanta forjada y sistema de frenos en bahía de ingeniería',
    iconName: 'wrench',
    items: [
      'Suspensiones',
      'Separadores y cambios de llantas',
      'Neumáticos equivalentes y no equivalentes',
      'Modificaciones de carrocería',
      'Alerones y difusores',
      'Paragolpes y taloneras',
      'Estriberas',
      'Ensanchamientos de carrocería',
      'Cambios de motor',
      'Modificaciones de escape',
      'Modificaciones de iluminación',
      'Instalación de elementos exteriores',
      'Otras reformas de importancia',
    ],
  },
  {
    id: 'autocaravanas-camper',
    number: '02',
    title: 'HOMOLOGACIÓN DE AUTOCARAVANAS Y CAMPER',
    shortTitle: 'Autocaravanas y Camper',
    formOptionValue: 'Homologación de autocaravanas y camper',
    summary:
      'Legalización integral de furgonetas camperizadas y vehículos vivienda, verificando distribución interior, anclajes e instalaciones reglamentarias.',
    image: '/src/assets/images/camper_van_exterior_1797432617140.jpg',
    imageAlt: 'Furgoneta camper equipada con claraboyas, toldo lateral y neumáticos todo terreno',
    iconName: 'caravan',
    items: [
      'Instalaciones eléctricas',
      'Instalaciones de gas',
      'Claraboyas y ventanas',
      'Cocinas',
      'Duchas y baños',
      'Camas y mobiliario',
      'Asientos y plazas',
      'Bases giratorias',
      'Modificaciones interiores',
      'Transformaciones de furgonetas en camper',
      'Legalización de vehículos vivienda',
    ],
  },
  {
    id: 'fichas-reducidas',
    number: '03',
    title: 'FICHAS REDUCIDAS',
    shortTitle: 'Fichas Reducidas',
    formOptionValue: 'Ficha técnica reducida (express en 4 h)',
    summary:
      'Redacción ágil y precisa de fichas técnicas reducidas firmadas por ingeniero competente para la matriculación de vehículos importados en España.',
    highlightTag: 'Express · 4 h',
    highlightNote: 'Posibilidad de tramitación express en 4 horas cuando la documentación lo permita.',
    image: '/src/assets/images/imported_tourer_bay_1797432617029.jpg',
    imageAlt: 'Turismo europeo importado en zona de verificación técnica para emisión de ficha reducida',
    iconName: 'fileCheck',
    items: [
      'Elaboración de fichas técnicas reducidas',
      'Documentación para matriculación de vehículos importados',
      'Vehículos procedentes de la Unión Europea',
      'Asesoramiento documental',
    ],
  },
  {
    id: 'homologaciones-individuales',
    number: '04',
    title: 'HOMOLOGACIONES INDIVIDUALES',
    shortTitle: 'Homologaciones Individuales',
    formOptionValue: 'Homologación individual / importación',
    summary:
      'Análisis y coordinación de trámites para vehículos importados fuera de homologación europea, unidades singulares o transformaciones específicas.',
    iconName: 'globe',
    items: [
      'Vehículos importados',
      'Vehículos especiales',
      'Transformaciones y modificaciones específicas',
      'Asesoramiento técnico y documental',
    ],
  },
  {
    id: 'informes-documentacion',
    number: '05',
    title: 'INFORMES Y DOCUMENTACIÓN TÉCNICA',
    shortTitle: 'Documentación Técnica',
    formOptionValue: 'Informes y documentación técnica',
    summary:
      'Preparación técnica del expediente necesario para legalizar cada reforma según su tipología y la normativa aplicable en estación ITV.',
    iconName: 'clipboardList',
    items: [
      'Elaboración de documentación técnica',
      'Informes de conformidad',
      'Proyectos técnicos cuando sean necesarios',
      'Documentación para legalización de reformas',
    ],
  },
  {
    id: 'asesoramiento-itv',
    number: '06',
    title: 'ASESORAMIENTO ITV',
    shortTitle: 'Asesoramiento ITV',
    formOptionValue: 'Asesoramiento ITV',
    summary:
      'Orientación técnica previa a la instalación de componentes y revisión documental para afrontar la inspección ITV con seguridad.',
    iconName: 'shieldCheck',
    items: [
      'Asesoramiento previo a reformas',
      'Revisión de documentación',
      'Orientación para superar la inspección ITV',
      'Acompañamiento durante el proceso de legalización',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'NOS CUENTAS TU PROYECTO',
    description:
      'Nos explicas qué modificaciones quieres realizar en tu vehículo o qué documentación técnica necesitas tramitar.',
  },
  {
    number: '02',
    title: 'ESTUDIAMOS TU CASO',
    description:
      'Analizamos la viabilidad técnica de la reforma o importación y confirmamos la documentación exacta necesaria.',
  },
  {
    number: '03',
    title: 'PREPARAMOS LA DOCUMENTACIÓN',
    description:
      'Gestionamos los documentos técnicos y trámites necesarios conforme a los requisitos reglamentarios aplicables.',
  },
  {
    number: '04',
    title: 'LEGALIZACIÓN',
    description:
      'Te entregamos la documentación y te orientamos paso a paso para completar el proceso y pasar la ITV cuando corresponda.',
  },
];

// Para añadir nuevas fotografías en el futuro, basta con agregar un nuevo objeto a este array.
export const GALLERY_ITEMS: GalleryItem[] = [   { id: 'cliente-aleron', title: 'Alerón', category: 'Deportivos y Aero', description: 'Alerón trasero en carrocería, con estudio técnico de la reforma para su legalización.', scopeSummary: 'Alerón · Carrocería · Documentación técnica', image: '/assets/clientes/mercedes-amg-trasera-vector-plus.jpg', imageAlt: 'Vista trasera de vehículo blanco con alerón' },   { id: 'cliente-difusor-aleron', title: 'Difusor y alerón', category: 'Deportivos y Aero', description: 'Difusor y alerón traseros, con revisión técnica del conjunto aerodinámico.', scopeSummary: 'Difusor · Alerón · Carrocería', image: '/assets/clientes/cupra-trasera-vector-plus.jpg', imageAlt: 'Vista trasera de vehículo gris con difusor y alerón' },   { id: 'cliente-suspension-aleron', title: 'Suspensión y alerón', category: 'Suspensión y Llantas', description: 'Suspensión y alerón, con comprobación de alturas y documentación de la reforma.', scopeSummary: 'Suspensión · Alerón · Alturas', image: '/assets/clientes/golf-perfil-vector-plus.jpg', imageAlt: 'Vista de perfil de vehículo negro con suspensión y alerón' },   { id: 'cliente-frenada', title: 'Frenada', category: 'Frenada', description: 'Disco de freno y pinza, con estudio técnico del sistema de frenada.', scopeSummary: 'Frenada · Disco · Pinza', image: '/assets/clientes/frenada-vector-plus.jpg', imageAlt: 'Disco de freno con pinza azul' }, { id: 'cliente-autocaravana', title: 'Autocaravana', category: 'Camper y Autocaravanas', description: 'Interior de autocaravana, con revisión técnica de la camperización para su legalización.', scopeSummary: 'Autocaravana · Interior · Camperización', image: '/assets/clientes/autocaravana-interior-vector-plus.jpg', imageAlt: 'Interior de autocaravana camperizada' }, { id: 'cliente-frenada-pinza', title: 'Pinza de freno', category: 'Frenada', description: 'Pinza de freno azul, con estudio técnico del sistema de frenada.', scopeSummary: 'Frenada · Pinza · Disco', image: '/assets/clientes/frenada-pinza-vector-plus.jpg', imageAlt: 'Pinza de freno azul sobre disco' },
  {
    id: 'deportivo-aero-carbono',
    title: 'Alerón trasero y paquete aerodinámico',
    category: 'Deportivos y Aero',
    description:
      'Estudio de carrocería exterior para alerón trasero, faldones laterales y llantas forjadas en coupé deportivo.',
    scopeSummary: 'Carrocería exterior · Ancho de vías · Documentación técnica',
    image: '/src/assets/images/hero_modified_coupe_1797432615602.jpg',
    imageAlt: 'Coupé deportivo azul oscuro con alerón trasero y llantas deportivas homologadas',
  },
  {
    id: 'suspension-roscada-frenos',
    title: 'Suspensión roscada, llantas y conjunto de frenos',
    category: 'Suspensión y Llantas',
    description:
      'Legalización de suspensión regulable en altura, cambio de llantas y conjunto neumático con verificación de cotas.',
    scopeSummary: 'Suspensión · Llantas y neumáticos · Revisión de alturas',
    image: '/src/assets/images/suspension_coilover_detail_1797432616946.jpg',
    imageAlt: 'Suspensión roscada con muelle helicoidal, disco ranurado y llanta forjada bronce',
  },
  {
    id: 'camper-overland-exterior',
    title: 'Transformación integral a vehículo camper',
    category: 'Camper y Autocaravanas',
    description:
      'Legalización exterior de claraboyas, ventanas practicables, baca de techo, toldo lateral y neumáticos todo terreno.',
    scopeSummary: 'Vehículo vivienda · Claraboyas y toldo · Neumáticos AT',
    image: '/src/assets/images/camper_van_exterior_1797432617140.jpg',
    imageAlt: 'Furgoneta camper gris y blanca con claraboya de techo, escalera y toldo lateral',
  },
  {
    id: 'camper-interior-vivienda',
    title: 'Mobiliario interior, cocina y bases giratorias',
    category: 'Camper y Autocaravanas',
    description:
      'Acondicionamiento interior de vivienda con mobiliario anclado, instalación eléctrica 12V/230V, cocina y asientos giratorios.',
    scopeSummary: 'Instalación eléctrica · Mobiliario · Bases giratorias',
    image: '/src/assets/images/camper_interior_living_1797432617912.jpg',
    imageAlt: 'Interior de furgoneta camperizada con muebles de madera, cocina y asientos delanteros giratorios',
  },
  {
    id: 'berlina-difusor-escape',
    title: 'Difusor trasero, lip de maletero y escape',
    category: 'Deportivos y Aero',
    description:
      'Reforma de carrocería trasera con difusor integrado, lip aerodinámico y modificación de tramo final de escape.',
    scopeSummary: 'Difusor trasero · Escape homologado · Carrocería',
    image: '/src/assets/images/sport_aero_diffuser_1797432617466.jpg',
    imageAlt: 'Berlina deportiva con difusor trasero, spoiler de maletero y cuádruple salida de escape',
  },
  {
    id: 'turismo-importacion-ue',
    title: 'Ficha técnica reducida para turismo de importación',
    category: 'Importación',
    description:
      'Elaboración de ficha reducida y verificación documental previa para matriculación de vehículo procedente de la Unión Europea.',
    scopeSummary: 'Ficha reducida · Importación UE · Matriculación ITV',
    image: '/src/assets/images/imported_tourer_bay_1797432617029.jpg',
    imageAlt: 'Vehículo gran turismo plateado en nave de inspección técnica para ficha reducida',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-modificaciones',
    question: '¿Qué modificaciones de mi vehículo puedo homologar?',
    answer:
      'En general pueden tramitarse reformas contempladas en el Manual de Reformas de Vehículos vigente, como cambios de suspensión, separadores, llantas y neumáticos no equivalentes, kits de carrocería, alerones, escapes, iluminación, cambios de motor o camperizaciones. Cada modificación debe estudiarse previamente en función de las características del vehículo y de la documentación disponible de los componentes.',
  },
  {
    id: 'faq-varias-reformas',
    question: '¿Puedo homologar varias reformas a la vez?',
    answer:
      'Sí. Agrupar varias modificaciones en un mismo expediente suele optimizar tiempos y costes administrativos, además de permitir presentarlas conjuntamente en una sola inspección ITV, siempre que las reformas sean técnicamente compatibles entre sí.',
  },
  {
    id: 'faq-coste',
    question: '¿Cuánto cuesta homologar una reforma?',
    answer:
      'El importe varía según la complejidad de la modificación, el número de reformas incluidas y los documentos reglamentarios exigidos (como proyecto técnico, certificado de taller o informe de conformidad). Solicita presupuesto sin compromiso para darte una valoración exacta tras revisar tu caso.',
  },
  {
    id: 'faq-documentacion',
    question: '¿Qué documentación necesito?',
    answer:
      'Habitualmente solicitamos copia de la ficha técnica y del permiso de circulación, fotografías claras del vehículo y de las piezas instaladas o a instalar, referencias de los componentes y, cuando corresponda, certificado de montaje de taller. Tras la consulta inicial te indicamos exactamente qué aportar.',
  },
  {
    id: 'faq-plazos',
    question: '¿Cuánto tarda una homologación?',
    answer:
      'El plazo depende del tipo de expediente y de si requiere intervención de laboratorio acreditado u otros organismos. Las fichas técnicas reducidas pueden solicitarse en modalidad express en 4 horas cuando la documentación del vehículo lo permite. Para reformas de importancia, te indicamos una estimación realista al estudiar tu proyecto.',
  },
  {
    id: 'faq-camper',
    question: '¿Puedo homologar una camperización?',
    answer:
      'Sí. Estudiamos transformaciones de furgonetas a vehículo vivienda o camper, incluyendo mobiliario interior, camas, claraboyas, ventanas, bases giratorias, instalaciones eléctricas y de gas, entre otros elementos. Es recomendable consultar antes de ejecutar la reforma para asegurar el cumplimiento técnico de materiales, anclajes e instalaciones.',
  },
  {
    id: 'faq-ficha-reducida',
    question: '¿Qué es una ficha técnica reducida?',
    answer:
      'Es un documento técnico firmado por un ingeniero titulado competente que recopila los datos identificativos y características técnicas esenciales de un vehículo. Se utiliza principalmente para tramitar la inspección previa a la matriculación en España de vehículos importados.',
  },
  {
    id: 'faq-importado',
    question: '¿Puedo matricular un vehículo importado?',
    answer:
      'En muchos casos sí, especialmente vehículos procedentes de la Unión Europea con contraseña de homologación europea, mediante ficha técnica reducida o Certificado de Conformidad (CoC). Si el vehículo carece de homologación europea completa, analizamos la viabilidad mediante homologación individual o equivalencia técnica según la normativa aplicable.',
  },
  {
    id: 'faq-itv',
    question: '¿Tengo que pasar ITV después de homologar?',
    answer:
      'Sí. Toda reforma de importancia legalizada debe presentarse en una estación ITV autorizada para su verificación física y su anotación definitiva en la tarjeta ITV antes de circular con el vehículo modificado.',
  },
];

export const SERVICE_FORM_OPTIONS: string[] = [
  'Homologación de reformas de vehículos',
  'Homologación de autocaravanas y camper',
  'Ficha técnica reducida (express en 4 h)',
  'Homologación individual / importación',
  'Informes y documentación técnica',
  'Asesoramiento ITV',
  'Consulta general',
];
