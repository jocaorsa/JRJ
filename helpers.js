// helpers.js
const {
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  Header,
  Footer,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  VerticalAlign,
  PageNumber,
  PageBreak
} = require("docx");

const {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  LIGHT_GRAY,
  TEXT_COLOR,
  GRAY_BORDER,
  PRINTABLE_WIDTH
} = require("./styles");

// 1. Muestra un encabezado formal institucional con una línea divisoria azul
function createHeader(titulo, schoolName) {
  return new Header({
    children: [
      new Table({
        width: { size: PRINTABLE_WIDTH, type: WidthType.DXA },
        borders: {
          top: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: PRIMARY_COLOR }
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 5000, type: WidthType.DXA },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `${schoolName} · Control Parental`,
                        font: "Calibri",
                        size: 17, // 8.5 pt
                        color: "666666"
                      })
                    ],
                    alignment: AlignmentType.LEFT
                  })
                ]
              }),
              new TableCell({
                width: { size: 4638, type: WidthType.DXA },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: titulo,
                        font: "Calibri",
                        size: 17, // 8.5 pt
                        bold: true,
                        color: PRIMARY_COLOR
                      })
                    ],
                    alignment: AlignmentType.RIGHT
                  })
                ]
              })
            ]
          })
        ]
      }),
      new Paragraph({ text: "", spacing: { after: 180 } }) // Margen inferior
    ]
  });
}

// 2. Muestra el número de página dinámico centrado en el pie de página
function createFooter() {
  return new Footer({
    children: [
      new Paragraph({
        children: [
          new TextRun({
            children: [PageNumber.CURRENT],
            font: "Calibri",
            size: 18, // 9 pt
            color: "777777"
          })
        ],
        alignment: AlignmentType.CENTER,
        spacing: { before: 180 }
      })
    ]
  });
}

// 3. Genera la portada formal del colegio
function createCoverPage(data) {
  return [
    new Paragraph({
      text: "",
      spacing: { before: 2000 }
    }),
    new Paragraph({
      text: data.title.toUpperCase(),
      style: "CoverTitle"
    }),
    new Paragraph({
      text: data.subtitle,
      style: "CoverSubtitle"
    }),
    new Paragraph({
      text: "",
      spacing: { before: 3000 }
    }),
    // Línea de adorno central
    new Table({
      width: { size: 3000, type: WidthType.DXA },
      alignment: AlignmentType.CENTER,
      borders: {
        top: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.SINGLE, size: 18, color: PRIMARY_COLOR }
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 3000, type: WidthType.DXA },
              children: [new Paragraph({ text: "" })]
            })
          ]
        })
      ]
    }),
    new Paragraph({
      text: "",
      spacing: { before: 480 }
    }),
    new Paragraph({
      text: data.meta.schoolName,
      style: "CoverMeta"
    }),
    new Paragraph({
      text: `${data.meta.course} · ${data.meta.targetGroup}`,
      style: "CoverMeta"
    }),
    new Paragraph({
      children: [new PageBreak()]
    })
  ];
}

// 4. Encabezado de sección visual: tabla 1x1 con fondo de color y borde acentuado izquierdo
function createSectionHeader(text) {
  return new Table({
    width: {
      size: PRINTABLE_WIDTH,
      type: WidthType.DXA
    },
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: {
              size: PRINTABLE_WIDTH,
              type: WidthType.DXA
            },
            shading: {
              fill: SECONDARY_COLOR,
              type: ShadingType.CLEAR
            },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 6, color: PRIMARY_COLOR },
              bottom: { style: BorderStyle.SINGLE, size: 6, color: PRIMARY_COLOR },
              left: { style: BorderStyle.SINGLE, size: 36, color: PRIMARY_COLOR }, // Borde izquierdo acentuado
              right: { style: BorderStyle.SINGLE, size: 6, color: PRIMARY_COLOR }
            },
            margins: {
              top: 140,
              bottom: 140,
              left: 200,
              right: 200
            },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                text: text,
                style: "SectionHeadingText"
              })
            ]
          })
        ]
      })
    ]
  });
}

// 5. Crea un párrafo estándar con el estilo de interlineado centralizado
function createParagraph(text) {
  return new Paragraph({
    text: text,
    style: "NormalText"
  });
}

// 6. Crea una lista numerada usando la configuración de numbering real
function createNumberedList(items) {
  return items.map((item) => new Paragraph({
    text: item,
    style: "NormalText",
    numbering: {
      reference: "numbered-list",
      level: 0
    }
  }));
}

// 7. Crea una lista de viñetas usando la configuración de numbering real
function createBulletList(items) {
  return items.map((item) => new Paragraph({
    text: item,
    style: "NormalText",
    numbering: {
      reference: "bullet-list",
      level: 0
    }
  }));
}

// 8. Crea una tabla FAQ elegante con sombreado alternado y bordes suaves
function createFaqTable(data) {
  const rows = data.map((item) => {
    return new TableRow({
      cantSplit: true,
      children: [
        new TableCell({
          width: { size: 3000, type: WidthType.DXA },
          shading: { fill: LIGHT_GRAY, type: ShadingType.CLEAR },
          margins: { top: 120, bottom: 120, left: 160, right: 160 },
          verticalAlign: VerticalAlign.CENTER,
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            left: { style: BorderStyle.SINGLE, size: 12, color: PRIMARY_COLOR }, // Acento de color en pregunta
            right: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER }
          },
          children: [
            new Paragraph({
              text: item.question,
              style: "FaqQuestion"
            })
          ]
        }),
        new TableCell({
          width: { size: 6638, type: WidthType.DXA },
          margins: { top: 120, bottom: 120, left: 160, right: 160 },
          verticalAlign: VerticalAlign.CENTER,
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            left: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            right: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER }
          },
          children: [
            new Paragraph({
              text: item.answer,
              style: "NormalText"
            })
          ]
        })
      ]
    });
  });

  return new Table({
    width: { size: PRINTABLE_WIDTH, type: WidthType.DXA },
    rows: rows
  });
}

// 9. Crea una caja de información destacada (Info Box)
function createInfoBox(text) {
  return new Table({
    width: {
      size: PRINTABLE_WIDTH,
      type: WidthType.DXA
    },
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: PRINTABLE_WIDTH, type: WidthType.DXA },
            shading: { fill: LIGHT_GRAY, type: ShadingType.CLEAR },
            borders: {
              left: { style: BorderStyle.SINGLE, size: 36, color: PRIMARY_COLOR }, // Borde grueso izquierdo
              top: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE }
            },
            margins: { top: 140, bottom: 140, left: 200, right: 200 },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                text: text,
                style: "NormalText"
              })
            ]
          })
        ]
      })
    ]
  });
}

// 10. Crea una lista destacada de pasos secuenciales
function createStepList(items) {
  return items.map((item, index) => {
    return new Paragraph({
      children: [
        new TextRun({
          text: `Paso ${index + 1}: `,
          bold: true,
          color: PRIMARY_COLOR
        }),
        new TextRun({
          text: item
        })
      ],
      style: "NormalText",
      spacing: { before: 100, after: 100 }
    });
  });
}

// 11. Crea un bloque de firma y compromiso familiar
function createSignatureBox() {
  return [
    new Paragraph({
      text: "",
      spacing: { before: 480 }
    }),
    new Paragraph({
      text: "DECLARACIÓN DE COMPROMISO FAMILIAR",
      style: "FaqQuestion",
      alignment: AlignmentType.CENTER
    }),
    new Paragraph({
      text: "Entiendo la importancia de proteger y acompañar a mi hijo/a en su vida digital. Me comprometo a implementar las pautas de control parental descritas en esta guía y a mantener una comunicación abierta, reflexiva y de mutua confianza sobre el uso seguro de la tecnología.",
      style: "NoteText",
      alignment: AlignmentType.CENTER,
      spacing: { after: 360 }
    }),
    new Table({
      width: { size: PRINTABLE_WIDTH, type: WidthType.DXA },
      borders: {
        top: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.NONE },
        insideHorizontal: { style: BorderStyle.NONE },
        insideVertical: { style: BorderStyle.NONE }
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 4500, type: WidthType.DXA },
              children: [
                new Paragraph({ text: "", spacing: { before: 600 } }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "_______________________________",
                      color: "777777"
                    })
                  ],
                  alignment: AlignmentType.CENTER
                }),
                new Paragraph({
                  text: "Firma del Padre, Madre o Tutor",
                  style: "NoteText",
                  alignment: AlignmentType.CENTER
                })
              ]
            }),
            new TableCell({
              width: { size: 638, type: WidthType.DXA }, // Espaciador
              children: [new Paragraph({ text: "" })]
            }),
            new TableCell({
              width: { size: 4500, type: WidthType.DXA },
              children: [
                new Paragraph({ text: "", spacing: { before: 600 } }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "_______________________________",
                      color: "777777"
                    })
                  ],
                  alignment: AlignmentType.CENTER
                }),
                new Paragraph({
                  text: "Sello / Firma del Centro Escolar",
                  style: "NoteText",
                  alignment: AlignmentType.CENTER
                })
              ]
            })
          ]
        })
      ]
    })
  ];
}

// 12. Crea una tabla simple con anchos fijos y formato colegial institucional
function createSimpleTable(headers, rows) {
  const colWidth = Math.floor(PRINTABLE_WIDTH / headers.length);

  const headerRow = new TableRow({
    cantSplit: true,
    isHeader: true,
    children: headers.map((header) => {
      return new TableCell({
        width: { size: colWidth, type: WidthType.DXA },
        shading: { fill: PRIMARY_COLOR, type: ShadingType.CLEAR },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        verticalAlign: VerticalAlign.CENTER,
        borders: {
          top: { style: BorderStyle.SINGLE, size: 8, color: PRIMARY_COLOR },
          bottom: { style: BorderStyle.SINGLE, size: 8, color: PRIMARY_COLOR },
          left: { style: BorderStyle.SINGLE, size: 8, color: PRIMARY_COLOR },
          right: { style: BorderStyle.SINGLE, size: 8, color: PRIMARY_COLOR }
        },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: header,
                bold: true,
                color: "FFFFFF",
                font: "Calibri",
                size: 22
              })
            ],
            alignment: AlignmentType.CENTER
          })
        ]
      });
    })
  });

  const dataRows = rows.map((rowItems, rowIndex) => {
    const bgFill = (rowIndex % 2 === 1) ? LIGHT_GRAY : "FFFFFF";
    return new TableRow({
      cantSplit: true,
      children: rowItems.map((cellText) => {
        return new TableCell({
          width: { size: colWidth, type: WidthType.DXA },
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          margins: { top: 100, bottom: 100, left: 140, right: 140 },
          verticalAlign: VerticalAlign.CENTER,
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            left: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER },
            right: { style: BorderStyle.SINGLE, size: 4, color: GRAY_BORDER }
          },
          children: [
            new Paragraph({
              text: cellText,
              style: "NormalText"
            })
          ]
        });
      })
    });
  });

  return new Table({
    width: { size: PRINTABLE_WIDTH, type: WidthType.DXA },
    rows: [headerRow, ...dataRows]
  });
}

module.exports = {
  createHeader,
  createFooter,
  createCoverPage,
  createSectionHeader,
  createParagraph,
  createNumberedList,
  createBulletList,
  createFaqTable,
  createInfoBox,
  createStepList,
  createSignatureBox,
  createSimpleTable
};
