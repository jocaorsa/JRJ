// generar_guias.js
const { Document, Packer } = require("docx");
const fs = require("fs");
const path = require("path");
const styles = require("./styles");
const helpers = require("./helpers");
const content = require("./content");

// Directorio de salida
const outputDir = path.join(__dirname, "output");

// Crear la carpeta /output si no existe
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function getCursoEscolarActual() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Enero, 8 = Septiembre
  if (month >= 8) {
    return `Curso Escolar ${year}-${year + 1}`;
  } else {
    return `Curso Escolar ${year - 1}-${year}`;
  }
}

async function generarDocumentos() {
  console.log("==========================================================");
  console.log(" INICIANDO LA GENERACIÓN DE GUÍAS DE CONTROL PARENTAL    ");
  console.log("==========================================================");
  console.log(`Directorio de salida: ${outputDir}\n`);

  let exitosas = 0;
  let fallidas = 0;

  for (const guia of content) {
    try {
      // Sobrescribir el curso escolar dinámicamente según la fecha actual
      guia.meta.course = getCursoEscolarActual();

      console.log(`[ PROCESANDO ] Generando: ${guia.filename}...`);

      // Array de elementos que compondrán el documento
      const children = [];

      // 1. Portada del Documento (Añade portada + Salto de página)
      children.push(...helpers.createCoverPage(guia));

      // 2. Construcción dinámica de las secciones
      guia.sections.forEach((section) => {
        switch (section.type) {
          case "section_header":
            // Encabezado de sección visual estructurado (tabla 1x1 sombreada con borde acentuado)
            children.push(helpers.createSectionHeader(section.text));
            break;
          case "paragraph":
            // Párrafo estándar con interlineado y tipografía consistente
            children.push(helpers.createParagraph(section.text));
            break;
          case "info_box":
            // Caja destacada de información con borde izquierdo grueso
            children.push(helpers.createInfoBox(section.text));
            break;
          case "step_list":
            // Lista de pasos con negrita y numeración secuencial
            children.push(...helpers.createStepList(section.items));
            break;
          case "bullet_list":
            // Lista de viñetas reales de Word
            children.push(...helpers.createBulletList(section.items));
            break;
          case "numbered_list":
            // Lista decimal real de Word
            children.push(...helpers.createNumberedList(section.items));
            break;
          case "simple_table":
            // Tabla tabular estándar de ancho fijo DXA y alternancia de fondo
            children.push(helpers.createSimpleTable(section.headers, section.rows));
            break;
          case "faq_table":
            // Tabla interactiva de preguntas y respuestas con formato FAQ
            children.push(helpers.createFaqTable(section.data));
            break;
          case "signature_box":
            // Caja de firmas y compromiso familiar
            children.push(...helpers.createSignatureBox());
            break;
          default:
            console.warn(`[ ADVERTENCIA ] Tipo de sección desconocido: ${section.type}`);
        }
      });

      // 3. Crear el Documento docx con la configuración y los estilos centralizados
      const doc = new Document({
        numbering: styles.numberingConfig,
        styles: {
          paragraphStyles: styles.paragraphStyles
        },
        sections: [
          {
            properties: {
              page: {
                size: {
                  width: styles.PAGE_WIDTH,
                  height: styles.PAGE_HEIGHT,
                },
                margin: {
                  top: styles.MARGIN_TOP,
                  right: styles.MARGIN_RIGHT,
                  bottom: styles.MARGIN_BOTTOM,
                  left: styles.MARGIN_LEFT,
                }
              }
            },
            headers: {
              default: helpers.createHeader(guia.title, guia.meta.schoolName)
            },
            footers: {
              default: helpers.createFooter()
            },
            children: children
          }
        ]
      });

      // 4. Empaquetar y escribir el búfer de datos a disco
      const buffer = await Packer.toBuffer(doc);
      const filePath = path.join(outputDir, guia.filename);
      fs.writeFileSync(filePath, buffer);

      console.log(`[   ÉXITO    ] Guardado: /output/${guia.filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
      exitosas++;
    } catch (error) {
      console.error(`[   ERROR    ] Falló la generación de: ${guia.filename}`);
      console.error(error);
      fallidas++;
    }
  }

  // 5. Resumen final en consola
  console.log("\n==========================================================");
  console.log(" RESUMEN DEL PROCESO DE GENERACIÓN DE GUÍAS                ");
  console.log("==========================================================");
  console.log(`✔ Generadas con éxito:  ${exitosas}`);
  console.log(`✘ Fallidas:             ${fallidas}`);
  console.log("----------------------------------------------------------");
  
  if (exitosas === content.length) {
    console.log(`✅ ${exitosas} guías generadas correctamente`);
  } else {
    console.log("⚠️  Se completó el proceso pero con incidencias en algunas guías.");
  }
  console.log("==========================================================\n");
}

generarDocumentos();
