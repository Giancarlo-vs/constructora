// Idiomas del sitio: textos de la interfaz, rutas traducidas y utilidades.
// El español es el idioma por defecto (sin prefijo); el inglés vive en /en/.
import type { CollectionEntry } from 'astro:content';

export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const idiomaActual = (locale: string | undefined): Idioma => (locale === 'en' ? 'en' : 'es');

/** Texto con versión en cada idioma. */
export type Bilingue = Record<Idioma, string>;

// ---------------------------------------------------------------- Rutas

const RUTAS = {
  inicio: { es: '', en: '' },
  servicios: { es: 'servicios', en: 'services' },
  proyectos: { es: 'proyectos', en: 'projects' },
  nosotros: { es: 'nosotros', en: 'about' },
  contacto: { es: 'contacto', en: 'contact' },
  pqrs: { es: 'pqrsf', en: 'pqrsf' },
  privacidad: { es: 'politica-de-datos', en: 'privacy-policy' },
} satisfies Record<string, Bilingue>;
export type ClaveRuta = keyof typeof RUTAS;

/** Construye la URL de una página en un idioma: ruta('en', 'proyectos', 'placa-huella') → /en/projects/placa-huella */
export function ruta(idioma: Idioma, clave: ClaveRuta, ...resto: string[]) {
  const partes = [idioma === 'en' ? 'en' : '', RUTAS[clave][idioma], ...resto].filter(Boolean);
  return '/' + partes.join('/');
}

/** Ruta pública de una página: con build.format 'file', Astro incluye el .html en pathname al compilar. */
export const rutaLimpia = (pathname: string) => pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';

/** URL equivalente de la página actual en el otro idioma. */
export function rutaEquivalente(pathname: string, destino: Idioma) {
  const segmentos = rutaLimpia(pathname).split('/').filter(Boolean);
  const origen: Idioma = segmentos[0] === 'en' ? 'en' : 'es';
  if (origen === 'en') segmentos.shift();
  const [primero, ...resto] = segmentos;
  const clave = (Object.keys(RUTAS) as ClaveRuta[]).find((k) => RUTAS[k][origen] === (primero ?? ''));
  return clave ? ruta(destino, clave, ...resto) : ruta(destino, 'inicio');
}

// ---------------------------------------------------------------- Categorías y líneas

export const NOMBRE_CATEGORIA: Record<CollectionEntry<'proyectos'>['data']['categoria'], Bilingue> = {
  Vías: { es: 'Vías', en: 'Roads' },
  'Puentes y contención': { es: 'Puentes y contención', en: 'Bridges and retaining walls' },
  Edificaciones: { es: 'Edificaciones', en: 'Buildings' },
  'Escenarios deportivos': { es: 'Escenarios deportivos', en: 'Sports facilities' },
  'Urbanismo y redes': { es: 'Urbanismo y redes', en: 'Urban works and utilities' },
  'Estudios y laboratorio': { es: 'Estudios y laboratorio', en: 'Studies and laboratory' },
  'Materiales pétreos': { es: 'Materiales pétreos', en: 'Aggregates' },
};

export const NOMBRE_LINEA: Record<CollectionEntry<'servicios'>['data']['linea'], Bilingue> = {
  'Obras civiles': { es: 'Obras civiles', en: 'Civil works' },
  'Consultoría y laboratorio': { es: 'Consultoría y laboratorio', en: 'Consulting and laboratory' },
  'Materiales de construcción': { es: 'Materiales de construcción', en: 'Construction materials' },
  Tecnología: { es: 'Tecnología', en: 'Technology' },
};

// ---------------------------------------------------------------- Contenido

/** Datos de un servicio en el idioma pedido (si falta la traducción, usa el español). */
export function servicioEn(s: CollectionEntry<'servicios'>, idioma: Idioma) {
  const en = idioma === 'en' ? s.data.en : undefined;
  return {
    ...s.data,
    titulo: en?.titulo ?? s.data.titulo,
    resumen: en?.resumen ?? s.data.resumen,
    incluye: en?.incluye ?? s.data.incluye,
    linea: NOMBRE_LINEA[s.data.linea][idioma],
    // null = usar el cuerpo Markdown en español
    descripcion: en?.descripcion ?? null,
  };
}

/** Datos de un proyecto en el idioma pedido (si falta la traducción, usa el español). */
export function proyectoEn(p: CollectionEntry<'proyectos'>, idioma: Idioma) {
  const en = idioma === 'en' ? p.data.en : undefined;
  return {
    ...p.data,
    titulo: en?.titulo ?? p.data.titulo,
    resumen: en?.resumen ?? p.data.resumen,
    alcance: en?.alcance ?? p.data.alcance,
    cliente: en?.cliente ?? p.data.cliente,
    nombreCategoria: NOMBRE_CATEGORIA[p.data.categoria][idioma],
    descripcion: en?.descripcion ?? null,
  };
}

// ---------------------------------------------------------------- Textos de la interfaz

const es = {
  saltar: 'Saltar al contenido',
  menu: { servicios: 'Servicios', proyectos: 'Proyectos', nosotros: 'Nosotros', contacto: 'Contacto', pqrs: 'PQRSF' },
  abrirMenu: 'Abrir menú',
  cotizar: 'Solicitar cotización',
  whatsapp: 'Escribir por WhatsApp',
  whatsappMensaje: 'Hola, quisiera solicitar una cotización.',
  tema: 'Cambiar entre modo claro y oscuro',
  idioma: { etiqueta: 'English', aria: 'Ver el sitio en inglés' },
  inicio: {
    titulo1: 'Construimos el Urabá',
    titulo2: 'con calidad.',
    texto: (anio: number) =>
      `Desde ${anio} construimos obras civiles y prestamos servicios de consultoría, interventoría y laboratorio de suelos, concretos y pavimentos en el Urabá antioqueño y chocoano.`,
    verServicios: 'Ver servicios',
    tarjeta: 'Del estudio de suelos a la obra',
    fotoAlt: 'Graderías del diamante de béisbol Catherine Ibargüen en construcción',
    serviciosTitulo: 'Construcción, interventoría y laboratorio en un solo lugar.',
    todosServicios: 'Todos los servicios',
    proyectosTitulo: 'Obras ejecutadas en la región.',
    todasObras: 'Ver todas las obras',
  },
  servicios: {
    descripcion:
      'Construcción de obras civiles, consultoría, interventoría, estudios de suelos, laboratorio de suelos, concretos y pavimentos, y diseño de software.',
    titulo: 'Obras civiles, consultoría, interventoría y laboratorio.',
    texto: 'Acompañamos su proyecto desde el estudio de suelos hasta la construcción y el control de calidad.',
    incluye: 'Incluye',
  },
  proyectos: {
    descripcion:
      'Obras ejecutadas por Ingesuelos Concalidad: vías, puentes, edificaciones, escenarios deportivos, urbanismo, redes y estudios de suelos.',
    titulo: 'Obras ejecutadas.',
    texto: 'Una muestra del trabajo que hemos realizado en la región de Urabá desde 2013.',
    filtrar: 'Filtrar por categoría',
    todos: 'Todos',
    volver: 'Volver al catálogo',
    categoria: 'Categoría',
    ubicacion: 'Ubicación',
    anio: 'Año',
    cliente: 'Cliente',
    alcance: 'Alcance',
    galeria: 'Galería',
    foto: 'foto',
    otros: 'Otros proyectos',
  },
  nosotros: {
    descripcion: (nombre: string, anio: number) =>
      `Conozca a ${nombre}, empresa de obras civiles, consultoría e interventoría en Urabá desde ${anio}.`,
    titulo: 'Una empresa nacida en Urabá, para Urabá.',
    texto: (nombre: string, anio: number) =>
      `${nombre} trabaja desde ${anio} en el desarrollo de la infraestructura del Urabá antioqueño y chocoano.`,
    parrafos: (anio: number) => [
      `La empresa fue constituida legalmente el 17 de abril de ${anio}, visionando el desarrollo que a futuro tendría la región de Urabá. Al analizar las pocas empresas de ingeniería que existían en la región, vimos la necesidad de crear una empresa que sirviera de apoyo para ejercer los controles de calidad en las obras de ingeniería que desarrollaban los municipios del Urabá antioqueño y chocoano.`,
      'Empezamos con la consultoría en suelos y el control de calidad de obras mediante nuestro laboratorio de concretos y pavimentos. Con los años fuimos creciendo y ampliando nuestros servicios, y hoy somos una empresa de consultoría, interventoría y construcción de obras civiles.',
      'Contamos con instalaciones propias y con personal idóneo y responsable, que ha hecho que nuestros clientes nos reconozcan y nos ha llevado a expandirnos en el departamento de Antioquia y el resto del país.',
    ],
    misionTitulo: 'Misión',
    mision:
      'Ser una empresa líder en la ejecución de obras civiles, la consultoría y la interventoría, y en el control de calidad de los materiales utilizados en la construcción, consolidándonos como una empresa prestadora de servicios integrales de alta calidad en los campos de la ingeniería y la geotecnia. Asimismo, buscamos establecer una excelente relación con nuestros clientes, convirtiéndonos en un proveedor de servicios confiable.',
    visionTitulo: 'Visión',
    vision:
      'Somos una empresa de construcción, consultoría, interventoría y laboratorio de ingeniería civil que tiene como propósito la prestación de un excelente servicio en el área de la construcción de obras civiles, en el área de la geotecnia y en el laboratorio de suelos, concretos y pavimentos para la caracterización física y mecánica de los diferentes materiales que se utilizan en el campo de la construcción. De igual manera, presta el servicio de consultoría e interventoría a nuestros clientes en las etapas de estudio, diseños y ejecución de los proyectos.',
    valoresAntetitulo: 'Valores corporativos',
    valoresTitulo: 'Lo que guía nuestro trabajo.',
    valores: [
      { titulo: 'Calidad', texto: 'Hacemos cada obra, estudio y ensayo con rigor técnico, conforme a las normas y a lo acordado con el cliente.' },
      { titulo: 'Responsabilidad', texto: 'Cumplimos nuestros compromisos en plazo, costo y alcance, y respondemos por los resultados de nuestro trabajo.' },
      { titulo: 'Honestidad', texto: 'Actuamos con transparencia y ética: reportamos los resultados tal como son, sin alterarlos.' },
      { titulo: 'Compromiso con el cliente', texto: 'Escuchamos sus necesidades y construimos relaciones de confianza a largo plazo.' },
      { titulo: 'Seguridad', texto: 'Cuidamos la vida y la salud de nuestro personal, de nuestros clientes y de la comunidad en cada frente de trabajo.' },
      { titulo: 'Compromiso con la región', texto: 'Contribuimos al desarrollo de la infraestructura de Urabá y de cada territorio donde trabajamos.' },
    ],
    selloAntetitulo: 'Certificación',
    selloTitulo: 'Sello de Calidad Empresarial',
    selloTexto: 'Ingesuelos Concalidad S.A.S. cuenta con la Certificación Sello de Calidad Empresarial otorgada por Compite Colombia.',
    selloAlt: 'Certificación Sello de Calidad Empresarial Compite Colombia',
    historiaAntetitulo: 'Nuestra historia',
    historiaTitulo: 'Creciendo con la región.',
    historia: (nombre: string) => [
      {
        hito: '17 abr 2013',
        titulo: 'Constitución de la empresa',
        texto: `${nombre} se constituye legalmente en Apartadó, previendo el desarrollo que tendría la región de Urabá.`,
      },
      {
        hito: 'Primeros dos años',
        titulo: 'Suelos y control de calidad',
        texto:
          'Desde el barrio Pueblo Nuevo de Apartadó prestamos servicios de consultoría en suelos y control de calidad de obras mediante laboratorio de concretos y pavimentos.',
      },
      {
        hito: 'Sede propia',
        titulo: 'Barrio Chinita, Apartadó',
        texto:
          'Pasamos a nuestra sede propia en la Calle 101 No. 97-10, construida cumpliendo los requerimientos de ley para el buen funcionamiento de una empresa de este tipo.',
      },
      {
        hito: 'Hoy',
        titulo: 'Consultoría, interventoría, construcción y materiales',
        texto:
          'Ampliamos nuestros servicios y hoy nos desempeñamos como empresa de consultoría, interventoría, construcción de obras civiles y suministro de materiales pétreos, con presencia en Antioquia y el resto del país.',
      },
    ],
  },
  contacto: {
    descripcion: (nombre: string) => `Solicite una cotización a ${nombre}.`,
    titulo: 'Solicite una cotización.',
    texto: 'Cuéntenos sobre su proyecto y le responderemos a la mayor brevedad.',
    nombre: 'Nombre',
    empresa: 'Empresa',
    opcional: '(opcional)',
    telefono: 'Teléfono',
    correo: 'Correo',
    servicio: 'Servicio de interés',
    otro: 'Otro',
    mensaje: 'Cuéntenos sobre su proyecto',
    placeholder: 'Tipo de obra o servicio, ubicación, cantidades…',
    enviar: 'Enviar solicitud',
    aviso: 'Se abrirá WhatsApp con su mensaje listo para enviar.',
    datos: 'Al enviar, usted acepta que usemos sus datos para responder su solicitud, según nuestra',
    escribanos: 'Escríbanos',
    direccion: 'Dirección',
    pais: 'Colombia',
    // Encabezados del mensaje de WhatsApp
    wa: { proyecto: 'Proyecto' },
    avisoCorreo: 'Su solicitud llegará a nuestro equipo comercial por correo.',
    esperar: 'Espere un momento a que termine la verificación de seguridad.',
    enviando: 'Enviando…',
    error: 'No pudimos enviar su solicitud. Revise su conexión e inténtelo de nuevo.',
    graciasTitulo: '¡Gracias! Recibimos su solicitud.',
    graciasTexto: 'Nuestro equipo comercial le responderá a la mayor brevedad por correo o por teléfono.',
    copiaTitulo: '¿Prefiere hablar por WhatsApp?',
    copiaTexto: 'Envíenos también su solicitud por WhatsApp. Se abrirá con el mensaje listo; solo pulse Enviar.',
    copiaBoton: 'Enviar por WhatsApp',
  },
  pqrs: {
    descripcion: 'Presente sus peticiones, quejas, reclamos, sugerencias o felicitaciones a Ingesuelos Concalidad S.A.S.',
    antetitulo: 'Atención al cliente',
    titulo: 'Peticiones, quejas, reclamos, sugerencias y felicitaciones.',
    plazo: 'Su solicitud será radicada y respondida en un plazo máximo de 5 días hábiles.',
    codigo: 'Código',
    version: 'Versión',
    emision: 'Fecha de emisión',
    proceso: 'Proceso',
    seccion1: '1. Datos del solicitante',
    nombre: 'Nombre o razón social',
    documento: 'NIT / C.C.',
    telefono: 'Teléfono',
    correo: 'Correo electrónico',
    ayudaCorreo: 'Si lo indica, le enviaremos la confirmación con su número de radicado.',
    direccion: 'Dirección',
    municipio: 'Municipio',
    proyecto: 'Proyecto / N.º de cotización o informe',
    opcional: '(opcional)',
    seccion2: '2. Tipo de solicitud',
    seccion3: '3. Servicio relacionado',
    otroCual: '¿Cuál?',
    seccion4: '4. Descripción de la solicitud',
    firma: 'Nombre del solicitante',
    autoriza: 'Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012.',
    finalidad: 'Radicar, tramitar y responder su solicitud, y conservar los registros del Sistema de Gestión de la Calidad.',
    enviar: 'Radicar solicitud',
    avisoWhatsapp: 'Se abrirá WhatsApp con su solicitud lista para enviar.',
    pasoTitulo: 'Falta un último paso',
    pasoTexto: 'Se abrió WhatsApp con su solicitud. Pulse Enviar allí para radicarla; le responderemos por ese medio con su número de radicado.',
    reabrir: 'Abrir WhatsApp de nuevo',
    enviando: 'Enviando…',
    faltaOtro: 'Indique a qué otro servicio se refiere.',
    esperar: 'Espere un momento a que termine la verificación de seguridad.',
    error: 'No pudimos radicar su solicitud. Revise su conexión e inténtelo de nuevo.',
    graciasTitulo: '¡Gracias por ayudarnos a mejorar!',
    radicado: 'Su número de radicado es:',
    graciasTexto: 'Guárdelo para hacer seguimiento. Le responderemos en un plazo máximo de 5 días hábiles.',
    copiaTitulo: 'Envíe también una copia por WhatsApp',
    copiaTexto: 'Así nuestra administración la recibe de inmediato. Se abrirá WhatsApp con su solicitud lista; solo pulse Enviar.',
    copiaBoton: 'Enviar copia por WhatsApp',
    noDisponible: 'El formulario no está disponible en este momento. Puede presentar su solicitud por estos medios:',
    pie: 'Documento propiedad de INGESUELOS. Su contenido es confidencial y está protegido por derechos de propiedad intelectual; se prohíbe su reproducción, copia o distribución total o parcial sin autorización escrita.',
  },
  cta: {
    antetitulo: '¿Tiene un proyecto en mente?',
    titulo: 'Hagamos realidad su próxima obra.',
    texto: 'Cuéntenos sobre su proyecto: construcción, interventoría, estudios de suelos, ensayos de laboratorio o suministro de materiales pétreos.',
  },
  pie: {
    navegacion: 'Navegación',
    contacto: 'Contacto',
    credito: 'Diseño y desarrollo web',
    sello: 'Certificación Sello de Calidad Empresarial – Compite Colombia',
    privacidad: 'Política de tratamiento de datos',
  },
};

export type Textos = typeof es;

const en: Textos = {
  saltar: 'Skip to content',
  menu: { servicios: 'Services', proyectos: 'Projects', nosotros: 'About us', contacto: 'Contact', pqrs: 'PQRSF' },
  abrirMenu: 'Open menu',
  cotizar: 'Request a quote',
  whatsapp: 'Message us on WhatsApp',
  whatsappMensaje: 'Hello, I would like to request a quote.',
  tema: 'Switch between light and dark mode',
  idioma: { etiqueta: 'Español', aria: 'Ver el sitio en español' },
  inicio: {
    titulo1: 'Building Urabá',
    titulo2: 'with quality.',
    texto: (anio: number) =>
      `Since ${anio} we have been building civil works and providing consulting, construction supervision and soil, concrete and pavement laboratory services across the Urabá region of Antioquia and Chocó.`,
    verServicios: 'Our services',
    tarjeta: 'From soil study to finished work',
    fotoAlt: 'Grandstands of the Catherine Ibargüen baseball field under construction',
    serviciosTitulo: 'Construction, supervision and laboratory in one place.',
    todosServicios: 'All services',
    proyectosTitulo: 'Projects completed in the region.',
    todasObras: 'See all projects',
  },
  servicios: {
    descripcion:
      'Civil construction, consulting, construction supervision, soil studies, soil, concrete and pavement laboratory, and software design.',
    titulo: 'Civil works, consulting, supervision and laboratory.',
    texto: 'We support your project from the soil study through construction and quality control.',
    incluye: 'Includes',
  },
  proyectos: {
    descripcion:
      'Projects by Ingesuelos Concalidad: roads, bridges, buildings, sports facilities, urban works, utilities and soil studies.',
    titulo: 'Completed projects.',
    texto: 'A sample of the work we have carried out in the Urabá region since 2013.',
    filtrar: 'Filter by category',
    todos: 'All',
    volver: 'Back to projects',
    categoria: 'Category',
    ubicacion: 'Location',
    anio: 'Year',
    cliente: 'Client',
    alcance: 'Scope',
    galeria: 'Gallery',
    foto: 'photo',
    otros: 'Other projects',
  },
  nosotros: {
    descripcion: (nombre: string, anio: number) =>
      `Meet ${nombre}, a civil works, consulting and construction supervision company in Urabá since ${anio}.`,
    titulo: 'Born in Urabá, built for Urabá.',
    texto: (nombre: string, anio: number) =>
      `Since ${anio}, ${nombre} has been contributing to the development of infrastructure in the Urabá region of Antioquia and Chocó.`,
    parrafos: (anio: number) => [
      `The company was legally incorporated on April 17, ${anio}, anticipating the growth the Urabá region would see in the years ahead. Seeing how few engineering firms operated in the area, we recognized the need for a company that could provide quality control for the engineering works being carried out by the municipalities of Urabá in Antioquia and Chocó.`,
      'We started out offering soil consulting and construction quality control through our concrete and pavement laboratory. Over the years we grew and expanded our services, and today we are a consulting, construction supervision and civil construction company.',
      'We have our own facilities and qualified, responsible staff, which has earned us the recognition of our clients and led us to expand across the department of Antioquia and the rest of the country.',
    ],
    misionTitulo: 'Mission',
    mision:
      'To be a leading company in the execution of civil works, consulting and construction supervision, and in the quality control of construction materials, consolidating ourselves as a provider of high-quality integrated services in engineering and geotechnics. We also seek to build an excellent relationship with our clients, becoming a reliable service provider.',
    visionTitulo: 'Vision',
    vision:
      'We are a construction, consulting, construction supervision and civil engineering laboratory company whose purpose is to provide excellent service in civil construction, geotechnics and our soil, concrete and pavement laboratory for the physical and mechanical characterization of the materials used in construction. We also provide consulting and construction supervision to our clients during the study, design and execution stages of their projects.',
    valoresAntetitulo: 'Core values',
    valoresTitulo: 'What guides our work.',
    valores: [
      { titulo: 'Quality', texto: 'We carry out every project, study and test with technical rigor, in line with standards and with what we agreed with the client.' },
      { titulo: 'Responsibility', texto: 'We meet our commitments on time, budget and scope, and we stand behind the results of our work.' },
      { titulo: 'Honesty', texto: 'We act with transparency and integrity: we report results exactly as they are, without altering them.' },
      { titulo: 'Client commitment', texto: 'We listen to our clients’ needs and build long-term relationships based on trust.' },
      { titulo: 'Safety', texto: 'We protect the life and health of our staff, our clients and the community at every work site.' },
      { titulo: 'Commitment to the region', texto: 'We contribute to the development of infrastructure in Urabá and in every territory where we work.' },
    ],
    selloAntetitulo: 'Certification',
    selloTitulo: 'Business Quality Seal',
    selloTexto: 'Ingesuelos Concalidad S.A.S. holds the Business Quality Seal certification (Certificación Sello de Calidad Empresarial) awarded by Compite Colombia.',
    selloAlt: 'Compite Colombia Business Quality Seal certification',
    historiaAntetitulo: 'Our story',
    historiaTitulo: 'Growing with the region.',
    historia: (nombre: string) => [
      {
        hito: 'Apr 17, 2013',
        titulo: 'Company founded',
        texto: `${nombre} is legally incorporated in Apartadó, anticipating the growth of the Urabá region.`,
      },
      {
        hito: 'First two years',
        titulo: 'Soils and quality control',
        texto:
          'From the Pueblo Nuevo neighborhood of Apartadó, we provided soil consulting and construction quality control through our concrete and pavement laboratory.',
      },
      {
        hito: 'Own headquarters',
        titulo: 'Chinita neighborhood, Apartadó',
        texto:
          'We moved into our own headquarters at Calle 101 No. 97-10, built to meet all legal requirements for a company of this kind.',
      },
      {
        hito: 'Today',
        titulo: 'Consulting, supervision, construction and materials',
        texto:
          'We expanded our services and now operate as a consulting, construction supervision, civil construction and aggregate supply company, working across Antioquia and the rest of the country.',
      },
    ],
  },
  contacto: {
    descripcion: (nombre: string) => `Request a quote from ${nombre}.`,
    titulo: 'Request a quote.',
    texto: 'Tell us about your project and we will get back to you as soon as possible.',
    nombre: 'Name',
    empresa: 'Company',
    opcional: '(optional)',
    telefono: 'Phone',
    correo: 'Email',
    servicio: 'Service of interest',
    otro: 'Other',
    mensaje: 'Tell us about your project',
    placeholder: 'Type of work or service, location, quantities…',
    enviar: 'Send request',
    aviso: 'WhatsApp will open with your message ready to send.',
    datos: 'By sending, you agree that we use your data to answer your request, as described in our',
    escribanos: 'Message us',
    direccion: 'Address',
    pais: 'Colombia',
    wa: { proyecto: 'Project' },
    avisoCorreo: 'Your request will reach our sales team by email.',
    esperar: 'Please wait a moment for the security check to finish.',
    enviando: 'Sending…',
    error: 'We could not send your request. Please check your connection and try again.',
    graciasTitulo: 'Thank you! We received your request.',
    graciasTexto: 'Our sales team will get back to you as soon as possible by email or phone.',
    copiaTitulo: 'Prefer WhatsApp?',
    copiaTexto: 'You can also send us your request via WhatsApp. It will open with the message ready; just tap Send.',
    copiaBoton: 'Send via WhatsApp',
  },
  pqrs: {
    descripcion: 'Submit your requests, complaints, claims, suggestions or compliments to Ingesuelos Concalidad S.A.S.',
    antetitulo: 'Customer care',
    titulo: 'Requests, complaints, claims, suggestions and compliments.',
    plazo: 'Your submission will be logged and answered within a maximum of 5 business days.',
    codigo: 'Code',
    version: 'Version',
    emision: 'Issue date',
    proceso: 'Process',
    seccion1: '1. Your details',
    nombre: 'Name or company name',
    documento: 'Tax ID / ID number',
    telefono: 'Phone',
    correo: 'Email',
    ayudaCorreo: 'If provided, we will email you a confirmation with your tracking number.',
    direccion: 'Address',
    municipio: 'City',
    proyecto: 'Project / quote or report number',
    opcional: '(optional)',
    seccion2: '2. Type of submission',
    seccion3: '3. Related service',
    otroCual: 'Please specify',
    seccion4: '4. Description',
    firma: 'Name of the person submitting',
    autoriza: 'I authorize the processing of my personal data in accordance with Colombian Law 1581 of 2012.',
    finalidad: 'To log, process and answer your submission, and to keep the records of our Quality Management System.',
    enviar: 'Submit',
    avisoWhatsapp: 'WhatsApp will open with your submission ready to send.',
    pasoTitulo: 'One last step',
    pasoTexto: 'WhatsApp opened with your submission. Tap Send there to file it; we will reply through that channel with your tracking number.',
    reabrir: 'Open WhatsApp again',
    enviando: 'Sending…',
    faltaOtro: 'Please specify which other service this refers to.',
    esperar: 'Please wait a moment for the security check to finish.',
    error: 'We could not log your submission. Please check your connection and try again.',
    graciasTitulo: 'Thank you for helping us improve!',
    radicado: 'Your tracking number is:',
    graciasTexto: 'Keep it for follow-up. We will reply within a maximum of 5 business days.',
    copiaTitulo: 'Also send a copy via WhatsApp',
    copiaTexto: 'This way our management team receives it right away. WhatsApp will open with your submission ready; just tap Send.',
    copiaBoton: 'Send a copy via WhatsApp',
    noDisponible: 'The form is not available right now. You can reach us through these channels:',
    pie: 'Document owned by INGESUELOS. Its content is confidential and protected by intellectual property rights; total or partial reproduction, copying or distribution without written authorization is prohibited.',
  },
  cta: {
    antetitulo: 'Have a project in mind?',
    titulo: 'Let’s build your next project.',
    texto: 'Tell us about your project: construction, supervision, soil studies, laboratory testing or supply of aggregates.',
  },
  pie: {
    navegacion: 'Navigation',
    contacto: 'Contact',
    credito: 'Website design & development',
    sello: 'Business Quality Seal certification – Compite Colombia',
    privacidad: 'Privacy policy',
  },
};

export const textos: Record<Idioma, Textos> = { es, en };
