/**
 * Catálogo declarativo del módulo Demo (Fotos, Videos y Tutoriales).
 *
 * CÓMO ACTIVAR CONTENIDO EN EL FUTURO (sin tocar código de UI):
 * 1. Fotos: guarda tus capturas optimizadas (.webp o .png) en `assets/media/fotos/`
 *    y asigna su ruta en `src` (ej. 'assets/media/fotos/dashboard.webp').
 * 2. Videos: guarda un .mp4/.webm en `assets/media/videos/` y asígnalo a `videoSrc`
 *    (o coloca un `youtubeId` si prefieres incrustarlo desde YouTube).
 * 3. Tutoriales: agrega o edita pasos en `steps` y opcionalmente añade `image`.
 */
export const DEMO_CATALOG = {
  fotos: [
    {
      id: 'foto-dashboard',
      module: 'Dashboard',
      title: 'Resumen mensual, proyección y patrimonio neto',
      description: 'Visualiza ingresos, gastos fijos, variables, saldo proyectado al cierre de mes y patrimonio familiar en una sola vista.',
      src: null,
      alt: 'Captura de pantalla del Dashboard de Nido',
    },
    {
      id: 'foto-movimientos',
      module: 'Movimientos',
      title: 'Registro rápido con categorías y foto de boleta',
      description: 'Registra, edita o duplica movimientos, filtra por mes/categoría y adjunta fotografías locales de comprobantes.',
      src: null,
      alt: 'Captura de pantalla del módulo de Movimientos de Nido',
    },
    {
      id: 'foto-metas-deudas',
      module: 'Metas y Deudas',
      title: 'Metas de ahorro, préstamos y tarjetas de crédito',
      description: 'Calcula cuánto ahorrar al día o mes para tus objetivos, controla tarjetas sin duplicar gastos y simula cuotas.',
      src: null,
      alt: 'Captura de pantalla de Metas de Ahorro y Deudas en Nido',
    },
    {
      id: 'foto-seguridad',
      module: 'Privacidad',
      title: 'PIN de 4 dígitos, biometría y respaldo AES-256',
      description: 'Bloqueo local, protección contra capturas de pantalla y copias de seguridad portátiles cifradas con contraseña.',
      src: null,
      alt: 'Captura de pantalla de Seguridad y Respaldos en Nido',
    },
  ],

  videos: [
    {
      id: 'video-tour',
      duration: '2:30 min',
      title: 'Recorrido completo por Nido en 2 minutos',
      description: 'Conoce cómo organizar cuentas, registrar gastos diarios y revisar tu equilibrio financiero sin depender de internet.',
      videoSrc: null,
      poster: null,
      youtubeId: null,
    },
    {
      id: 'video-tarjetas',
      duration: '1:45 min',
      title: 'Cómo controlar tarjetas de crédito y presupuestos',
      description: 'Aprende a registrar consumos y pagos de tarjeta sin doble contabilización y configurar alertas al 50/75/80/90 %.',
      videoSrc: null,
      poster: null,
      youtubeId: null,
    },
    {
      id: 'video-respaldo',
      duration: '1:30 min',
      title: 'Crea y restaura un respaldo cifrado AES-256',
      description: 'Paso a paso para exportar tu copia portátil con contraseña y migrar tus datos a un celular nuevo con total seguridad.',
      videoSrc: null,
      poster: null,
      youtubeId: null,
    },
  ],

  tutoriales: [
    {
      id: 'tut-inicio',
      level: 'Básico',
      duration: '3 min',
      title: '1. Configura tu hogar en menos de 3 minutos',
      summary: 'Crea tus cuentas principales (banco, billetera digital, efectivo) y activa tus categorías favoritas.',
      steps: [
        'Abre Nido y completa la bienvenida inicial eligiendo tu moneda (S/ PEN o la de tu hogar).',
        'En el módulo Cuentas, registra tu saldo inicial en banco, efectivo o billeteras (Yape/Plin).',
        'Revisa tus categorías predeterminadas o crea categorías propias en Categorías.',
      ],
      image: null,
    },
    {
      id: 'tut-fijos-presupuesto',
      level: 'Intermedio',
      duration: '4 min',
      title: '2. Automatiza tus gastos fijos y alertas de presupuesto',
      summary: 'Nunca olvides una cuota mensual: genera tus pagos del mes y activa recordatorios locales offline.',
      steps: [
        'Crea tus plantillas en Gastos Fijos (alquiler, luz, agua, internet) con día de vencimiento.',
        'Define topes mensuales por categoría en Presupuesto y elige tu umbral de alerta (ej. 80 %).',
        'Activa los recordatorios locales en Ajustes para recibir avisos sin necesidad de internet.',
      ],
      image: null,
    },
    {
      id: 'tut-respaldo-seguridad',
      level: 'Esencial',
      duration: '2 min',
      title: '3. Blinda tu información y realiza tu copia mensual',
      summary: 'Protege el acceso con PIN de 4 dígitos, huella y respaldo .zip cifrado con AES-256.',
      steps: [
        'Ve a Ajustes → Seguridad Local y crea tu PIN de 4 dígitos (opcionalmente activa biometría y bloqueo de capturas).',
        'En Respaldo Portable, pulsa Exportar Respaldo y elige una contraseña segura para cifrado AES-256.',
        'Guarda tu archivo .zip en un lugar seguro (tu computadora, USB o tu nube personal).',
      ],
      image: null,
    },
  ],
};
