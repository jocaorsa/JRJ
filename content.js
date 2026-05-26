// content.js
module.exports = [
  {
    filename: "guia_control_parental_windows10.docx",
    title: "Control Parental en Windows 10",
    subtitle: "Guía práctica de protección y supervisión familiar para 5º de Primaria",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. Introducción: Acompañamiento Digital a los 10-11 años"
      },
      {
        type: "paragraph",
        text: "A los 10 y 11 años, los alumnos de 5º de primaria inician una etapa clave en su autonomía digital. Utilizan el ordenador no solo para buscar información escolar y realizar tareas, sino también para socializar y jugar. Sin embargo, carecen aún de la madurez cognitiva necesaria para identificar ciertos riesgos en la red. El control parental en Windows 10 no es una herramienta de espionaje, sino un marco protector fundamental (como las barandillas en un balcón) que les permite aprender y explorar de forma segura y controlada."
      },
      {
        type: "info_box",
        text: "🔍 ¿Cómo saber si mi ordenador tiene Windows 10? Observe la barra de tareas inferior en su pantalla: si todos los iconos están alineados a la izquierda y el botón de Inicio es un logotipo de Windows plano y de color blanco, su equipo tiene instalado Windows 10. (Si los iconos están centrados en el medio de la pantalla, su equipo tiene Windows 11 y debe consultar su respectiva guía)."
      },
      {
        type: "info_box",
        text: "Regla de Oro: La configuración técnica siempre debe estar acompañada de diálogo y confianza. Explique a su hijo/a por qué existen estos límites y cómo le ayudan a desarrollar una relación saludable y equilibrada con la tecnología."
      },
      {
        type: "info_box",
        text: "Consejo Clave sobre la Edad: Al crear el correo de su hijo/a, introduzca siempre su fecha de nacimiento real (10-11 años). Si ingresa una fecha falsa que simule mayor de 13 o 18 años, los sistemas de Microsoft le otorgarán automáticamente derechos de privacidad y autonomía que anularán por completo las herramientas de supervisión remota del tutor."
      },
      {
        type: "info_box",
        text: "Navegación de Incógnito Bloqueada: Al configurar el grupo familiar de Microsoft, Windows 10/11 bloquea de manera nativa e irreversible la navegación InPrivate en Edge y deshabilita la instalación de Chrome o Firefox, eliminando la opción de navegar de incógnito en el equipo de forma no supervisada."
      },
      {
        type: "section_header",
        text: "2. Creación y Configuración del Grupo Familiar de Microsoft"
      },
      {
        type: "paragraph",
        text: "Para comenzar a supervisar el uso de un equipo con Windows 10, es imprescindible evitar que el menor comparta la cuenta de administrador con los adultos. Cada miembro de la familia debe disponer de su propia sesión de usuario. El control parental se gestiona centralizadamente asociando las cuentas de correo electrónico a un Grupo Familiar de Microsoft de manera sencilla."
      },
      {
        type: "info_box",
        text: "🔑 Verificación e Importancia de la Cuenta Administradora:\n• ¿Cómo saber si es Administrador? Presione las teclas 'Win + I' (donde la 'I' es la letra i latina) para abrir 'Configuración' y vaya a 'Cuentas' > 'Tu información'. Debajo de su nombre debe aparecer la palabra 'Administrador'. Si indica 'Estándar', usted no tiene privilegios de administración.\n• ¿Cómo ponerse permisos de Administrador? Debe iniciar sesión en el equipo con una cuenta que ya tenga privilegios de Administrador (habitualmente la primera que se creó al comprar el PC). Desde esa sesión de adulto administrador, abra 'Configuración' > 'Cuentas' > 'Familia y otros usuarios'. Seleccione su cuenta de uso habitual en la lista, haga clic en el botón 'Cambiar el tipo de cuenta', cambie de 'Usuario estándar' a 'Administrador' y pulse 'Aceptar'. Cierre sesión y vuelva a entrar con su cuenta principal para continuar."
      },
      {
        type: "step_list",
        items: [
          "Inicie sesión en el ordenador con su cuenta de administrador personal.",
          "Vaya al menú 'Inicio' de Windows 10, abra 'Configuración' (icono de engranaje) y seleccione la categoría 'Cuentas'.",
          "Haga clic en la sección 'Familia y otros usuarios' en el menú de la barra izquierda.",
          "Seleccione 'Agregar un miembro de la familia' y elija la opción de cuenta infantil. Si su hijo/a no tiene correo electrónico todavía, el sistema le guiará para crearle uno gratuito de Microsoft (Outlook o Hotmail).",
          "Una vez agregada la cuenta del menor, inicie sesión con su correo en el portal web 'Microsoft Family Safety' (family.microsoft.com) para administrar las políticas del equipo desde cualquier lugar."
        ]
      },
      {
        type: "section_header",
        text: "3. Establecimiento de Límites Saludables de Tiempo de Pantalla"
      },
      {
        type: "paragraph",
        text: "La sobreexposición a las pantallas afecta directamente la calidad del sueño, el rendimiento escolar y la actividad física de los estudiantes de 5º de primaria. Windows 10 le permite delimitar con exactitud las horas permitidas de uso para consolidar hábitos saludables."
      },
      {
        type: "paragraph",
        text: "Es recomendable pactar previamente los horarios de uso con los menores. En este rango de edad, se aconseja un máximo de 1 a 1.5 horas diarias de ocio digital en días lectivos, reservando los fines de semana para una flexibilidad moderada, pero siempre garantizando la desconexión total por las noches."
      },
      {
        type: "simple_table",
        headers: ["Día de la Semana", "Tiempo Recomendado de Ocio", "Horario Permitido de Acceso"],
        rows: [
          ["Lunes a Jueves", "1 Hora diaria", "De 17:00 a 20:00 (después de tareas)"],
          ["Viernes", "1.5 Horas diarias", "De 17:00 a 21:00"],
          ["Sábados", "2 Horas diarias", "De 10:00 a 13:00 / De 16:00 a 21:00"],
          ["Domingos", "1.5 Horas diarias", "De 16:00 a 20:30 (garantizar descanso nocturno)"]
        ]
      },
      {
        type: "paragraph",
        text: "Desde el portal de Microsoft Family, puede habilitar 'Límites de dispositivos', seleccionando el ordenador correspondiente y activando un horario semanal con apagado automático del sistema. Cuando el tiempo esté a punto de finalizar, Windows 10 le enviará un aviso en pantalla al menor para que pueda guardar sus trabajos académicos o juegos en curso."
      },
      {
        type: "section_header",
        text: "4. Filtrado de Contenidos Web, Juegos y Aplicaciones"
      },
      {
        type: "paragraph",
        text: "A los 10-11 años es común que los menores accedan accidentalmente a contenidos violentos, de contenido adulto o de apuestas. Windows 10 incorpora un potente motor de filtrado web integrado que opera directamente con el navegador Microsoft Edge, bloqueando páginas dañinas e impidiendo la descarga de aplicaciones inadecuadas."
      },
      {
        type: "bullet_list",
        items: [
          "Búsqueda Segura Activa (SafeSearch): Windows bloquea de manera automática los contenidos explícitos en los buscadores principales como Bing y Google.",
          "Bloqueo Automático de Sitios Inadecuados: Habilite la casilla de filtrado web para denegar accesos a más de un millón de páginas clasificadas como inapropiadas.",
          "Lista de Sitios Permitidos Exclusivamente: Si lo prefiere, puede configurar el navegador en modo restrictivo total para que solo tengan acceso a un listado específico de webs escolares y recreativas autorizadas por usted.",
          "Restricción de Compras en la Tienda: Impida descargas accidentales o compras dentro del juego forzando la petición del código de seguridad o autorización por correo de un adulto.",
          "Control por Clasificación de Edad: Configure las restricciones de edad en PEGI 10 o PEGI 12 para que los videojuegos de la Tienda de Microsoft no compatibles no puedan ser instalados."
        ]
      },
      {
        type: "section_header",
        text: "5. Preguntas Frecuentes (FAQ) de las Familias"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿Qué pasa si mi hijo/a necesita más tiempo de ordenador para una tarea escolar urgente?",
            answer: "Cuando el tiempo límite de uso diario se agota, el ordenador mostrará un bloqueo. El menor tiene un botón para 'Pedir más tiempo'. Usted recibirá una alerta inmediata en su móvil (a través de la app Family Safety) o un correo electrónico donde podrá autorizar 15 minutos, 1 hora o tiempo ilimitado sin necesidad de levantarse del sofá."
          },
          {
            question: "¿Es posible burlar este control parental instalando otro navegador como Chrome o Firefox?",
            answer: "El filtrado nativo web de Windows 10 requiere el uso de Microsoft Edge para su óptima funcionalidad. Por esta razón, el sistema bloquea por defecto la ejecución de Chrome, Firefox, Opera u otros navegadores de terceros en la cuenta del menor una vez que se activa el control familiar, asegurando que no puedan saltarse las reglas de navegación segura."
          },
          {
            question: "¿Cómo puedo supervisar si mi hijo está jugando en exceso o visitando webs indebidas?",
            answer: "Usted puede activar los 'Informes de actividad semanal'. Estos informes le llegarán cómodamente a su bandeja de correo electrónico cada domingo, detallando con absoluta precisión qué términos de búsqueda ha utilizado, qué sitios web ha visitado y cuántas horas exactas ha invertido en cada aplicación o videojuego del sistema."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  },
  {
    filename: "guia_control_parental_windows11.docx",
    title: "Control Parental en Windows 11",
    subtitle: "Acompañamiento y seguridad digital en el sistema de nueva generación",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. Windows 11 y la Seguridad del Menor en el Entorno Moderno"
      },
      {
        type: "paragraph",
        text: "Windows 11 introduce mejoras cruciales en seguridad de red y facilidad de uso. A la edad de 10-11 años, los menores asimilan rápidamente el funcionamiento de interfaces y configuraciones. Windows 11 simplifica enormemente la supervisión parental a través de una integración fluida con la plataforma Microsoft Family Safety, permitiendo gestionar de forma unificada la consola Xbox, los dispositivos móviles Android e iOS y el propio ordenador de casa."
      },
      {
        type: "info_box",
        text: "🔍 ¿Cómo saber si mi ordenador tiene Windows 11? Observe la barra de tareas inferior en su pantalla: si los iconos principales (incluido el botón de Inicio azul) se encuentran centrados en el medio de la pantalla, su equipo tiene instalado Windows 11. (Si los iconos están alineados a la izquierda de la pantalla, su equipo tiene Windows 10 y debe consultar su respectiva guía)."
      },
      {
        type: "info_box",
        text: "Consejo del Docente: A los 10-11 años, no imponga las reglas unilateralmente. Siéntese con su hijo/a, muéstrele el panel de configuración de Windows 11 y alcancen un acuerdo sobre las condiciones de uso escolar y recreativo del ordenador."
      },
      {
        type: "section_header",
        text: "2. Configuración del Entorno Seguro Paso a Paso"
      },
      {
        type: "paragraph",
        text: "Windows 11 organiza el control familiar directamente desde el menú principal de configuración, facilitando el control sin necesidad de navegar por páginas complejas."
      },
      {
        type: "info_box",
        text: "🔑 Verificación e Importancia de la Cuenta Administradora:\n• ¿Cómo saber si es Administrador? Presione las teclas 'Win + I' (donde la 'I' es la letra i latina) para abrir 'Configuración' y vaya a 'Cuentas' > 'Tu información'. Debajo de su nombre debe aparecer la palabra 'Administrador'. Si indica 'Estándar', usted no tiene privilegios de administración.\n• ¿Cómo ponerse permisos de Administrador? Debe iniciar sesión en el equipo con una cuenta que ya tenga privilegios de Administrador (habitualmente la primera que se creó al comprar el PC). Desde esa sesión de adulto administrador, abra 'Configuración' > 'Cuentas' > 'Otros usuarios'. Seleccione su cuenta de uso habitual en la lista, haga clic en el botón 'Cambiar el tipo de cuenta', cambie de 'Usuario estándar' a 'Administrador' y pulse 'Aceptar'. Cierre sesión y vuelva a entrar con su cuenta principal para continuar."
      },
      {
        type: "step_list",
        items: [
          "Acceda a la cuenta administradora de Windows 11 e introduzca las credenciales familiares.",
          "Abra 'Configuración' (teclas rápidas ⊞ Win + I - donde la 'I' es la letra i latina) y pulse en la categoría lateral de 'Cuentas'.",
          "Seleccione la sección 'Familia' donde visualizará un enlace directo a la renovada aplicación Microsoft Family Safety.",
          "Añada la cuenta de su hijo/a de 5º de Primaria asignándole un perfil infantil regulado. Si ya tenía una cuenta creada en Windows 10, esta se importará automáticamente sin perder datos.",
          "Asegúrese de configurar el PIN de acceso del administrador de adultos en el equipo para que el menor no pueda acceder de manera física a la configuración privilegiada."
        ]
      },
      {
        type: "section_header",
        text: "3. Gestión y Flexibilidad del Tiempo de Pantalla"
      },
      {
        type: "paragraph",
        text: "El exceso de pantallas interfiere con la concentración y la fatiga visual. En Windows 11, la monitorización permite definir horas específicas de uso compartido del sistema y bloquear la actividad académica y lúdica en momentos de concentración escolar."
      },
      {
        type: "bullet_list",
        items: [
          "Tiempo límite unificado: Establezca un tiempo máximo diario aplicable en conjunto a Windows 11 y su consola Xbox.",
          "Programación estructurada por bloques: Defina periodos inactivos fijos, por ejemplo, bloqueando el dispositivo de 20:30 a 08:00 para proteger el descanso y la conciliación del menor.",
          "Widget de familia en barra de tareas: Windows 11 incluye un acceso directo para el menor donde puede visualizar de forma transparente cuánto tiempo de pantalla le resta para el día de hoy, fomentando su autorregulación.",
          "Notificaciones de ampliación interactiva: Si el menor solicita más tiempo escolar o lúdico, le llegará una notificación inmediata 'Push' al móvil del adulto, resoluble con un simple clic."
        ]
      },
      {
        type: "section_header",
        text: "4. Regulación de Aplicaciones, Juegos y Navegación Segura"
      },
      {
        type: "paragraph",
        text: "Windows 11 utiliza algoritmos inteligentes para blindar la Tienda Microsoft Store y la navegación web corporativa frente a contenidos explícitos."
      },
      {
        type: "simple_table",
        headers: ["Herramienta", "Función Principal", "Configuración Recomendada para 10-11 años"],
        rows: [
          ["Filtro de Microsoft Store", "Limita las descargas de apps y juegos por edad", "Restringir para edad PEGI 10 máximo"],
          ["Búsqueda segura web", "Evita imágenes y webs con contenido adulto en Bing", "Configurar en modo 'Estricto'"],
          ["Protección de Compras", "Fuerza autorización previa antes de descargar", "Habilitar la opción 'Preguntar antes de comprar'"],
          ["Bloqueo de apps", "Impide abrir juegos no deseados específicos", "Añadir a la lista de bloqueo juegos violentos PEGI 16/18"]
        ]
      },
      {
        type: "section_header",
        text: "5. Preguntas Frecuentes (FAQ)"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿Cómo puedo supervisar la ubicación de mi hijo si usa un dispositivo portátil con Windows 11?",
            answer: "Si su hijo dispone de un portátil escolar o tableta con Windows 11 y tiene activados los servicios de ubicación, usted podrá visualizar su localización en tiempo real mediante un mapa interactivo accesible desde la app móvil Family Safety de Microsoft."
          },
          {
            question: "¿Puedo configurar el sistema para permitir el uso escolar ilimitado pero restringir los juegos?",
            answer: "Sí. Windows 11 permite diferenciar los límites globales del dispositivo del tiempo concedido a aplicaciones específicas. Puede configurar el ordenador para uso ilimitado en aplicaciones educativas (como Teams, Word o webs escolares) pero limitando los videojuegos (Minecraft, Roblox, etc.) a 45 minutos diarios."
          },
          {
            question: "¿Qué ocurre si mi hijo/a intenta cambiar la hora del ordenador para burlar los límites diarios?",
            answer: "Windows 11 bloquea los intentos de los usuarios sin privilegios de administrador para alterar la hora y huso horario del sistema. Adicionalmente, el conteo de tiempo del control parental se sincroniza de forma segura con los servidores web de Microsoft en la nube, por lo que cambiar la hora local no sirve para recuperar tiempo de pantalla."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  },
  {
    filename: "guia_control_parental_android.docx",
    title: "Control Parental en Dispositivos Android",
    subtitle: "Configuración integral de Google Family Link para teléfonos y tabletas",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. Android y el uso móvil a los 10 y 11 años"
      },
      {
        type: "paragraph",
        text: "El primer dispositivo móvil suele llegar alrededor de los 10 y 11 años. Este cambio representa un gran salto en conectividad e independencia para el alumno de 5º de primaria. Android es el sistema operativo más popular en dispositivos móviles y cuenta con una herramienta nativa excelente y 100% gratuita llamada Google Family Link. Esta app permite que los adultos supervisen, eduquen y establezcan límites sobre el uso de teléfonos inteligentes y tabletas a distancia."
      },
      {
        type: "info_box",
        text: "🔍 ¿Cómo saber si mi dispositivo tiene Android? Si el teléfono o tableta de su hijo/a es de marcas como Samsung, Xiaomi, Redmi, Oppo, Realme, Motorola, Huawei o Honor, y utiliza la tienda Google Play Store para descargar aplicaciones y juegos, entonces su sistema operativo es Android."
      },
      {
        type: "info_box",
        text: "Importante: A los 10-11 años, los niños ya comprenden perfectamente las restricciones. Explique a su hijo/a que el móvil requiere control para evitar distracciones en el estudio, ciberacoso y problemas de adicción, y que las normas son para educar, no para castigar."
      },
      {
        type: "section_header",
        text: "2. Instalación y Puesta en Marcha de Google Family Link"
      },
      {
        type: "paragraph",
        text: "Para comenzar a gestionar de forma centralizada la tableta o el teléfono del menor, el adulto requiere tener instalada la aplicación controladora y configurar una cuenta infantil administrada por Google."
      },
      {
        type: "step_list",
        items: [
          "Descargue la aplicación 'Google Family Link' en su propio teléfono móvil (disponible gratis para Android en Google Play y para iPhone en App Store).",
          "Tome el dispositivo Android de su hijo/a. Acceda a 'Ajustes', pulse en la sección 'Google' y seleccione 'Controles parentales'. Siga los pasos interactivos en pantalla.",
          "Cree una cuenta específica de Google infantil para el menor o asocie su cuenta existente, vinculándola directamente a su correo de tutor familiar.",
          "ATENCIÓN CRÍTICA - Cuenta Única: En el dispositivo de su hijo/a, elimine cualquier otra cuenta de Google de adultos o correos secundarios (Ajustes -> Cuentas). La cuenta supervisada infantil debe ser la ÚNICA cuenta activa en el terminal, de lo contrario, el menor podrá alternar de perfil en Gmail, Play Store o YouTube para eludir el control familiar.",
          "Una vez vinculados los perfiles, configure el dispositivo del menor siguiendo los pasos sugeridos por Google, los cuales incluyen la aprobación obligatoria de términos y la activación de permisos avanzados.",
          "A partir de este momento, todo el control del terminal se realiza remotamente desde el móvil del adulto a través del panel visual de la aplicación Family Link."
        ]
      },
      {
        type: "section_header",
        text: "3. Establecimiento de Límites de Uso y Descanso Nocturno"
      },
      {
        type: "paragraph",
        text: "Un uso incontrolado del teléfono móvil genera insomnio y problemas visuales serios. En 5º de primaria, la dependencia del teléfono inteligente puede perjudicar seriamente la atención en clase y la realización de deberes en casa. Se aconseja regular estrictamente los periodos diarios permitidos."
      },
      {
        type: "bullet_list",
        items: [
          "Límite Diario Flexible: Habilite un temporizador diario de tiempo máximo de pantalla (por ejemplo, 1 hora en días lectivos, y 1.5 horas en fines de semana). Una vez alcanzado, el móvil se bloquea y solo permite hacer llamadas de emergencia al adulto.",
          "Hora de ir a la Cama: Programe una hora fija para el descanso (de 21:00 a 08:30 horas). El móvil quedará inactivo de manera automática, eliminando la tentación de chatear en secreto en el dormitorio por la noche.",
          "Bloqueo Temporal Instantáneo: Si necesita que su hijo colabore con las tareas del hogar, cene en familia o se concentre para un examen, pulse el botón 'Bloquear ahora' en Family Link para desactivar el dispositivo inmediatamente.",
          "Supervisión del Tiempo por Aplicación: Observe en tiempo real cuántos minutos exactos pasa su hijo en aplicaciones individuales como YouTube, WhatsApp o videojuegos."
        ]
      },
      {
        type: "section_header",
        text: "4. Control de Google Play y Filtrado Inteligente de Red"
      },
      {
        type: "paragraph",
        text: "Android ofrece infinitas posibilidades de descarga. Family Link permite supervisar exhaustivamente cualquier instalación y filtrar los resultados de búsqueda para construir un entorno digital protegido."
      },
      {
        type: "info_box",
        text: "Bloqueo de Vacíos Técnicos (VPN): Muchos menores de 10-11 años descubren en internet que pueden saltarse los filtros instalando aplicaciones VPN gratuitas. Se recomienda encarecidamente entrar en los ajustes de Family Link, ir a la Play Store y bloquear explícitamente la descarga e instalación de cualquier aplicación que contenga las siglas VPN o Proxy."
      },
      {
        type: "simple_table",
        headers: ["Área de Supervisión", "Acción del Control Parental", "Recomendación para Familias de la Cooperativa"],
        rows: [
          ["Descargas de Google Play", "Exige la aprobación del adulto antes de instalar cualquier aplicación (sea de pago o gratuita)", "Activar: 'Requerir aprobación para todas las descargas'"],
          ["YouTube Parental", "Filtra vídeos inadecuados o bloquea el acceso en favor de la plataforma adaptada", "Habilitar modo 'YouTube Supervisado' con filtro PEGI 9-11"],
          ["Google Chrome", "Filtra páginas web y bloquea de forma predeterminada los sitios web con contenido explícito", "Mantener activado el 'Filtrado de Sitios para Adultos'"],
          ["Geolocalización", "Muestra en un mapa la posición del móvil del menor en tiempo real", "Activar para conocer trayectos y salidas del colegio seguros"]
        ]
      },
      {
        type: "section_header",
        text: "5. Preguntas Frecuentes (FAQ)"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿Puede mi hijo desinstalar Family Link de su móvil para evitar el control parental?",
            answer: "No. Android protege la aplicación con derechos de administración delegados. Si el menor intenta desactivar o desinstalar la supervisión parental desde los ajustes del dispositivo sin su consentimiento, el móvil se bloqueará automáticamente por 24 horas y le enviará un correo de advertencia inmediata."
          },
          {
            question: "¿Puedo bloquear el acceso a aplicaciones específicas de mensajería como WhatsApp, TikTok o Instagram?",
            answer: "Sí. A los 10-11 años es altamente desaconsejable el uso de redes sociales masivas. Con Family Link, puede configurar la opción 'Bloquear' en aplicaciones individuales para que no aparezcan en el menú del menor ni puedan abrirse, aunque ya estuvieran instaladas con anterioridad."
          },
          {
            question: "¿Qué ocurre con las llamadas de emergencia cuando el móvil de mi hijo está bloqueado por límite de tiempo?",
            answer: "Google diseña la herramienta con prioridad de seguridad vital. Incluso si el móvil se bloquea automáticamente por alcanzar el límite de tiempo diario o por estar en horario de sueño nocturno, la pantalla permitirá de forma visible realizar llamadas directas al teléfono del tutor o llamar a los números de emergencia pública (como el 112)."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  },
  {
    filename: "guia_control_parental_ios.docx",
    title: "Control Parental en Dispositivos iOS",
    subtitle: "Guía práctica de configuración de 'Tiempo de Uso' y restricciones en iPhone y iPad",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. Introducción al ecosistema seguro de Apple (iOS)"
      },
      {
        type: "paragraph",
        text: "Los dispositivos iPhone y iPad de Apple son sumamente populares y atractivos para los estudiantes de 5º de primaria. Debido a su interfaz intuitiva, un menor de 10-11 años puede manejarlos con extraordinaria soltura, pero también puede verse expuesto a contenidos indebidos si no están regulados. iOS cuenta con una potente herramienta interna integrada en los ajustes llamada 'Tiempo de Uso' (Screen Time) que permite controlar de forma nativa la navegación, compras y tiempos sin necesidad de instalar aplicaciones añadidas de la tienda."
      },
      {
        type: "info_box",
        text: "🔍 ¿Cómo saber si mi dispositivo tiene iOS? Si el dispositivo es un teléfono iPhone o una tableta iPad de la marca Apple (reconocible por el icónico logotipo de la manzana mordida en la parte trasera) y utiliza la App Store para descargar aplicaciones, su sistema operativo es iOS."
      },
      {
        type: "info_box",
        text: "Consejo Educativo: En dispositivos móviles, la privacidad de su hijo/a es un factor de debate constante. Recuerde que a los 10-11 años es necesario supervisar las apps y contactos, pero también es constructivo otorgarles un margen de confianza responsable a medida que asimilan las normas del hogar."
      },
      {
        type: "section_header",
        text: "2. Activación de 'Tiempo de Uso' Paso a Paso"
      },
      {
        type: "paragraph",
        text: "Usted puede configurar 'Tiempo de Uso' directamente en el dispositivo físico de su hijo, o gestionarlo en red utilizando un grupo familiar de Apple ('En familia'). A continuación, se detalla el método rápido y seguro en el terminal del menor."
      },
      {
        type: "step_list",
        items: [
          "Tome el iPhone o iPad de su hijo/a, abra la app nativa de 'Ajustes' (icono de engranaje gris).",
          "Busque y pulse en la categoría 'Tiempo de uso'. Pulse en 'Activar tiempo de uso' y seleccione 'Este es el dispositivo de mi hijo'.",
          "Configure el horario de inactividad recomendado de descanso nocturno y defina los límites iniciales de tiempo para las apps.",
          "El sistema le pedirá crear un código numérico especial de control parental de 4 dígitos. Elija un código seguro que solo usted conozca. NUNCA utilice fechas de nacimiento o números fáciles de adivinar para el menor.",
          "Introduzca su ID de Apple (correo y contraseña de tutor) para que pueda recuperar el código en el futuro en caso de olvido y para administrar las ampliaciones de tiempo de forma remota.",
          "BLOQUEO DE PERFILES VPN: En Ajustes -> Tiempo de uso -> Restricciones de contenido y privacidad, bloquee la opción Cambios de cuenta y desactive la instalación de perfiles de red. Esto evitará que utilicen túneles externos VPN para eludir el filtrado web de Safari."
        ]
      },
      {
        type: "section_header",
        text: "3. Límites de Tiempo, Horas de Descanso y Comunicación Seguro"
      },
      {
        type: "paragraph",
        text: "El uso excesivo del móvil durante el almuerzo o las horas de sueño rompe la dinámica familiar. iOS permite segmentar los tiempos y bloquear contactos no autorizados de manera integral."
      },
      {
        type: "bullet_list",
        items: [
          "Tiempo de Inactividad (Downtime): Programe un apagado automático (de 21:00 a 08:30 horas). Solo las aplicaciones imprescindibles de comunicación y teléfono estarán operativas en esta franja.",
          "Límites de Aplicaciones: Agrupe aplicaciones por categorías (por ejemplo, 'Juegos' o 'Redes Sociales') y aplíquele un límite máximo acumulado de 1 hora al día para conciliar el ocio.",
          "Límites de Comunicación en iCloud: Impida que el menor agregue contactos de extraños en la agenda de iCloud o realice videollamadas FaceTime o envíe SMS con personas fuera del entorno familiar autorizado.",
          "Permitidos Siempre: Añada a la lista blanca aplicaciones de estudio recomendadas (como diccionarios, Classroom o traductores) para que nunca queden inutilizadas."
        ]
      },
      {
        type: "section_header",
        text: "4. Configuración de Restricciones de Contenido y Privacidad"
      },
      {
        type: "paragraph",
        text: "El submenú 'Restricciones de contenido y privacidad' de iOS es el núcleo del filtrado del sistema. Permite blindar Safari frente a contenidos inapropiados y restringir compras monetarias imprevistas."
      },
      {
        type: "simple_table",
        headers: ["Categoría de Restricción", "Operación en iOS", "Ajuste Óptimo Juan Ramón Jiménez"],
        rows: [
          ["Compras en iTunes y App Store", "Regula la descarga y eliminación de aplicaciones, y las compras 'In-App'", "Desactivar: 'Instalar apps' (requiere aprobación) y 'Compras integradas'"],
          ["Contenido de la Web en Safari", "Filtra automáticamente webs para adultos e impide búsquedas ilícitas", "Activar: 'Limitar el acceso a webs para adultos' en Safari"],
          ["Cambios de Privacidad", "Impide cambios accidentales en la cuenta de iCloud o en la geolocalización", "Configurar en 'No permitir cambios' para seguridad global"],
          ["Juegos Multijugador", "Regula las partidas compartidas online con extraños en Game Center", "Desactivar: 'Partidas multijugador' y 'Mensajes privados'"]
        ]
      },
      {
        type: "section_header",
        text: "5. Preguntas Frecuentes (FAQ)"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿Qué pasa si mi hijo adivina el código de restricciones de Screen Time?",
            answer: "Si el menor adivina el código, podrá desactivar los filtros. Para evitarlo, asegúrese de teclearlo discretamente. Si sospecha que lo conoce, puede cambiarlo en cualquier momento desde 'Ajustes > Tiempo de uso > Cambiar código'. Además, vinculando el terminal a su cuenta de Apple familiar, usted mantendrá siempre el control principal desde su propio dispositivo personal."
          },
          {
            question: "¿Puedo evitar que mi hijo borre y vuelva a descargar aplicaciones para saltarse los límites de tiempo?",
            answer: "Sí. En el menú de restricciones de la App Store, usted puede configurar que no se permita la eliminación de aplicaciones. De esta manera, el menor no podrá borrar un juego con el límite agotado para reinstalarlo de cero intentando engañar al contador interno del sistema operativo."
          },
          {
            question: "¿Cómo puedo limitar las canciones o series de televisión con contenido explícito en el dispositivo?",
            answer: "Dentro de las opciones de 'Restricciones de contenido' en iOS, usted puede seleccionar el nivel de madurez deseado para música, películas, libros y podcasts. Configure la categoría de música en 'Clean' (limpia) para ocultar las canciones catalogadas como explícitas en Apple Music y el resto de reproductores."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  },
  {
    filename: "guia_control_parental_consejos_generales.docx",
    title: "Consejos Generales de Control Parental y Mediación Familiar",
    subtitle: "Pautas de acompañamiento educativo en la era digital para familias de 5º de Primaria",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. La Importancia de la Educación y la Mediación Parental"
      },
      {
        type: "paragraph",
        text: "En la educación de alumnos de 10 a 11 años, la protección técnica es solo la mitad del camino. Las restricciones y filtros automáticos de los ordenadores y móviles ayudan a contener los peligros inmediatos de internet, pero la verdadera seguridad digital a largo plazo se construye cuando educamos a los niños para que desarrollen su propio criterio, responsabilidad y autorregulación digital."
      },
      {
        type: "info_box",
        text: "Blindaje de Recuperación de Cuentas: Al crear la cuenta de su hijo/a, configure única y exclusivamente el teléfono móvil del padre/madre y su correo personal como métodos de recuperación de contraseña. Si el menor asocia su propia cuenta de recuperación o la de un amigo, podrá cambiar la clave y desvincular el control parental de forma autónoma sin recibir alertas."
      
      },
      {
        type: "paragraph",
        text: "A esta edad los menores están construyendo su identidad personal. Si solo aplicamos restricciones severas sin justificación, fomentaremos la rebeldía o la búsqueda de métodos ocultos para saltarse las reglas. En cambio, construir un marco digital transparente, pactado y reflexivo en el hogar genera una mayor responsabilidad y un uso enriquecedor de las tecnologías de la información."
      },
      {
        type: "info_box",
        text: "Recuerde: Su hijo/a cometerá errores digitales inevitables. Lo fundamental es que, si se encuentra ante un problema (acoso, contenidos desagradables o contacto no deseado), sienta la total tranquilidad y confianza de acudir a usted en busca de ayuda, en lugar de ocultarlo por miedo a un castigo o retirada de dispositivos."
      },
      {
        type: "section_header",
        text: "2. Pautas Prácticas para Construir Hábitos Digitales Saludables"
      },
      {
        type: "paragraph",
        text: "La consolidación de rutinas sanas en casa previene la aparición de problemas de dependencia digital, sedentarismo y alteraciones emocionales."
      },
      {
        type: "bullet_list",
        items: [
          "Espacios Libres de Tecnología: Establezca la regla de oro de no usar dispositivos durante el almuerzo y la cena familiar, fomentando la conversación presencial de calidad y el respeto mutuo.",
          "Zonas Comunes Exclusivamente: El ordenador o tableta debe utilizarse siempre en estancias compartidas de la casa (como el salón o el despacho de estudio), y nunca a puerta cerrada en el dormitorio infantil.",
          "Desconexión Nocturna Garantizada: Retire todos los dispositivos (móviles y tabletas incluidos) del dormitorio antes de dormir, cargándolos en un punto central de la casa alejado para asegurar un descanso profundo y de calidad.",
          "Fomento del Deporte y Ocio Tradicional: Asegure alternativas atractivas de ocio no digital como lecturas, deportes al aire libre, juegos de mesa compartidos y manualidades creativas.",
          "El Ejemplo de los Adultos: Los padres somos el modelo a seguir. Si estamos constantemente pendientes del teléfono móvil durante los momentos de convivencia familiar, los menores considerarán normal ese comportamiento."
        ]
      },
      {
        type: "section_header",
        text: "3. Redacción del 'Pacto Familiar de Uso Digital'"
      },
      {
        type: "paragraph",
        text: "Una de las herramientas más efectivas recomendadas por psicopedagogos es redactar un 'Contrato de Pantallas Familiar'. Este documento, firmado simbólicamente por padres e hijos, establece con absoluta claridad los derechos y deberes mutuos sobre el uso recreativo de internet, resolviendo de antemano posibles disputas cotidianas."
      },
      {
        type: "simple_table",
        headers: ["Compromiso del Menor", "Compromiso de la Familia / Adultos", "Regla de Convivencia Familiar"],
        rows: [
          ["Cumpliré estrictamente con los tiempos pactados de uso escolar y recreativo.", "Resolveré con paciencia y diálogo las dudas digitales de mi hijo/a sin juzgarle.", "Las pantallas se apagarán siempre durante las comidas y las horas de estudio escolar."],
          ["Preguntaré a mis padres antes de descargar cualquier aplicación o registrarme en webs.", "Acompañaré a mi hijo/a en algunos juegos comunes para entender sus gustos e intereses.", "Los dispositivos móviles se guardarán en una cesta compartida al llegar a casa."],
          ["Jamás compartiré fotos, nombres reales ni contraseñas en internet con nadie.", "Respetaré la privacidad personal básica de mi hijo/a a medida que crezca responsablemente.", "Si hay una infracción de los tiempos, se aplicará la penalización acordada de mutuo acuerdo."]
        ]
      },
      {
        type: "section_header",
        text: "4. Pautas Clave de Salud Digital y Ergonomía"
      },
      {
        type: "paragraph",
        text: "El uso inadecuado de dispositivos también causa estragos físicos en el crecimiento y salud de niños de 10-11 años. Es crucial inculcar normas básicas de higiene postural y del cuidado de la visión desde temprana edad."
      },
      {
        type: "step_list",
        items: [
          "Regla del 20-20-20: Enseñe a su hijo a descansar la vista cada 20 minutos de uso de pantalla, mirando durante 20 segundos a un objeto situado a 20 pies (unos 6 metros) de distancia para evitar la fatiga ocular.",
          "Distancia Correcta de Lectura: Asegure que los ojos de su hijo estén situados a un mínimo de 45-50 centímetros de la pantalla del ordenador o de la tableta para proteger la visión.",
          "Higiene Postural: El menor debe sentarse con la espalda recta apoyada en el respaldo de la silla, con los pies tocando el suelo y con los hombros relajados sin encorvar el cuello excesivamente.",
          "Iluminación Adecuada del Espacio: Evite el uso de ordenadores o móviles a oscuras. La configuración de estudio debe disponer siempre de una buena iluminación ambiental, priorizando la luz natural indirecta."
        ]
      },
      {
        type: "section_header",
        text: "5. Guía Práctica: ¿Cómo saber qué Sistema Operativo tiene cada dispositivo?"
      },
      {
        type: "paragraph",
        text: "Antes de aplicar cualquier herramienta de control parental, es fundamental saber exactamente qué sistema operativo utiliza cada dispositivo de casa para no errar en el tutorial de configuración. A continuación, se detalla una guía extremadamente sencilla para identificarlos:"
      },
      {
        type: "bullet_list",
        items: [
          "Ordenadores Windows 11: Si la barra de tareas inferior muestra los iconos principales (incluido el botón de Inicio de color azul) centrados en el medio de la pantalla.",
          "Ordenadores Windows 10: Si la barra de tareas inferior tiene todos los iconos alineados a la izquierda de la pantalla y el botón de Inicio es un logotipo de Windows de color blanco plano.",
          "Método Rápido en PC: Si tiene dudas, escriba 'Acerca de tu PC' en la barra de búsqueda de Windows en la parte inferior izquierda de la pantalla y presione Enter; se abrirá una ventana que detalla la versión exacta.",
          "Móviles y Tabletas Android: Si el dispositivo es de marcas como Samsung, Xiaomi, Redmi, Oppo, Realme, Motorola, Huawei o Honor. Utiliza la tienda Google Play Store para descargar aplicaciones y cuenta con un menú de Ajustes > Google.",
          "Móviles y Tabletas iOS (Apple): Si se trata de un iPhone o un iPad de la marca Apple (con el icónico logotipo de la manzana en la parte trasera). Utiliza la tienda App Store para las descargas."
        ]
      },
      {
        type: "section_header",
        text: "6. Preguntas Frecuentes (FAQ)"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿A qué edad es recomendable regalar el primer teléfono móvil inteligente con acceso a internet?",
            answer: "La mayoría de expertos y psicopedagogos aconsejan retrasar la llegada del primer móvil inteligente con datos propios hasta los 14 o 15 años (coincidiendo con 2º o 3º de la ESO). Para la edad de 5º de primaria (10-11 años), una tableta compartida de uso exclusivamente doméstico en el salón familiar cubre con creces todas las necesidades escolares y de ocio habituales."
          },
          {
            question: "Mi hijo pasa mucho tiempo jugando a videojuegos de rol interactivo. ¿Cómo diferencio diversión de adicción?",
            answer: "La diversión es normal si el menor la combina sanamente con sus deberes escolares, interacciones familiares presenciales y deporte físico. En cambio, si observa signos de aislamiento prolongado, agresividad verbal inusual si se le interrumpe, abandono de tareas de estudio, o insomnio constante por pensar en el juego, es momento de intervenir reduciendo tiempos y consultando al orientador del colegio."
          },
          {
            question: "¿Qué medidas de ciberseguridad básicas deben aprender los niños de 5º de primaria?",
            answer: "Deben interiorizar cuatro reglas sagradas de ciberseguridad: 1) Mantener las contraseñas en estricto secreto familiar; 2) No entablar conversaciones ni aceptar invitaciones de juego de desconocidos en internet; 3) Bloquear y denunciar a cualquiera que les moleste online; y 4) Consultar siempre con un adulto antes de dar cualquier dato o pulsar un enlace sospechoso."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  },
  {
    filename: "guia_control_parental_macos.docx",
    title: "Control Parental en macOS (Apple Mac)",
    subtitle: "Configuración y seguridad didáctica de 'Tiempo de Uso' para ordenadores Mac",
    meta: {
      schoolName: "Cooperativa de Enseñanza Juan Ramón Jiménez",
      course: "Curso Escolar 2024-2025",
      targetGroup: "Familias de Alumnos de 5º de Primaria (10-11 años)"
    },
    sections: [
      {
        type: "section_header",
        text: "1. Introducción al entorno de Mac y el Acompañamiento Digital"
      },
      {
        type: "paragraph",
        text: "Los ordenadores Apple Mac (iMac, Mac mini, MacBook Air y Pro) son equipos de alta potencia utilizados cada vez más en entornos educativos a los 10-11 años. macOS dispone de una herramienta nativa sumamente sólida e integrada llamada 'Tiempo de Uso' (Screen Time), idéntica a la de los dispositivos iOS. Esta herramienta permite a las familias establecer de forma cómoda y remota un marco protector que fomente el estudio responsable y evite distracciones o el acceso a contenidos explícitos."
      },
      {
        type: "info_box",
        text: "🔍 ¿Cómo saber si mi ordenador tiene macOS? El dispositivo es un ordenador de sobremesa o portátil de la marca Apple (identificable por el logotipo físico de la manzana mordida en la carcasa exterior) y cuenta con una barra de menús fija en la parte superior de la pantalla presidida por el icono de una manzana en la esquina superior izquierda."
      },
      {
        type: "info_box",
        text: "Consejo Clave: A la edad de 5º de primaria (10-11 años), es fundamental que el menor utilice el Mac con una cuenta de usuario sin privilegios de administrador. Si comparte la sesión de adulto o dispone de permisos avanzados, podrá desactivar las barreras de control parental de forma inmediata instalando utilidades no autorizadas."
      },
      {
        type: "section_header",
        text: "2. Creación de una Cuenta de Usuario Infantil No Administradora"
      },
      {
        type: "paragraph",
        text: "El primer paso consiste en aislar la sesión de los adultos creando una cuenta personal y supervisada para su hijo/a en el sistema operativo macOS."
      },
      {
        type: "step_list",
        items: [
          "Haga clic en el menú Apple (icono de manzana en la esquina superior izquierda) y abra 'Ajustes del Sistema'.",
          "Desplácese en la columna lateral izquierda hasta la sección 'Usuarios y grupos'.",
          "Pulse en 'Añadir cuenta' e introduzca su contraseña secreta de administrador si el sistema se lo requiere.",
          "En el menú desplegable 'Tipo de cuenta', seleccione estrictamente 'Estándar' (NUNCA Administrador). Ingrese el nombre completo de su hijo/a y defina una contraseña de inicio de sesión.",
          "Haga clic en 'Crear usuario'. A partir de ahora, su hijo/a iniciará sesión con su propia sesión limpia al encender el Mac."
        ]
      },
      {
        type: "section_header",
        text: "3. Activación y Blindaje de 'Tiempo de Uso' en macOS"
      },
      {
        type: "paragraph",
        text: "Una vez creada la sesión infantil, activaremos el motor protector nativo del Mac estableciendo una contraseña de control parental robusta."
      },
      {
        type: "step_list",
        items: [
          "Inicie sesión en el Mac con la cuenta del menor.",
          "Abra 'Ajustes del Sistema' desde el menú de la manzana superior izquierda y pulse en 'Tiempo de uso'.",
          "Active el interruptor principal que dice 'Tiempo de uso' y siga el asistente rápido indicando que es la cuenta de un menor.",
          "Active la casilla 'Usar código para tiempo de uso' y defina un PIN numérico secreto de 4 dígitos. Teclee este PIN discretamente y no lo comparta bajo ningún concepto.",
          "Vincule su ID de Apple de adulto como método de recuperación seguro del código en caso de olvido."
        ]
      },
      {
        type: "section_header",
        text: "4. Regulación de Horarios, Safari y Bloqueo de Bypass de Red"
      },
      {
        type: "paragraph",
        text: "macOS permite regular con absoluta precisión las horas de uso y filtrar los resultados de búsqueda web en Safari de forma integrada."
      },
      {
        type: "bullet_list",
        items: [
          "Tiempo de inactividad (Downtime): Programe un apagado automático (por ejemplo, de 21:00 a 08:30) para conciliar el descanso escolar. El Mac quedará bloqueado excepto para aplicaciones esenciales de estudio marcadas por usted.",
          "Límites de aplicaciones: Restrinja categorías lúdicas completas (como videojuegos) a un máximo de 1 hora al día de ocio digital.",
          "Filtro Web en Safari: En la sección 'Restricciones', entre en 'Contenido web' y seleccione 'Limitar el acceso a webs para adultos'. Esto bloqueará sitios web inadecuados e impedirá de forma obligatoria el uso de la navegación privada de Safari.",
          "Bloqueo de cambios de cuenta y VPN: En los ajustes de restricciones de Tiempo de uso, configure en 'No permitir' los cambios de cuenta y desactive la instalación de perfiles. Esto impedirá al menor instalar túneles VPN externos para sortear el cortafuegos."
        ]
      },
      {
        type: "section_header",
        text: "5. Preguntas Frecuentes (FAQ)"
      },
      {
        type: "faq_table",
        data: [
          {
            question: "¿Es compatible este control parental si mi hijo prefiere usar el navegador Chrome en el Mac?",
            answer: "El filtro web inteligente nativo de macOS funciona con total robustez en Safari. No obstante, al activar la restricción web de Tiempo de uso, macOS restringe automáticamente el uso de Chrome o Firefox en la cuenta del menor para garantizar una navegación segura y no supervisada."
          },
          {
            question: "¿Puedo supervisar el uso del Mac de mi hijo desde mi propio iPhone personal?",
            answer: "Sí. Si ambos dispositivos están integrados bajo la misma familia de Apple (iCloud 'En familia'), a usted le llegarán informes de uso detallados directamente a la aplicación Ajustes > Tiempo de uso de su iPhone, pudiendo autorizar prórrogas con un simple clic remoto."
          },
          {
            question: "¿Qué ocurre si mi hijo intenta cambiar la hora del Mac para recuperar tiempo de pantalla?",
            answer: "macOS bloquea de forma estricta los intentos de alterar los ajustes de fecha y hora para los usuarios con privilegios estándar (no administradores), requiriendo de forma obligatoria la contraseña secreta del adulto."
          }
        ]
      },
      {
        type: "signature_box"
      }
    ]
  }
];
