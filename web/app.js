// app.js

const app = {
    // ==========================================================================
    // 1. DATASETS DE LAS GUÍAS VISUALES ENRIQUECIDAS (Pasos, Rutas y Ejemplos Reales)
    // ==========================================================================
    guidesData: {
        win10: {
            title: "Windows 10",
            steps: [
                {
                    title: "Acceder a Cuentas",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> <i class='fa-brands fa-windows'></i> Inicio (abajo izquierda) > Configuración (engranaje) > Cuentas</span><br><br>" +
                          "Para comenzar, debemos abrir el panel de gestión de usuarios del ordenador:<br><br>" +
                          "1. <strong>Encienda el equipo</strong> e inicie sesión con su usuario de adulto (debe tener permisos de Administrador).<br>" +
                          "2. Haga clic en el <strong>botón de Inicio</strong> (logotipo de Windows en la esquina inferior izquierda de la barra de tareas).<br>" +
                          "3. En el menú desplegable que aparece, pulse sobre el <strong>icono del engranaje</strong> (Ajustes/Configuración).<br>" +
                          "4. En la ventana principal que se abre, localice y haga clic en la categoría de <strong>Cuentas</strong>.<br><br>" +
                          "<details class='sim-details-box' style='margin-top: 15px; border: 1px solid var(--accent); border-radius: 6px; padding: 10px; background: rgba(74, 144, 226, 0.05);'>" +
                          "  <summary style='cursor: pointer; font-weight: 600; color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 0.9em; outline: none;'>" +
                          "    <i class='fa-solid fa-circle-question'></i> ¿No sabe si es Administrador o no tiene permisos?" +
                          "  </summary>" +
                          "  <div style='margin-top: 10px; font-size: 0.85em; line-height: 1.4; color: var(--text-main);'>" +
                          "    <strong>• Cómo comprobarlo:</strong> Vaya a <strong>Cuentas > Tu información</strong>. Debajo de su nombre debe poner <em>'Administrador'</em>. Si indica <em>'Estándar'</em>, no tiene permisos.<br><br>" +
                          "    <strong>• Cómo ponerse permisos:</strong> Inicie sesión con otra cuenta del equipo que ya sea Administradora (habitualmente la primera que se creó al comprar el PC). Vaya a <strong>Cuentas > Familia y otros usuarios</strong>, haga clic sobre su cuenta, pulse en <strong>Cambiar el tipo de cuenta</strong>, elija la opción <strong>Administrador</strong> y acepte. Luego, cierre sesión y vuelva a entrar con su cuenta para continuar." +
                          "  </div>" +
                          "</details><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si su hijo/a usa la sesión de adulto ordinaria, tendrá total libertad para desactivar los bloqueos parentales, desinstalar el antivirus o descargar juegos inadecuados sin su consentimiento.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header">
                                <div class="window-title"><i class="fa-brands fa-windows"></i> Configuración de Windows</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr;">
                                <div class="window-main" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; align-content: center; height: 100%;">
                                    <div class="window-card"><i class="fa-solid fa-desktop"></i> Sistema</div>
                                    <div class="window-card"><i class="fa-solid fa-keyboard"></i> Dispositivos</div>
                                    <div class="window-card highlight"><i class="fa-solid fa-user-gear"></i> <strong>Cuentas</strong><br><span style="font-size: 7px; color: var(--accent);">Pulse aquí</span></div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Crear Cuenta Infantil",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> <i class='fa-brands fa-windows'></i> Configuración > Cuentas (lateral) > Familia y otros usuarios > Agregar un miembro de la familia</span><br><br>" +
                          "Configuraremos una sesión de uso exclusivo y protegido para el menor:<br><br>" +
                          "1. En la barra lateral izquierda, haga clic en el apartado <strong>Familia y otros usuarios</strong>.<br>" +
                          "2. En la parte derecha, localice el icono con el signo '+' y pulse en <strong>Agregar un miembro de la familia</strong>.<br>" +
                          "3. En el cuadro flotante que se abre, marque la casilla de <strong>Agregar un menor</strong>.<br>" +
                          "4. Ingrese el correo de Outlook de su hijo/a. Si no tiene uno, pulse en <em>'Crear una cuenta para un menor'</em> y siga el asistente para crear un correo de Outlook o Hotmail gratuito para menores.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Al encender el ordenador, Carlos verá su propio nombre de usuario. Tendrá sus propios archivos y deberes escolares en un entorno limpio sin interferir con sus documentos de trabajo.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header">
                                <div class="window-title"><i class="fa-solid fa-user-gear"></i> Cuentas</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body">
                                <div class="window-sidebar">
                                    <div class="sidebar-item"></div>
                                    <div class="sidebar-item"></div>
                                    <div class="sidebar-item active"></div>
                                </div>
                                <div class="window-main">
                                    <h4 style="font-size: 10px; margin-bottom: 4px;">Su Familia en Windows 10</h4>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px;">
                                        <div>
                                            <strong>Agregar un miembro de la familia</strong>
                                            <p style="font-size: 7px; color: #999;">Permita que sus hijos inicien sesión de forma regulada.</p>
                                        </div>
                                        <i class="fa-solid fa-plus-circle" style="font-size: 14px; color: var(--accent);"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Regular Tiempo de Pantalla",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> family.microsoft.com > Iniciar Sesión > Tiempo de pantalla > Activar límites en Windows 10</span><br><br>" +
                          "Estableceremos un horario de uso saludable para regular la convivencia con la tecnología:<br><br>" +
                          "1. Abra el navegador de internet e inicie sesión en <strong>family.microsoft.com</strong> con su correo de adulto.<br>" +
                          "2. En el panel de su familia, busque el perfil del menor y haga clic en <strong>Tiempo de pantalla</strong>.<br>" +
                          "3. Active el interruptor principal que dice <strong>Usar un horario en todos los dispositivos</strong>.<br>" +
                          "4. Seleccione las horas máximas permitidas para cada día (por ejemplo, 1 hora de lunes a jueves) y establezca los bloques de horas inactivas (por ejemplo, de 20:30 a 08:30) para proteger el descanso nocturno.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Carlos tiene permitido jugar 1.5 horas los viernes. A las 20:30, el ordenador le enviará un aviso en pantalla: 'Es hora de descansar' y se bloqueará solo para garantizar que cene en familia y duerma sus 9 horas correspondientes.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header">
                                <div class="window-title"><i class="fa-solid fa-globe"></i> Microsoft Family Safety</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 70px 1fr;">
                                <div class="window-sidebar">
                                    <div class="sidebar-item active"></div>
                                    <div class="sidebar-item"></div>
                                </div>
                                <div class="window-main" style="padding: 10px; gap: 8px;">
                                    <strong>Límites horarios de Carlos</strong>
                                    <div class="window-card" style="padding: 8px; display: flex; justify-content: space-between; align-items: center;">
                                        <span>Activar Límites</span>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                    <div style="display: flex; gap: 4px; height: 35px; align-items: flex-end;">
                                        <div style="flex: 1; height: 12px; background-color: var(--accent); border-radius: 2px;"></div>
                                        <div style="flex: 1; height: 12px; background-color: var(--accent); border-radius: 2px;"></div>
                                        <div style="flex: 1; height: 30px; background-color: var(--accent); border-radius: 2px;"></div>
                                        <div style="flex: 1; height: 12px; background-color: var(--accent); border-radius: 2px;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Bloqueo Web Inteligente",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> family.microsoft.com > Filtros de contenido > Sitios Web > Activar 'Filtrar sitios web inapropiados'</span><br><br>" +
                          "Blindaremos la navegación web frente a páginas nocivas:<br><br>" +
                          "1. En la ficha familiar del menor en el portal web de Family Safety, pulse sobre la pestaña <strong>Filtros de contenido</strong>.<br>" +
                          "2. Diríjase a la subsección <strong>Sitios web y búsqueda</strong>.<br>" +
                          "3. Active el interruptor de <strong>Filtrar sitios web inapropiados</strong>.<br>" +
                          "4. Esto activará de forma automática y obligatoria el modo <strong>SafeSearch (Búsqueda Segura)</strong> en Google, Bing y Yahoo, bloqueando contenidos explícitos. Adicionalmente, Windows 10 bloqueará automáticamente la navegación InPrivate (Incógnito) en Edge.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos busca en Google 'juegos violentos gratis', el sistema bloqueará foros agresivos y páginas de apuestas, dirigiéndole a una pantalla de aviso escolar segura.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header">
                                <div class="window-title"><i class="fa-solid fa-globe"></i> Filtro de Contenido</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 14px; gap: 10px;">
                                    <strong>Filtro Web en Microsoft Edge</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px;">
                                        <div>
                                            <strong>Filtrar sitios inadecuados</strong>
                                            <p style="font-size: 7px; color: #888;">Activa SafeSearch en buscadores.</p>
                                        </div>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Controlar Compras Sorpresa",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> family.microsoft.com > Gastos > Activar 'Solicitar aprobación para cada compra'</span><br><br>" +
                          "Proteja su economía familiar frente a descargas o compras accidentales dentro de las aplicaciones:<br><br>" +
                          "1. En el portal familiar, haga clic sobre la pestaña <strong>Gastos</strong> en la barra lateral del menor.<br>" +
                          "2. En el apartado de compras, active el interruptor que dice <strong>Solicitar aprobación para cada compra</strong>.<br>" +
                          "3. Active también la opción de <strong>Enviar un correo electrónico de notificación</strong> cuando intente realizar una descarga.<br>" +
                          "4. De esta manera, si su hijo/a intenta comprar monedas virtuales en Roblox o descargar un juego, el PC lo detendrá y le enviará a usted una alerta inmediata para autorizarlo o denegarlo.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos está jugando a Roblox e intenta comprar 'Robux' (moneda virtual) usando su sesión de Windows, el sistema bloqueará la compra y le enviará a usted una alerta inmediata a su teléfono móvil para aprobarla o denegarla.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header">
                                <div class="window-title"><i class="fa-solid fa-wallet"></i> Control de Gastos</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 14px; gap: 10px;">
                                    <strong>Compras en Microsoft Store</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px;">
                                        <div>
                                            <strong>Preguntar antes de comprar</strong>
                                            <p style="font-size: 7px; color: #888;">Requiere aprobación de adultos.</p>
                                        </div>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        win11: {
            title: "Windows 11",
            steps: [
                {
                    title: "Zona de Cuentas Familiar",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> <i class='fa-brands fa-windows'></i> Configuración (<i class='fa-brands fa-windows'></i> + I - letra i) > Cuentas (barra lateral izquierda) > Familia</span><br><br>" +
                          "En Windows 11 la gestión familiar se inicia de forma integrada:<br><br>" +
                          "1. Pulse la combinación de teclas <strong><i class='fa-brands fa-windows'></i> + I (letra i)</strong> en su teclado para abrir los Ajustes principales.<br>" +
                          "2. En el menú de navegación de la barra izquierda, haga clic sobre la categoría <strong>Cuentas</strong>.<br>" +
                          "3. En la parte derecha, localice y haga clic en la opción <strong>Familia</strong> (icono de personas bajo un tejado).<br>" +
                          "4. Desde este panel podrá vincular, ver el estado de la supervisión e invitar a miembros infantiles cómodamente.<br><br>" +
                          "<details class='sim-details-box' style='margin-top: 15px; border: 1px solid var(--accent); border-radius: 6px; padding: 10px; background: rgba(74, 144, 226, 0.05);'>" +
                          "  <summary style='cursor: pointer; font-weight: 600; color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 0.9em; outline: none;'>" +
                          "    <i class='fa-solid fa-circle-question'></i> ¿No sabe si es Administrador o no tiene permisos?" +
                          "  </summary>" +
                          "  <div style='margin-top: 10px; font-size: 0.85em; line-height: 1.4; color: var(--text-main);'>" +
                          "    <strong>• Cómo comprobarlo:</strong> Vaya a <strong>Cuentas > Tu información</strong>. Debajo de su nombre debe poner <em>'Administrador'</em>. Si indica <em>'Estándar'</em>, no tiene permisos.<br><br>" +
                          "    <strong>• Cómo ponerse permisos:</strong> Inicie sesión con otra cuenta del equipo que ya sea Administradora (habitualmente la primera que se creó al comprar el PC). Vaya a <strong>Cuentas > Otros usuarios</strong>, haga clic sobre su cuenta, pulse en <strong>Cambiar el tipo de cuenta</strong>, elija la opción <strong>Administrador</strong> y acepte. Luego, cierre sesión y vuelva a entrar con su cuenta para continuar." +
                          "  </div>" +
                          "</details><br>" +
                          "💡 <strong>Ejemplo real:</strong> Desde aquí puede ver si la sesión de su hijo/a está activa y configurar los dispositivos vinculados sin tener que navegar por portales web complejos.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="border-radius: 8px; overflow: hidden;">
                            <div class="window-header" style="background-color: #202020;">
                                <div class="window-title"><i class="fa-brands fa-windows" style="color: #0078D4;"></i> Ajustes de Windows 11</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #1A1A1A; grid-template-columns: 90px 1fr;">
                                <div class="window-sidebar" style="background-color: #202020; gap: 12px; padding: 12px;">
                                    <div style="height: 10px; background-color: #333; border-radius: 4px;"></div>
                                    <div style="height: 10px; background-color: var(--accent); border-radius: 4px;"></div>
                                    <div style="height: 10px; background-color: #333; border-radius: 4px;"></div>
                                </div>
                                <div class="window-main" style="justify-content: center; height: 100%;">
                                    <div class="window-card highlight" style="padding: 8px;">
                                        <i class="fa-solid fa-people-roof" style="color: var(--accent);"></i>
                                        <strong>Familia</strong>
                                        <p style="font-size: 7px; color: #888;">Gestione el grupo familiar de Windows 11.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Bloquear Juegos Violentos",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> family.microsoft.com > Filtros de contenido > Aplicaciones y juegos > Clasificación por edad</span><br><br>" +
                          "Limitaremos el software y los juegos descargables según la edad recomendada:<br><br>" +
                          "1. Inicie sesión con su cuenta de adulto en el portal <strong>family.microsoft.com</strong>.<br>" +
                          "2. Entre en la supervisión de su hijo/a y acceda a <strong>Filtros de contenido</strong> y luego a <strong>Aplicaciones y juegos</strong>.<br>" +
                          "3. Active el interruptor de restricciones y configure el menú desplegable en <strong>PEGI 10</strong> (o la edad de su hijo/a).<br>" +
                          "4. Si el menor intenta abrir un videojuego inapropiado (como un juego PEGI 16 o PEGI 18), Windows 11 bloqueará su inicio e impedirá su ejecución automáticamente.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Puede configurar el perfil de Carlos en un máximo de PEGI 10 o PEGI 12. Si intenta descargar o abrir un videojuego violento para mayores de 18 años (como GTA), Windows 11 bloqueará el ejecutable al instante.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header" style="background-color: #202020;">
                                <div class="window-title"><i class="fa-solid fa-shield-halved"></i> Filtro de Aplicaciones</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #1A1A1A; grid-template-columns: 1fr;">
                                <div class="window-main" style="gap: 8px;">
                                    <strong>Clasificación Recomendada</strong>
                                    <div class="window-card highlight" style="padding: 8px; display: flex; justify-content: space-between; align-items: center;">
                                        <span>Restringir aplicaciones hasta:</span>
                                        <span style="font-weight: bold; color: var(--accent); font-size: 12px;">PEGI 10</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Ajustar PIN de Seguridad",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> <i class='fa-brands fa-windows'></i> Configuración > Cuentas > Opciones de inicio de sesión > PIN (Windows Hello)</span><br><br>" +
                          "Garantizaremos que las configuraciones de seguridad del PC no puedan ser vulneradas físicamente:<br><br>" +
                          "1. Entre en los Ajustes del PC (<strong><i class='fa-brands fa-windows'></i> + I (letra i)</strong>) e inicie sesión como Administrador.<br>" +
                          "2. Diríjase a <strong>Cuentas</strong> y pulse en <strong>Opciones de inicio de sesión</strong>.<br>" +
                          "3. Seleccione la opción <strong>PIN (Windows Hello)</strong> y haga clic en <em>Cambiar PIN</em> o <em>Configurar PIN</em>.<br>" +
                          "4. Escriba una clave numérica secreta de adulto. <strong>No la comparta bajo ningún concepto</strong>, ya que Windows 11 solicitará este PIN secreto ante cualquier intento del menor de desinstalar programas o apagar los filtros parentales.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Configure un PIN (ej. 8329). Si Carlos intenta cambiar la hora del sistema, descargar navegadores ocultos o modificar las protecciones parentales, Windows 11 detendrá la acción pidiendo la contraseña del adulto.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header" style="background-color: #202020;">
                                <div class="window-title"><i class="fa-solid fa-key"></i> Seguridad del Sistema</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #1A1A1A; grid-template-columns: 1fr;">
                                <div class="window-main" style="gap: 8px; justify-content: center; align-items: center;">
                                    <div class="window-card highlight" style="width: 80%; padding: 10px; text-align: center;">
                                        <strong>Introducir PIN de Administrador</strong>
                                        <div style="display: flex; gap: 6px; justify-content: center; margin-top: 8px;">
                                            <div style="width: 10px; height: 10px; border-radius: 50%; background-color: var(--accent);"></div>
                                            <div style="width: 10px; height: 10px; border-radius: 50%; background-color: var(--accent);"></div>
                                            <div style="width: 10px; height: 10px; border-radius: 50%; background-color: var(--accent);"></div>
                                            <div style="width: 10px; height: 10px; border-radius: 50%; background-color: #555;"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Widget Familiar Transparente",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Barra de Tareas > Icono de Widgets > Añadir widget de Microsoft Family Safety</span><br><br>" +
                          "Activaremos un widget informativo para que el menor aprenda a regular su tiempo libremente:<br><br>" +
                          "1. En el ordenador con la sesión infantil iniciada, pulse el icono de <strong>Widgets</strong> en la barra de tareas (o presione <strong><i class='fa-brands fa-windows'></i> + W</strong>).<br>" +
                          "2. Haga clic en el botón '+' (Agregar widgets) en la esquina superior derecha.<br>" +
                          "3. Busque y agregue el widget de <strong>Microsoft Family Safety</strong>.<br>" +
                          "4. A partir de ahora, su hijo/a podrá abrir los widgets y ver una cuenta atrás transparente: <em>'Te quedan 45 minutos hoy'</em>, evitando sorpresas y berrinches cuando el ordenador se bloquee al finalizar el tiempo pactado.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Carlos puede hacer clic y ver: 'Te quedan 25 minutos'. Esto fomenta su autorregulación digital y evita berrinches o interrupciones bruscas cuando el ordenador se bloquee al acabar su tiempo.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header" style="background-color: #202020;">
                                <div class="window-title"><i class="fa-solid fa-chart-simple"></i> Widgets de Windows 11</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #1A1A1A; grid-template-columns: 1fr;">
                                <div class="window-main" style="justify-content: center; align-items: center;">
                                    <div class="window-card highlight" style="width: 85%; padding: 8px;">
                                        <strong>Tiempo Restante Hoy</strong>
                                        <p style="font-size: 16px; font-weight: bold; color: var(--accent); margin-top: 4px;">45 Minutos</p>
                                        <span style="font-size: 7px; color: #888;">Dispositivo: PC de Carlos</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Conceder Prórrogas Flexibles",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Pantalla de bloqueo del PC infantil > Botón 'Pedir más tiempo' > Notificación instantánea en app móvil del Tutor</span><br><br>" +
                          "Gestione el tiempo extra de forma remota y cómoda ante necesidades escolares imprevistas:<br><br>" +
                          "1. Si el PC se bloquea por límite de tiempo, la pantalla de Windows 11 del menor mostrará un aviso de bloqueo.<br>" +
                          "2. El menor debe hacer clic en el botón <strong>Pedir más tiempo</strong> y luego en <strong>Enviar solicitud</strong>.<br>" +
                          "3. A usted le llegará de inmediato una notificación <em>push</em> a la app móvil de Family Safety o un correo electrónico.<br>" +
                          "4. Pulse sobre la alerta en su móvil y conceda 15 minutos, 1 hora o tiempo ilimitado para terminar la tarea de clase sin necesidad de levantarse ni acercarse al ordenador.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> A las 20:00 se le bloquea el PC pero a Carlos le falta terminar un trabajo escolar de Ciencias Naturales en Teams. Él pulsa 'Pedir más tiempo' y a usted le llegará una notificación inmediata al móvil para darle 30 minutos extra de forma remota.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content">
                            <div class="window-header" style="background-color: #202020;">
                                <div class="window-title"><i class="fa-solid fa-circle-question"></i> Solicitud de Tiempo</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #1A1A1A; grid-template-columns: 1fr;">
                                <div class="window-main" style="justify-content: center; align-items: center;">
                                    <div class="window-card highlight" style="width: 80%; text-align: center; padding: 10px;">
                                        <strong>Se ha agotado el tiempo</strong>
                                        <p style="font-size: 7px; color: #999; margin: 4px 0 8px 0;">¿Necesitas más para deberes escolares?</p>
                                        <button class="btn-primary" style="padding: 4px 10px; font-size: 8px; border-radius: 4px; border: none;">Pedir más tiempo</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        android: {
            title: "Android (Family Link)",
            steps: [
                {
                    title: "Instalar Family Link en Tutor",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Play Store (Android) o App Store (iPhone) > Buscar 'Google Family Link' > Instalar</span><br><br>" +
                          "Comenzaremos preparando su dispositivo de adulto para la supervisión remota:<br><br>" +
                          "1. Abra la tienda de aplicaciones de su móvil personal (<strong>Google Play Store</strong> en Android o <strong>App Store</strong> si usa iPhone).<br>" +
                          "2. En la barra de búsqueda superior, escriba <strong>Google Family Link</strong>.<br>" +
                          "3. Descargue e instale la aplicación gratuita.<br>" +
                          "4. Abra la app, inicie sesión con su correo electrónico personal de Google de adulto y configure su perfil como 'Padre, madre o tutor'.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Le permite configurar los horarios de uso, bloquear el móvil o geolocalizar a su hijo/a desde su propio teléfono de forma cómoda.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content">
                            <div class="mobile-title"><i class="fa-solid fa-play text-blue"></i> Google Play</div>
                            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center;">
                                <i class="fa-solid fa-people-roof" style="font-size: 38px; color: var(--accent);"></i>
                                <div>
                                    <strong>Google Family Link</strong>
                                    <p style="font-size: 9px; color: #888;">Controles parentales de Google</p>
                                </div>
                                <button class="btn-primary highlight" style="padding: 6px 20px; border-radius: 14px; font-size: 10px; font-weight: bold; border: none; cursor: pointer; width: 80%;">Instalar</button>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Vincular el Móvil del Menor",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Móvil del hijo/a > Ajustes > Google > Controles parentales > Comenzar</span><br><br>" +
                          "Asociaremos el dispositivo móvil de su hijo/a con su cuenta de control parental:<br><br>" +
                          "1. Tome el teléfono o tableta de su hijo/a, acceda a <strong>Ajustes</strong> y localice la sección de <strong>Google</strong>.<br>" +
                          "2. Busque y haga clic sobre la opción <strong>Controles parentales</strong> y pulse en <strong>Comenzar</strong>.<br>" +
                          "3. Seleccione que el dispositivo es de un <strong>Menor</strong> y elija su cuenta de correo Google infantil (o cree una nueva si no dispone de ella).<br>" +
                          "4. El sistema le pedirá introducir los datos de su cuenta de adulto para vincular ambos terminales en red y validar que usted supervisa la cuenta.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Al asociar el correo infantil de Carlos, el móvil detecta de forma segura que tiene 10 años y activa automáticamente el motor restrictivo infantil de Google.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="padding-top: 30px;">
                            <div class="mobile-title"><i class="fa-solid fa-gear"></i> Ajustes de Android</div>
                            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
                                <div class="mobile-app-row">Pantalla y Brillo <i class="fa-solid fa-chevron-right"></i></div>
                                <div class="mobile-app-row">Seguridad y PIN <i class="fa-solid fa-chevron-right"></i></div>
                                <div class="mobile-app-row highlight" style="background-color: var(--accent-glow);">
                                    <span><strong>Google (Controles Parentales)</strong></span>
                                    <i class="fa-solid fa-chevron-right" style="color: var(--accent);"></i>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "ATENCIÓN: Dejar Cuenta Única",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Móvil del hijo/a > Ajustes > Contraseñas y cuentas > Eliminar cuentas de adultos</span><br><br>" +
                          "Este es el paso técnico más importante para garantizar que el menor no burle el sistema:<br><br>" +
                          "1. En el móvil del menor, acceda a <strong>Ajustes</strong> y diríjase al apartado de <strong>Contraseñas y cuentas</strong> (o <em>Cuentas y sincronización</em>).<br>" +
                          "2. Revise la lista de cuentas de Google configuradas.<br>" +
                          "3. Seleccione y elimine cualquier cuenta de correo de adulto, del abuelo o de un hermano mayor (pulse en <strong>Quitar cuenta</strong>).<br>" +
                          "4. <strong>Regla fundamental:</strong> La cuenta infantil supervisada de su hijo/a debe ser la <strong>ÚNICA cuenta activa</strong> en el terminal. Si se deja un correo de adulto activo, el menor podrá alternar de perfil en YouTube o Play Store y esquivar todos los bloqueos parentales.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos tiene añadida la cuenta del abuelo o de un hermano mayor en el terminal, podrá saltarse todos los bloqueos alternando de perfil en YouTube o Play Store. Retire cualquier otra cuenta de adultos.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="padding-top: 30px;">
                            <div class="mobile-title"><i class="fa-solid fa-user-shield"></i> Cuentas Activas</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 15px;">
                                <div class="mobile-app-row">carlos@outlook.com (Menor)</div>
                                <div class="mobile-app-row highlight" style="border-color: var(--red);">
                                    <span>abuelo@gmail.com (Adulto)</span>
                                    <span style="color: var(--red); font-size: 8px; font-weight: bold;"><i class="fa-solid fa-trash"></i> Eliminar</span>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Fijar Apagado Nocturno",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> App Family Link (Tutor) > Seleccionar Carlos > Límites de dispositivos > Hora de acostarse</span><br><br>" +
                          "Aseguraremos un sueño reparador y saludable libre de distracciones nocturnas:<br><br>" +
                          "1. Abra la aplicación de <strong>Family Link</strong> en su propio teléfono móvil.<br>" +
                          "2. Seleccione el perfil de su hijo/a y busque el apartado de <strong>Límites de dispositivos</strong>.<br>" +
                          "3. Entre en la pestaña <strong>Hora de acostarse</strong>.<br>" +
                          "4. Programe un horario inactivo de descanso escolar (por ejemplo, bloqueo de 21:00 a 08:30). A las 21:00, la pantalla del menor se apagará por completo y solo le permitirá realizar llamadas de emergencia al tutor.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> El móvil de Carlos se bloquea a las 21:00 y no vuelve a funcionar hasta las 08:30. Esto evita la tentación de chatear en secreto en el dormitorio, pero permite llamadas directas de emergencia a los padres.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content">
                            <div class="mobile-title"><i class="fa-solid fa-clock"></i> Descanso Nocturno</div>
                            <div class="circle-chart highlight" style="background: conic-gradient(var(--accent) 60%, #2D2D2D 0);"></div>
                            <div style="text-align: center; margin-top: 10px;">
                                <strong>Bloqueo Activo a las 21:00</strong>
                                <p style="font-size: 8px; color: var(--green); margin-top: 4px;"><i class="fa-solid fa-moon"></i> Sueño protegido</p>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Filtro de Compras y Apps",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Family Link (Tutor) > Ajustes de Carlos > Restricciones en Google Play > Aprobación de descargas</span><br><br>" +
                          "Evitaremos la descarga de aplicaciones nocivas o la instalación de VPNs de bypass:<br><br>" +
                          "1. En su app móvil de Family Link, entre en Ajustes y pulse en <strong>Restricciones de contenido</strong>.<br>" +
                          "2. Seleccione <strong>Google Play Store</strong>.<br>" +
                          "3. En la sección de descargas, marque la opción <strong>Requerir aprobación para todo el contenido</strong> (tanto gratis como de pago).<br>" +
                          "4. A partir de ahora, si el menor intenta descargar WhatsApp, TikTok o herramientas de red VPN (que sirven para saltarse los filtros parentales), el móvil se lo impedirá y le mandará una solicitud a usted para denegarlo.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos intenta descargar TikTok (edad recomendada +13) o WhatsApp, la pantalla le avisará de que requiere permiso. A usted le llegará un aviso al móvil para denegarlo por motivos de edad.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content">
                            <div class="mobile-title"><i class="fa-solid fa-mobile-screen"></i> Control de Descargas</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                                <div class="mobile-app-row">
                                    <span><i class="fa-brands fa-whatsapp"></i> WhatsApp</span>
                                    <span style="color: var(--accent); font-weight: bold;"><i class="fa-solid fa-clock"></i> Pendiente</span>
                                </div>
                                <div class="mobile-app-row highlight">
                                    <span><i class="fa-solid fa-shield"></i> VPN Proxy (Bypass)</span>
                                    <span style="color: var(--red); font-weight: bold;"><i class="fa-solid fa-ban"></i> Denegado</span>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        ios: {
            title: "iPhone / iPad (iOS)",
            steps: [
                {
                    title: "Activar 'Tiempo de Uso'",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Ajustes > Tiempo de uso > Activar tiempo de uso > Este es el dispositivo de mi hijo</span><br><br>" +
                          "Activaremos la excelente herramienta nativa de protección infantil de Apple:<br><br>" +
                          "1. Tome el iPhone o iPad de su hijo/a y entre en la aplicación <strong>Ajustes</strong> (icono de engranaje gris).<br>" +
                          "2. Localice la sección <strong>Tiempo de uso</strong> (icono de reloj de arena morado) y pulse en <strong>Activar tiempo de uso</strong>.<br>" +
                          "3. Lea la descripción del servicio y pulse en <strong>Continuar</strong>.<br>" +
                          "4. Seleccione la opción <strong>Este dispositivo es de mi hijo</strong> para iniciar la configuración regulada de menor.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Permite gestionar de forma cómoda las restricciones en el iPhone o iPad directamente con una sola pantalla de configuración.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #000000;">
                            <div class="mobile-title" style="font-size: 13px;">Ajustes de iOS</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 20px;">
                                <div class="mobile-app-row" style="background-color: #1C1C1E;"><i class="fa-solid fa-wifi"></i> Wi-Fi <i class="fa-solid fa-chevron-right"></i></div>
                                <div class="mobile-app-row highlight" style="background-color: #1C1C1E; border-color: var(--accent);">
                                    <span><i class="fa-solid fa-hourglass-half" style="color: #AF52DE;"></i> <strong>Tiempo de uso</strong></span>
                                    <i class="fa-solid fa-chevron-right" style="color: #AF52DE;"></i>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Definir Código Secreto PIN",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Tiempo de uso > Usar código para tiempo de uso > Introducir clave de 4 dígitos</span><br><br>" +
                          "Configuraremos la barrera de seguridad física frente a manipulaciones no autorizadas:<br><br>" +
                          "1. Dentro del menú de <em>Tiempo de uso</em>, pulse sobre <strong>Usar código para tiempo de uso</strong>.<br>" +
                          "2. Escriba una <strong>clave numérica secreta de 4 dígitos</strong>. Tape la pantalla para que el menor no pueda verla. Evite usar fechas de cumpleaños familiares.<br>" +
                          "3. Introduzca su correo ID de Apple y contraseña de adulto como método de recuperación seguro en caso de olvido.<br>" +
                          "4. Este PIN de seguridad impedirá de forma absoluta que el menor modifique la hora local del dispositivo para conseguir tiempo de pantalla extra o desactive los bloqueos.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si no configura este PIN, Carlos podrá entrar en los ajustes de Tiempo de Uso y desactivar todas las reglas por su cuenta de forma instantánea.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #000000; align-items: center; justify-content: center;">
                            <div style="text-align: center; margin-bottom: 20px;">
                                <i class="fa-solid fa-key" style="font-size: 24px; color: #AF52DE;"></i>
                                <h4 style="margin-top: 8px;">Código de Restricciones</h4>
                                <p style="font-size: 8px; color: #666;">Defina una clave secreta</p>
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 140px; margin: 0 auto;">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">1</div>
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">2</div>
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">3</div>
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">*</div>
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">*</div>
                                <div style="width: 32px; height: 32px; border-radius: 50%; background-color: #1C1C1E; display: flex; align-items: center; justify-content: center; font-weight: bold;">*</div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Restringir Compras integradas",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Tiempo de uso > Restricciones > Compras en iTunes y App Store > Marcar 'No permitir'</span><br><br>" +
                          "Bloquearemos la facturación imprevista por compras en videojuegos:<br><br>" +
                          "1. En el menú de <em>Tiempo de uso</em>, acceda al apartado de <strong>Restricciones de contenido y privacidad</strong>.<br>" +
                          "2. Escriba su código secreto PIN de 4 dígitos.<br>" +
                          "3. Pulse sobre la categoría <strong>Compras en iTunes y App Store</strong>.<br>" +
                          "4. Cambie el ajuste de <strong>Compras integradas</strong> a la opción <strong>No permitir</strong> y configure la instalación y eliminación de aplicaciones bajo supervisión de clave.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Impide que Carlos compre paquetes de cartas de juego en Brawl Stars o artículos virtuales de Roblox utilizando su tarjeta bancaria registrada en Apple.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #000000;">
                            <div class="mobile-title" style="font-size: 13px;">Compras iTunes / App Store</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                                <div class="mobile-app-row" style="background-color: #1C1C1E;">
                                    <span>Instalar aplicaciones</span>
                                    <span style="color: var(--red); font-weight: bold;">Preguntar siempre</span>
                                </div>
                                <div class="mobile-app-row highlight" style="background-color: #1C1C1E; border-color: var(--accent);">
                                    <span>Compras integradas</span>
                                    <span style="color: var(--red); font-weight: bold;">No permitir</span>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Filtro Web en Safari",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Tiempo de uso > Restricciones > Restricciones de contenido > Contenido web > Limitar acceso a webs de adultos</span><br><br>" +
                          "Blindaremos el navegador nativo Safari frente a páginas inadecuadas:<br><br>" +
                          "1. En el menú de <em>Restricciones de contenido y privacidad</em>, acceda a <strong>Restricciones de contenido</strong>.<br>" +
                          "2. Pulse sobre el apartado <strong>Contenido web</strong>.<br>" +
                          "3. Seleccione la opción <strong>Limitar el acceso a webs para adultos</strong>.<br>" +
                          "4. Esto activará de forma obligatoria el filtrado web inteligente de Apple en Safari y bloqueará automáticamente la opción de 'Navegación Privada' (modo incógnito), impidiendo búsquedas anónimas en el terminal.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Protege la navegación web frente a contenidos explícitos. Además, al activarse, el iPhone bloquea de forma obligatoria la opción de activar navegación privada en Safari.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #000000;">
                            <div class="mobile-title" style="font-size: 13px;">Contenido Web Safari</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                                <div class="mobile-app-row" style="background-color: #1C1C1E;">
                                    <span>Acceso no restringido</span>
                                    <span style="color: #666;"><i class="fa-solid fa-circle"></i></span>
                                </div>
                                <div class="mobile-app-row highlight" style="background-color: #1C1C1E; border-color: var(--accent);">
                                    <span>Limitar webs de adultos</span>
                                    <span style="color: var(--accent);"><i class="fa-solid fa-circle-check"></i></span>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Bloqueo de Cuenta y VPN",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Tiempo de uso > Restricciones (abajo) > Cambios en la cuenta (Marcar 'No permitir')</span><br><br>" +
                          "Cerraremos cualquier puerta trasera técnica de red en el terminal Apple:<br><br>" +
                          "1. Regrese a la pantalla de <strong>Restricciones de contenido y privacidad</strong>.<br>" +
                          "2. Desplácese hacia abajo del todo hasta el subapartado de <em>Permitir cambios</em>.<br>" +
                          "3. Localice <strong>Cambios en la cuenta</strong> y configure esta opción en <strong>No permitir</strong>.<br>" +
                          "4. De esta manera, el menor no podrá alterar su ID de Apple de iCloud para burlar la red, ni tampoco podrá instalar perfiles de red externos VPN desde internet para saltarse el cortafuegos.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Evita que Carlos instale perfiles de red VPN desde internet para sortear el cortafuegos escolar o que cambie su ID de Apple por la de un amigo mayor.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #000000;">
                            <div class="mobile-title" style="font-size: 13px;">Permitir Cambios</div>
                            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                                <div class="mobile-app-row highlight" style="background-color: #1C1C1E; border-color: var(--accent);">
                                    <span>Cambios en la cuenta</span>
                                    <span style="color: var(--red); font-weight: bold;">No permitir</span>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        macos: {
            title: "macOS (Apple Mac)",
            steps: [
                {
                    title: "Crear Cuenta Estándar",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Menú Apple (esquina sup. izq.) > Ajustes del Sistema > Usuarios y grupos > Añadir cuenta</span><br><br>" +
                          "Aísle la sesión de adulto para evitar que el menor disponga de permisos de administración:<br><br>" +
                          "1. Haga clic en el **logotipo de la manzana** en la esquina superior izquierda y abra **Ajustes del Sistema**.<br>" +
                          "2. Desplácese en la columna de la izquierda hasta la sección **Usuarios y grupos**.<br>" +
                          "3. Pulse en el botón **Añadir cuenta** e introduzca su contraseña secreta de adulto administrador.<br>" +
                          "4. En el menú desplegable 'Tipo de cuenta', seleccione estrictamente **Estándar** (NUNCA Administrador). Defina el nombre del menor y guarde la cuenta.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Al encender el ordenador Mac, Carlos iniciará sesión con su propia cuenta limpia, evitando alterar la configuración global del sistema.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #1E1E1E;">
                            <div class="window-header" style="background-color: #2F2F2F;">
                                <div class="window-title"><i class="fa-brands fa-apple"></i> Ajustes de macOS</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 80px 1fr; background-color: #121212;">
                                <div class="window-sidebar" style="background-color: #1E1E1E; padding: 6px;">
                                    <div style="height: 10px; background-color: #333; border-radius: 3px; margin-bottom: 6px;"></div>
                                    <div style="height: 10px; background-color: #333; border-radius: 3px; margin-bottom: 6px;"></div>
                                    <div style="height: 10px; background-color: var(--accent); border-radius: 3px; margin-bottom: 6px;"></div>
                                </div>
                                <div class="window-main" style="padding: 10px; gap: 8px;">
                                    <strong>Usuarios del Mac</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 6px; background-color: #252525;">
                                        <span>Añadir cuenta infantil</span>
                                        <i class="fa-solid fa-plus-circle" style="color: var(--accent); font-size: 12px;"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Activar 'Tiempo de Uso'",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Ajustes del Sistema > Tiempo de uso > Seleccionar menor > Activar</span><br><br>" +
                          "Habilite la monitorización y las restricciones de uso nativas en el perfil del menor:<br><br>" +
                          "1. En los Ajustes del Sistema, haga clic en el apartado **Tiempo de uso** (icono de reloj de arena).<br>" +
                          "2. En el menú superior, asegúrese de seleccionar la sesión de su hijo/a.<br>" +
                          "3. Active el interruptor principal que dice **Tiempo de uso**.<br>" +
                          "4. Marque la casilla **Usar código de tiempo de uso** y defina un **PIN de 4 dígitos secreto** que solo usted conozca.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Al fijar este PIN secreto, Carlos no podrá desinstalar programas escolares, ni cambiar la hora interna del Mac para conseguir minutos adicionales de juego.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #1E1E1E;">
                            <div class="window-header" style="background-color: #2F2F2F;">
                                <div class="window-title"><i class="fa-solid fa-hourglass-half" style="color: #AF52DE;"></i> Tiempo de Uso</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr; background-color: #121212;">
                                <div class="window-main" style="padding: 14px; gap: 10px; justify-content: center; align-items: center;">
                                    <div class="window-card highlight" style="width: 80%; padding: 10px; background-color: #252525; text-align: center;">
                                        <strong>Definir PIN de Tiempo de Uso</strong>
                                        <div style="display: flex; gap: 6px; justify-content: center; margin-top: 8px;">
                                            <div style="width: 8px; height: 8px; border-radius: 50%; background-color: var(--accent);"></div>
                                            <div style="width: 8px; height: 8px; border-radius: 50%; background-color: var(--accent);"></div>
                                            <div style="width: 8px; height: 8px; border-radius: 50%; background-color: #555;"></div>
                                            <div style="width: 8px; height: 8px; border-radius: 50%; background-color: #555;"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Programar Horario Inactivo",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Ajustes del Sistema > Tiempo de uso > Tiempo de inactividad</span><br><br>" +
                          "Programe bloques horarios inactivos automáticos para proteger el descanso y la concentración escolar:<br><br>" +
                          "1. Dentro de los ajustes de Tiempo de uso del menor, acceda a **Tiempo de inactividad**.<br>" +
                          "2. Active el interruptor de programación diaria.<br>" +
                          "3. Establezca las horas de apagado automático (por ejemplo, bloqueo de **21:00 a 08:30** horas).<br>" +
                          "4. Durante este intervalo de inactividad nocturna, el Mac se bloqueará de forma segura impidiendo cualquier sesión recreativa.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> A las 21:00, la sesión de Carlos se cerrará automáticamente de forma ininterrumpida, permitiendo únicamente que el menor solicite prórrogas bajo su supervisión.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #1E1E1E;">
                            <div class="window-header" style="background-color: #2F2F2F;">
                                <div class="window-title"><i class="fa-solid fa-clock" style="color: #AF52DE;"></i> Tiempo de Inactividad</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr; background-color: #121212;">
                                <div class="window-main" style="padding: 14px; gap: 8px;">
                                    <strong>Bloqueo Nocturno Diario</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px; background-color: #252525;">
                                        <span>Apagado Activo (21:00)</span>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Filtro Web en Safari",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Ajustes del Sistema > Tiempo de uso > Restricciones > Contenido web > Limitar acceso a webs de adultos</span><br><br>" +
                          "Filtre las búsquedas de internet e impida el acceso a páginas inapropiadas en el navegador nativo:<br><br>" +
                          "1. En el menú lateral de restricciones de Tiempo de uso, pulse sobre **Restricciones de contenido**.<br>" +
                          "2. En el apartado **Contenido web**, marque la opción **Limitar el acceso a webs para adultos**.<br>" +
                          "3. Esto forzará el modo **SafeSearch (Búsqueda Segura)** de Google de forma irreversible.<br>" +
                          "4. Adicionalmente, macOS deshabilitará de forma automática e irreversible el modo de navegación privada en Safari.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Evita que Carlos acceda a portales con imágenes adultas o de violencia y bloquea el uso de perfiles de red VPN desde las opciones avanzadas de red.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #1E1E1E;">
                            <div class="window-header" style="background-color: #2F2F2F;">
                                <div class="window-title"><i class="fa-solid fa-safari" style="color: #0077B6;"></i> Contenido Web Safari</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr; background-color: #121212;">
                                <div class="window-main" style="padding: 14px; gap: 8px;">
                                    <strong>Filtro de Safari para Mac</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px; background-color: #252525;">
                                        <span>Limitar webs de adultos</span>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Cerrar Ajustes de Red",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Ajustes del Sistema > Tiempo de uso > Restricciones > Permitir cambios (desactivar red y cuentas)</span><br><br>" +
                          "Evite vacíos de red bloqueando la alteración de cuentas o instalación de proxies:<br><br>" +
                          "1. Diríjase a las opciones de **Permitir cambios** al final del panel de restricciones.<br>" +
                          "2. Cambie el ajuste de **Cambios en la cuenta** a **No permitir**.<br>" +
                          "3. Marque también la opción de **No permitir cambios en la red o perfiles VPN**.<br>" +
                          "4. Esto cerrará toda posibilidad del menor de instalar software proxy o perfiles de red externos para saltarse el filtro escolar.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Carlos no podrá desvincular el ID de Apple del tutor ni registrar perfiles VPN de terceros descargados desde internet para eludir las restricciones del hogar.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #1E1E1E;">
                            <div class="window-header" style="background-color: #2F2F2F;">
                                <div class="window-title"><i class="fa-solid fa-network-wired" style="color: #AF52DE;"></i> Permisos del Mac</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div class="window-body" style="grid-template-columns: 1fr; background-color: #121212;">
                                <div class="window-main" style="padding: 14px; gap: 8px;">
                                    <strong>Restricciones de Cambios</strong>
                                    <div class="window-card highlight" style="display: flex; justify-content: space-between; align-items: center; padding: 8px; background-color: #252525;">
                                        <span>Cambios en la Cuenta</span>
                                        <span style="color: var(--red); font-weight: bold;">Bloqueado</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        chromebook: {
            title: "Chromebook (Chrome OS)",
            steps: [
                {
                    title: "Iniciar Sesión con Cuenta Infantil Supervisada",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Pantalla de inicio de Chrome OS > Añadir persona > Correo Google supervisado del menor</span><br><br>" +
                          "Prepararemos el Chromebook para que funcione bajo la cuenta supervisada del menor:<br><br>" +
                          "1. Encienda el Chromebook y, en la pantalla de inicio de sesión, haga clic en <strong>Añadir persona</strong>.<br>" +
                          "2. Introduzca el correo electrónico de Google <strong>supervisado</strong> de su hijo/a (el vinculado a su cuenta de adulto en Family Link).<br>" +
                          "3. Introduzca la contraseña y pulse <strong>Siguiente</strong>. Chrome OS detectará automáticamente la supervisión y mostrará el aviso: <em>'Esta cuenta está siendo supervisada por tus padres'</em>.<br>" +
                          "4. A partir de ahora, todas las actividades del menor en este Chromebook serán visibles y gestionables desde su app de Family Link.<br><br>" +
                          "<details class='sim-details-box' style='margin-top: 15px; border: 1px solid var(--accent); border-radius: 6px; padding: 10px; background: rgba(74, 144, 226, 0.05);'>" +
                          "  <summary style='cursor: pointer; font-weight: 600; color: var(--accent); display: flex; align-items: center; gap: 8px; font-size: 0.9em; outline: none;'>" +
                          "    <i class='fa-solid fa-circle-question'></i> ¿Cómo crear una cuenta Google supervisada para el menor?" +
                          "  </summary>" +
                          "  <div style='margin-top: 10px; font-size: 0.85em; line-height: 1.4; color: var(--text-main);'>" +
                          "    <strong>• Cuenta nueva:</strong> Abra la app Family Link en su móvil y pulse <em>Añadir hijo/a</em>. El asistente crea un correo Gmail nuevo para el menor vinculado a su cuenta de adulto.<br><br>" +
                          "    <strong>• Cuenta existente (menor de 13 años):</strong> En Family Link, pulse <em>Añadir hijo/a existente</em> e introduzca el correo del menor. Google solicitará confirmación al adulto para activar la supervisión." +
                          "  </div>" +
                          "</details><br>" +
                          "💡 <strong>Ejemplo real:</strong> Carlos ve siempre el mensaje 'Tu actividad es supervisada' en la barra del Chromebook, lo que le recuerda que el uso es responsable y transparente.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #333;">
                            <div class="window-header" style="background: linear-gradient(135deg, #4285F4, #34A853); color: #FFFFFF;">
                                <div class="window-title"><i class="fa-brands fa-chrome" style="color: #FFFFFF;"></i> Chromebook · Cuenta supervisada</div>
                                <div class="window-controls"><div class="dot" style="background-color: rgba(255,255,255,0.4)"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #F1F3F4; grid-template-columns: 1fr; align-items: center; justify-items: center;">
                                <div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; text-align: center;">
                                    <i class="fa-brands fa-google" style="font-size: 22px; color: #4285F4;"></i>
                                    <strong style="font-size: 10px; color: #333;">carlos@gmail.com</strong>
                                    <div class="window-card highlight" style="background-color: #E8F5E9; border-color: #34A853; padding: 8px; width: 100%;">
                                        <p style="font-size: 8px; color: #2E7D32;"><i class="fa-solid fa-eye"></i> Cuenta supervisada activa</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Filtrar Contenido Web en Chrome",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> App Family Link (Tutor) > Carlos > Configuración > Chrome > Intentar bloquear sitios explícitos</span><br><br>" +
                          "Activaremos el filtrado de páginas inadecuadas en el navegador Chrome del Chromebook:<br><br>" +
                          "1. Abra la aplicación <strong>Family Link</strong> en su teléfono móvil de adulto.<br>" +
                          "2. Seleccione el perfil de su hijo/a y acceda a <strong>Configuración</strong> (icono de engranaje).<br>" +
                          "3. Dentro de la sección <strong>Chrome</strong>, localice la opción de <strong>Permisos web</strong>.<br>" +
                          "4. Seleccione <strong>Intentar bloquear sitios explícitos</strong>. Para máxima protección, active <strong>Solo sitios aprobados</strong>: el menor solo podrá visitar webs que usted haya incluido en la lista blanca.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos intenta acceder a una web de juegos de azar o contenido adulto, Chrome mostrará: 'Este sitio está bloqueado por los controles parentales'. Si la web es legítima, el menor puede solicitar su aprobación desde esa misma pantalla.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #333;">
                            <div class="window-header" style="background-color: #F1F3F4; color: #333; border-bottom: 1px solid #DADCE0;">
                                <div class="window-title"><i class="fa-brands fa-chrome" style="color: #4285F4;"></i> Permisos web · Family Link</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #FFFFFF; grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 12px; gap: 8px;">
                                    <strong style="font-size: 10px; color: #333;">Filtro de Contenido Chrome</strong>
                                    <div class="window-card" style="background: #F8F9FA; border-color: #DADCE0; padding: 8px; display: flex; justify-content: space-between;">
                                        <span style="color: #999; font-size: 9px;">Sin restricciones</span>
                                        <span style="color: #ccc;">⭕</span>
                                    </div>
                                    <div class="window-card highlight" style="background: #E8F5E9; border-color: #34A853; padding: 8px; display: flex; justify-content: space-between; align-items: center;">
                                        <span style="color: #333; font-size: 9px;"><strong>Bloquear sitios explícitos</strong></span>
                                        <span style="color: #34A853;"><i class="fa-solid fa-circle-check"></i></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Aprobar y Bloquear Aplicaciones",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> App Family Link (Tutor) > Carlos > Apps > Aprobadas / Bloqueadas</span><br><br>" +
                          "Gestionaremos qué aplicaciones puede instalar o ejecutar el menor en el Chromebook:<br><br>" +
                          "1. En la app de Family Link, acceda al perfil del menor y pulse en <strong>Más información</strong> bajo la sección de apps instaladas.<br>" +
                          "2. Verá la lista de aplicaciones en el Chromebook. Pulse sobre cualquier app y seleccione <strong>Bloquear</strong> para impedirle el acceso.<br>" +
                          "3. Active la opción <strong>Aprobar todas las descargas</strong> para recibir una notificación en su móvil cada vez que el menor intente instalar una nueva app.<br>" +
                          "4. Esta restricción aplica tanto a apps de la Chrome Web Store como a las apps Android si el Chromebook las soporta.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Si Carlos intenta instalar un juego online o una extensión del navegador, el Chromebook le muestra 'Solicitar aprobación' y le envía la petición a su móvil en tiempo real para denegarla o aceptarla.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #333;">
                            <div class="window-header" style="background-color: #F1F3F4; color: #333; border-bottom: 1px solid #DADCE0;">
                                <div class="window-title"><i class="fa-brands fa-chrome" style="color: #4285F4;"></i> Control de Apps</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #FFFFFF; grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 10px; gap: 6px;">
                                    <div class="window-card" style="background: #E8F5E9; border-color: #34A853; padding: 6px; display: flex; justify-content: space-between; align-items: center;">
                                        <span style="font-size: 9px; color: #333;"><i class="fa-brands fa-google" style="color: #4285F4;"></i> Google Classroom</span>
                                        <span style="color: #34A853; font-size: 8px; font-weight: bold;">Aprobada</span>
                                    </div>
                                    <div class="window-card highlight" style="background: #FDE8E8; border-color: var(--red); padding: 6px; display: flex; justify-content: space-between; align-items: center;">
                                        <span style="font-size: 9px; color: #333;"><i class="fa-solid fa-gamepad"></i> Juego Online</span>
                                        <span style="color: var(--red); font-size: 8px; font-weight: bold;"><i class="fa-solid fa-ban"></i> Bloqueada</span>
                                    </div>
                                    <div class="window-card" style="background: #FFF8E1; border-color: #FFC107; padding: 6px; display: flex; justify-content: space-between; align-items: center;">
                                        <span style="font-size: 9px; color: #333;"><i class="fa-solid fa-puzzle-piece"></i> Nueva extensión</span>
                                        <span style="color: #F57C00; font-size: 8px; font-weight: bold;"><i class="fa-solid fa-clock"></i> Pendiente</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Fijar Horario de Uso Diario",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> App Family Link (Tutor) > Carlos > Límites de dispositivos > Tiempo de pantalla + Hora de acostarse</span><br><br>" +
                          "Programaremos el tiempo máximo de uso y el bloqueo nocturno del Chromebook:<br><br>" +
                          "1. En Family Link, acceda a <strong>Límites de dispositivos</strong> en el perfil del menor.<br>" +
                          "2. En <strong>Tiempo de pantalla</strong>, fije el máximo diario por día de la semana (ej. 1h30 en días de colegio, 2h30 en fin de semana).<br>" +
                          "3. En <strong>Hora de acostarse</strong>, programe el bloqueo nocturno (ej. de 21:00 a 08:00 horas).<br>" +
                          "4. A las 21:00 el Chromebook bloqueará la sesión de Carlos con una pantalla de descanso. Solo podrá desbloquearse con la contraseña del tutor o solicitando una prórroga desde esa misma pantalla de bloqueo.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Los martes y jueves (extraescolares), Carlos dispone de 1 hora de Chromebook. Los viernes tiene 2 horas. El horario se bloquea solo sin que el adulto tenga que estar presente en el momento exacto.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #333;">
                            <div class="window-header" style="background-color: #F1F3F4; color: #333; border-bottom: 1px solid #DADCE0;">
                                <div class="window-title"><i class="fa-solid fa-clock" style="color: #4285F4;"></i> Límites de Uso</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #FFFFFF; grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 12px; gap: 8px;">
                                    <div class="window-card highlight" style="background: #E8F5E9; border-color: #34A853; padding: 8px; display: flex; justify-content: space-between; align-items: center;">
                                        <div>
                                            <strong style="font-size: 10px; color: #333;">Tiempo diario</strong>
                                            <p style="font-size: 7px; color: #666;">Lun-Jue: 1h30 · Vie-Dom: 2h30</p>
                                        </div>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                    <div class="window-card" style="background: #F8F9FA; border-color: #DADCE0; padding: 8px; display: flex; justify-content: space-between; align-items: center;">
                                        <div>
                                            <strong style="font-size: 10px; color: #333;">Bloqueo nocturno</strong>
                                            <p style="font-size: 7px; color: #666;">21:00 → 08:00</p>
                                        </div>
                                        <div class="sim-switch active"><div class="sim-switch-knob"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Revisar Actividad de Navegación",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> App Family Link (Tutor) > Carlos > Actividad > Ver historial de Chrome</span><br><br>" +
                          "Revisaremos periódicamente el historial de navegación como herramienta educativa y de confianza:<br><br>" +
                          "1. En la app Family Link, acceda al perfil del menor y pulse sobre <strong>Actividad</strong>.<br>" +
                          "2. Verá un resumen del tiempo de uso por aplicación (Chrome, YouTube, Classroom...) durante los últimos 7 días.<br>" +
                          "3. Pulse en <strong>Ver más</strong> bajo la sección de Chrome para acceder al historial de páginas visitadas con fecha y hora exacta.<br>" +
                          "4. Use esta información no como vigilancia sino como <strong>herramienta de diálogo educativo</strong>: converse con su hijo/a sobre los sitios visitados de forma natural y sin ánimo de sanción.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Al revisar la actividad del lunes, comprueba que Carlos pasó 45 minutos en Google Classroom (deberes) y 30 minutos en YouTube. Este dato permite una conversación positiva: '¿Qué vídeos tan interesantes viste hoy?'",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #333;">
                            <div class="window-header" style="background-color: #F1F3F4; color: #333; border-bottom: 1px solid #DADCE0;">
                                <div class="window-title"><i class="fa-solid fa-chart-bar" style="color: #4285F4;"></i> Actividad semanal</div>
                                <div class="window-controls"><div class="dot dot-red"></div></div>
                            </div>
                            <div class="window-body" style="background-color: #FFFFFF; grid-template-columns: 1fr;">
                                <div class="window-main" style="padding: 10px; gap: 6px;">
                                    <div class="window-card" style="background: #F8F9FA; border-color: #DADCE0; padding: 6px; display: flex; justify-content: space-between;">
                                        <span style="font-size: 9px;"><i class="fa-brands fa-chrome" style="color: #4285F4;"></i> Chrome</span>
                                        <span style="font-size: 9px; color: #34A853; font-weight: bold;">45 min</span>
                                    </div>
                                    <div class="window-card" style="background: #F8F9FA; border-color: #DADCE0; padding: 6px; display: flex; justify-content: space-between;">
                                        <span style="font-size: 9px;"><i class="fa-brands fa-youtube" style="color: #FF0000;"></i> YouTube</span>
                                        <span style="font-size: 9px; color: #F57C00; font-weight: bold;">30 min</span>
                                    </div>
                                    <div class="window-card highlight" style="background: #E8F5E9; border-color: #34A853; padding: 6px; display: flex; justify-content: space-between;">
                                        <span style="font-size: 9px;"><i class="fa-solid fa-book" style="color: #4285F4;"></i> Google Classroom</span>
                                        <span style="font-size: 9px; color: #34A853; font-weight: bold;">45 min</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                }
            ]
        },
        tips: {
            title: "Salud y Educación Digital",
            steps: [
                {
                    title: "Firma del Pacto Digital",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Reunión familiar > Consensuar y negociar normas > Imprimir pacto y colgarlo</span><br><br>" +
                          "Consensúe democráticamente las reglas en una dinámica familiar divertida:<br><br>" +
                          "1. Reúna a la familia en el salón con un ambiente tranquilo y de diálogo abierto.<br>" +
                          "2. Explique a su hijo/a que la tecnología requiere normas para convivir de forma sana y equilibrada, igual que las tareas del hogar.<br>" +
                          "3. Utilice la sección <strong>Pacto Digital</strong> de este portal para personalizar vuestros nombres y seleccionar de mutuo acuerdo las cláusulas (ej. <em>'Sin móviles en la mesa'</em>).<br>" +
                          "4. Firmen digitalmente la pantalla en los cuadros canvas y <strong>hagan clic en Imprimir</strong> para colgar el certificado en el salón de casa como un compromiso conjunto.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Se pacta la norma 'Móviles fuera de la mesa en las comidas'. Si el padre o la madre lo incumplen, pagan una penalización lúdica divertida acordada en común.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #F8FAFC; color: #1E293B;">
                            <div class="mobile-title" style="color: var(--primary);">Pacto Familiar</div>
                            <div style="border: 2px dashed var(--primary); padding: 12px; border-radius: 8px; text-align: center; font-size: 9px; display: flex; flex-direction: column; gap: 6px;">
                                <i class="fa-solid fa-file-contract" style="font-size: 20px; color: var(--primary);"></i>
                                <strong>Compromiso Digital</strong>
                                <p>1. Estudiar sin notificaciones</p>
                                <p>2. Sin móviles en las comidas</p>
                                <span style="font-weight: bold; font-size: 8px; color: #64748B;">Firmado por Padres e Hijos</span>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Pantallas en Zonas Comunes",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Salón familiar > Mesa de estudio común > Cero pantallas en el dormitorio infantil</span><br><br>" +
                          "Inculque el uso compartido y natural de las pantallas para evitar el aislamiento:<br><br>" +
                          "1. Ubique el ordenador de estudio familiar, videoconsola o mesa de juego en una **zona común y de tránsito familiar** (como el salón o despacho).<br>" +
                          "2. **Evite estrictamente** que el menor realice actividades recreativas o académicas online en su dormitorio a puerta cerrada.<br>" +
                          "3. Estar en la zona común permite que usted pueda resolver dudas escolares al instante y supervisar de forma natural lo que ven sin invadir su intimidad.<br>" +
                          "4. Además, esto facilita la comunicación directa y previene la fatiga postural prolongada al no estar en posiciones inadecuadas de cama.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Estudiar o jugar en el salón facilita que el adulto pueda resolver dudas y acompañar al menor de forma natural, evitando el aislamiento a puerta cerrada.",
                    mockupType: "laptop",
                    render: () => `
                        <div class="window-content" style="background-color: #FFFFFF; color: #1E293B;">
                            <div class="window-header" style="background-color: #E2E8F0; color: #1E293B;">
                                <div class="window-title">Zonas Comunes</div>
                                <div class="window-controls"><div class="dot"></div></div>
                            </div>
                            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 14px; text-align: center;">
                                <i class="fa-solid fa-house-laptop" style="font-size: 32px; color: var(--primary);"></i>
                                <strong>Uso responsable en el Salón</strong>
                                <p style="font-size: 9px; color: #64748B;">Fomenta un ambiente colaborativo y de supervisión natural, facilitando el diálogo.</p>
                            </div>
                        </div>
                    `
                },
                {
                    title: "Higiene y Regla 20-20-20",
                    desc: "<span class='sim-path'><i class='fa-solid fa-folder-tree'></i> <strong>Ruta:</strong> Mantener distancia de 50 cm > Buena iluminación > Descansos visuales cada 20 minutos</span><br><br>" +
                          "Proteja el correcto desarrollo visual y físico del menor ante las pantallas:<br><br>" +
                          "1. Asegure que la pantalla de estudio esté siempre a una **distancia mínima de 45 a 50 centímetros** de los ojos del menor.<br>" +
                          "2. Enseñe a su hijo/a la **Regla del 20-20-20**: cada 20 minutos de uso de pantalla, debe apartar la mirada y mirar un objeto lejano (a unos 6 metros de distancia) durante 20 segundos para relajar el enfoque visual.<br>" +
                          "3. Ajuste la postura del menor: espalda recta apoyada en el respaldo de la silla, pies planos en el suelo y hombros relajados.<br>" +
                          "4. Evite por completo el uso de móviles u ordenadores en la oscuridad; mantenga siempre una buena iluminación ambiental, priorizando la luz natural indirecta.<br><br>" +
                          "💡 <strong>Ejemplo real:</strong> Carlos sabe que cada 20 minutos de uso de pantalla debe levantar la mirada y mirar un objeto lejano por la ventana durante 20 segundos para relajar el enfoque visual.",
                    mockupType: "phone",
                    render: () => `
                        <div class="mobile-content" style="background-color: #F8FAFC; color: #1E293B; align-items: center; justify-content: center; gap: 14px;">
                            <i class="fa-solid fa-eye-slash" style="font-size: 28px; color: var(--primary);"></i>
                            <div style="text-align: center; display: flex; flex-direction: column; gap: 6px;">
                                <strong>Regla del 20 - 20 - 20</strong>
                                <p style="font-size: 9px; color: #64748B;">Mire a 6 metros por 20 segundos tras 20 minutos de pantalla.</p>
                            </div>
                        </div>
                    `
                }
            ]
        }
    },

    // ==========================================================================
    // 2. ESTADOS DE LA APLICACIÓN
    // ==========================================================================
    currentGuide: null,
    currentStepIndex: 0,
    wizardAnswers: {
        devices: [],
        age: "primary5",
        concerns: []
    },

    // ==========================================================================
    // 3. CLAUSULAS DEL PACTO DIGITAL
    // ==========================================================================
    pactClauses: [
        { id: "meals", text: "Apagar y guardar las pantallas durante los almuerzos y cenas en familia.", active: true },
        { id: "bedroom", text: "El ordenador y la tableta se utilizarán siempre en el salón o zonas compartidas.", active: true },
        { id: "bedtime", text: "Entregar los móviles una hora antes de ir a dormir, cargándolos fuera de la habitación.", active: true },
        { id: "study", text: "Hacer los deberes escolares con el teléfono en modo silencio y sin notificaciones activas.", active: true },
        { id: "privacy", text: "No compartir jamás contraseñas, fotos privadas, ni nombres reales en Internet con desconocidos.", active: true },
        { id: "download", text: "Pedir permiso antes de descargar juegos, aplicaciones o registrarnos en nuevas webs.", active: true },
        { id: "communication", text: "Dialogar abiertamente en casa si vemos cualquier cosa molesta o sospechosa en la red.", active: true }
    ],

    // ==========================================================================
    // 4. INICIALIZACIÓN DE LA APLICACIÓN
    // ==========================================================================
    getSchoolYear() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth(); // 0 = Enero, 8 = Septiembre
        if (month >= 8) {
            return `${year}-${year + 1}`;
        } else {
            return `${year - 1}-${year}`;
        }
    },

    init() {
        this.setupTabNavigation();
        this.setupGuidesDashboard();
        this.setupSimulatorControls();
        this.setupPactWorkspace();
        this.setupThemeToggle();
        this.setupOSHelper();
        this.setupLogoClick();

        // Inyectar el curso escolar en curso de forma dinámica
        const certSchoolEl = document.querySelector(".cert-school");
        if (certSchoolEl) {
            certSchoolEl.textContent = `Coop. de Enseñanza Juan Ramón Jiménez · Curso ${this.getSchoolYear()}`;
        }
    },

    // A2. Ayudante de Sistema Operativo Accordion
    setupOSHelper() {
        const btn = document.getElementById("os-helper-btn");
        const content = document.getElementById("os-helper-content");
        if (btn && content) {
            btn.addEventListener("click", () => {
                content.classList.toggle("hidden");
                const icon = btn.querySelector(".toggle-icon");
                if (icon) {
                    if (content.classList.contains("hidden")) {
                        icon.style.transform = "rotate(0deg)";
                    } else {
                        icon.style.transform = "rotate(180deg)";
                    }
                }
            });
        }
    },

    // A3. Click en Logo / Nombre de Portal para Volver al Inicio
    setupLogoClick() {
        const logoArea = document.getElementById("header-logo-area");
        if (logoArea) {
            logoArea.addEventListener("click", () => {
                this.goHome();
            });
        }
    },

    // Utilidad para cambiar programáticamente de pestaña
    switchTab(tabKey) {
        const navBtns = document.querySelectorAll(".nav-btn");
        const tabPanes = document.querySelectorAll(".tab-pane");

        navBtns.forEach(btn => {
            if (btn.getAttribute("data-tab") === tabKey) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        tabPanes.forEach(pane => {
            if (pane.id === `tab-${tabKey}`) {
                pane.classList.add("active");
            } else {
                pane.classList.remove("active");
            }
        });

        if (tabKey === "pact") {
            this.initCanvas("parent");
            this.initCanvas("child");
        }
    },

    // Volver al Inicio (Pestaña Guías y cerrar simulador)
    goHome() {
        this.switchTab("guides");
        const simulatorView = document.getElementById("simulator-view");
        const guidesGrid = document.getElementById("guides-selection-grid");
        if (simulatorView && guidesGrid) {
            simulatorView.classList.add("hidden");
            guidesGrid.classList.remove("hidden");
        }
    },

    // A. Controlador de pestañas SPA
    setupTabNavigation() {
        const navBtns = document.querySelectorAll(".nav-btn");
        const tabPanes = document.querySelectorAll(".tab-pane");

        navBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const targetTab = btn.getAttribute("data-tab");

                navBtns.forEach(b => b.classList.remove("active"));
                tabPanes.forEach(pane => pane.classList.remove("active"));

                btn.classList.add("active");
                const activePane = document.getElementById(`tab-${targetTab}`);
                activePane.classList.add("active");

                // Inicializar lienzos si se entra a la pestaña del pacto
                if (targetTab === "pact") {
                    this.initCanvas("parent");
                    this.initCanvas("child");
                }
            });
        });
    },

    // B. Controlador de Modo Oscuro / Claro
    setupThemeToggle() {
        const toggleBtn = document.getElementById("theme-toggle");
        const savedTheme = localStorage.getItem("theme") || "dark";
        
        document.documentElement.setAttribute("data-theme", savedTheme);

        toggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
        });
    },

    // C. Dashboard de Guías y apertura de simulador
    setupGuidesDashboard() {
        const cards = document.querySelectorAll(".guide-card");
        cards.forEach(card => {
            card.addEventListener("click", () => {
                const guideKey = card.getAttribute("data-guide");
                this.startSimulator(guideKey);
            });
        });
    },

    // D. Controladores del simulador
    setupSimulatorControls() {
        const closeBtn = document.getElementById("simulator-close-btn");
        const prevBtn = document.getElementById("sim-prev-btn");
        const nextBtn = document.getElementById("sim-next-btn");

        closeBtn.addEventListener("click", () => {
            document.getElementById("simulator-view").classList.add("hidden");
            document.getElementById("guides-selection-grid").classList.remove("hidden");
        });

        prevBtn.addEventListener("click", () => {
            if (this.currentStepIndex > 0) {
                this.currentStepIndex--;
                this.renderSimulatorStep();
            }
        });

        nextBtn.addEventListener("click", () => {
            const guide = this.guidesData[this.currentGuide];
            if (this.currentStepIndex < guide.steps.length - 1) {
                this.currentStepIndex++;
                this.renderSimulatorStep();
            }
        });
    },

    // ==========================================================================
    // 5. RENDERING DEL SIMULADOR VISUAL DE PASOS
    // ==========================================================================
    startSimulator(guideKey) {
        this.currentGuide = guideKey;
        this.currentStepIndex = 0;

        document.getElementById("guides-selection-grid").classList.add("hidden");
        document.getElementById("simulator-view").classList.remove("hidden");

        const guide = this.guidesData[guideKey];
        document.getElementById("sim-guide-tag").textContent = guide.title;

        this.renderSimulatorStep();
    },

    renderSimulatorStep() {
        const guide = this.guidesData[this.currentGuide];
        const step = guide.steps[this.currentStepIndex];

        // 1. Actualizar textos
        document.getElementById("sim-step-title").textContent = `Paso ${this.currentStepIndex + 1}: ${step.title}`;
        document.getElementById("sim-step-desc").innerHTML = step.desc;

        // 2. Controlar estado de botones
        const prevBtn = document.getElementById("sim-prev-btn");
        const nextBtn = document.getElementById("sim-next-btn");

        prevBtn.disabled = this.currentStepIndex === 0;
        
        if (this.currentStepIndex === guide.steps.length - 1) {
            nextBtn.innerHTML = `Finalizar <i class="fa-solid fa-circle-check"></i>`;
            nextBtn.onclick = () => {
                document.getElementById("simulator-view").classList.add("hidden");
                document.getElementById("guides-selection-grid").classList.remove("hidden");
            };
        } else {
            nextBtn.innerHTML = `Siguiente <i class="fa-solid fa-chevron-right"></i>`;
            nextBtn.onclick = null; // Restaurar evento click ordinario
        }

        // 3. Barra de progreso
        const progressPercentage = ((this.currentStepIndex + 1) / guide.steps.length) * 100;
        document.getElementById("sim-progress-fill").style.width = `${progressPercentage}%`;

        // 4. Inyectar Mockup del Dispositivo
        const displayContainer = document.getElementById("sim-device-container");
        displayContainer.innerHTML = ""; // Vaciar anterior

        if (step.mockupType === "laptop") {
            const laptop = document.createElement("div");
            laptop.className = "laptop-frame";
            laptop.innerHTML = `
                <div class="laptop-screen">
                    <div class="laptop-notch"></div>
                    ${step.render()}
                </div>
                <div class="laptop-base"></div>
            `;
            displayContainer.appendChild(laptop);
        } else {
            const phone = document.createElement("div");
            phone.className = "phone-frame";
            phone.innerHTML = `
                <div class="phone-island"></div>
                ${step.render()}
            `;
            displayContainer.appendChild(phone);
        }
    },

    // ==========================================================================
    // 6. ASISTENTE / CUESTIONARIO (WIZARD)
    // ==========================================================================
    wizardNext(currentStep) {
        // Validación básica
        if (currentStep === 1) {
            const checkedDevices = document.querySelectorAll("input[name='wiz-device']:checked");
            if (checkedDevices.length === 0) {
                alert("Por favor, seleccione al menos un dispositivo para continuar.");
                return;
            }
            this.wizardAnswers.devices = Array.from(checkedDevices).map(input => input.value);
        }

        if (currentStep === 2) {
            const checkedAge = document.querySelector("input[name='wiz-age']:checked");
            this.wizardAnswers.age = checkedAge.value;
        }

        // Cambiar vista del paso
        document.getElementById(`wizard-step-${currentStep}`).classList.remove("active");
        document.getElementById(`wizard-step-${currentStep + 1}`).classList.add("active");
        
        // Actualizar barra de progreso del indicador del wizard
        const dots = document.querySelectorAll(".wizard-steps-indicator .indicator-dot");
        dots[currentStep].classList.add("active");
    },

    wizardPrev(currentStep) {
        document.getElementById(`wizard-step-${currentStep}`).classList.remove("active");
        document.getElementById(`wizard-step-${currentStep - 1}`).classList.add("active");
        
        const dots = document.querySelectorAll(".wizard-steps-indicator .indicator-dot");
        dots[currentStep - 1].classList.remove("active");
    },

    wizardGenerate() {
        const checkedConcerns = document.querySelectorAll("input[name='wiz-concern']:checked");
        if (checkedConcerns.length === 0) {
            alert("Por favor, seleccione al menos una preocupación para personalizar el plan.");
            return;
        }
        this.wizardAnswers.concerns = Array.from(checkedConcerns).map(input => input.value);

        // Generar las tareas recomendadas basadas en respuestas
        this.compileChecklist();

        // Alternar vistas
        document.getElementById("wizard-flow-box").classList.add("hidden");
        document.getElementById("action-plan-view").classList.remove("hidden");
    },

    compileChecklist() {
        const checklistGrid = document.getElementById("action-checklist-grid");
        checklistGrid.innerHTML = ""; // Vaciar

        const tasks = [];

        // Generar tareas según dispositivos seleccionados y preocupaciones
        if (this.wizardAnswers.devices.includes("windows")) {
            tasks.push({
                title: "Crear Cuenta de Usuario Infantil en Windows",
                desc: "Ruta: Configuración > Cuentas > Familia. Evita que su hijo/a comparta la sesión de administrador familiar. Cree una sesión local para menores en Windows."
            });
            if (this.wizardAnswers.concerns.includes("time")) {
                tasks.push({
                    title: "Establecer Horarios en Microsoft Family Safety",
                    desc: "Ruta: family.microsoft.com > Tiempo de pantalla. Habilite los límites de uso por dispositivo. Windows se apagará de forma segura en las horas de descanso nocturno."
                });
            }
            if (this.wizardAnswers.concerns.includes("content")) {
                tasks.push({
                    title: "Activar Filtrado de Páginas Web en Edge",
                    desc: "Ruta: family.microsoft.com > Filtros de contenido. Use el motor integrado de Microsoft para bloquear automáticamente más de un millón de webs explícitas y habilitar SafeSearch."
                });
            }
        }

        if (this.wizardAnswers.devices.includes("android")) {
            tasks.push({
                title: "Dejar Cuenta Infantil Única en Ajustes",
                desc: "Ruta: Ajustes > Cuentas > Eliminar cuentas de adultos. La cuenta infantil supervisada debe ser la ÚNICA activa para impedir que eludan los límites."
            });
            if (this.wizardAnswers.concerns.includes("time")) {
                tasks.push({
                    title: "Fijar Límite Diario de Uso de Pantalla en Family Link",
                    desc: "Ruta: App Family Link > Carlos > Límites de dispositivos. Configure un temporizador (ej. 1 hora diaria) para fomentar el juego tradicional, el deporte y el estudio."
                });
            }
            if (this.wizardAnswers.concerns.includes("gaming")) {
                tasks.push({
                    title: "Bloquear Descargas e Compras en Google Play",
                    desc: "Ruta: Family Link > Restricciones en Google Play. Configure el móvil para que requiera siempre su aprobación obligatoria antes de descargar cualquier aplicación."
                });
            }
        }

        if (this.wizardAnswers.devices.includes("ios")) {
            tasks.push({
                title: "Activar 'Tiempo de Uso' (Screen Time) en iOS y definir PIN",
                desc: "Ruta: Ajustes > Tiempo de uso > Usar código para tiempo de uso. Entre en Ajustes en el iPhone/iPad de su hijo/a, defina un PIN de seguridad secreto de 4 dígitos."
            });
            if (this.wizardAnswers.concerns.includes("content")) {
                tasks.push({
                    title: "Limitar Sitios Web de Adultos en Safari",
                    desc: "Ruta: Tiempo de uso > Restricciones > Contenido web. Habilite la restricción automática en el submenú de contenidos para blindar el navegador nativo de Apple."
                });
            }
            if (this.wizardAnswers.concerns.includes("gaming")) {
                tasks.push({
                    title: "Desactivar Compras Integradas (In-App Purchases)",
                    desc: "Ruta: Tiempo de uso > Restricciones > Compras. Impide que Carlos compre packs de monedas dentro de juegos con tarjetas familiares."
                });
            }
        }

        if (this.wizardAnswers.devices.includes("macos")) {
            tasks.push({
                title: "Crear Cuenta Infantil Estándar en macOS",
                desc: "Ruta: Ajustes del Sistema > Usuarios y grupos. Evita que su hijo/a comparta la sesión de administrador familiar. Cree una sesión local para menores en Mac."
            });
            if (this.wizardAnswers.concerns.includes("time")) {
                tasks.push({
                    title: "Establecer Horarios en Tiempo de Uso de Mac",
                    desc: "Ruta: Ajustes del Sistema > Tiempo de uso > Tiempo de inactividad. Habilite los límites de uso por dispositivo. El Mac se bloqueará de forma segura en las horas de descanso nocturno."
                });
            }
            if (this.wizardAnswers.concerns.includes("content")) {
                tasks.push({
                    title: "Activar Filtrado de Páginas Web en Safari para Mac",
                    desc: "Ruta: Ajustes del Sistema > Tiempo de uso > Restricciones > Contenido web. Use el motor integrado de Apple en macOS para bloquear webs explícitas y deshabilitar navegación privada."
                });
            }
        }

        if (this.wizardAnswers.devices.includes("chromebook")) {
            tasks.push({
                title: "Iniciar sesión con cuenta infantil supervisada en el Chromebook",
                desc: "Ruta: Pantalla de inicio de Chrome OS > Añadir persona > Correo Google supervisado. La cuenta supervisada de Family Link activa automáticamente el control parental en Chrome OS."
            });
            if (this.wizardAnswers.concerns.includes("content")) {
                tasks.push({
                    title: "Activar Filtro de Contenido Web en Chrome OS",
                    desc: "Ruta: Family Link (Tutor) > Carlos > Configuración > Chrome > Intentar bloquear sitios explícitos. Bloquea páginas adultas y activa SafeSearch de forma obligatoria en el Chromebook."
                });
            }
            if (this.wizardAnswers.concerns.includes("time")) {
                tasks.push({
                    title: "Establecer Límite de Tiempo Diario en el Chromebook",
                    desc: "Ruta: Family Link > Carlos > Límites de dispositivos > Tiempo de pantalla + Hora de acostarse. Configure un máximo diario y un bloqueo nocturno automático desde la app del tutor."
                });
            }
            if (this.wizardAnswers.concerns.includes("gaming")) {
                tasks.push({
                    title: "Requerir Aprobación para Nuevas Apps y Extensiones",
                    desc: "Ruta: Family Link > Carlos > Apps > Aprobar todas las descargas. Cada nueva app o extensión de Chrome requerirá su aprobación en el móvil antes de instalarse en el Chromebook."
                });
            }
        }

        // Tarea universal obligatoria
        tasks.push({
            title: "Pactar el Contrato Familiar de Pantallas",
            desc: "Ruta: Reunión en el salón familiar. Use el generador digital en la sección 'Pacto Digital' para acordar las normas de uso saludable en el salón."
        });

        // Crear elementos del DOM para la checklist
        tasks.forEach((task, index) => {
            const card = document.createElement("div");
            card.className = "checklist-card";
            card.setAttribute("data-task-index", index);
            card.innerHTML = `
                <div class="check-input"></div>
                <div class="checklist-card-content">
                    <h4>${task.title}</h4>
                    <p>${task.desc}</p>
                </div>
            `;

            card.addEventListener("click", () => {
                card.classList.toggle("checked");
                this.updateChecklistProgress();
            });

            checklistGrid.appendChild(card);
        });

        this.updateChecklistProgress();

        // Configurar botón de reiniciar asistente
        document.getElementById("action-plan-restart-btn").onclick = () => {
            document.getElementById("action-plan-view").classList.add("hidden");
            document.getElementById("wizard-flow-box").classList.remove("hidden");
            
            // Reiniciar inputs
            document.querySelectorAll("input[name='wiz-device']").forEach(input => input.checked = false);
            document.querySelectorAll("input[name='wiz-concern']").forEach(input => input.checked = input.value !== "gaming");
            document.querySelector("input[value='primary5']").checked = true;

            const dots = document.querySelectorAll(".wizard-steps-indicator .indicator-dot");
            dots.forEach((dot, idx) => {
                if (idx > 0) dot.classList.remove("active");
            });

            document.getElementById("wizard-step-1").classList.add("active");
            document.getElementById("wizard-step-2").classList.remove("active");
            document.getElementById("wizard-step-3").classList.remove("active");
        };
    },

    updateChecklistProgress() {
        const totalCards = document.querySelectorAll(".checklist-card").length;
        const checkedCards = document.querySelectorAll(".checklist-card.checked").length;
        
        const percentage = totalCards > 0 ? Math.round((checkedCards / totalCards) * 100) : 0;
        
        document.getElementById("plan-progress-text").textContent = `Progreso: ${percentage}%`;
        document.getElementById("plan-progress-fill").style.width = `${percentage}%`;
    },

    // ==========================================================================
    // 7. PACTO DIGITAL FAMILIAR (Configuración, Canvas de Firma)
    // ==========================================================================
    setupPactWorkspace() {
        const childInput = document.getElementById("pact-child-name");
        const parentInput = document.getElementById("pact-parent-name");

        // Sincronizar nombres a la vista previa
        childInput.addEventListener("input", () => {
            const name = childInput.value || "Carlos";
            document.getElementById("pact-preview-child").textContent = name;
            const signatureTitle = document.querySelector(".signature-block:nth-child(2) span");
            if (signatureTitle) signatureTitle.textContent = `Firma de ${name} (Alumno/a)`;
        });

        parentInput.addEventListener("input", () => {
            const name = parentInput.value || "María";
            document.getElementById("pact-preview-parent").textContent = name;
            const signatureTitle = document.querySelector(".signature-block:nth-child(1) span");
            if (signatureTitle) signatureTitle.textContent = `Firma de ${name} (Tutor/a)`;
        });

        // Generar clausulas de selector interactivo
        const grid = document.getElementById("pact-clauses-grid");
        grid.innerHTML = ""; // Vaciar

        this.pactClauses.forEach(clause => {
            const pill = document.createElement("div");
            pill.className = `clause-pill ${clause.active ? 'active' : ''}`;
            pill.setAttribute("data-clause-id", clause.id);
            pill.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                <span>${clause.text}</span>
            `;

            pill.addEventListener("click", () => {
                pill.classList.toggle("active");
                clause.active = pill.classList.contains("active");
                this.updatePactPreviewList();
            });

            grid.appendChild(pill);
        });

        this.updatePactPreviewList();
    },

    updatePactPreviewList() {
        const list = document.getElementById("pact-preview-clauses-list");
        list.innerHTML = ""; // Vaciar

        this.pactClauses.forEach(clause => {
            if (clause.active) {
                const li = document.createElement("li");
                li.textContent = clause.text;
                list.appendChild(li);
            }
        });
    },

    // Interfaces de firma digital HTML5 Canvas
    canvasStates: {
        parent: { isDrawing: false, lastX: 0, lastY: 0 },
        child: { isDrawing: false, lastX: 0, lastY: 0 }
    },

    initCanvas(role) {
        const canvas = document.getElementById(`canvas-${role}`);
        if (!canvas || canvas.dataset.initialized) return;
        canvas.dataset.initialized = "true";

        const ctx = canvas.getContext("2d");
        
        // Estilo del trazo de firma (Verde esmeralda corporativo)
        ctx.strokeStyle = "#008A69";
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const state = this.canvasStates[role];

        // Eventos de ratón
        canvas.addEventListener("mousedown", (e) => {
            state.isDrawing = true;
            [state.lastX, state.lastY] = this.getCoordinates(e, canvas);
        });

        canvas.addEventListener("mousemove", (e) => {
            if (!state.isDrawing) return;
            const [x, y] = this.getCoordinates(e, canvas);
            ctx.beginPath();
            ctx.moveTo(state.lastX, state.lastY);
            ctx.lineTo(x, y);
            ctx.stroke();
            [state.lastX, state.lastY] = [x, y];
        });

        canvas.addEventListener("mouseup", () => state.isDrawing = false);
        canvas.addEventListener("mouseout", () => state.isDrawing = false);

        // Eventos táctiles para móviles/tabletas
        canvas.addEventListener("touchstart", (e) => {
            state.isDrawing = true;
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            state.lastX = touch.clientX - rect.left;
            state.lastY = touch.clientY - rect.top;
            e.preventDefault();
        });

        canvas.addEventListener("touchmove", (e) => {
            if (!state.isDrawing) return;
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            ctx.beginPath();
            ctx.moveTo(state.lastX, state.lastY);
            ctx.lineTo(x, y);
            ctx.stroke();
            [state.lastX, state.lastY] = [x, y];
            e.preventDefault();
        });

        canvas.addEventListener("touchend", () => state.isDrawing = false);
    },

    getCoordinates(e, canvas) {
        const rect = canvas.getBoundingClientRect();
        // Escalar coordenadas según dimensiones de dibujo vs visuales
        const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
        const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
        return [x, y];
    },

    clearCanvas(role) {
        const canvas = document.getElementById(`canvas-${role}`);
        if (canvas) {
            const ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    },

    downloadPlan() {
        const cards = document.querySelectorAll(".checklist-card");
        if (cards.length === 0) return;

        let rows = "";
        cards.forEach(card => {
            const title = card.querySelector("h4").textContent;
            const desc = card.querySelector("p").textContent;
            const done = card.classList.contains("checked");
            rows += `<tr>
                <td style="padding:12px 8px;text-align:center;font-size:20px;vertical-align:top;">${done ? "✅" : "⬜"}</td>
                <td style="padding:12px 8px;vertical-align:top;">
                    <strong style="${done ? "text-decoration:line-through;color:#888;" : "color:#1E293B;"}">${title}</strong>
                    <p style="font-size:12px;color:#64748B;margin:4px 0 0;">${desc}</p>
                </td>
            </tr>`;
        });

        const date = new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" });
        const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Plan de Control Parental - Juan Ramón Jiménez</title>
    <style>
        body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;padding:0 24px;color:#1E293B;}
        h1{color:#008A69;border-bottom:3px solid #008A69;padding-bottom:12px;margin-bottom:4px;}
        .meta{color:#64748B;font-size:13px;margin-bottom:28px;}
        table{width:100%;border-collapse:collapse;}
        tr{border-bottom:1px solid #E2E8F0;}
        tr:last-child{border-bottom:none;}
        tr:hover{background:#F8FAFC;}
        footer{margin-top:40px;font-size:11px;color:#94A3B8;text-align:center;border-top:1px solid #E2E8F0;padding-top:16px;}
        @media print{body{margin:20px;} footer{position:fixed;bottom:0;width:100%;}}
    </style>
</head>
<body>
    <h1>Plan de Acción Personalizado de Control Parental</h1>
    <p class="meta">Coop. de Enseñanza Juan Ramón Jiménez &middot; Generado el ${date}</p>
    <table>${rows}</table>
    <footer>Portal Familia &middot; Control Parental y Mediación Educativa Familiar</footer>
</body>
</html>`;

        const blob = new Blob([html], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "plan-control-parental.html";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

// Arrancar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    app.init();
});
