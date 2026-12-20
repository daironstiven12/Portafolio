/* ==========================================================================
   i18n.js — Internacionalización ES/EN
   --------------------------------------------------------------------------
   Diccionario plano: clave -> { es: "...", en: "..." }.
   Uso: i18n.t('clave') devuelve el texto en el idioma actual.
   El cambio de idioma es dinámico (sin recargar), muestra la pantalla de
   carga de marca y persiste en localStorage.
   ========================================================================== */

(function () {
    'use strict';

    var TRANSLATIONS = {
        // ===== UI general / fijos =====
        'nav.perfil': { es: 'Perfil', en: 'Profile' },
        'nav.capacidades': { es: 'Capacidades', en: 'Skills' },
        'nav.proyectos': { es: 'Proyectos', en: 'Projects' },
        'nav.trayectoria': { es: 'Trayectoria', en: 'Journey' },
        'nav.certificados': { es: 'Certificados', en: 'Certificates' },
        'nav.herramientas': { es: 'Herramientas', en: 'Tools' },
        'nav.contacto': { es: 'Contacto', en: 'Contact' },

        'hero.eyebrow': { es: 'Portafolio · Colombia', en: 'Portfolio · Colombia' },
        'hero.title': { es: 'Dairon Orejuela.', en: 'Dairon Orejuela.' },
        'hero.btn.cv': { es: 'Descargar CV', en: 'Download CV' },

        'hero.spec.card': { es: 'Ficha técnica', en: 'Technical card' },
        'hero.spec.focus': { es: 'Focus', en: 'Focus' },
        'hero.spec.focus.value': { es: 'Web · UX/UI · Software', en: 'Web · UX/UI · Software' },
        'hero.spec.location': { es: 'Ubicación', en: 'Location' },
        'hero.spec.location.value': { es: 'Colombia', en: 'Colombia' },
        'hero.spec.status': { es: 'Estado', en: 'Status' },
        'hero.spec.status.value': { es: 'Estudiante · Desarrollador en formación', en: 'Student · Developer in training' },
        'hero.spec.cta': { es: 'Ver trayectoria', en: 'View journey' },

        // Portada
        'cover.aria': { es: 'Presentación', en: 'Introduction' },
        'cover.title.line1': { es: 'Transformo ideas', en: 'I turn ideas' },
        'cover.title.line2.pre': { es: 'en', en: 'into' },
        'cover.title.accent': { es: 'soluciones', en: 'working' },
        'cover.title.line2.post': { es: 'funcionales', en: 'solutions' },
        'cover.badge': { es: 'Abierto a oportunidades', en: 'Open to opportunities' },
        'cover.sub': { es: 'Desarrollador de software y estudiante de octavo semestre de Ingeniería en Telecomunicaciones e Informática. Web, bases de datos, redes e IA aplicada al desarrollo.', en: 'Software developer and eighth-semester student of Telecommunications & Computer Engineering. Web, databases, networking and AI applied to development.' },
        'cover.cta.projects': { es: 'Ver proyectos', en: 'View projects' },
        'cover.cta.contact': { es: 'Contacto', en: 'Contact' },
        'cover.pill': { es: 'React · Angular · Vue · Python', en: 'React · Angular · Vue · Python' },
        'cover.stat.projects': { es: 'Proyectos', en: 'Projects' },
        'cover.stat.certificates': { es: 'Certificados', en: 'Certificates' },
        'cover.stat.tools': { es: 'Herramientas y tecnologías', en: 'Tools & technologies' },
        'cover.stat.areas': { es: 'Áreas de trabajo', en: 'Work areas' },

        // En facetas (cristal)
        'cristal.sr.title': { es: 'Mis áreas de trabajo, en facetas', en: 'My work areas, in facets' },
        'cristal.eyebrow': { es: 'ÁREAS DE TRABAJO', en: 'WORK AREAS' },
        'cristal.line1': { es: 'Mis áreas,', en: 'My areas,' },
        'cristal.line2': { es: 'en', en: 'in' },
        'cristal.accent': { es: 'facetas', en: 'facets' },
        'cristal.sub1': { es: 'Web, bases de datos, redes e IA', en: 'Web, databases, networking & AI' },
        'cristal.sub2': { es: 'aplicada al desarrollo.', en: 'applied to development.' },
        'cristal.footL': { es: '© Dairon Orejuela', en: '© Dairon Orejuela' },
        'cristal.footR': { es: 'Web · Datos · Redes · IA', en: 'Web · Data · Networks · AI' },
        'cristal.open': { es: 'Ver mis áreas →', en: 'See my areas →' },
        'cristal.back': { es: '← Volver', en: '← Back' },
        'cristal.areas.title': { es: 'Mis áreas de trabajo, en términos simples.', en: 'My work areas, in plain terms.' },

        'section.perfil': { es: 'Perfil', en: 'Profile' },
        'section.perfil.title': { es: 'Quién está detrás del código', en: 'Who is behind the code' },
        'section.capacidades': { es: 'Capacidades', en: 'Skills' },
        'section.capacidades.title': { es: 'Áreas de especialización', en: 'Areas of expertise' },
        'section.capacidades.lede': { es: 'Agrupadas por disciplina, no por logo. Cada área resume qué sé hacer y con qué tecnología lo aplico.', en: 'Grouped by discipline, not by logo. Each area summarizes what I can do and the technology I apply it with.' },
        'section.proyectos': { es: 'Proyectos', en: 'Projects' },
        'section.proyectos.title': { es: 'Trabajo seleccionado', en: 'Selected work' },
        'section.proyectos.lede': { es: 'Proyectos reales: aplicaciones desplegadas, proyectos de hackathon, comercio web y material de enseñanza. Cada tarjeta abre su detalle; desde ahí accedes al proyecto publicado.', en: 'Real projects: deployed applications, hackathon projects, web commerce and teaching material. Each card opens its detail; from there you access the published project.' },
        'section.trayectoria': { es: 'Trayectoria', en: 'Journey' },
        'section.trayectoria.title': { es: 'Formación y experiencia', en: 'Education & experience' },
        'section.trayectoria.lede': { es: 'Academia y proyectos diferenciados por tipo. Sin experiencia laboral inventada: solo lo que está documentado.', en: 'Academia and projects differentiated by type. No made-up work experience: only what is documented.' },
        'section.certificados': { es: 'Certificados', en: 'Certificates' },
        'section.certificados.title': { es: 'Certificaciones', en: 'Certifications' },
        'section.certificados.lede': { es: 'Certificados emitidos por instituciones y programas oficiales, con su institución y fecha. Selecciona uno para verlo ampliado.', en: 'Certificates issued by official institutions and programs, with their institution and date. Select one to enlarge.' },
        'section.herramientas': { es: 'Herramientas', en: 'Tools' },
        'section.herramientas.title': { es: 'Herramientas y tecnologías', en: 'Tools & technologies' },
        'section.herramientas.lede': { es: 'Herramientas, tecnologías y plataformas con las que construyo y publico proyectos, agrupadas por función. Pasa el cursor o toca una tarjeta para ver en qué la utilizo.', en: 'Tools, technologies and platforms I build and ship projects with, grouped by function. Hover or tap a card to see how I use it.' },
        'section.contacto': { es: 'Contacto', en: 'Contact' },
        'section.contacto.title': { es: 'Hablemos del siguiente proyecto', en: "Let's talk about the next project" },
        'section.contacto.lede': { es: '¿Una colaboración, una duda o una oportunidad? Escríbeme y te respondo lo antes posible.', en: 'A collaboration, a question or an opportunity? Write to me and I will reply as soon as possible.' },

        // Perfil
        'perfil.lead': { es: 'Estudiante de Ingeniería de Telecomunicaciones e Informática, orientado al desarrollo de software, aplicaciones web, backend, bases de datos, inteligencia artificial y UX/UI.', en: 'Telecommunications & Computer Engineering student, focused on software development, web applications, backend, databases, artificial intelligence and UX/UI.' },
        'perfil.p2': { es: 'Combino la formación universitaria con la creación de interfaces y sitios web funcionales. Antes de la universidad obtuve el Tecnólogo en Desarrollo de Software (SENA, 2022), la base sobre la que sigo construyendo proyecto a proyecto.', en: 'I combine university education with the creation of functional interfaces and websites. Before university I earned the Technologist in Software Development (SENA, 2022), the foundation on which I keep building project by project.' },
        'perfil.p3': { es: 'Mi forma de trabajar es directa: entender el problema, diseñar la solución, construirla y volver a revisarla. El siguiente tramo de mi camino apunta a React, Node.js y bases de datos para completar el desarrollo full-stack.', en: 'My way of working is straightforward: understand the problem, design the solution, build it and review it again. The next stretch of my path points to React, Node.js and databases to complete full-stack development.' },
        'perfil.quote': { es: '«El aprendizaje es un viaje continuo. Cada proyecto es una oportunidad para mejorar y cada error, una lección.»', en: '«Learning is a continuous journey. Every project is an opportunity to improve and every mistake, a lesson.»' },
        'perfil.quote.author': { es: 'Dairon Orejuela', en: 'Dairon Orejuela' },

        // Capacidades (áreas)
        'area.web.title': { es: 'Desarrollo web', en: 'Web Development' },
        'area.web.desc': { es: 'Sitios y aplicaciones web construidos desde el marcado hasta la interacción, con foco en rendimiento y adaptación a cualquier pantalla.', en: 'Websites and web applications built from markup to interaction, focused on performance and adaptation to any screen.' },
        'area.web.items': { es: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], en: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'] },
        'area.ux.title': { es: 'Diseño UX/UI', en: 'UX/UI Design' },
        'area.ux.desc': { es: 'Wireframes, prototipos e interfaces pensadas para la usabilidad: diseño que se explica solo y no necesita manual de instrucciones.', en: 'Wireframes, prototypes and interfaces designed for usability: design that explains itself and needs no manual.' },
        'area.ux.items': { es: ['Responsive Design', 'Wireframing', 'Prototyping', 'Usability'], en: ['Responsive Design', 'Wireframing', 'Prototyping', 'Usability'] },
        'area.net.title': { es: 'Telecomunicaciones y redes', en: 'Telecommunications & Networking' },
        'area.net.desc': { es: 'Formación universitaria en curso en Ingeniería de Telecomunicaciones e Informática, base técnica sobre la que se apoya mi trabajo en software.', en: 'Ongoing university education in Telecommunications & Computer Engineering, the technical foundation supporting my software work.' },
        'area.learning.title': { es: 'Aprendizaje continuo', en: 'Learning in Progress' },
        'area.learning.desc': { es: 'Ruta de aprendizaje declarada hacia el desarrollo full-stack: siguiente etapa de estudio y de construcción de proyectos.', en: 'Declared learning path towards full-stack development: next stage of study and project building.' },
        'area.learning.items': { es: ['React', 'Node.js', 'Bases de datos'], en: ['React', 'Node.js', 'Databases'] },
        'area.learning.note': { es: 'En curso', en: 'In progress' },

        // Proyectos: filtros, meta, botones
        'projects.filter.all': { es: 'Todos', en: 'All' },
        'projects.filter.one': { es: ' proyecto mostrado.', en: ' project shown.' },
        'projects.filter.many': { es: ' proyectos mostrados.', en: ' projects shown.' },
        'projects.count.label': { es: 'Proyectos', en: 'Projects' },
        'projects.note': { es: 'Solo aparecen proyectos verificados con sus tecnologías reales. Aquellos con versión desplegada abren el sitio publicado en una pestaña nueva.', en: 'Only verified projects with their real technologies appear. Those with a deployed version open the published site in a new tab.' },
        'project.badge.main': { es: 'Principal', en: 'Main' },
        'project.btn.detail': { es: 'Detalle', en: 'Detail' },
        'project.btn.demo': { es: 'Ver proyecto', en: 'View project' },
        'project.btn.preview': { es: 'Vista previa del despliegue', en: 'Deployment preview' },
        'project.btn.preview2': { es: 'Otra versión', en: 'Another version' },
        'tech.web': { es: 'Desarrollo web', en: 'Web development' },
        'tech.relational': { es: 'Bases de datos relacionales', en: 'Relational databases' },
        'tech.ai': { es: 'Integración con IA', en: 'AI integration' },
        'project.media.zoom': { es: 'Ampliar', en: 'Zoom' },
        'project.media.preview': { es: 'Vista previa de', en: 'Preview of' },

        // Proyectos (claves por id de js/data.js)
        'project.web-contenedor-v2.title': { es: 'Web Contenedor V2', en: 'Web Contenedor V2' },
        'project.web-contenedor-v2.desc': { es: 'Panel web para monitorear y gestionar contenedores inteligentes con visión artificial, con un modo de demostración interactiva que simula el flujo completo de reciclaje en un campus universitario.', en: 'Web panel for monitoring and managing smart containers with computer vision, featuring an interactive demo mode that simulates the full recycling flow on a university campus.' },
        'project.web-contenedor-v2.category': { es: 'Panel de administración', en: 'Administration panel' },
        'project.web-contenedor-v2.status': { es: 'Activo', en: 'Active' },

        'project.hackathon-choco.title': { es: 'AtratoCentinela AI', en: 'AtratoCentinela AI' },
        'project.hackathon-choco.desc': { es: 'Sistema de monitoreo del Río Atrato: mapa de estaciones, panel de crisis, seguimiento de nodos y agente de vigilancia ambiental.', en: 'Monitoring system for the Atrato River: station map, crisis dashboard, node tracking and an environmental surveillance agent.' },
        'project.hackathon-choco.category': { es: 'Monitoreo ambiental', en: 'Environmental monitoring' },
        'project.hackathon-choco.context': { es: 'Hackathon Chocó', en: 'Chocó Hackathon' },

        'project.dedicacion-eterna.title': { es: 'Dedicación Eterna', en: 'Dedicación Eterna' },
        'project.dedicacion-eterna.desc': { es: 'Sitio para libretas artesanales personalizadas: colección, galería, testimonios, boletín y contacto por WhatsApp, con modo oscuro y animaciones de entrada.', en: 'Website for personalized handmade notebooks: collection, gallery, testimonials, newsletter and WhatsApp contact, with dark mode and entrance animations.' },
        'project.dedicacion-eterna.category': { es: 'Desarrollo web', en: 'Web development' },
        'project.dedicacion-eterna.context': { es: 'Libretas artesanales', en: 'Handmade notebooks' },

        'project.english-bot.title': { es: 'English Bot', en: 'English Bot' },
        'project.english-bot.desc': { es: 'Bot de Telegram que envía la palabra del día en inglés: la genera con inteligencia artificial, la explica con un ejemplo corto y la lee en voz alta.', en: 'Telegram bot that sends the English word of the day: it generates it with artificial intelligence, explains it with a short example and reads it aloud.' },
        'project.english-bot.category': { es: 'Automatización', en: 'Automation' },
        'project.english-bot.context': { es: 'Proyecto de enseñanza', en: 'Teaching project' },

        'project.vocales-app.title': { es: 'El Mundo de las Vocales', en: 'The World of Vowels' },
        'project.vocales-app.desc': { es: 'Aplicación web infantil para aprender las vocales con audio, video introductorio, ficha por vocal y barra de progreso con puntaje.', en: "Children's web app to learn vowels with audio, an intro video, a card per vowel and a progress bar with scoring." },
        'project.vocales-app.category': { es: 'Aplicación educativa', en: 'Educational app' },
        'project.vocales-app.context': { es: 'Proyecto de enseñanza', en: 'Teaching project' },

        'project.cavaltec.title': { es: 'CAVALTEC', en: 'CAVALTEC' },
        'project.cavaltec.desc': { es: 'Autodiagnóstico de cumplimiento de la Ley 1581: evalúa la protección de datos de una organización, identifica brechas y propone recomendaciones con IA para cerrarlas.', en: "Compliance self-assessment for Law 1581: evaluates an organization's data protection, identifies gaps and proposes AI-driven recommendations to close them." },
        'project.cavaltec.category': { es: 'Cumplimiento normativo', en: 'Regulatory compliance' },

        'project.viajefamilia.title': { es: 'ViajeFamilia', en: 'ViajeFamilia' },
        'project.viajefamilia.desc': { es: 'Plataforma para crear metas de ahorro colectivas en equipo y hacer realidad el viaje en familia: metas, seguimiento en tiempo real, chat familiar e información turística.', en: 'Platform to create collective savings goals as a team and make the family trip a reality: goals, real-time tracking, family chat and travel information.' },
        'project.viajefamilia.category': { es: 'Aplicación web', en: 'Web application' },

        'project.tirso-evarista.title': { es: 'Tirso & Evarista', en: 'Tirso & Evarista' },
        'project.tirso-evarista.desc': { es: 'Sitio de boda con historia, galería de recuerdos, cuenta regresiva, detalles del evento y confirmación de asistencia.', en: 'Wedding website with story, memory gallery, countdown, event details and RSVP.' },
        'project.tirso-evarista.category': { es: 'Sitio de evento', en: 'Event website' },
        'project.tirso-evarista.context': { es: 'Boda · 13 dic 2025', en: 'Wedding · Dec 13, 2025' },

        'project.aula-digital.title': { es: 'Aula Digital', en: 'Aula Digital' },
        'project.aula-digital.desc': { es: 'Plataforma educativa con materias, lecciones interactivas, quizzes y juegos, con seguimiento del progreso de cada estudiante.', en: "Educational platform with subjects, interactive lessons, quizzes and games, tracking each student's progress." },
        'project.aula-digital.category': { es: 'Plataforma educativa', en: 'Educational platform' },

        'project.binova-ia.title': { es: 'BINOVA IA', en: 'BINOVA IA' },
        'project.binova-ia.desc': { es: 'Contenedores inteligentes que clasifican residuos con visión por computadora y registran historial y trazabilidad en un ecosistema web y móvil.', en: 'Smart containers that classify waste with computer vision and record history and traceability across a web and mobile ecosystem.' },
        'project.binova-ia.category': { es: 'IA e IoT', en: 'AI & IoT' },

        'project.py-logica.title': { es: 'Py-lógica', en: 'Py-lógica' },
        'project.py-logica.desc': { es: 'Plataforma educativa para aprender lógica de programación y Python: 15 módulos, 35 lecciones, quizzes y un editor de código integrado.', en: 'Educational platform to learn programming logic and Python: 15 modules, 35 lessons, quizzes and a built-in code editor.' },
        'project.py-logica.category': { es: 'Plataforma educativa', en: 'Educational platform' },

        // Trayectoria (claves por índice de js/data.js)
        'timeline.0.title': { es: 'Ingeniería en Telecomunicaciones e Informática', en: 'Telecommunications & Computer Engineering' },
        'timeline.0.period': { es: 'En curso', en: 'Ongoing' },
        'timeline.0.desc': { es: 'Formación universitaria actual que combina la base de telecomunicaciones con el desarrollo de software.', en: 'Current university education combining the telecommunications foundation with software development.' },

        'timeline.1.title': { es: 'Tecnólogo en Desarrollo de Software', en: 'Software Development Technologist' },
        'timeline.1.desc': { es: 'Tecnología en Desarrollo de Software.', en: 'Software Development Technology.' },

        'timeline.2.org': { es: 'Proyecto personal', en: 'Personal project' },
        'timeline.3.org': { es: 'Hackathon Chocó', en: 'Chocó Hackathon' },
        'timeline.4.org': { es: 'Proyecto personal', en: 'Personal project' },
        'timeline.5.title': { es: 'El Mundo de las Vocales', en: 'The World of Vowels' },
        'timeline.5.org': { es: 'Proyecto de enseñanza', en: 'Teaching project' },

        // Trayectoria
        'timeline.type.formacion': { es: 'Formación', en: 'Education' },
        'timeline.type.proyecto': { es: 'Proyecto', en: 'Project' },
        'timeline.type.hackathon': { es: 'Hackathon', en: 'Hackathon' },
        'timeline.type.investigacion': { es: 'Investigación', en: 'Research' },

        // Herramientas
        'tools.tab.tech': { es: 'Tecnologías', en: 'Technologies' },
        'tools.tab.tool': { es: 'Herramientas', en: 'Tools' },
        'tools.view.grid': { es: 'Cuadrícula', en: 'Grid' },
        'tools.view.wheel': { es: 'Ruleta', en: 'Wheel' },
        'tools.badge.main': { es: 'Principal', en: 'Main' },

        // Grupos de herramientas (group titles + notes)
        'tools.group.ai': { es: 'IA y apoyo', en: 'AI & assistance' },
        'tools.group.ai.note': { es: 'La inteligencia artificial forma parte de mi flujo de trabajo como herramienta de apoyo; el análisis, las decisiones técnicas y el desarrollo siguen bajo mi responsabilidad.', en: 'Artificial intelligence is part of my workflow as an assistance tool; analysis, technical decisions and development remain under my responsibility.' },
        'tools.group.dev': { es: 'Desarrollo', en: 'Development' },
        'tools.group.frontend': { es: 'Frontend', en: 'Frontend' },
        'tools.group.backend': { es: 'Backend y datos', en: 'Backend & data' },
        'tools.group.deploy': { es: 'Despliegue', en: 'Deployment' },
        'tools.group.deploy.note': { es: 'No solo desarrollo aplicaciones: también trabajo los procesos de despliegue y publicación, desde el build hasta el dominio en producción.', en: "I don't just develop applications: I also work on deployment and publishing processes, from build to production domain." },

        // Items de herramientas (keys coinciden con data.js)
        'tool.opencode': { es: 'OpenCode', en: 'OpenCode' },
        'tool.opencode.desc': { es: 'Herramienta principal de desarrollo asistido por IA: trabajo con código, proyectos y automatización a partir de un agente en la terminal.', en: 'Main AI-assisted development tool: work with code, projects and automation from a terminal agent.' },
        'tool.openai': { es: 'OpenAI / ChatGPT', en: 'OpenAI / ChatGPT' },
        'tool.openai.desc': { es: 'Apoyo en investigación, análisis, generación y revisión de código, documentación, resolución de problemas y aprendizaje.', en: 'Assistance in research, analysis, code generation and review, documentation, problem solving and learning.' },
        'tool.googlegemini': { es: 'Gemini', en: 'Gemini' },
        'tool.googlegemini.desc': { es: 'Herramienta de IA de apoyo durante el desarrollo; también usada como modelo en proyectos que consumen su API.', en: 'AI assistance tool during development; also used as a model in projects consuming its API.' },
        'tool.openrouter': { es: 'OpenRouter', en: 'OpenRouter' },
        'tool.openrouter.desc': { es: 'Acceso a distintos modelos y APIs de inteligencia artificial desde un solo punto de integración.', en: 'Access to different AI models and APIs from a single integration point.' },
        'tool.vscode': { es: 'Visual Studio Code', en: 'Visual Studio Code' },
        'tool.vscode.desc': { es: 'Editor principal para HTML, CSS, JavaScript, TypeScript y Python.', en: 'Main editor for HTML, CSS, JavaScript, TypeScript and Python.' },
        'tool.powershell': { es: 'Terminal / PowerShell', en: 'Terminal / PowerShell' },
        'tool.powershell.desc': { es: 'Consola diaria en Windows: scripts, git y tareas de automatización.', en: 'Daily console on Windows: scripts, git and automation tasks.' },
        'tool.git': { es: 'Git', en: 'Git' },
        'tool.git.desc': { es: 'Control de versiones: ramas, commits e historial en todos los proyectos.', en: 'Version control: branches, commits and history in all projects.' },
        'tool.github': { es: 'GitHub', en: 'GitHub' },
        'tool.github.desc': { es: 'Repositorios, revisión de código y fuente de verdad de mis proyectos.', en: 'Repositories, code review and source of truth for my projects.' },
        'tool.docker': { es: 'Docker', en: 'Docker' },
        'tool.docker.desc': { es: 'Contenedores y docker-compose para levantar backends con base de datos de forma reproducible.', en: 'Containers and docker-compose to spin up backends with databases reproducibly.' },
        'tool.html5': { es: 'HTML5', en: 'HTML5' },
        'tool.html5.desc': { es: 'Estructura semántica y accesible de cada interfaz.', en: 'Semantic and accessible structure of every interface.' },
        'tool.css': { es: 'CSS3', en: 'CSS3' },
        'tool.css.desc': { es: 'Diseño, layout, sistema de diseño y animaciones.', en: 'Design, layout, design system and animations.' },
        'tool.javascript': { es: 'JavaScript', en: 'JavaScript' },
        'tool.javascript.desc': { es: 'Lógica de interfaz, eventos y comportamiento en cliente.', en: 'Interface logic, events and client-side behavior.' },
        'tool.typescript': { es: 'TypeScript', en: 'TypeScript' },
        'tool.typescript.desc': { es: 'Tipado estático en proyectos React de mayor tamaño.', en: 'Static typing in larger React projects.' },
        'tool.react': { es: 'React', en: 'React' },
        'tool.react.desc': { es: 'Interfaces componentizadas; base de la mayoría de mis proyectos web.', en: 'Componentized interfaces; base of most of my web projects.' },
        'tool.react-native': { es: 'React Native', en: 'React Native' },
        'tool.react-native.desc': { es: 'Aplicaciones móviles multiplataforma con Expo.', en: 'Cross-platform mobile apps with Expo.' },
        'tool.angular': { es: 'Angular', en: 'Angular' },
        'tool.angular.desc': { es: 'Paneles y administradores web con Angular + Bootstrap.', en: 'Web panels and admins with Angular + Bootstrap.' },
        'tool.vite': { es: 'Vite', en: 'Vite' },
        'tool.vite.desc': { es: 'Bundler y servidor de desarrollo con recarga instantánea.', en: 'Bundler and dev server with instant reload.' },
        'tool.tailwindcss': { es: 'Tailwind CSS', en: 'Tailwind CSS' },
        'tool.tailwindcss.desc': { es: 'Sistema de estilos utilitario para interfaces consistentes.', en: 'Utility-first styling system for consistent interfaces.' },
        'tool.bootstrap': { es: 'Bootstrap', en: 'Bootstrap' },
        'tool.bootstrap.desc': { es: 'Grid y componentes en proyectos con Bootstrap.', en: 'Grid and components in Bootstrap projects.' },
        'tool.expo': { es: 'Expo', en: 'Expo' },
        'tool.expo.desc': { es: 'Toolchain de desarrollo y build para apps móviles.', en: 'Development toolchain and build for mobile apps.' },
        'tool.python': { es: 'Python', en: 'Python' },
        'tool.python.desc': { es: 'Backend, scripts, bots y automatización.', en: 'Backend, scripts, bots and automation.' },
        'tool.fastapi': { es: 'FastAPI', en: 'FastAPI' },
        'tool.fastapi.desc': { es: 'APIs REST en Python con SQLAlchemy.', en: 'REST APIs in Python with SQLAlchemy.' },
        'tool.nodedotjs': { es: 'Node.js', en: 'Node.js' },
        'tool.nodedotjs.desc': { es: 'Backend y herramientas en el ecosistema JavaScript.', en: 'Backend and tooling in the JavaScript ecosystem.' },
        'tool.nestjs': { es: 'NestJS', en: 'NestJS' },
        'tool.nestjs.desc': { es: 'APIs estructuradas con módulos, guards, JWT y WebSockets.', en: 'Structured APIs with modules, guards, JWT and WebSockets.' },
        'tool.postgresql': { es: 'PostgreSQL', en: 'PostgreSQL' },
        'tool.postgresql.desc': { es: 'Base de datos principal en los backends con psycopg2/SQLAlchemy.', en: 'Main database in backends with psycopg2/SQLAlchemy.' },
        'tool.prisma': { es: 'Prisma', en: 'Prisma' },
        'tool.prisma.desc': { es: 'ORM con esquema tipado y migraciones.', en: 'ORM with typed schema and migrations.' },
        'tool.vercel': { es: 'Vercel', en: 'Vercel' },
        'tool.vercel.desc': { es: 'Despliegue continuo de frontends con dominio propio.', en: 'Continuous frontend deployment with custom domain.' },
        'tool.netlify': { es: 'Netlify', en: 'Netlify' },
        'tool.netlify.desc': { es: 'Publicación de sitios estáticos con despliegue automático.', en: 'Static site publishing with automatic deployment.' },
        'tool.github-pages': { es: 'GitHub Pages', en: 'GitHub Pages' },
        'tool.github-pages.desc': { es: 'Publicación directa desde el repositorio.', en: 'Direct publishing from the repository.' },
        'tool.eas': { es: 'Expo / EAS', en: 'Expo / EAS' },
        'tool.eas.desc': { es: 'Compilación y distribución de apps móviles con EAS Build.', en: 'Mobile app compilation and distribution with EAS Build.' },

        // Certificados
        'cert.zoom': { es: 'Ampliar', en: 'Enlarge' },
        'cert.verify': { es: 'Verificar certificado', en: 'Verify certificate' },

        // Certificados (claves por índice de js/data.js)
        'cert.0.title': { es: 'Bootcamp Programación Nivel Básico', en: 'Basic Level Programming Bootcamp' },
        'cert.0.institution': { es: 'Ministerio TIC · IU Training', en: 'Ministry of ICT · IU Training' },
        'cert.0.date': { es: '16 de julio de 2026', en: 'July 16, 2026' },
        'cert.0.desc': { es: 'Bootcamp de 159 horas con IU Training, la Universidad de Antioquia, la Universidad de Caldas y Ubicua Technology.', en: '159-hour bootcamp with IU Training, the University of Antioquia, the University of Caldas and Ubicua Technology.' },

        'cert.1.title': { es: 'Hackathon — Certificado de participación', en: 'Hackathon — Certificate of participation' },
        'cert.1.institution': { es: 'IU Training · Talento Tech Región 2', en: 'IU Training · Talento Tech Region 2' },
        'cert.1.date': { es: '26 y 27 de junio de 2026', en: 'June 26–27, 2026' },
        'cert.1.desc': { es: 'Hackathon de 24 horas en modalidad presencial en Medellín y virtual en Caldas, Antioquia, Quindío, Chocó y Risaralda.', en: '24-hour hackathon held in person in Medellín and virtually in Caldas, Antioquia, Quindío, Chocó and Risaralda.' },

        'cert.2.title': { es: 'Colombia 5.0 — Agentes de IA y Automatización de Procesos', en: 'Colombia 5.0 — AI Agents and Process Automation' },
        'cert.2.institution': { es: 'Ministerio TIC · Canal Trece · UDISTAJE', en: 'Ministry of ICT · Canal Trece · UDISTAJE' },
        'cert.2.date': { es: '13 de mayo de 2026', en: 'May 13, 2026' },
        'cert.2.desc': { es: 'Taller de 3 horas dentro del Encuentro de Ecosistemas de Innovación Digital – Colombia 5.0.', en: '3-hour workshop within the Digital Innovation Ecosystems Meeting – Colombia 5.0.' },

        'cert.3.title': { es: 'Exploración de IoT con Cisco Packet Tracer', en: 'IoT Exploration with Cisco Packet Tracer' },
        'cert.3.date': { es: '11 de febrero de 2026', en: 'February 11, 2026' },

        'cert.4.title': { es: 'Explorando redes con Cisco Packet Tracer', en: 'Exploring Networks with Cisco Packet Tracer' },
        'cert.4.date': { es: '11 de febrero de 2026', en: 'February 11, 2026' },

        'cert.5.title': { es: 'Introducción a Cisco Packet Tracer', en: 'Introduction to Cisco Packet Tracer' },
        'cert.5.date': { es: '11 de febrero de 2026', en: 'February 11, 2026' },

        'cert.6.title': { es: 'Ética Profesional', en: 'Professional Ethics' },
        'cert.6.institution': { es: 'COPNIA — Consejo Profesional Nacional de Ingeniería', en: 'COPNIA — National Professional Council of Engineering' },
        'cert.6.date': { es: '1 de diciembre de 2022', en: 'December 1, 2022' },
        'cert.6.desc': { es: 'Certificación de 36 horas.', en: '36-hour certification.' },

        // Contacto
        'contact.lead': { es: 'El canal más directo es el correo. También encuentras el resto de perfiles cuando están publicados.', en: 'The most direct channel is email. You also find the rest of profiles when they are published.' },
        'contact.fact.location': { es: 'Ubicación', en: 'Location' },
        'contact.fact.location.value': { es: 'Colombia', en: 'Colombia' },
        'contact.fact.profile': { es: 'Perfil', en: 'Profile' },
        'contact.fact.profile.value': { es: 'Estudiante · Desarrollador en formación', en: 'Student · Developer in training' },
        'form.label.name': { es: 'Nombre', en: 'Name' },
        'form.label.email': { es: 'Correo', en: 'Email' },
        'form.label.subject': { es: 'Asunto', en: 'Subject' },
        'form.label.message': { es: 'Mensaje', en: 'Message' },
        'form.error.name': { es: 'Indica tu nombre.', en: 'Enter your name.' },
        'form.error.email': { es: 'Introduce un correo válido.', en: 'Enter a valid email.' },
        'form.error.message': { es: 'Escribe un mensaje.', en: 'Write a message.' },
        'form.btn.submit': { es: 'Preparar mensaje', en: 'Prepare message' },
        'form.hint': { es: 'Se abrirá tu aplicación de correo con el mensaje ya escrito. Nada se envía hasta que tú lo confirmes.', en: 'Your email app will open with the message ready. Nothing is sent until you confirm.' },
        'form.status.noemail': { es: 'El correo de contacto no está disponible en este momento.', en: 'The contact email is not available right now.' },
        'form.status.sent': { es: 'Tu aplicación de correo debería haberse abierto con el mensaje listo. Si no fue así, usa el enlace de correo de esta sección.', en: 'Your email app should have opened with the message ready. If not, use the email link in this section.' },

        // Footer
        'footer.tagline': { es: 'Estudiante de Telecomunicaciones e Informática. Desarrollo web, UX/UI y software en construcción constante.', en: 'Telecommunications & Computer Engineering student. Web development, UX/UI and software under constant construction.' },
        'footer.sections': { es: 'Secciones', en: 'Sections' },
        'footer.work': { es: 'Trabajo', en: 'Work' },
        'footer.work.projects': { es: 'Proyectos publicados', en: 'Published projects' },
        'footer.work.skills': { es: 'Áreas de especialización', en: 'Areas of expertise' },
        'footer.work.journey': { es: 'Formación', en: 'Education' },
        'footer.work.cv': { es: 'Descargar CV', en: 'Download CV' },
        'footer.copyright': { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
        'footer.stack': { es: 'HTML · CSS · JavaScript — sin frameworks.', en: 'HTML · CSS · JavaScript — no frameworks.' },

        // Scroll top
        'scrolltop.label': { es: 'Volver arriba', en: 'Back to top' },

        // Skip link
        'skip.link': { es: 'Saltar al contenido', en: 'Skip to content' },

        // Lightbox / dialogs
        'dialog.close': { es: 'Cerrar', en: 'Close' },
        'dialog.close.detail': { es: 'Cerrar detalle', en: 'Close detail' },
        'dialog.demo': { es: 'Ver demo', en: 'View demo' },
        'dialog.repo': { es: 'Código', en: 'Code' },
        'dialog.preview': { es: 'Vista previa del despliegue', en: 'Deployment preview' },
        'dialog.preview2': { es: 'Otra versión', en: 'Another version' },
        'dialog.newtab': { es: '(se abre en una pestaña nueva)', en: '(opens in a new tab)' },

        // SEO / meta
        'meta.title': { es: 'Dairon Orejuela — Portafolio de desarrollo web y software', en: 'Dairon Orejuela — Web & software development portfolio' },
        'meta.description': { es: 'Portafolio de Dairon Orejuela, estudiante de Ingeniería de Telecomunicaciones e Informática orientado al desarrollo web, UX/UI y software.', en: 'Portfolio of Dairon Orejuela, Telecommunications & Computer Engineering student focused on web development, UX/UI and software.' },
        'meta.og.title': { es: 'Dairon Orejuela — Portafolio de desarrollo web y software', en: 'Dairon Orejuela — Web & software development portfolio' },
        'meta.og.description': { es: 'Estudiante de Ingeniería de Telecomunicaciones e Informática orientado al desarrollo web, UX/UI y software. Proyectos, capacidades y contacto.', en: 'Telecommunications & Computer Engineering student focused on web development, UX/UI and software. Projects, skills and contact.' },
        'og.locale': { es: 'es_CO', en: 'en_US' },

        // Language switcher
        'lang.current': { es: 'ES', en: 'EN' },
        'lang.toggle': { es: 'Cambiar a inglés', en: 'Switch to Spanish' },

        // Pantalla de carga (js/loader.js)
        'loader.loading': { es: 'Cargando', en: 'Loading' },
        'loader.opening': { es: 'Abriendo', en: 'Opening' },
        'loader.switching': { es: 'Cambiando idioma', en: 'Switching language' },

        // ===== Contenido actualizado / ampliado =====
        'brand.home': { es: 'Dairon Orejuela — volver al inicio', en: 'Dairon Orejuela — back to top' },
        'nav.aria': { es: 'Navegación principal', en: 'Main navigation' },
        'nav.open': { es: 'Abrir menú', en: 'Open menu' },
        'nav.close': { es: 'Cerrar menú', en: 'Close menu' },
        'theme.toggle': { es: 'Alternar tema claro u oscuro', en: 'Toggle light or dark theme' },

        'hero.rotator.aria': { es: 'Desarrollo web, React, Angular y Vue.js, Python y FastAPI, SQL y bases de datos, redes, desarrollo asistido por IA', en: 'Web development, React, Angular and Vue.js, Python and FastAPI, SQL and databases, networking, AI-assisted development' },
        'hero.legend.web': { es: 'Web', en: 'Web' },
        'hero.legend.ai': { es: 'IA', en: 'AI' },
        'hero.legend.data': { es: 'Datos', en: 'Data' },
        'hero.legend.net': { es: 'Redes', en: 'Networks' },
        'hero.links.aria': { es: 'Perfiles y contacto', en: 'Profiles and contact' },
        'hero.media.aria': { es: 'Ficha de perfil', en: 'Profile card' },
        // Etiquetas de js/hero-stats.js: el bloque .hero-stats ya no está en la
        // página, pero el script sigue cargado (no-op) y las referencia.
        'stats.projects': { es: 'Proyectos publicados', en: 'Published projects' },
        'stats.certificates': { es: 'Certificados', en: 'Certificates' },
        'stats.studyYears': { es: 'Años de estudio', en: 'Years of study' },
        'marquee.aria': { es: 'Tecnologías y herramientas que uso', en: 'Technologies and tools I use' },

        'perfil.lead': { es: 'Estudiante de octavo semestre de Ingeniería en Telecomunicaciones e Informática y desarrollador de software, enfocado en el desarrollo web, la creación de aplicaciones y el diseño de soluciones digitales.', en: 'Eighth-semester Telecommunications & Computer Engineering student and software developer, focused on web development, application creation and digital solution design.' },
        'perfil.p2': { es: 'He trabajado en proyectos personales y académicos con React, Angular, Vue.js, JavaScript, TypeScript, Python y FastAPI, además de bases de datos como MySQL y Supabase. También tengo conocimientos en redes y telecomunicaciones con Cisco Packet Tracer, y en entornos de desarrollo con Linux, Docker, Git, GitHub y Postman.', en: 'I have worked on personal and academic projects with React, Angular, Vue.js, JavaScript, TypeScript, Python and FastAPI, as well as databases such as MySQL and Supabase. I also have knowledge of networking and telecommunications with Cisco Packet Tracer, and development environments with Linux, Docker, Git, GitHub and Postman.' },
        'perfil.p3': { es: 'La inteligencia artificial forma parte importante de mi flujo de trabajo: la uso con ChatGPT, Claude, Gemini y otras herramientas para investigar, analizar problemas, revisar código, depurar errores y mejorar la documentación, manteniendo siempre el análisis y la validación de las soluciones.', en: 'Artificial intelligence is an important part of my workflow: I use it with ChatGPT, Claude, Gemini and other tools to research, analyze problems, review code, debug errors and improve documentation, always keeping the analysis and validation of solutions.' },
        'perfil.p4': { es: 'Antes de la universidad obtuve el Tecnólogo en Desarrollo de Software (SENA, 2022). Hoy busco seguir creciendo, participar en proyectos tecnológicos y desarrollar soluciones que combinen funcionalidad, innovación y buen diseño.', en: 'Before university I earned the Software Development Technologist degree (SENA, 2022). Today I want to keep growing, take part in technology projects and build solutions that combine functionality, innovation and good design.' },

        'section.ia': { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
        'section.ia.title': { es: 'IA aplicada al desarrollo', en: 'AI applied to development' },
        'section.ia.lede': { es: 'Integro herramientas de IA de manera activa en mi flujo de trabajo como desarrollador: no como sustituto del aprendizaje técnico, sino como amplificadores de productividad.', en: 'I actively integrate AI tools into my workflow as a developer: not as a substitute for technical learning, but as productivity amplifiers.' },
        'ai.brands.aria': { es: 'Herramientas de IA que uso', en: 'AI tools I use' },
        'ai.card.code.title': { es: 'Código', en: 'Code' },
        'ai.card.code.desc': { es: 'Generación, revisión y refactorización en JavaScript, TypeScript, Python y SQL.', en: 'Generation, review and refactoring in JavaScript, TypeScript, Python and SQL.' },
        'ai.card.research.title': { es: 'Investigación', en: 'Research' },
        'ai.card.research.desc': { es: 'Tecnologías, frameworks y mejores prácticas, de forma guiada y eficiente.', en: 'Technologies, frameworks and best practices, in a guided and efficient way.' },
        'ai.card.debug.title': { es: 'Depuración', en: 'Debugging' },
        'ai.card.debug.desc': { es: 'Análisis de stack traces, identificación de causas raíz y evaluación de soluciones.', en: 'Stack trace analysis, root cause identification and solution evaluation.' },
        'ai.card.docs.title': { es: 'Documentación', en: 'Documentation' },
        'ai.card.docs.desc': { es: 'READMEs, especificaciones de API y comentarios de código.', en: 'READMEs, API specifications and code comments.' },
        'ai.card.architecture.title': { es: 'Arquitectura', en: 'Architecture' },
        'ai.card.architecture.desc': { es: 'Exploración y evaluación de alternativas de implementación.', en: 'Exploration and evaluation of implementation alternatives.' },
        'ai.card.automation.title': { es: 'Automatización', en: 'Automation' },
        'ai.card.automation.desc': { es: 'Optimización de procesos y automatización de tareas repetitivas.', en: 'Process optimization and automation of repetitive tasks.' },
        'ai.flow.kicker': { es: 'Del problema a la solución', en: 'From problem to solution' },
        'ai.flow.title': { es: 'Ejemplo: depurar un error con IA', en: 'Example: debugging an error with AI' },
        'ai.flow.lede': { es: 'Un flujo real de trabajo, paso a paso. La IA acelera la investigación; las decisiones y la validación final son mías.', en: 'A real workflow, step by step. AI speeds up research; the decisions and final validation are mine.' },
        'ai.flow.step1.title': { es: 'Reproducir el fallo', en: 'Reproduce the failure' },
        'ai.flow.step1.desc': { es: 'Aíslo el caso, leo el mensaje de error y reúno el contexto mínimo: entrada, salida esperada y stack trace.', en: 'I isolate the case, read the error message and gather the minimum context: input, expected output and stack trace.' },
        'ai.flow.step2.title': { es: 'Formular la consulta', en: 'Formulate the query' },
        'ai.flow.step2.desc': { es: 'Comparto el fragmento relevante y pregunto por causas posibles, sin pedir una solución a ciegas.', en: 'I share the relevant snippet and ask about possible causes, without asking for a blind fix.' },
        'ai.flow.step3.title': { es: 'Contrastar hipótesis', en: 'Test the hypotheses' },
        'ai.flow.step3.desc': { es: 'Reviso cada propuesta contra el código real, descarto lo que no encaja y aplico el cambio más pequeño.', en: 'I check each proposal against the real code, discard what does not fit and apply the smallest change.' },
        'ai.flow.step4.title': { es: 'Validar la solución', en: 'Validate the solution' },
        'ai.flow.step4.desc': { es: 'Ejecuto las pruebas, reviso efectos secundarios y documento la causa y la corrección.', en: 'I run the tests, check side effects and document the cause and the fix.' },
        'ai.flow.foot': { es: 'Validación final y responsabilidad: Dairon Orejuela.', en: 'Final validation and responsibility: Dairon Orejuela.' },

        'projects.filter.aria': { es: 'Filtrar proyectos por categoría', en: 'Filter projects by category' },
        'contact.links.aria': { es: 'Perfiles y medios de contacto', en: 'Profiles and contact channels' },
        'link.github': { es: 'GitHub', en: 'GitHub' },
        'link.linkedin': { es: 'LinkedIn', en: 'LinkedIn' },
        'link.email': { es: 'Correo', en: 'Email' },
        'form.subject.default': { es: 'Mensaje desde tu portafolio', en: 'Message from your portfolio' },

        'tools.tabs.aria': { es: 'Herramientas y tecnologías', en: 'Tools and technologies' },
        'tools.view.aria': { es: 'Modo de vista', en: 'View mode' },
        'tools.wheel.aria': { es: 'Ruleta de herramientas', en: 'Tools wheel' },
        'tools.wheel.roledescription': { es: 'ruleta', en: 'wheel' },
        'tools.wheel.hint': { es: 'Usa las flechas izquierda y derecha.', en: 'Use the left and right arrow keys.' },
        'tools.wheel.prev': { es: 'Herramienta anterior', en: 'Previous tool' },
        'tools.wheel.next': { es: 'Herramienta siguiente', en: 'Next tool' },
        'tools.wheel.spin': { es: 'Girar ruleta', en: 'Spin wheel' },

        'footer.tagline': { es: 'Desarrollo web, software y soluciones digitales con atención al detalle.', en: 'Web development, software and digital solutions with attention to detail.' },
        'footer.cta': { es: '¿Hablamos?', en: "Let's talk?" },
        'footer.status': { es: 'Abierto a oportunidades', en: 'Open to opportunities' },
        'footer.social.aria': { es: 'Perfiles y contacto', en: 'Profiles and contact' },
        'footer.top': { es: 'Volver arriba', en: 'Back to top' },

        // Áreas actualizadas / nuevas
        'area.web.items': { es: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Next.js'], en: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Next.js'] },
        'area.net.desc': { es: 'Formación universitaria en curso en Ingeniería de Telecomunicaciones e Informática, base técnica sobre la que se apoya mi trabajo en software.', en: 'Ongoing university education in Telecommunications & Computer Engineering, the technical foundation supporting my software work.' },
        'area.net.items': { es: ['TCP/IP', 'VLAN', 'DHCP', 'Subnetting y VLSM', 'Routing estático', 'IoT'], en: ['TCP/IP', 'VLAN', 'DHCP', 'Subnetting & VLSM', 'Static routing', 'IoT'] },
        'area.net.note': { es: 'En curso', en: 'In progress' },
        'area.data.title': { es: 'Bases de datos', en: 'Databases' },
        'area.data.desc': { es: 'Diseño de tablas y relaciones, consultas SQL y bases de datos conectadas a aplicaciones web, desde proyectos académicos hasta backends desplegados.', en: 'Table and relationship design, SQL queries and databases connected to web applications, from academic projects to deployed backends.' },
        'area.data.items': { es: ['MySQL', 'SQL', 'Supabase', 'SQLite'], en: ['MySQL', 'SQL', 'Supabase', 'SQLite'] },
        'area.ux.items': { es: ['Diseño responsive', 'Wireframes', 'Prototipos', 'Usabilidad'], en: ['Responsive Design', 'Wireframing', 'Prototyping', 'Usability'] },
        'area.ai.title': { es: 'IA aplicada al desarrollo', en: 'AI applied to development' },
        'area.ai.desc': { es: 'Integro la IA en mi flujo diario como amplificador de productividad: investigar, revisar código, depurar errores y documentar, sin reemplazar el aprendizaje técnico.', en: 'I integrate AI into my daily workflow as a productivity amplifier: research, code review, debugging and documentation, without replacing technical learning.' },
        'area.ai.items': { es: ['ChatGPT', 'Claude', 'Gemini', 'OpenCode', 'DeepSeek'], en: ['ChatGPT', 'Claude', 'Gemini', 'OpenCode', 'DeepSeek'] },

        // Proyectos nuevos / fusionados
        'project.barberia-jacob.title': { es: 'Barbería Jacob', en: 'Barbería Jacob' },
        'project.barberia-jacob.desc': { es: 'Sitio de barbería en Medellín con servicios, tienda, promociones, galería, horarios, reserva de cita en línea y panel administrativo.', en: 'Barbershop website in Medellín with services, shop, promotions, gallery, opening hours, online appointment booking and an admin panel.' },
        'project.barberia-jacob.category': { es: 'Sitio y reservas', en: 'Website & booking' },
        'project.barberia-jacob.context': { es: 'Barbería en Villanueva · Medellín', en: 'Barbershop in Villanueva · Medellín' },

        'project.ingenio-digital.title': { es: 'Ingenio Digital', en: 'Ingenio Digital' },
        'project.ingenio-digital.desc': { es: 'Sitio corporativo de Ingenio Digital: presentación de la organización, servicios, proyectos desplegados y canales de contacto.', en: 'Ingenio Digital corporate website: organization overview, services, deployed projects and contact channels.' },
        'project.ingenio-digital.category': { es: 'Sitio corporativo', en: 'Corporate website' },
        'project.ingenio-digital.context': { es: 'Organización tecnológica', en: 'Technology organization' },

        'project.emergencias-quibdo.title': { es: 'Emergencias Quibdó', en: 'Emergencias Quibdó' },
        'project.emergencias-quibdo.desc': { es: 'Formulario de caracterización de emergencias en Quibdó: ubicación GPS, datos del hogar, estado de la vivienda, necesidades, prioridad y evidencia fotográfica.', en: 'Emergency assessment form for Quibdó: GPS location, household data, housing condition, needs, priority and photo evidence.' },
        'project.emergencias-quibdo.category': { es: 'Aplicación de campo', en: 'Field application' },
        'project.emergencias-quibdo.context': { es: 'Caracterización en tiempo real', en: 'Real-time assessment' },

        'project.sistema-asistencia.title': { es: 'Sistema de Asistencia Universitaria', en: 'University Attendance System' },
        'project.sistema-asistencia.desc': { es: 'Sistema de registro y control de asistencia universitaria para estudiantes, docentes y representantes, con acceso por roles y seguimiento de clases.', en: 'University attendance registration and control system for students, teachers and representatives, with role-based access and class tracking.' },
        'project.sistema-asistencia.category': { es: 'Sistema académico', en: 'Academic system' },
        'project.sistema-asistencia.context': { es: 'Proyecto académico', en: 'Academic project' },

        'project.sistema-inventario.title': { es: 'Sistema de Inventario y Ventas', en: 'Inventory & Sales System' },
        'project.sistema-inventario.desc': { es: 'Sistema de inventario con gestión de ventas para un negocio de panadería, con diseño de base de datos y lógica de negocio.', en: 'Inventory system with sales management for a bakery business, including database design and business logic.' },
        'project.sistema-inventario.category': { es: 'Sistema académico', en: 'Academic system' },
        'project.sistema-inventario.context': { es: 'Proyecto académico', en: 'Academic project' },

        // Trayectoria actualizada
        'timeline.0.org': { es: 'Universidad Tecnológica del Chocó (UTCH)', en: 'Universidad Tecnológica del Chocó (UTCH)' },
        'timeline.0.desc': { es: 'Programa con énfasis en redes de telecomunicaciones, sistemas de información, electrónica y desarrollo de software.', en: 'Program with emphasis on telecommunications networks, information systems, electronics and software development.' },
        'timeline.1.org': { es: 'SENA', en: 'SENA' },
        'timeline.1.period': { es: '2022', en: '2022' },
        'timeline.1.desc': { es: 'Tecnología en Desarrollo de Software.', en: 'Software Development Technology.' },
        'timeline.2.title': { es: 'Inmersión Inteligencia Artificial en la Práctica', en: 'Artificial Intelligence in Practice Immersion' },
        'timeline.2.org': { es: 'Daxus Latam · Participación · 8 h', en: 'Daxus Latam · Participation · 8 h' },
        'timeline.2.period': { es: 'Oct. 2026', en: 'Oct. 2026' },
        'timeline.3.title': { es: 'Fundamentos de la Ciberseguridad', en: 'Cybersecurity Fundamentals' },
        'timeline.3.org': { es: 'Google / Coursera', en: 'Google / Coursera' },
        'timeline.3.period': { es: 'Dic. 2024', en: 'Dec. 2024' },
        'timeline.4.title': { es: 'Web Contenedor V2', en: 'Web Contenedor V2' },
        'timeline.4.org': { es: 'Proyecto personal', en: 'Personal project' },
        'timeline.5.title': { es: 'AtratoCentinela AI', en: 'AtratoCentinela AI' },
        'timeline.5.org': { es: 'Hackathon Chocó', en: 'Chocó Hackathon' },
        'timeline.6.title': { es: 'Dedicación Eterna', en: 'Dedicación Eterna' },
        'timeline.6.org': { es: 'Proyecto personal', en: 'Personal project' },
        'timeline.7.title': { es: 'El Mundo de las Vocales', en: 'The World of Vowels' },
        'timeline.7.org': { es: 'Proyecto de enseñanza', en: 'Teaching project' },

        // Herramientas añadidas
        'tools.group.net': { es: 'Redes', en: 'Networking' },
        'tools.group.net.note': { es: 'Formación en redes con Cisco Networking Academy y la Ingeniería de Telecomunicaciones: del direccionamiento IP a la simulación de redes e IoT.', en: 'Networking training with Cisco Networking Academy and Telecommunications Engineering: from IP addressing to network and IoT simulation.' },
        'tools.group.productivity': { es: 'Productividad', en: 'Productivity' },
        'tool.claude': { es: 'Claude', en: 'Claude' },
        'tool.claude.desc': { es: 'Generación, revisión y refactorización de código, y apoyo en investigación y documentación técnica.', en: 'Code generation, review and refactoring, plus support for research and technical documentation.' },
        'tool.deepseek': { es: 'DeepSeek', en: 'DeepSeek' },
        'tool.deepseek.desc': { es: 'Herramienta de IA de apoyo para generar y revisar código en JavaScript, TypeScript, Python y SQL.', en: 'AI assistance tool to generate and review code in JavaScript, TypeScript, Python and SQL.' },
        'tool.linux': { es: 'Linux', en: 'Linux' },
        'tool.linux.desc': { es: 'Entorno de trabajo y línea de comandos para desarrollo e infraestructura.', en: 'Work environment and command line for development and infrastructure.' },
        'tool.mysql': { es: 'MySQL', en: 'MySQL' },
        'tool.mysql.desc': { es: 'Bases de datos relacionales: diseño de tablas, relaciones y consultas SQL.', en: 'Relational databases: table design, relationships and SQL queries.' },
        'tool.supabase': { es: 'Supabase', en: 'Supabase' },
        'tool.supabase.desc': { es: 'Base de datos y backend como servicio para aplicaciones web.', en: 'Database and backend as a service for web applications.' },
        'tool.sqlite': { es: 'SQLite', en: 'SQLite' },
        'tool.sqlite.desc': { es: 'Base de datos ligera para proyectos y prototipos.', en: 'Lightweight database for projects and prototypes.' },
        'tool.cisco': { es: 'Cisco Packet Tracer', en: 'Cisco Packet Tracer' },
        'tool.cisco.desc': { es: 'Simulación y configuración de redes e IoT.', en: 'Network and IoT simulation and configuration.' },
        'tool.postman': { es: 'Postman', en: 'Postman' },
        'tool.postman.desc': { es: 'Pruebas y documentación de APIs REST durante el desarrollo.', en: 'REST API testing and documentation during development.' },
        'tool.nextdotjs': { es: 'Next.js', en: 'Next.js' },
        'tool.nextdotjs.desc': { es: 'Framework de React para aplicaciones web con renderizado en servidor.', en: 'React framework for web applications with server-side rendering.' },
        'tool.vuedotjs': { es: 'Vue.js', en: 'Vue.js' },
        'tool.vuedotjs.desc': { es: 'Framework de interfaces reactivas que estoy explorando.', en: 'Reactive interface framework I am exploring.' },
        'tool.tcpip': { es: 'TCP/IP', en: 'TCP/IP' },
        'tool.tcpip.desc': { es: 'Fundamentos de direccionamiento y comunicación entre redes.', en: 'Fundamentals of addressing and communication between networks.' },
        'tool.vlan': { es: 'VLAN y DHCP', en: 'VLAN & DHCP' },
        'tool.vlan.desc': { es: 'Segmentación de redes y asignación dinámica de direcciones.', en: 'Network segmentation and dynamic address assignment.' },
        'tool.vlsm': { es: 'Subnetting y VLSM', en: 'Subnetting & VLSM' },
        'tool.vlsm.desc': { es: 'Diseño de subredes y direccionamiento eficiente.', en: 'Subnet design and efficient addressing.' },
        'tool.routing': { es: 'Routing estático', en: 'Static routing' },
        'tool.routing.desc': { es: 'Configuración de rutas estáticas entre redes.', en: 'Static route configuration between networks.' },
        'tool.excel': { es: 'Microsoft Excel', en: 'Microsoft Excel' },
        'tool.excel.desc': { es: 'Organización y análisis de datos en hojas de cálculo.', en: 'Data organization and analysis in spreadsheets.' },
        'tool.googlesheets': { es: 'Google Sheets', en: 'Google Sheets' },
        'tool.googlesheets.desc': { es: 'Hojas de cálculo colaborativas.', en: 'Collaborative spreadsheets.' },
        'tool.trello': { es: 'Trello', en: 'Trello' },
        'tool.trello.desc': { es: 'Organización de tareas y seguimiento de proyectos.', en: 'Task organization and project tracking.' },
        'tool.notion': { es: 'Notion', en: 'Notion' },
        'tool.notion.desc': { es: 'Notas, documentación y organización personal.', en: 'Notes, documentation and personal organization.' },
        'tool.canva': { es: 'Canva', en: 'Canva' },
        'tool.canva.desc': { es: 'Diseño de piezas gráficas y presentaciones.', en: 'Graphic design pieces and presentations.' },
        'tool.capcut': { es: 'CapCut', en: 'CapCut' },
        'tool.capcut.desc': { es: 'Edición de video.', en: 'Video editing.' },

        'cert.3.institution': { es: 'Cisco Networking Academy', en: 'Cisco Networking Academy' },
        'cert.4.institution': { es: 'Cisco Networking Academy', en: 'Cisco Networking Academy' },
        'cert.5.institution': { es: 'Cisco Networking Academy', en: 'Cisco Networking Academy' },
    };

    // Idioma actual (por defecto ES, o el guardado)
    function getInitialLang() {
        try {
            var saved = localStorage.getItem('lang');
            if (saved === 'es' || saved === 'en') return saved;
        } catch (e) { /* noop */ }
        // Fallback: preferencia del navegador
        var nav = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
        return nav.startsWith('en') ? 'en' : 'es';
    }

    var currentLang = getInitialLang();

    function setLang(lang) {
        if (lang !== 'es' && lang !== 'en') return;
        if (lang === currentLang) return;

        currentLang = lang;
        try { localStorage.setItem('lang', lang); } catch (e) { /* noop */ }

        if (typeof document !== 'undefined') {
            document.documentElement.lang = lang;
        }

        // Start loading animation
        showLanguageLoader();

        try {
            // Update all translated elements immediately
            updatePageTranslations();

            // Update meta tags
            updateMetaTags();

            // Avisar al resto de scripts (render dinámico, filtros, etc.)
            if (typeof document !== 'undefined') {
                document.dispatchEvent(new CustomEvent('languagechange', {
                    detail: { lang: lang }
                }));
            }
        } finally {
            // Hide loading animation after short delay, even if a helper fails
            setTimeout(hideLanguageLoader, 300);
        }
    }

    function toggleLang() {
        setLang(currentLang === 'es' ? 'en' : 'es');
    }

    var warnedKeys = {};

    function canWarn() {
        if (typeof location === 'undefined') return false;
        if (location.protocol === 'file:') return true;
        return /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname || '');
    }

    function warnMissing(key) {
        if (!canWarn() || warnedKeys[key]) return;
        warnedKeys[key] = true;
        if (window.console && console.warn) {
            console.warn('[i18n] Falta la clave «' + key + '»; se usa el texto en español.');
        }
    }

    function t(key, fallback) {
        var entry = TRANSLATIONS[key];
        if (!entry) {
            warnMissing(key);
            return fallback !== undefined ? fallback : '';
        }

        var value = entry[currentLang];
        if (value == null || value === '' || (Array.isArray(value) && !value.length)) {
            value = entry.es;
        }
        if (value == null || value === '' || (Array.isArray(value) && !value.length)) {
            warnMissing(key);
            return fallback !== undefined ? fallback : '';
        }
        return value;
    }

    /* Etiquetas de tecnología que no son nombres propios y necesitan
       traducción (el resto se muestra tal cual, como React o MySQL). */
    function translateTech(name) {
        switch (name) {
            case 'Desarrollo web': return t('tech.web', name);
            case 'Bases de datos relacionales': return t('tech.relational', name);
            case 'Integración con IA': return t('tech.ai', name);
            default: return name;
        }
    }

    function originalOf(el) {
        if (!el.__i18nOriginal) {
            el.__i18nOriginal = { text: el.textContent, attrs: {} };
        }
        return el.__i18nOriginal;
    }

    function updatePageTranslations() {
        if (typeof document === 'undefined') return;

        var i18nElements = document.querySelectorAll('[data-i18n]');
        i18nElements.forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            var attr = el.getAttribute('data-i18n-attr');
            var original = originalOf(el);

            if (attr) {
                // Varias claves separadas por «|» se emparejan por orden con los
                // atributos de data-i18n-attr; una sola clave se aplica a todos.
                var keys = key.indexOf('|') !== -1 ? key.split('|') : null;
                attr.split(/\s+/).filter(Boolean).forEach(function (name, i) {
                    var itemKey = keys ? (keys[i] || keys[keys.length - 1]) : key;
                    if (!(name in original.attrs)) {
                        original.attrs[name] = el.getAttribute(name) || '';
                    }
                    var value = t(itemKey, original.attrs[name]);
                    if (value !== '') el.setAttribute(name, value);
                });
            } else {
                var text = t(key, original.text);
                if (text !== '') el.textContent = text;
            }
        });

        updateOtherDynamicTranslations();
        updateLanguageToggle();
    }
    
    function updateNavigationTranslations() {
        var navMap = {
            '#perfil': 'nav.perfil',
            '#capacidades': 'nav.capacidades',
            '#proyectos': 'nav.proyectos',
            '#trayectoria': 'nav.trayectoria',
            '#certificados': 'nav.certificados',
            '#herramientas': 'nav.herramientas',
            '#contacto': 'nav.contacto'
        };
        
        var navLinks = document.querySelectorAll('.nav-link, .footer-nav-link');
        navLinks.forEach(function(link) {
            var href = link.getAttribute('href');
            if (navMap[href]) {
                link.textContent = t(navMap[href]);
            }
        });
    }
    
    function updateHeroSpecTranslations() {
        var specHead = document.querySelector('.spec-head');
        if (specHead) {
            var focusSpan = specHead.querySelector('span:first-child');
            if (focusSpan) focusSpan.textContent = t('hero.spec.card');
            var profileSpan = specHead.querySelector('span:last-child');
            if (profileSpan) profileSpan.textContent = t('nav.perfil');
        }
        
        var specRows = document.querySelectorAll('.spec-row');
        if (specRows.length >= 3) {
            specRows[0].querySelector('dt').textContent = t('hero.spec.focus');
            specRows[0].querySelector('dd').textContent = t('hero.spec.focus.value');
            specRows[1].querySelector('dt').textContent = t('hero.spec.location');
            specRows[1].querySelector('dd').textContent = t('hero.spec.location.value');
            specRows[2].querySelector('dt').textContent = t('hero.spec.status');
            specRows[2].querySelector('dd').textContent = t('hero.spec.status.value');
        }
        
        var specCta = document.querySelector('.spec-foot');
        if (specCta) {
            var ctaText = specCta.querySelector('span');
            if (ctaText) ctaText.textContent = t('hero.spec.cta');
        }
    }
    
    function updateProjectFiltersTranslations() {
        // Project filters are generated dynamically by js/project-filters.js
        // This function would update any existing filter text
    }
    
    function updateToolTabsTranslations() {
        // Tool tabs are generated dynamically by js/tools-tabs.js
        // This function would update any existing tab text
    }
    
    function updateFooterTranslations() {
        var footerSections = document.querySelectorAll('[data-i18n="footer.sections"]');
        footerSections.forEach(function(el) {
            el.textContent = t('footer.sections');
        });
        
        var footerWork = document.querySelectorAll('[data-i18n="footer.work"]');
        footerWork.forEach(function(el) {
            el.textContent = t('footer.work');
        });
    }
    
    function updateFormTranslations() {
        var formLabels = document.querySelectorAll('[data-i18n^="form.label"]');
        formLabels.forEach(function(el) {
            var key = el.getAttribute('data-i18n');
            el.textContent = t(key);
        });
        
        var formErrors = document.querySelectorAll('[data-i18n^="form.error"]');
        formErrors.forEach(function(el) {
            var key = el.getAttribute('data-i18n');
            el.textContent = t(key);
        });
    }
    
    function updateOtherDynamicTranslations() {
        // Update project count
        var count = document.querySelector('[data-count="projects"]');
        if (count && window.SITE && window.SITE.projects) {
            var total = window.SITE.projects.length;
            count.textContent = total < 10 ? '0' + total : String(total);
        }

        // Update hero spec translations
        updateHeroSpecTranslations();
    }
    
    function updateMetaTags() {
        function setContent(sel, key) {
            var el = document.querySelector(sel);
            if (!el) return;
            var attr = el.tagName === 'TITLE' ? 'textContent' : 'content';
            var current = attr === 'textContent' ? el.textContent : (el.getAttribute(attr) || '');
            var value = t(key, current);
            if (value !== '') {
                if (attr === 'textContent') el.textContent = value;
                else el.setAttribute(attr, value);
            }
        }

        setContent('meta[property="og:locale"]', 'og.locale');
        setContent('title', 'meta.title');
        setContent('meta[name="description"]', 'meta.description');
        setContent('meta[property="og:title"]', 'meta.og.title');
        setContent('meta[property="og:description"]', 'meta.og.description');
    }

    function updateLanguageToggle() {
        var label = t('lang.toggle');
        var pressed = currentLang === 'en';

        document.querySelectorAll('[data-lang-toggle], #lang-toggle').forEach(function (btn) {
            var langText = btn.querySelector('.lang-text');
            if (langText) langText.textContent = currentLang.toUpperCase();
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
            btn.setAttribute('aria-pressed', String(pressed));
        });
    }

    function showLanguageLoader() {
        if (typeof document === 'undefined') return;

        // La pantalla de carga de marca (js/loader.js) también se reutiliza
        // para el cambio de idioma.
        if (window.PageLoader && typeof window.PageLoader.show === 'function') {
            window.PageLoader.show({ label: t('loader.switching', 'Cambiando idioma') });
        }
    }

    function hideLanguageLoader() {
        if (typeof document === 'undefined') return;

        if (window.PageLoader && typeof window.PageLoader.hide === 'function') {
            window.PageLoader.hide();
        }
    }

    function getLang() {
        return currentLang;
    }

    function getOppositeLang() {
        return currentLang === 'es' ? 'en' : 'es';
    }

    // API pública única. Los helpers de actualización del DOM solo se usan
    // desde el navegador; todas las funciones comprueban `document`.
    window.I18N = {
        t: t,
        getLang: getLang,
        setLang: setLang,
        toggleLang: toggleLang,
        getOppositeLang: getOppositeLang,
        tech: translateTech,
        TRANSLATIONS: TRANSLATIONS,
        updatePageTranslations: updatePageTranslations,
        updateNavigationTranslations: updateNavigationTranslations,
        updateHeroSpecTranslations: updateHeroSpecTranslations,
        updateMetaTags: updateMetaTags,
        updateLanguageToggle: updateLanguageToggle,
        showLanguageLoader: showLanguageLoader,
        hideLanguageLoader: hideLanguageLoader
    };

    if (typeof document !== 'undefined') {
        // Aplicar idioma al HTML
        document.documentElement.lang = currentLang;

        // Los metadatos de <head> ya están disponibles al cargar este script,
        // pero si se mueve al final del documento se espera al DOMContentLoaded.
        function applyInitialLanguage() {
            updateMetaTags();
            updatePageTranslations();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', applyInitialLanguage, { once: true });
        } else {
            applyInitialLanguage();
        }
    }

})();