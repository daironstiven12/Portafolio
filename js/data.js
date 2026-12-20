/* ==========================================================================
   data.js — Contenido editable del portafolio
   --------------------------------------------------------------------------
   Todo lo que se repite en la página (enlaces, áreas, proyectos, herramientas,
   trayectoria y certificados) se declara aquí. No hace falta tocar el HTML
   ni el CSS para añadir o quitar elementos.

   REGLAS
   · Un campo vacío ("") u obligatorio ausente => simplemente no se muestra.
   · Si un array queda vacío, su sección completa se oculta y desaparece
     del menú de navegación automáticamente.
   · No rellenes datos que no estén verificados: se prefiere el hueco
     honesto antes que el contenido inventado.

    GUÍA RÁPIDA DE EDICIÓN
    · Foto de perfil ......... profile.photo   (assets/img/Perfil2.webp)
    · Estadísticas del hero .. stats           (studyYears es opcional)
    · Enlaces sociales ....... links           (rellena url para mostrarlos)
    · Áreas ................. areas
    · Proyectos ............. projects         (demoUrl / previewUrl / image)
    · Herramientas .......... tools
    · Formación y trayectoria timeline
    · Certificados .......... certificates     (Certificado-Imag/...)
   ========================================================================== */

window.SITE = {

    /* --------------------------- Perfil / foto --------------------------- */
    profile: {
        // Ruta relativa a la fotografía profesional. Vacío = sin fotografía.
        // Si se rellena, la ficha técnica del hero se sustituye por la imagen.
        photo: 'assets/img/Perfil2.webp',
        photoAlt: 'Dairon Orejuela trabajando en su portátil'
    },

    /* ---------------------------- Estadísticas --------------------------- */
    // Números del hero. Regla del sitio: lo que sea 0 o esté vacío no se
    // muestra, y nada se deduce de datos que no estén declarados.
    // · Proyectos publicados y certificados se calculan solos desde las
    //   listas de este archivo (projects / certificates).
    // · studyYears es un dato declarado por ti: años de estudio. Déjalo
    //   vacío ('') mientras no quieras mostrarlo.
    stats: {
        studyYears: ''
    },

    /* ------------------------------- Enlaces ----------------------------- */
    // url vacía => el enlace no se renderiza (ni en el hero ni en contacto).
    // external: true añade target="_blank" + rel="noopener noreferrer".
    links: [
        { id: 'github',   label: 'GitHub',   labelKey: 'link.github',   handle: '@daironstiven12',      url: 'https://github.com/daironstiven12', icon: 'ri-github-fill',   external: true },
        { id: 'linkedin', label: 'LinkedIn', labelKey: 'link.linkedin', handle: 'in/daironorejuela',    url: 'https://www.linkedin.com/in/daironorejuela', icon: 'ri-linkedin-fill', external: true },
        { id: 'email',    label: 'Correo',   labelKey: 'link.email',    handle: 'stiven3222177',        url: 'mailto:stiven3222177@gmail.com', icon: 'ri-mail-fill', external: false }
    ],

    /* --------------------- Áreas de especialización ---------------------- */
    // La sección "Capacidades" se genera a partir de esta lista.
    areas: [
        {
            id: 'web',
            title: 'Desarrollo web',
            description: 'Sitios y aplicaciones web construidos desde el marcado hasta la interacción, con foco en rendimiento y adaptación a cualquier pantalla.',
            items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Next.js'],
            note: ''
        },
        {
            id: 'ux',
            title: 'Diseño UX/UI',
            description: 'Wireframes, prototipos e interfaces pensadas para la usabilidad: diseño que se explica solo y no necesita manual de instrucciones.',
            items: ['Diseño responsive', 'Wireframes', 'Prototipos', 'Usabilidad'],
            note: ''
        },
        {
            id: 'net',
            title: 'Telecomunicaciones y redes',
            description: 'Formación universitaria en curso en Ingeniería de Telecomunicaciones e Informática, base técnica sobre la que se apoya mi trabajo en software.',
            items: ['TCP/IP', 'VLAN', 'DHCP', 'Subnetting y VLSM', 'Routing estático', 'IoT'],
            note: 'En curso'
        },
        {
            id: 'data',
            title: 'Bases de datos',
            description: 'Diseño de tablas y relaciones, consultas SQL y bases de datos conectadas a aplicaciones web, desde proyectos académicos hasta backends desplegados.',
            items: ['MySQL', 'SQL', 'Supabase', 'SQLite'],
            note: ''
        },
        {
            id: 'ai',
            title: 'IA aplicada al desarrollo',
            description: 'Integro la IA en mi flujo diario como amplificador de productividad: investigar, revisar código, depurar errores y documentar, sin reemplazar el aprendizaje técnico.',
            items: ['ChatGPT', 'Claude', 'Gemini', 'OpenCode', 'DeepSeek'],
            note: ''
        },
        {
            id: 'learning',
            title: 'Aprendizaje continuo',
            description: 'Ruta de aprendizaje declarada hacia el desarrollo full-stack: siguiente etapa de estudio y de construcción de proyectos.',
            items: ['React', 'Node.js', 'Bases de datos'],
            note: ''
        }
    ],

    /* ------------------------------ Proyectos ---------------------------- */
    // · demoUrl     => preview como enlace, tarjeta destacada y botón "Ver proyecto".
    // · Toda tarjeta con demoUrl abre ese despliegue al hacer clic (pestaña nueva).
    // · previewUrl  => despliegue secundario del mismo proyecto (vista previa).
    // · previewAltUrl => tercer despliegue del mismo proyecto («Otra versión»).
    // · NO hay botón de repositorio: el código fuente no forma parte de la
    //   experiencia pública de la sección de proyectos.
    // · image vacía => se pinta una placa tipográfica (previewIcon) en vez de foto.
    // · context      => etiqueta sobre la preview (p. ej. 'Hackathon Chocó').
    // · filter       => categoría corta para los filtros de la sección
    //   ('Web', 'Apps', 'UX'…). Es un valor libre: los botones de filtro se
    //   generan con los valores reales que encuentre, en orden de aparición.
    //   Vacío => el proyecto solo aparece bajo «Todos».
    //   Si todos los proyectos comparten una sola categoría (o ninguna la
    //   tiene), los filtros no se muestran.
    // · Sin demoUrl no se pinta ningún botón ni es enlace la tarjeta.
    // · repoUrl   => URL del repositorio público. Vacío => el botón «Código»
    //   del modal de detalle no se pinta.
    // · El orden de este array es el orden de la sección.
    projects: [
        {
            id: 'web-contenedor-v2',
            title: 'Web Contenedor V2',
            context: '',
            description: 'Panel web para monitorear y gestionar contenedores inteligentes con visión artificial, con un modo de demostración interactiva que simula el flujo completo de reciclaje en un campus universitario.',
            category: 'Panel de administración',
            filter: 'Web',
            technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
            status: 'Activo',
            image: 'assets/projects/web-contenedor-v2.jpg',
            previewIcon: '',
            demoUrl: 'https://web-contenedor-v2.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'hackathon-choco',
            title: 'AtratoCentinela AI',
            context: 'Hackathon Chocó',
            description: 'Sistema de monitoreo del Río Atrato: mapa de estaciones, panel de crisis, seguimiento de nodos y agente de vigilancia ambiental.',
            category: 'Monitoreo ambiental',
            filter: 'Web',
            technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Google Maps'],
            status: '',
            image: 'assets/projects/hackathon-choco.jpg',
            previewIcon: '',
            demoUrl: 'https://hackathon-choc-quibd.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'dedicacion-eterna',
            title: 'Dedicación Eterna',
            context: 'Libretas artesanales',
            description: 'Sitio para libretas artesanales personalizadas: colección, galería, testimonios, boletín y contacto por WhatsApp, con modo oscuro y animaciones de entrada.',
            category: 'Desarrollo web',
            filter: 'Web',
            technologies: ['HTML', 'CSS', 'JavaScript', 'AOS'],
            status: '',
            image: 'assets/projects/dedicacion-eterna.jpg',
            previewIcon: '',
            demoUrl: 'https://dedicacioneterna.netlify.app/',
            previewUrl: 'https://dedicacion-eterna.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'english-bot',
            title: 'English Bot',
            context: 'Proyecto de enseñanza',
            description: 'Bot de Telegram que envía la palabra del día en inglés: la genera con inteligencia artificial, la explica con un ejemplo corto y la lee en voz alta.',
            category: 'Automatización',
            filter: 'Apps',
            technologies: ['Python', 'Telegram Bot API', 'Gemini', 'gTTS'],
            status: '',
            image: '',
            previewIcon: 'ri-robot-2-line',
            demoUrl: '',
            repoUrl: '',
            year: ''
        },
        {
            id: 'vocales-app',
            title: 'El Mundo de las Vocales',
            context: 'Proyecto de enseñanza',
            description: 'Aplicación web infantil para aprender las vocales con audio, video introductorio, ficha por vocal y barra de progreso con puntaje.',
            category: 'Aplicación educativa',
            filter: 'Apps',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            status: '',
            image: 'assets/projects/vocales-app.jpg',
            previewIcon: '',
            demoUrl: '',
            repoUrl: '',
            year: ''
        },
        {
            id: 'cavaltec',
            title: 'CAVALTEC',
            context: '',
            description: 'Autodiagnóstico de cumplimiento de la Ley 1581: evalúa la protección de datos de una organización, identifica brechas y propone recomendaciones con IA para cerrarlas.',
            category: 'Cumplimiento normativo',
            filter: 'Apps',
            technologies: ['React', 'FastAPI', 'Integración con IA'],
            status: '',
            image: 'assets/projects/cavaltec.jpg',
            previewIcon: '',
            demoUrl: 'https://cavaltec-frontend.vercel.app/',
            previewUrl: 'https://cavaltec-frontend-n9c1mn262-ds-projects-684b7b77.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'viajefamilia',
            title: 'ViajeFamilia',
            context: '',
            description: 'Plataforma para crear metas de ahorro colectivas en equipo y hacer realidad el viaje en familia: metas, seguimiento en tiempo real, chat familiar e información turística.',
            category: 'Aplicación web',
            filter: 'Apps',
            technologies: [],
            status: '',
            image: 'assets/projects/viajefamilia.jpg',
            previewIcon: '',
            demoUrl: 'https://unique-truffle-ec8dc3.netlify.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'tirso-evarista',
            title: 'Tirso & Evarista',
            context: 'Boda · 13 dic 2025',
            description: 'Sitio de boda con historia, galería de recuerdos, cuenta regresiva, detalles del evento y confirmación de asistencia.',
            category: 'Sitio de evento',
            filter: 'Web',
            technologies: [],
            status: '',
            image: 'assets/projects/tirso-evarista.jpg',
            previewIcon: '',
            demoUrl: 'https://tiny-tarsier-76837c.netlify.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'aula-digital',
            title: 'Aula Digital',
            context: '',
            description: 'Plataforma educativa con materias, lecciones interactivas, quizzes y juegos, con seguimiento del progreso de cada estudiante.',
            category: 'Plataforma educativa',
            filter: 'Apps',
            technologies: [],
            status: '',
            image: 'assets/projects/aula-digital.jpg',
            previewIcon: '',
            demoUrl: 'https://symphonious-salamander-28bf03.netlify.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'binova-ia',
            title: 'BINOVA IA',
            context: '',
            description: 'Contenedores inteligentes que clasifican residuos con visión por computadora y registran historial y trazabilidad en un ecosistema web y móvil.',
            category: 'IA e IoT',
            filter: 'Apps',
            technologies: ['React Native', 'OpenCV', 'TensorFlow', 'AWS'],
            status: '',
            image: 'assets/projects/binova-ia.jpg',
            previewIcon: '',
            demoUrl: 'https://binova-ia.netlify.app/',
            previewUrl: 'https://web-contenedor.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'py-logica',
            title: 'Py-lógica',
            context: '',
            description: 'Plataforma educativa para aprender lógica de programación y Python: 15 módulos, 35 lecciones, quizzes y un editor de código integrado.',
            category: 'Plataforma educativa',
            filter: 'Apps',
            technologies: ['Expo', 'React Native', 'Angular', 'FastAPI', 'Python', 'MySQL', 'Docker'],
            status: '',
            image: 'assets/projects/py-logica.jpg',
            previewIcon: '',
            demoUrl: 'https://thunderous-kitten-3bb002.netlify.app/',
            previewUrl: 'https://web-admin-orpin-three.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'barberia-jacob',
            title: 'Barbería Jacob',
            context: 'Barbería en Villanueva · Medellín',
            description: 'Sitio de barbería en Medellín con servicios, tienda, promociones, galería, horarios, reserva de cita en línea y panel administrativo.',
            category: 'Sitio y reservas',
            filter: 'Web',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            status: '',
            image: 'assets/projects/barberia-jacob.jpg',
            previewIcon: '',
            demoUrl: 'https://barberiajacob.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'ingenio-digital',
            title: 'Ingenio Digital',
            context: 'Organización tecnológica',
            description: 'Sitio corporativo de Ingenio Digital: presentación de la organización, servicios, proyectos desplegados y canales de contacto.',
            category: 'Sitio corporativo',
            filter: 'Web',
            technologies: ['Next.js'],
            status: '',
            image: 'assets/projects/ingenio-digital.jpg',
            previewIcon: '',
            demoUrl: 'https://ingenio-digital-dsjb.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'emergencias-quibdo',
            title: 'Emergencias Quibdó',
            context: 'Caracterización en tiempo real',
            description: 'Formulario de caracterización de emergencias en Quibdó: ubicación GPS, datos del hogar, estado de la vivienda, necesidades, prioridad y evidencia fotográfica.',
            category: 'Aplicación de campo',
            filter: 'Apps',
            technologies: ['HTML', 'CSS', 'JavaScript', 'Leaflet'],
            status: '',
            image: 'assets/projects/emergencias-quibdo.jpg',
            previewIcon: '',
            demoUrl: 'https://venerable-croissant-b45f45.netlify.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'sistema-asistencia',
            title: 'Sistema de Asistencia Universitaria',
            context: 'Proyecto académico',
            description: 'Sistema de registro y control de asistencia, con diseño de base de datos y lógica de negocio.',
            category: 'Sistema académico',
            filter: 'Apps',
            technologies: ['Desarrollo web', 'Bases de datos relacionales'],
            status: '',
            image: 'assets/projects/sistema-asistencia.jpg',
            previewIcon: 'ri-user-follow-line',
            demoUrl: 'https://asistencia-utch-dsbj.vercel.app/',
            previewUrl: 'https://sistema-asistencia-dsjb.vercel.app/',
            previewAltUrl: 'https://asistencias-utch.vercel.app/',
            repoUrl: '',
            year: ''
        },
        {
            id: 'sistema-inventario',
            title: 'Sistema de Inventario y Ventas',
            context: 'Proyecto académico',
            description: 'Sistema de inventario con gestión de ventas para un negocio de panadería, con diseño de base de datos y lógica de negocio.',
            category: 'Sistema académico',
            filter: 'Apps',
            technologies: ['Desarrollo web', 'Bases de datos relacionales'],
            status: '',
            image: 'assets/projects/sistema-inventario.jpg',
            previewIcon: 'ri-store-2-line',
            demoUrl: 'https://panaderia-la-reina-phi.vercel.app/',
            repoUrl: '',
            year: ''
        }
    ],

    /* ---------------------------- Herramientas --------------------------- */
    // Cada ítem: key (assets/logos/<key>.svg + clase .lg-<key>), name y desc.
    // Cada grupo: kind decide en qué pestaña de la sección aparece:
    //     'tech' => Tecnologías · 'tool' => Herramientas
    //   (sin kind => se asume 'tech'). Si solo queda una pestaña con
    //   contenido, no se muestran pestañas y todo aparece junto.
    // Regla: SOLO herramientas/tecnologías con evidencia real en los proyectos
    // (repositorios propios, package.json, requirements.txt, Dockerfile,
    // eas.json, despliegues publicados). Nada por moda.
    tools: [
        {
            group: 'IA y apoyo',
            kind: 'tool',
            icon: 'ri-openai-fill',
            note: 'La inteligencia artificial forma parte de mi flujo de trabajo como herramienta de apoyo; el análisis, las decisiones técnicas y el desarrollo siguen bajo mi responsabilidad.',
            items: [
                {
                    key: 'opencode', name: 'OpenCode', feature: true,
                    desc: 'Herramienta principal de desarrollo asistido por IA: trabajo con código, proyectos y automatización a partir de un agente en la terminal.'
                },
                {
                    key: 'openai', name: 'OpenAI / ChatGPT',
                    desc: 'Apoyo en investigación, análisis, generación y revisión de código, documentación, resolución de problemas y aprendizaje.'
                },
                {
                    key: 'googlegemini', name: 'Gemini',
                    desc: 'Herramienta de IA de apoyo durante el desarrollo; también usada como modelo en proyectos que consumen su API.'
                },
                {
                    key: 'claude', name: 'Claude',
                    desc: 'Generación, revisión y refactorización de código, y apoyo en investigación y documentación técnica.'
                },
                {
                    key: 'deepseek', name: 'DeepSeek',
                    desc: 'Herramienta de IA de apoyo para generar y revisar código en JavaScript, TypeScript, Python y SQL.'
                },
                {
                    key: 'openrouter', name: 'OpenRouter',
                    desc: 'Acceso a distintos modelos y APIs de inteligencia artificial desde un solo punto de integración.'
                }
            ]
        },
        {
            group: 'Desarrollo',
            kind: 'tool',
            icon: 'ri-terminal-box-line',
            note: '',
            items: [
                { key: 'vscode', name: 'Visual Studio Code', desc: 'Editor principal para HTML, CSS, JavaScript, TypeScript y Python.' },
                { key: 'powershell', name: 'Terminal / PowerShell', desc: 'Consola diaria en Windows: scripts, git y tareas de automatización.' },
                { key: 'git', name: 'Git', desc: 'Control de versiones: ramas, commits e historial en todos los proyectos.' },
                { key: 'github', name: 'GitHub', desc: 'Repositorios, revisión de código y fuente de verdad de mis proyectos.' },
                { key: 'linux', name: 'Linux', desc: 'Entorno de trabajo y línea de comandos para desarrollo e infraestructura.' },
                { key: 'postman', name: 'Postman', desc: 'Pruebas y documentación de APIs REST durante el desarrollo.' },
                { key: 'docker', name: 'Docker', desc: 'Contenedores y docker-compose para levantar backends con base de datos de forma reproducible.' }
            ]
        },
        {
            group: 'Frontend',
            kind: 'tech',
            icon: 'ri-code-s-slash-line',
            note: '',
            items: [
                { key: 'html5', name: 'HTML5', desc: 'Estructura semántica y accesible de cada interfaz.' },
                { key: 'css', name: 'CSS3', desc: 'Diseño, layout, sistema de diseño y animaciones.' },
                { key: 'javascript', name: 'JavaScript', desc: 'Lógica de interfaz, eventos y comportamiento en cliente.' },
                { key: 'typescript', name: 'TypeScript', desc: 'Tipado estático en proyectos React de mayor tamaño.' },
                { key: 'react', name: 'React', desc: 'Interfaces componentizadas; base de la mayoría de mis proyectos web.' },
                { key: 'react', tkey: 'react-native', name: 'React Native', desc: 'Aplicaciones móviles multiplataforma con Expo.' },
                { key: 'angular', name: 'Angular', desc: 'Paneles y administradores web con Angular + Bootstrap.' },
                { key: 'vuedotjs', name: 'Vue.js', desc: 'Framework de interfaces reactivas que estoy explorando.' },
                { key: 'nextdotjs', name: 'Next.js', desc: 'Framework de React para aplicaciones web con renderizado en servidor.' },
                { key: 'vite', name: 'Vite', desc: 'Bundler y servidor de desarrollo con recarga instantánea.' },
                { key: 'tailwindcss', name: 'Tailwind CSS', desc: 'Sistema de estilos utilitario para interfaces consistentes.' },
                { key: 'bootstrap', name: 'Bootstrap', desc: 'Grid y componentes en proyectos con Bootstrap.' },
                { key: 'expo', name: 'Expo', desc: 'Toolchain de desarrollo y build para apps móviles.' }
            ]
        },
        {
            group: 'Backend y datos',
            kind: 'tech',
            icon: 'ri-stack-fill',
            note: '',
            items: [
                { key: 'python', name: 'Python', desc: 'Backend, scripts, bots y automatización.' },
                { key: 'fastapi', name: 'FastAPI', desc: 'APIs REST en Python con SQLAlchemy.' },
                { key: 'nodedotjs', name: 'Node.js', desc: 'Backend y herramientas en el ecosistema JavaScript.' },
                { key: 'nestjs', name: 'NestJS', desc: 'APIs estructuradas con módulos, guards, JWT y WebSockets.' },
                { key: 'mysql', name: 'MySQL', desc: 'Bases de datos relacionales: diseño de tablas, relaciones y consultas SQL.' },
                { key: 'supabase', name: 'Supabase', desc: 'Base de datos y backend como servicio para aplicaciones web.' },
                { key: 'sqlite', name: 'SQLite', desc: 'Base de datos ligera para proyectos y prototipos.' },
                { key: 'postgresql', name: 'PostgreSQL', desc: 'Base de datos principal en los backends con psycopg2/SQLAlchemy.' },
                { key: 'prisma', name: 'Prisma', desc: 'ORM con esquema tipado y migraciones.' }
            ]
        },
        {
            group: 'Redes',
            kind: 'tech',
            icon: 'ri-router-line',
            note: 'Formación en redes con Cisco Networking Academy y la Ingeniería de Telecomunicaciones: del direccionamiento IP a la simulación de redes e IoT.',
            items: [
                { key: 'cisco', name: 'Cisco Packet Tracer', desc: 'Simulación y configuración de redes e IoT.' },
                { key: 'tcpip', name: 'TCP/IP', desc: 'Fundamentos de direccionamiento y comunicación entre redes.' },
                { key: 'vlan', name: 'VLAN y DHCP', desc: 'Segmentación de redes y asignación dinámica de direcciones.' },
                { key: 'vlsm', name: 'Subnetting y VLSM', desc: 'Diseño de subredes y direccionamiento eficiente.' },
                { key: 'routing', name: 'Routing estático', desc: 'Configuración de rutas estáticas entre redes.' }
            ]
        },
        {
            group: 'Productividad',
            kind: 'tool',
            icon: 'ri-task-line',
            note: '',
            items: [
                { key: 'excel', name: 'Microsoft Excel', desc: 'Organización y análisis de datos en hojas de cálculo.' },
                { key: 'googlesheets', name: 'Google Sheets', desc: 'Hojas de cálculo colaborativas.' },
                { key: 'trello', name: 'Trello', desc: 'Organización de tareas y seguimiento de proyectos.' },
                { key: 'notion', name: 'Notion', desc: 'Notas, documentación y organización personal.' },
                { key: 'canva', name: 'Canva', desc: 'Diseño de piezas gráficas y presentaciones.' },
                { key: 'capcut', name: 'CapCut', desc: 'Edición de video.' }
            ]
        },
        {
            group: 'Despliegue',
            kind: 'tool',
            icon: 'ri-global-line',
            note: 'No solo desarrollo aplicaciones: también trabajo los procesos de despliegue y publicación, desde el build hasta el dominio en producción.',
            items: [
                { key: 'vercel', name: 'Vercel', desc: 'Despliegue continuo de frontends con dominio propio.' },
                { key: 'netlify', name: 'Netlify', desc: 'Publicación de sitios estáticos con despliegue automático.' },
                { key: 'github', tkey: 'github-pages', name: 'GitHub Pages', desc: 'Publicación directa desde el repositorio.' },
                { key: 'expo', tkey: 'eas', name: 'Expo / EAS', desc: 'Compilación y distribución de apps móviles con EAS Build.' }
            ]
        }
    ],

    /* -------------------- Trayectoria: formación y más -------------------- */
    // type admite: 'formacion' | 'proyecto' | 'hackathon' | 'investigacion'
    // period u org vacíos => no se muestran.
    // href => convierte el título en enlace (p. ej. '#proyecto-mi-app').
    timeline: [
        {
            type: 'formacion',
            title: 'Ingeniería en Telecomunicaciones e Informática',
            org: 'Universidad Tecnológica del Chocó (UTCH)',
            period: 'En curso',
            description: 'Programa con énfasis en redes de telecomunicaciones, sistemas de información, electrónica y desarrollo de software.',
            href: '',
            tags: []
        },
        {
            type: 'formacion',
            title: 'Tecnólogo en Desarrollo de Software',
            org: 'SENA',
            period: '2022',
            description: 'Tecnología en Desarrollo de Software.',
            href: '',
            tags: []
        },
        {
            type: 'formacion',
            title: 'Inmersión Inteligencia Artificial en la Práctica',
            org: 'Daxus Latam · Participación · 8 h',
            period: 'Oct. 2026',
            description: '',
            href: '',
            tags: []
        },
        {
            type: 'formacion',
            title: 'Fundamentos de la Ciberseguridad',
            org: 'Google / Coursera',
            period: 'Dic. 2024',
            description: '',
            href: '',
            tags: []
        },
        {
            type: 'proyecto',
            title: 'Web Contenedor V2',
            org: 'Proyecto personal',
            period: '',
            description: '',
            href: '#proyecto-web-contenedor-v2',
            tags: []
        },
        {
            type: 'hackathon',
            title: 'AtratoCentinela AI',
            org: 'Hackathon Chocó',
            period: '',
            description: '',
            href: '#proyecto-hackathon-choco',
            tags: []
        },
        {
            type: 'proyecto',
            title: 'Dedicación Eterna',
            org: 'Proyecto personal',
            period: '',
            description: '',
            href: '#proyecto-dedicacion-eterna',
            tags: []
        },
        {
            type: 'proyecto',
            title: 'El Mundo de las Vocales',
            org: 'Proyecto de enseñanza',
            period: '',
            description: '',
            href: '#proyecto-vocales-app',
            tags: []
        }
    ],

    /* ----------------------------- Certificados -------------------------- */
    // Lista vacía => la sección no se muestra ni aparece en el menú.
    // Ordenado de más reciente a más antiguo.
    // Campos reales; lo que no exista se deja vacío y no se pinta:
    //     title:       'Nombre del certificado'
    //     institution: 'Institución emisora'
    //     date:        '11 de febrero de 2026'
    //     description: 'Descripción breve y verificable (aparece en el lightbox)'
    //     image:       'Certificado-Imag/Nombre-del-archivo.webp'
    //     imageWidth:  ancho real en px (evita el salto de layout)
    //     imageHeight: alto real en px
    //     verifyUrl:   'https://...'
    certificates: [
        {
            title: 'Bootcamp Programación Nivel Básico',
            institution: 'Ministerio TIC · IU Training',
            date: '16 de julio de 2026',
            description: 'Bootcamp de 159 horas con IU Training, la Universidad de Antioquia, la Universidad de Caldas y Ubicua Technology.',
            image: 'Certificado-Imag/Imagen-Certificado-Uno.webp',
            imageWidth: 697,
            imageHeight: 532,
            verifyUrl: ''
        },
        {
            title: 'Hackathon — Certificado de participación',
            institution: 'IU Training · Talento Tech Región 2',
            date: '26 y 27 de junio de 2026',
            description: 'Hackathon de 24 horas en modalidad presencial en Medellín y virtual en Caldas, Antioquia, Quindío, Chocó y Risaralda.',
            image: 'Certificado-Imag/Imagen-Certificado-cinco.webp',
            imageWidth: 676,
            imageHeight: 522,
            verifyUrl: ''
        },
        {
            title: 'Colombia 5.0 — Agentes de IA y Automatización de Procesos',
            institution: 'Ministerio TIC · Canal Trece · UDISTAJE',
            date: '13 de mayo de 2026',
            description: 'Taller de 3 horas dentro del Encuentro de Ecosistemas de Innovación Digital – Colombia 5.0.',
            image: 'Certificado-Imag/Imagen-Certificado-tres.webp',
            imageWidth: 845,
            imageHeight: 566,
            verifyUrl: ''
        },
        {
            title: 'Exploración de IoT con Cisco Packet Tracer',
            institution: 'Cisco Networking Academy',
            date: '11 de febrero de 2026',
            description: '',
            image: 'Certificado-Imag/Imagen-Certificado-six.webp',
            imageWidth: 699,
            imageHeight: 474,
            verifyUrl: ''
        },
        {
            title: 'Explorando redes con Cisco Packet Tracer',
            institution: 'Cisco Networking Academy',
            date: '11 de febrero de 2026',
            description: '',
            image: 'Certificado-Imag/Imagen-Certificado-sexen.webp',
            imageWidth: 699,
            imageHeight: 473,
            verifyUrl: ''
        },
        {
            title: 'Introducción a Cisco Packet Tracer',
            institution: 'Cisco Networking Academy',
            date: '11 de febrero de 2026',
            description: '',
            image: 'Certificado-Imag/Imagen-Certificado-Octavo.webp',
            imageWidth: 872,
            imageHeight: 590,
            verifyUrl: ''
        },
        {
            title: 'Ética Profesional',
            institution: 'COPNIA — Consejo Profesional Nacional de Ingeniería',
            date: '1 de diciembre de 2022',
            description: 'Certificación de 36 horas.',
            image: 'Certificado-Imag/Imagen-Certificado-dos.webp',
            imageWidth: 791,
            imageHeight: 591,
            verifyUrl: ''
        }
    ]
};