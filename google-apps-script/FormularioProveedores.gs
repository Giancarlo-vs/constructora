// Crea el formulario de Google «Evaluación de proveedores» (ISO 9001:2015, num. 8.4)
// con su hoja de respuestas. Se ejecuta UNA sola vez desde la cuenta de la empresa:
// script.google.com → Nuevo proyecto → pegar este archivo → ejecutar crearFormularioProveedores.
// Al terminar, el registro de ejecución muestra el enlace público y el de edición.

const EMPRESA = 'Ingesuelos Concalidad S.A.S.';
const ESCALA_PROVEEDORES = ['1', '2', '3', '4', '5', 'N/A'];

const CRITERIOS_PROVEEDORES = [
  ['Calidad', 'El producto o servicio cumple con las especificaciones y requisitos establecidos.'],
  ['Cantidad', 'La cantidad entregada corresponde a la solicitada.'],
  ['Oportunidad', 'La entrega o prestación del servicio se realiza en el plazo acordado.'],
  ['Documentos', 'Se entregan completos y correctamente los documentos requeridos (factura, certificados, soportes u otros aplicables).'],
];

function crearFormularioProveedores() {
  const form = FormApp.create('Evaluación de proveedores – ' + EMPRESA);
  form
    .setTitle('EVALUACIÓN DE PROVEEDORES')
    .setDescription(
      `El presente formulario tiene como finalidad evaluar el desempeño de los proveedores de ${EMPRESA} ` +
        'considerando aspectos como la calidad de los productos o servicios, el cumplimiento de los tiempos de entrega, ' +
        'la atención brindada, el cumplimiento de los requisitos establecidos y la capacidad de respuesta, con el fin de ' +
        'garantizar la calidad y la mejora continua de los procesos de la organización.\n\n' +
        'Interpretación de la evaluación: Un resultado satisfactorio igual o superior al 80 %.'
    )
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setLimitOneResponsePerUser(false)
    .setConfirmationMessage('Evaluación registrada. Gracias.');

  form.addTextItem().setTitle('Nombre del proveedor').setRequired(true);
  form.addTextItem().setTitle('NIT').setRequired(true);
  form.addDateItem().setTitle('Fecha de evaluación').setRequired(true);
  form.addTextItem().setTitle('Producto o servicio suministrado').setRequired(true);
  form.addTextItem().setTitle('Evaluado por').setRequired(true);
  form.addTextItem().setTitle('Pedido, factura o servicio relacionado').setRequired(true);

  form
    .addSectionHeaderItem()
    .setTitle('2. ESCALA DE EVALUACIÓN')
    .setHelpText(
      '5 = Excelente: cumple totalmente y supera lo esperado.\n' +
        '4 = Bueno: cumple con los requisitos.\n' +
        '3 = Aceptable: cumple parcialmente, con aspectos por mejorar.\n' +
        '2 = Deficiente: presenta incumplimientos importantes.\n' +
        '1 = Muy deficiente: incumple significativamente.\n' +
        'N/A = No aplica al suministro evaluado.'
    );

  for (const [criterio, texto] of CRITERIOS_PROVEEDORES) {
    form
      .addMultipleChoiceItem()
      .setTitle(`${criterio}: ${texto}`)
      .setChoiceValues(ESCALA_PROVEEDORES)
      .setRequired(true);
  }

  form.addSectionHeaderItem().setTitle('4. RESULTADO DE LA EVALUACIÓN');
  form
    .addMultipleChoiceItem()
    .setTitle('Resultado')
    .setChoiceValues(['Satisfactorio: 90% a 100%', 'Requiere seguimiento: 70% a 89%', 'Insatisfactorio: Menos de 70%'])
    .setRequired(true);
  form
    .addTextItem()
    .setTitle('Puntaje obtenido')
    .setHelpText('Suma de las calificaciones / puntaje máximo de los criterios aplicables (5 por cada criterio calificado; no cuente los N/A). Ej.: 18/20')
    .setRequired(true);
  form
    .addTextItem()
    .setTitle('Porcentaje de cumplimiento')
    .setHelpText('Calcular el porcentaje dividiendo el puntaje obtenido entre el puntaje máximo de los criterios aplicables y multiplicando por 100.')
    .setValidation(FormApp.createTextValidation().requireNumberBetween(0, 100).setHelpText('Escriba un número entre 0 y 100.').build())
    .setRequired(true);

  form.addSectionHeaderItem().setTitle('5. OBSERVACIONES');
  form.addParagraphTextItem().setTitle('Observaciones');
  form.addParagraphTextItem().setTitle('Acciones requeridas, si aplica:');

  // Hoja de cálculo donde quedan las respuestas.
  const hoja = SpreadsheetApp.create('Evaluación de proveedores – respuestas');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  // Los formularios nuevos pueden crearse sin publicar.
  try {
    form.setPublished(true);
  } catch (e) {
    // Versiones anteriores de la API publican el formulario al crearlo.
  }

  Logger.log('Enlace público (para compartir): ' + form.getPublishedUrl());
  Logger.log('Enlace corto: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('Enlace de edición (solo la empresa): ' + form.getEditUrl());
  Logger.log('Hoja de respuestas: ' + hoja.getUrl());
}

// ---------------------------------------------------------------- Cálculo automático (diciembre 2026)
// Ejecutar UNA vez en el mismo proyecto: quita del formulario las preguntas de cálculo manual
// y crea en la hoja de respuestas la pestaña «Resultados (automático)», con fórmulas visibles que
// calculan puntaje, porcentaje y resultado de cada evaluación. Se puede volver a ejecutar sin riesgo.

const ID_FORMULARIO_PROVEEDORES = '1jnYYHuiQXYwTJufIQI0s_atnk6XvmOfnv7299-DTq3Q';
const HOJA_RESULTADOS = 'Resultados (automático)';
const PREGUNTAS_MANUALES = ['Resultado', 'Puntaje obtenido', 'Porcentaje de cumplimiento'];
const INTERPRETACION =
  'Interpretación de la evaluación: Satisfactorio de 90 % a 100 % · Requiere seguimiento de 70 % a 89 % · Insatisfactorio menos de 70 %. ' +
  'El puntaje (5 por criterio aplicable, sin contar N/A), el porcentaje y el resultado se calculan automáticamente.';

function automatizarCalculo() {
  const form = FormApp.openById(ID_FORMULARIO_PROVEEDORES);

  // 1. Formulario: quitar las preguntas que ahora se calculan solas.
  for (const item of form.getItems()) {
    const titulo = item.getTitle().trim();
    if (PREGUNTAS_MANUALES.includes(titulo)) {
      form.deleteItem(item);
      Logger.log('Pregunta eliminada: ' + titulo);
    } else if (titulo.startsWith('4. RESULTADO')) {
      item.setHelpText('El puntaje obtenido, el porcentaje de cumplimiento y el resultado se calculan automáticamente en la hoja de respuestas.');
    }
  }
  form.setDescription(form.getDescription().replace(/Interpretación de la evaluación:[^]*$/, INTERPRETACION));

  // 2. Hoja: ubicar las columnas de respuestas por su encabezado.
  const libro = SpreadsheetApp.openById(form.getDestinationId());
  const respuestas = libro.getSheets().find((h) => h.getFormUrl());
  if (!respuestas) throw new Error('No se encontró la pestaña de respuestas del formulario.');
  const encabezados = respuestas.getRange(1, 1, 1, respuestas.getLastColumn()).getValues()[0].map((e) => String(e).trim());
  const columna = (inicio) => {
    // La primera columna siempre es la marca temporal de Google Forms, sin importar el idioma.
    const i = inicio === 'Marca temporal' ? 0 : encabezados.findIndex((e) => e.startsWith(inicio));
    if (i < 0) throw new Error('No se encontró la columna «' + inicio + '» en las respuestas.');
    return "'" + respuestas.getName().replace(/'/g, "''") + "'!" + letra(i + 1) + '2:' + letra(i + 1);
  };
  const fuente = {
    fecha: columna('Marca temporal'),
    proveedor: columna('Nombre del proveedor'),
    nit: columna('NIT'),
    producto: columna('Producto o servicio'),
    evaluado: columna('Fecha de evaluación'),
    evaluador: columna('Evaluado por'),
    calidad: columna('Calidad'),
    cantidad: columna('Cantidad'),
    oportunidad: columna('Oportunidad'),
    documentos: columna('Documentos'),
  };

  // 3. Pestaña de resultados: una fórmula por columna (fila 2) que se extiende sola a cada evaluación nueva.
  const hoja = libro.getSheetByName(HOJA_RESULTADOS) || libro.insertSheet(HOJA_RESULTADOS);
  hoja.clear();
  const titulos = [
    'Recibido', 'Proveedor', 'NIT', 'Producto o servicio', 'Fecha de evaluación', 'Evaluado por',
    'Calidad', 'Cantidad', 'Oportunidad', 'Documentos',
    'Puntaje obtenido', 'Puntaje máximo', 'Cumplimiento (%)', 'Resultado', 'Cálculo (demostración)',
  ];
  hoja.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold').setBackground('#0e3440').setFontColor('#ffffff').setWrap(true);
  hoja.setFrozenRows(1);

  const hay = 'LEN(A2:A)=0';
  const copia = (rango) => `=ARRAYFORMULA(IF(LEN(${fuente.fecha})=0,,${rango}))`;
  const valor = (col) => `IFERROR(VALUE(${col}2:${col}&""),0)`;
  const aplica = (col) => `ISNUMBER(VALUE(${col}2:${col}&""))`;
  const formulas = [
    copia(fuente.fecha), copia(fuente.proveedor), copia(fuente.nit), copia(fuente.producto), copia(fuente.evaluado), copia(fuente.evaluador),
    copia(fuente.calidad), copia(fuente.cantidad), copia(fuente.oportunidad), copia(fuente.documentos),
    // K: puntaje obtenido = suma de las calificaciones numéricas (N/A cuenta 0).
    `=ARRAYFORMULA(IF(${hay},,${['G', 'H', 'I', 'J'].map(valor).join('+')}))`,
    // L: puntaje máximo = 5 por cada criterio que sí aplica.
    `=ARRAYFORMULA(IF(${hay},,5*(${['G', 'H', 'I', 'J'].map(aplica).join('+')})))`,
    // M: cumplimiento = puntaje obtenido / puntaje máximo × 100.
    `=ARRAYFORMULA(IF(${hay},,IF(L2:L=0,,ROUND(K2:K/L2:L*100,1))))`,
    // N: resultado según la tabla del formato.
    `=ARRAYFORMULA(IF(${hay},,IF(L2:L=0,"Sin criterios aplicables",IF(M2:M>=90,"Satisfactorio",IF(M2:M>=70,"Requiere seguimiento","Insatisfactorio")))))`,
    // O: el cálculo escrito con sus valores, para demostrar el resultado.
    `=ARRAYFORMULA(IF(${hay},,"("&G2:G&" + "&H2:H&" + "&I2:I&" + "&J2:J&") = "&K2:K&" de "&L2:L&" posibles → "&K2:K&" ÷ "&L2:L&" × 100 = "&M2:M&" %"))`,
  ];
  formulas.forEach((f, i) => hoja.getRange(2, i + 1).setFormula(f));

  const filas = hoja.getMaxRows() - 1;
  hoja.getRange(2, 1, filas, 1).setNumberFormat('yyyy-mm-dd hh:mm');
  hoja.getRange(2, 5, filas, 1).setNumberFormat('yyyy-mm-dd');
  const resultado = hoja.getRange(2, 14, filas, 1);
  hoja.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Satisfactorio').setBackground('#d9ead3').setRanges([resultado]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Requiere seguimiento').setBackground('#fce8b2').setRanges([resultado]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Insatisfactorio').setBackground('#f4c7c3').setRanges([resultado]).build(),
  ]);
  hoja.setColumnWidth(15, 420);
  Logger.log('Listo. Resultados en la pestaña «' + HOJA_RESULTADOS + '»: ' + libro.getUrl());
}

function letra(n) {
  let s = '';
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}
