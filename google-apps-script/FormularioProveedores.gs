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
