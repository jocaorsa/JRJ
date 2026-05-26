// styles.js
const { AlignmentType, LevelFormat } = require("docx");

// Colores Institucionales (Cooperativa de Enseñanza Juan Ramón Jiménez)
const PRIMARY_COLOR = "008A69";   // Verde esmeralda del logotipo
const SECONDARY_COLOR = "DDF2EC"; // Verde pastel claro de fondo
const LIGHT_GRAY = "F5F9F7";      // Gris verdoso muy claro para filas/zebra
const TEXT_COLOR = "353B3C";      // Gris oscuro del logotipo para el texto principal
const GRAY_BORDER = "C2D1CD";     // Gris suave con matiz verde para bordes

// Dimensiones A4 en DXA (Twips)
const PAGE_WIDTH = 11906;  // 210 mm
const PAGE_HEIGHT = 16838; // 297 mm
const MARGIN_TOP = 1134;   // 20 mm
const MARGIN_BOTTOM = 1134;
const MARGIN_LEFT = 1134;
const MARGIN_RIGHT = 1134;
const PRINTABLE_WIDTH = PAGE_WIDTH - (MARGIN_LEFT + MARGIN_RIGHT); // 9638 DXA

// Hoja de Estilos del Documento
const paragraphStyles = [
  {
    id: "CoverTitle",
    name: "Cover Title",
    run: {
      font: "Calibri",
      size: 56, // 28 pt (el tamaño en docx se define en medio punto)
      bold: true,
      color: PRIMARY_COLOR,
    },
    paragraph: {
      alignment: AlignmentType.CENTER,
      spacing: { before: 2400, after: 360 },
    }
  },
  {
    id: "CoverSubtitle",
    name: "Cover Subtitle",
    run: {
      font: "Calibri",
      size: 32, // 16 pt
      bold: false,
      color: TEXT_COLOR,
    },
    paragraph: {
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 1200 },
    }
  },
  {
    id: "CoverMeta",
    name: "Cover Meta",
    run: {
      font: "Calibri",
      size: 22, // 11 pt
      color: "555555",
    },
    paragraph: {
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 120 },
    }
  },
  {
    id: "NormalText",
    name: "Normal Text",
    run: {
      font: "Calibri",
      size: 22, // 11 pt
      color: TEXT_COLOR,
    },
    paragraph: {
      spacing: { before: 120, after: 120, line: 276 }, // Interlineado de 1.15 (1.15 * 240 = 276)
    }
  },
  {
    id: "SectionHeadingText",
    name: "Section Heading Text",
    run: {
      font: "Calibri",
      size: 28, // 14 pt
      bold: true,
      color: PRIMARY_COLOR,
    },
    paragraph: {
      spacing: { before: 180, after: 60 },
      keepNext: true,
    }
  },
  {
    id: "FaqQuestion",
    name: "FAQ Question",
    run: {
      font: "Calibri",
      size: 22, // 11 pt
      bold: true,
      color: PRIMARY_COLOR,
    },
    paragraph: {
      spacing: { before: 180, after: 60 },
      keepNext: true,
    }
  },
  {
    id: "NoteText",
    name: "Note Text",
    run: {
      font: "Calibri",
      size: 18, // 9 pt
      italics: true,
      color: "555555",
    },
    paragraph: {
      spacing: { before: 60, after: 60 },
    }
  }
];

// Configuración de Numeración y Listas Reutilizable (numberingConfig)
const numberingConfig = {
  config: [
    {
      reference: "bullet-list",
      levels: [
        {
          level: 0,
          format: LevelFormat.BULLET,
          text: "•", // Se usa en la configuración del nivel de la viñeta de Word, NO en el texto del párrafo
          alignment: AlignmentType.LEFT,
          style: {
            paragraph: {
              indent: { left: 540, hanging: 360 },
              spacing: { before: 60, after: 60 }
            }
          }
        }
      ]
    },
    {
      reference: "numbered-list",
      levels: [
        {
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.", // Usado para la enumeración automática de Word
          alignment: AlignmentType.LEFT,
          style: {
            paragraph: {
              indent: { left: 540, hanging: 360 },
              spacing: { before: 60, after: 60 }
            }
          }
        }
      ]
    }
  ]
};

module.exports = {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  LIGHT_GRAY,
  TEXT_COLOR,
  GRAY_BORDER,
  PAGE_WIDTH,
  PAGE_HEIGHT,
  MARGIN_TOP,
  MARGIN_BOTTOM,
  MARGIN_LEFT,
  MARGIN_RIGHT,
  PRINTABLE_WIDTH,
  paragraphStyles,
  numberingConfig
};
