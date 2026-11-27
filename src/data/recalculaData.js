export const UNIVERSITIES = [
  {
    id: 'ulima',
    shortName: 'ULima',
    name: 'Universidad de Lima',
    district: 'Santiago de Surco',
    monthlyPension: 2350,
    cuotasPerCycle: 5,
    internalTransferFee: 450,
    externalTransferFee: 680,
    type: 'Privada',
    officialUrl: 'https://www.ulima.edu.pe/admision',
    note: 'Traslado interno con reconocimiento automático de Estudios Generales.',
  },
  {
    id: 'upc',
    shortName: 'UPC',
    name: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
    district: 'Monterrico / San Miguel / Villa',
    monthlyPension: 1950,
    cuotasPerCycle: 5,
    internalTransferFee: 390,
    externalTransferFee: 560,
    type: 'Privada',
    officialUrl: 'https://www.upc.edu.pe/admision/',
    note: 'Evaluación de sílabos digital para traslados internos y externos.',
  },
  {
    id: 'usil',
    shortName: 'USIL',
    name: 'Universidad San Ignacio de Loyola (USIL)',
    district: 'La Molina',
    monthlyPension: 1750,
    cuotasPerCycle: 5,
    internalTransferFee: 360,
    externalTransferFee: 520,
    type: 'Privada',
    officialUrl: 'https://www.usil.edu.pe/admision',
    note: 'Fuerte enfoque en negocios, gestión y doble grado internacional.',
  },
  {
    id: 'upn',
    shortName: 'UPN',
    name: 'Universidad Privada del Norte (UPN)',
    district: 'Los Olivos / Breña / Chorrillos',
    monthlyPension: 890,
    cuotasPerCycle: 5,
    internalTransferFee: 240,
    externalTransferFee: 350,
    type: 'Privada',
    officialUrl: 'https://www.upn.edu.pe/admision',
    note: 'Amplia flexibilidad para traslados con pensiones accesibles.',
  },
  {
    id: 'utp',
    shortName: 'UTP',
    name: 'Universidad Tecnológica del Perú (UTP)',
    district: 'Cercado de Lima / Lima Norte / Lima Sur',
    monthlyPension: 790,
    cuotasPerCycle: 5,
    internalTransferFee: 220,
    externalTransferFee: 320,
    type: 'Privada',
    officialUrl: 'https://www.utp.edu.pe/admision',
    note: 'Mallas modulares en ingeniería, negocios y diseño con convalidación ágil.',
  },
];

export const AREAS = {
  negocios: {
    id: 'negocios',
    label: 'Negocios, Gestión y Marketing',
    shortLabel: 'Negocios y Gestión',
    description: 'Estrategia comercial, liderazgo de equipos, finanzas y creación de valor en organizaciones.',
  },
  diseno: {
    id: 'diseno',
    label: 'Diseño, Creatividad y Comunicación',
    shortLabel: 'Diseño y Comunicación',
    description: 'Comunicación visual, experiencia de usuario (UX), narrativa digital y creación de marcas.',
  },
  tecnologia: {
    id: 'tecnologia',
    label: 'Tecnología, Datos y Sistemas',
    shortLabel: 'Tecnología y Datos',
    description: 'Desarrollo de software, analítica de datos, productos digitales y automatización.',
  },
  ingenieria: {
    id: 'ingenieria',
    label: 'Ingeniería, Procesos y Operaciones',
    shortLabel: 'Ingeniería y Procesos',
    description: 'Optimización de sistemas productivos, logística, calidad y gestión de operaciones.',
  },
  psicologia: {
    id: 'psicologia',
    label: 'Psicología, Personas y Talento',
    shortLabel: 'Psicología y Personas',
    description: 'Comportamiento humano, bienestar, desarrollo personal y gestión del talento.',
  },
};

// Shared course catalog (cycles 1-4) with semantic tags for realistic convalidation matching
export const CAREERS = [
  {
    id: 'ing-industrial',
    name: 'Ingeniería Industrial',
    area: 'ingenieria',
    secondaryAreas: ['negocios', 'tecnologia'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,800 – S/ 4,600',
    salidaLaboral: 'Operaciones, logística, cadena de suministro, mejora continua y gestión de proyectos.',
    description: 'Optimiza procesos, logística y operaciones combinando ingeniería y gestión empresarial.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    dropoutNote: 'Alta interrupción (>22% en privadas): muchos descubren que prefieren gestión, diseño o tech.',
    malla: [
      { id: 'com1', name: 'Comunicación y Redacción I', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'matb', name: 'Matemática Básica', cycle: 1, credits: 5, tags: ['eg_mate'] },
      { id: 'int_ing', name: 'Introducción a la Ingeniería Industrial', cycle: 1, credits: 3, tags: ['ing_base'] },
      { id: 'met_inv', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'etica', name: 'Ética y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'calc1', name: 'Cálculo Diferencial (Cálculo I)', cycle: 2, credits: 5, tags: ['mate_calculo'] },
      { id: 'fis1', name: 'Física I', cycle: 2, credits: 4, tags: ['ciencias_fisica'] },
      { id: 'econ_gen', name: 'Economía General', cycle: 2, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'dib_ing', name: 'Dibujo en Ingeniería', cycle: 2, credits: 3, tags: ['ing_dibujo', 'diseno_tecnico'] },
      { id: 'est_desc', name: 'Estadística Descriptiva y Probabilidades', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'alg_lin', name: 'Álgebra Lineal', cycle: 3, credits: 4, tags: ['mate_algebra'] },
      { id: 'cont_gen', name: 'Contabilidad General', cycle: 3, credits: 4, tags: ['neg_contabilidad'] },
      { id: 'fund_prog', name: 'Fundamentos de Programación', cycle: 3, credits: 4, tags: ['tech_prog'] },
      { id: 'admin_gen', name: 'Fundamentos de Administración', cycle: 3, credits: 4, tags: ['neg_admin'] },
      { id: 'est_inf', name: 'Estadística Inferencial', cycle: 4, credits: 4, tags: ['mate_estadistica_av'] },
      { id: 'proc_ind', name: 'Procesos Industriales', cycle: 4, credits: 4, tags: ['ing_procesos'] },
      { id: 'costos', name: 'Costos y Presupuestos', cycle: 4, credits: 4, tags: ['neg_costos'] },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing y Gestión Comercial',
    area: 'negocios',
    secondaryAreas: ['diseno', 'psicologia'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,400 – S/ 4,200',
    salidaLaboral: 'Branding, marketing digital, investigación de mercados, growth y gestión de producto.',
    description: 'Combina creatividad, psicología del consumidor y analítica para posicionar marcas y productos.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'mk_com1', name: 'Lenguaje y Comunicación I', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'mk_matb', name: 'Matemática Aplicada a los Negocios', cycle: 1, credits: 4, tags: ['eg_mate'] },
      { id: 'mk_met', name: 'Metodología del Estudio e Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'mk_etica', name: 'Ética y Realidad Nacional', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'mk_admin', name: 'Fundamentos de Administración', cycle: 1, credits: 4, tags: ['neg_admin'] },
      { id: 'mk_econ', name: 'Microeconomía y Economía General', cycle: 2, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'mk_est', name: 'Estadística Aplicada a Negocios', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'mk_fund', name: 'Fundamentos de Marketing', cycle: 2, credits: 4, tags: ['mkt_base'] },
      { id: 'mk_cont', name: 'Contabilidad para la Gestión', cycle: 2, credits: 4, tags: ['neg_contabilidad'] },
      { id: 'mk_comp', name: 'Comportamiento del Consumidor', cycle: 3, credits: 4, tags: ['psi_consumidor', 'mkt_base'] },
      { id: 'mk_dig', name: 'Marketing Digital y Contenidos', cycle: 3, credits: 4, tags: ['diseno_digital', 'mkt_digital'] },
      { id: 'mk_cost', name: 'Costos y Precios Comerciales', cycle: 3, credits: 4, tags: ['neg_costos'] },
      { id: 'mk_inv', name: 'Investigación de Mercados', cycle: 4, credits: 4, tags: ['mate_estadistica_av', 'eg_investigacion'] },
      { id: 'mk_brand', name: 'Gestión de Marca y Creatividad', cycle: 4, credits: 4, tags: ['diseno_branding'] },
    ],
  },
  {
    id: 'comunicacion',
    name: 'Comunicación y Diseño Digital',
    area: 'diseno',
    secondaryAreas: ['negocios', 'psicologia'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,200 – S/ 3,900',
    salidaLaboral: 'Contenido digital, comunicación corporativa, dirección creativa, medios y publicidad.',
    description: 'Crea estrategias comunicacionales, contenido audiovisual y experiencias narrativas en medios digitales.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'cm_com1', name: 'Taller de Redacción y Comunicación', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'cm_matb', name: 'Razonamiento Matemático y Cuantitativo', cycle: 1, credits: 3, tags: ['eg_mate'] },
      { id: 'cm_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'cm_etica', name: 'Ética, Cultura y Sociedad', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'cm_teoria', name: 'Teoría de la Comunicación', cycle: 1, credits: 4, tags: ['com_teoria'] },
      { id: 'cm_econ', name: 'Economía y Sociedad', cycle: 2, credits: 3, tags: ['eg_economia'] },
      { id: 'cm_est', name: 'Estadística para Comunicadores', cycle: 2, credits: 3, tags: ['mate_estadistica'] },
      { id: 'cm_dis', name: 'Fundamentos del Diseño Visual', cycle: 2, credits: 4, tags: ['diseno_tecnico', 'diseno_branding'] },
      { id: 'cm_audio', name: 'Lenguaje Audiovisual', cycle: 2, credits: 4, tags: ['com_audiovisual'] },
      { id: 'cm_dig', name: 'Narrativa Transmedia y Redes Sociales', cycle: 3, credits: 4, tags: ['diseno_digital', 'mkt_digital'] },
      { id: 'cm_mkt', name: 'Comunicación y Marketing', cycle: 3, credits: 4, tags: ['neg_admin', 'mkt_base'] },
      { id: 'cm_psi', name: 'Psicología de la Comunicación', cycle: 4, credits: 3, tags: ['psi_base', 'psi_consumidor'] },
    ],
  },
  {
    id: 'diseno-grafico',
    name: 'Diseño Gráfico y Experiencia de Usuario (UX)',
    area: 'diseno',
    secondaryAreas: ['tecnologia', 'negocios'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,300 – S/ 4,100',
    salidaLaboral: 'Diseño UX/UI, branding, dirección de arte, producto digital y agencias creativas.',
    description: 'Une creatividad visual, tipografía y diseño centrado en el usuario para productos físicos y digitales.',
    universities: ['upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'dg_com1', name: 'Comunicación Escrita y Oral', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'dg_matb', name: 'Matemática Básica', cycle: 1, credits: 3, tags: ['eg_mate'] },
      { id: 'dg_etica', name: 'Ética y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'dg_met', name: 'Investigación y Pensamiento Creativo', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'dg_dib', name: 'Dibujo y Representación Gráfica', cycle: 2, credits: 4, tags: ['ing_dibujo', 'diseno_tecnico'] },
      { id: 'dg_color', name: 'Teoría del Color y Composición', cycle: 2, credits: 4, tags: ['diseno_branding'] },
      { id: 'dg_ux', name: 'Fundamentos de Diseño Digital y UX', cycle: 3, credits: 4, tags: ['diseno_digital', 'tech_ux'] },
      { id: 'dg_mkt', name: 'Gestión de Proyectos Creativos', cycle: 3, credits: 3, tags: ['neg_admin', 'mkt_base'] },
      { id: 'dg_psi', name: 'Psicología de la Percepción', cycle: 4, credits: 3, tags: ['psi_base', 'psi_consumidor'] },
    ],
  },
  {
    id: 'psicologia',
    name: 'Psicología Organizacional y Clínica',
    area: 'psicologia',
    secondaryAreas: ['negocios', 'diseno'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,200 – S/ 3,800',
    salidaLaboral: 'Talento humano, psicología educativa, clínica, investigación de usuarios y bienestar.',
    description: 'Comprende el comportamiento humano y acompaña el desarrollo personal y organizacional.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'ps_com1', name: 'Comunicación I', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'ps_matb', name: 'Matemática Básica', cycle: 1, credits: 4, tags: ['eg_mate'] },
      { id: 'ps_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'ps_etica', name: 'Ética y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'ps_int', name: 'Fundamentos de la Psicología', cycle: 1, credits: 4, tags: ['psi_base'] },
      { id: 'ps_est', name: 'Estadística Aplicada a la Psicología', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'ps_soc', name: 'Psicología Social y del Comportamiento', cycle: 2, credits: 4, tags: ['psi_consumidor'] },
      { id: 'ps_est2', name: 'Estadística Inferencial y Psicometría', cycle: 3, credits: 4, tags: ['mate_estadistica_av'] },
      { id: 'ps_org', name: 'Comportamiento Organizacional', cycle: 3, credits: 4, tags: ['neg_admin', 'psi_org'] },
      { id: 'ps_econ', name: 'Realidad Socioeconómica del Perú', cycle: 2, credits: 3, tags: ['eg_economia'] },
    ],
  },
  {
    id: 'administracion',
    name: 'Administración de Empresas',
    area: 'negocios',
    secondaryAreas: ['ingenieria', 'psicologia'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,500 – S/ 4,400',
    salidaLaboral: 'Dirección empresarial, finanzas, gestión de talento, emprendimiento y consultoría.',
    description: 'Forma líderes capaces de gestionar recursos, finanzas, personas y crecimiento empresarial.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    dropoutNote: 'Alta interrupción (>22% en privadas), con alta convalidación hacia Marketing, Economía e Ing. Industrial.',
    malla: [
      { id: 'ad_com1', name: 'Comunicación y Redacción', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'ad_matb', name: 'Matemática Básica', cycle: 1, credits: 5, tags: ['eg_mate'] },
      { id: 'ad_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'ad_etica', name: 'Ética y Responsabilidad Social', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'ad_admin', name: 'Fundamentos de Administración', cycle: 1, credits: 4, tags: ['neg_admin'] },
      { id: 'ad_econ', name: 'Economía General', cycle: 2, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'ad_calc', name: 'Matemática para los Negocios (Cálculo)', cycle: 2, credits: 4, tags: ['mate_calculo'] },
      { id: 'ad_est', name: 'Estadística Descriptiva', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'ad_cont', name: 'Contabilidad General', cycle: 2, credits: 4, tags: ['neg_contabilidad'] },
      { id: 'ad_cost', name: 'Costos y Presupuestos', cycle: 3, credits: 4, tags: ['neg_costos'] },
      { id: 'ad_mkt', name: 'Fundamentos de Marketing', cycle: 3, credits: 4, tags: ['mkt_base'] },
      { id: 'ad_est2', name: 'Estadística Inferencial', cycle: 3, credits: 4, tags: ['mate_estadistica_av'] },
      { id: 'ad_org', name: 'Gestión del Talento Humano', cycle: 4, credits: 4, tags: ['psi_org'] },
    ],
  },
  {
    id: 'ing-sistemas',
    name: 'Ingeniería de Sistemas',
    area: 'tecnologia',
    secondaryAreas: ['ingenieria', 'negocios'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 3,200 – S/ 5,500',
    salidaLaboral: 'Desarrollo de software, arquitectura cloud, ciencia de datos, producto digital y ciberseguridad.',
    description: 'Diseña soluciones tecnológicas, software y sistemas de información para empresas digitales.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'si_com1', name: 'Comunicación I', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'si_matb', name: 'Matemática Básica', cycle: 1, credits: 5, tags: ['eg_mate'] },
      { id: 'si_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'si_etica', name: 'Ética Profesional y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'si_prog', name: 'Fundamentos de Programación', cycle: 1, credits: 4, tags: ['tech_prog'] },
      { id: 'si_calc', name: 'Cálculo I', cycle: 2, credits: 5, tags: ['mate_calculo'] },
      { id: 'si_fis', name: 'Física I', cycle: 2, credits: 4, tags: ['ciencias_fisica'] },
      { id: 'si_alg', name: 'Álgebra Lineal', cycle: 2, credits: 4, tags: ['mate_algebra'] },
      { id: 'si_est', name: 'Estadística y Probabilidades', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'si_econ', name: 'Economía y Empresa', cycle: 3, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'si_admin', name: 'Gestión de Organizaciones', cycle: 3, credits: 3, tags: ['neg_admin'] },
      { id: 'si_ux', name: 'Interacción Humano-Computador (UX)', cycle: 4, credits: 4, tags: ['tech_ux', 'diseno_digital'] },
      { id: 'si_est2', name: 'Estadística Inferencial y Datos', cycle: 4, credits: 4, tags: ['mate_estadistica_av'] },
    ],
  },
  {
    id: 'contabilidad',
    name: 'Contabilidad y Finanzas',
    area: 'negocios',
    secondaryAreas: ['ingenieria'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,400 – S/ 4,100',
    salidaLaboral: 'Auditoría, finanzas corporativas, tributación, control de gestión y consultoría.',
    description: 'Especialízate en información financiera, auditoría, costos y decisiones estratégicas de negocio.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'ct_com1', name: 'Comunicación y Redacción', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'ct_matb', name: 'Matemática Básica', cycle: 1, credits: 4, tags: ['eg_mate'] },
      { id: 'ct_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'ct_etica', name: 'Ética y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'ct_cont', name: 'Contabilidad General', cycle: 1, credits: 4, tags: ['neg_contabilidad'] },
      { id: 'ct_econ', name: 'Economía General', cycle: 2, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'ct_est', name: 'Estadística Descriptiva', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'ct_admin', name: 'Fundamentos de Administración', cycle: 2, credits: 4, tags: ['neg_admin'] },
      { id: 'ct_cost', name: 'Contabilidad de Costos', cycle: 3, credits: 4, tags: ['neg_costos'] },
      { id: 'ct_calc', name: 'Matemática Financiera y Cálculo', cycle: 3, credits: 4, tags: ['mate_calculo'] },
    ],
  },
  {
    id: 'economia',
    name: 'Economía y Ciencia de Datos',
    area: 'negocios',
    secondaryAreas: ['tecnologia', 'ingenieria'],
    durationCycles: 10,
    totalCredits: 200,
    salaryRange: 'S/ 2,900 – S/ 5,000',
    salidaLaboral: 'Banca, políticas públicas, analítica de datos, inversiones y consultoría económica.',
    description: 'Analiza mercados, políticas y decisiones financieras usando modelamiento cuantitativo y datos.',
    universities: ['ulima', 'upc', 'usil', 'upn'],
    malla: [
      { id: 'ec_com1', name: 'Comunicación I', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'ec_matb', name: 'Matemática Básica', cycle: 1, credits: 5, tags: ['eg_mate'] },
      { id: 'ec_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'ec_etica', name: 'Ética y Sociedad', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'ec_econ', name: 'Introducción a la Economía', cycle: 1, credits: 4, tags: ['eg_economia', 'neg_base'] },
      { id: 'ec_calc', name: 'Cálculo I', cycle: 2, credits: 5, tags: ['mate_calculo'] },
      { id: 'ec_est', name: 'Estadística Descriptiva', cycle: 2, credits: 4, tags: ['mate_estadistica'] },
      { id: 'ec_alg', name: 'Álgebra Lineal', cycle: 3, credits: 4, tags: ['mate_algebra'] },
      { id: 'ec_cont', name: 'Contabilidad y Finanzas Básicas', cycle: 3, credits: 4, tags: ['neg_contabilidad'] },
      { id: 'ec_est2', name: 'Estadística Inferencial', cycle: 3, credits: 4, tags: ['mate_estadistica_av'] },
      { id: 'ec_prog', name: 'Programación para Análisis de Datos', cycle: 4, credits: 4, tags: ['tech_prog'] },
    ],
  },
  {
    id: 'arquitectura',
    name: 'Arquitectura',
    area: 'diseno',
    secondaryAreas: ['ingenieria'],
    durationCycles: 10,
    totalCredits: 210,
    salaryRange: 'S/ 2,500 – S/ 4,300',
    salidaLaboral: 'Diseño arquitectónico, urbanismo, interiorismo, gestión inmobiliaria y construcción.',
    description: 'Diseña espacios habitables y sostenibles uniendo expresión artística, dibujo y criterio técnico.',
    universities: ['ulima', 'upc', 'usil', 'upn', 'utp'],
    malla: [
      { id: 'ar_com1', name: 'Comunicación y Redacción', cycle: 1, credits: 4, tags: ['eg_comunicacion'] },
      { id: 'ar_matb', name: 'Matemática para Arquitectura', cycle: 1, credits: 4, tags: ['eg_mate'] },
      { id: 'ar_etica', name: 'Ética y Ciudadanía', cycle: 1, credits: 3, tags: ['eg_humanidades'] },
      { id: 'ar_met', name: 'Metodología de la Investigación', cycle: 1, credits: 3, tags: ['eg_investigacion'] },
      { id: 'ar_dib', name: 'Dibujo Arquitectónico y Geometría', cycle: 1, credits: 4, tags: ['ing_dibujo', 'diseno_tecnico'] },
      { id: 'ar_fis', name: 'Física Aplicada a Estructuras', cycle: 2, credits: 4, tags: ['ciencias_fisica'] },
      { id: 'ar_calc', name: 'Cálculo Aplicado', cycle: 2, credits: 4, tags: ['mate_calculo'] },
      { id: 'ar_dig', name: 'Representación Digital 3D', cycle: 3, credits: 4, tags: ['diseno_digital'] },
    ],
  },
];

// 12 University Reorientation Test Questions (4 doubt-origin + 8 vocational affinity)
export const TEST_QUESTIONS = [
  {
    id: 'q1',
    type: 'doubt_career',
    eyebrow: 'DIAGNÓSTICO DE TU DUDA',
    text: 'Cuando reviso los cursos de especialidad de mi carrera actual (del 4.º ciclo en adelante), siento poco o nulo interés en llevarlos.',
  },
  {
    id: 'q2',
    type: 'doubt_career',
    eyebrow: 'DIAGNÓSTICO DE TU DUDA',
    text: 'Elegí mi carrera actual más por recomendación familiar, prestigio o salida laboral que por un interés propio.',
  },
  {
    id: 'q3',
    type: 'doubt_external',
    eyebrow: 'DIAGNÓSTICO DE TU DUDA',
    text: 'Mis dudas aumentan sobre todo en semanas de exámenes o cuando siento sobrecarga académica, aunque algunos temas de la carrera sí me gustan.',
  },
  {
    id: 'q4',
    type: 'doubt_external',
    eyebrow: 'DIAGNÓSTICO DE TU DUDA',
    text: 'Siento que mi desmotivación viene más del ritmo universitario o de no tener un buen grupo de estudio que del contenido mismo de la carrera.',
  },
  {
    id: 'q5',
    type: 'area',
    area: 'diseno',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Disfruto crear piezas visuales, diseñar presentaciones, producir contenido para redes o pensar cómo comunicar una idea de forma atractiva.',
  },
  {
    id: 'q6',
    type: 'area',
    area: 'negocios',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Me motiva entender cómo crecen las marcas, lanzar proyectos comerciales, negociar o liderar estrategias de negocio.',
  },
  {
    id: 'q7',
    type: 'area',
    area: 'psicologia',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Me interesa comprender por qué las personas toman decisiones, escuchar activamente y acompañar procesos de bienestar o talento humano.',
  },
  {
    id: 'q8',
    type: 'area',
    area: 'tecnologia',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Me atrae resolver problemas con tecnología, analizar datos, diseñar apps o aprender cómo funciona el software por dentro.',
  },
  {
    id: 'q9',
    type: 'area',
    area: 'ingenieria',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Me gusta optimizar procesos, organizar operaciones paso a paso y trabajar con indicadores de eficiencia o logística.',
  },
  {
    id: 'q10',
    type: 'area',
    area: 'diseno',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Cuando uso una app, veo una campaña o entro a un espacio, suelo fijarme en la estética, la experiencia del usuario y los detalles creativos.',
  },
  {
    id: 'q11',
    type: 'area',
    area: 'negocios',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Prefiero proyectos prácticos donde pueda investigar al consumidor, presentar propuestas y tomar decisiones basadas en mercado y presupuesto.',
  },
  {
    id: 'q12',
    type: 'area',
    area: 'psicologia',
    eyebrow: 'EXPLORACIÓN DE INTERESES',
    text: 'Suelo leer o ver videos sobre desarrollo personal, conducta humana, dinámica de equipos o motivación.',
  },
];

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Nada de acuerdo' },
  { value: 2, label: 'Poco de acuerdo' },
  { value: 3, label: 'De acuerdo' },
  { value: 4, label: 'Muy de acuerdo' },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Sofía Paredes',
    age: 20,
    initials: 'SP',
    fromCareer: 'Ingeniería Industrial (3.º ciclo)',
    toCareer: 'Marketing y Gestión Comercial',
    university: 'Universidad de Lima',
    transferType: 'Traslado interno',
    coursesSaved: 9,
    cyclesSaved: '1.5 ciclos ahorrados',
    area: 'negocios',
    quote:
      'Sentía muchísima culpa por las pensiones que pagaban mis papás. Cuando vi que me convalidaban casi todos mis Estudios Generales y Estadística, pudimos hablar con números claros y hoy disfruto cada curso.',
  },
  {
    id: 't2',
    name: 'Mateo Quispe',
    age: 21,
    initials: 'MQ',
    fromCareer: 'Administración (2.º ciclo)',
    toCareer: 'Ingeniería de Sistemas',
    university: 'UPC',
    transferType: 'Traslado interno',
    coursesSaved: 7,
    cyclesSaved: '1 ciclo ahorrado',
    area: 'tecnologia',
    quote:
      'Pensaba que cambiarme a Sistemas era empezar desde cero y perder un año entero. Ver el comparador de costos y fechas de egreso me quitó la ansiedad y me dio un plan concreto.',
  },
  {
    id: 't3',
    name: 'Valeria Lozano',
    age: 19,
    initials: 'VL',
    fromCareer: 'Contabilidad (2.º ciclo)',
    toCareer: 'Diseño Gráfico y UX',
    university: 'UPN',
    transferType: 'Traslado interno',
    coursesSaved: 5,
    cyclesSaved: '1 ciclo ahorrado',
    area: 'diseno',
    quote:
      'Entré a Contabilidad porque mi familia dijo que era segura, pero me la pasaba viendo videos de diseño en TikTok. Recalcula me ayudó a demostrarles que el cambio no duplicaba el presupuesto.',
  },
  {
    id: 't4',
    name: 'Diego Alarcón',
    age: 20,
    initials: 'DA',
    fromCareer: 'Ingeniería Industrial (2.º ciclo)',
    toCareer: 'Psicología Organizacional',
    university: 'USIL',
    transferType: 'Traslado externo (desde ULima)',
    coursesSaved: 6,
    cyclesSaved: '1 ciclo ahorrado',
    area: 'psicologia',
    quote:
      'Al compararlo con seguir 4 años en algo que no me llenaba, cambiarme en 2.º ciclo y bajar incluso el costo de la pensión mensual fue la mejor decisión para mí y mis papás.',
  },
  {
    id: 't5',
    name: 'Camila Huamán',
    age: 19,
    initials: 'CH',
    fromCareer: 'Administración (1.º ciclo)',
    toCareer: 'Comunicación y Diseño Digital',
    university: 'UTP',
    transferType: 'Traslado interno',
    coursesSaved: 4,
    cyclesSaved: 'Casi 1 ciclo completo',
    area: 'diseno',
    quote:
      'Lo mejor fue darme cuenta a tiempo. El test me ayudó a confirmar que no era pereza ni estrés: simplemente quería una carrera creativa con base estratégica.',
  },
  {
    id: 't6',
    name: 'Rodrigo Benites',
    age: 21,
    initials: 'RB',
    fromCareer: 'Ingeniería Industrial (3.º ciclo)',
    toCareer: 'Continuó en Ingeniería Industrial',
    university: 'UPC',
    transferType: 'Decidió continuar',
    coursesSaved: 0,
    cyclesSaved: 'Evitó un cambio impulsivo',
    area: 'ingenieria',
    quote:
      'El test detectó que mi duda era por el desgaste de Física y Cálculo, no por la carrera en sí. Revisé los cursos de 5.º ciclo de logística y decidí quedarme con mucho más enfoque.',
  },
];

export const TRANSFER_PLAN_STEPS = [
  {
    id: 'step1',
    title: 'Confirmar diagnóstico vocacional y carrera destino',
    detail: 'Revisar la malla completa del 3.º al 10.º ciclo y validar salida laboral.',
  },
  {
    id: 'step2',
    title: 'Solicitar récord académico y sílabos visados',
    detail: 'Pídelos en Secretaría Académica o portal del estudiante (demora 3–5 días hábiles).',
  },
  {
    id: 'step3',
    title: 'Conversar en familia con el Reporte para Padres',
    detail: 'Presentar cursos rescatados, diferencia de pensiones y fecha estimada de egreso.',
  },
  {
    id: 'step4',
    title: 'Verificar cronograma de traslado interno o externo',
    detail: 'Revisar fechas límite de admisión (usualmente 4–6 semanas antes del siguiente ciclo).',
  },
  {
    id: 'step5',
    title: 'Ingresar solicitud oficial de convalidación',
    detail: 'Adjuntar constancia de notas y sílabos para obtener la resolución oficial de créditos.',
  },
  {
    id: 'step6',
    title: 'Matricularse en la nueva malla y armar horario',
    detail: 'Priorizar cursos prerrequisito para minimizar ciclos adicionales.',
  },
];

export function evaluateReorientationTest(answers) {
  const q1 = answers.q1 || 3;
  const q2 = answers.q2 || 3;
  const q3 = answers.q3 || 2;
  const q4 = answers.q4 || 2;

  const careerDoubtScore = Math.round(((q1 + q2 - 2) / 6) * 100);
  const externalFactorScore = Math.round(((q3 + q4 - 2) / 6) * 100);

  let doubtVerdict;
  if (careerDoubtScore >= 65 && careerDoubtScore >= externalFactorScore) {
    doubtVerdict = {
      level: 'vocacional_alta',
      badge: 'Duda principalmente vocacional',
      title: 'Tu duda apunta a la carrera, no solo a una mala racha',
      summary:
        'Tus respuestas muestran baja conexión con los cursos futuros de tu carrera actual y señales de haber elegido con poca información. Explorar un traslado ahora (en primeros ciclos) te permite rescatar gran parte de tus créditos.',
      recommendation: 'Te recomendamos revisar carreras afines y simular tus convalidaciones hoy.',
    };
  } else if (externalFactorScore >= 65 && careerDoubtScore < 55) {
    doubtVerdict = {
      level: 'factores_externos',
      badge: 'Factores externos / adaptación',
      title: 'Tu duda podría deberse más al ritmo académico que a la carrera',
      summary:
        'Muestras señales de desgaste por carga académica o adaptación a los primeros ciclos, pero aún hay elementos de tu carrera que te interesan. Antes de cambiarte, revisa los cursos de especialidad y conversa con bienestar universitario.',
      recommendation: 'Puedes usar el comparador para evaluar con calma si conviene continuar o explorar un giro.',
    };
  } else {
    doubtVerdict = {
      level: 'mixta',
      badge: 'Duda mixta (vocacional + adaptación)',
      title: 'Vale la pena explorar opciones afines antes de decidir',
      summary:
        'Combinas ciertas dudas sobre el enfoque de tu carrera actual con presión del ciclo. Simular cuánto convalidarías en carreras afines te dará tranquilidad y claridad para decidir sin prisa.',
      recommendation: 'Explora las 2 áreas con mayor afinidad y compara el costo real de cambiar vs. continuar.',
    };
  }

  // Area scores
  const areaBuckets = {
    diseno: ['q5', 'q10'],
    negocios: ['q6', 'q11'],
    psicologia: ['q7', 'q12'],
    tecnologia: ['q8'],
    ingenieria: ['q9'],
  };

  const areaScores = Object.entries(areaBuckets)
    .map(([areaId, qIds]) => {
      const sum = qIds.reduce((acc, qid) => acc + (answers[qid] || 2), 0);
      const max = qIds.length * 4;
      const min = qIds.length * 1;
      // Scale cleanly between 25% and 96% for readable visual affinity bars
      const normalized = Math.round(22 + ((sum - min) / (max - min)) * 74);
      return {
        areaId,
        ...AREAS[areaId],
        score: normalized,
      };
    })
    .sort((a, b) => b.score - a.score);

  return {
    careerDoubtScore,
    externalFactorScore,
    doubtVerdict,
    areaScores,
  };
}

export function simulateConvalidation({
  currentUniId,
  currentCareerId,
  currentCycle,
  approvedCourseIds,
  targetUniId,
  targetCareerId,
}) {
  const currentCareer = CAREERS.find((c) => c.id === currentCareerId) || CAREERS[0];
  const targetCareer = CAREERS.find((c) => c.id === targetCareerId) || CAREERS[1];
  const currentUni = UNIVERSITIES.find((u) => u.id === currentUniId) || UNIVERSITIES[0];
  const targetUni = UNIVERSITIES.find((u) => u.id === targetUniId) || UNIVERSITIES[0];

  const isInternal = currentUni.id === targetUni.id;
  const approvedCourses = currentCareer.malla.filter((c) => approvedCourseIds.includes(c.id));

  const targetTagMap = new Map();
  targetCareer.malla.forEach((tc) => {
    tc.tags.forEach((tag) => {
      if (!targetTagMap.has(tag)) targetTagMap.set(tag, tc);
    });
  });

  const generalTags = new Set([
    'eg_comunicacion',
    'eg_mate',
    'eg_investigacion',
    'eg_humanidades',
    'eg_economia',
  ]);

  const evaluated = approvedCourses.map((course) => {
    const matchedTag = course.tags.find((t) => targetTagMap.has(t));
    if (matchedTag) {
      const targetCourse = targetTagMap.get(matchedTag);
      const isGeneral = generalTags.has(matchedTag);
      if (isInternal || isGeneral) {
        return {
          ...course,
          status: 'convalidable',
          targetMatch: targetCourse.name,
          reason: isInternal
            ? 'Traslado interno: equivalencia directa en la misma universidad.'
            : 'Estudio general / tronco común con alta equivalencia entre privadas.',
        };
      }
      return {
        ...course,
        status: 'silabo',
        targetMatch: targetCourse.name,
        reason: 'Traslado externo: requiere presentar sílabo visado (≥75% de coincidencia).',
      };
    }

    // Same university elective credit rescue
    if (isInternal && course.cycle <= 2) {
      return {
        ...course,
        status: 'silabo',
        targetMatch: 'Crédito electivo general',
        reason: 'Posible reconocimiento como curso electivo libre en traslado interno.',
      };
    }

    return {
      ...course,
      status: 'no_convalidable',
      targetMatch: null,
      reason: 'Curso propio de la especialidad anterior sin equivalente en la nueva malla.',
    };
  });

  const convalidables = evaluated.filter((c) => c.status === 'convalidable');
  const silabo = evaluated.filter((c) => c.status === 'silabo');
  const noConvalidables = evaluated.filter((c) => c.status === 'no_convalidable');

  const directCredits = convalidables.reduce((s, c) => s + c.credits, 0);
  const potentialCredits = silabo.reduce((s, c) => s + c.credits, 0);
  // Conservative estimate: 100% of direct + 50% of syllabus review
  const estimatedRescuedCredits = directCredits + Math.round(potentialCredits * 0.5);
  const totalApprovedCredits = approvedCourses.reduce((s, c) => s + c.credits, 0);

  // Average Peruvian university cycle = 20 credits
  const cyclesSavedRaw = estimatedRescuedCredits / 20;
  const cyclesSaved = Math.min(currentCycle, Math.round(cyclesSavedRaw * 2) / 2);

  const remainingCyclesCurrent = Math.max(1, currentCareer.durationCycles - currentCycle);
  const remainingCyclesTarget = Math.max(
    1,
    Math.ceil(targetCareer.durationCycles - cyclesSaved)
  );
  const extraCycles = remainingCyclesTarget - remainingCyclesCurrent;

  const currentCostPerCycle = currentUni.monthlyPension * currentUni.cuotasPerCycle;
  const targetCostPerCycle = targetUni.monthlyPension * targetUni.cuotasPerCycle;
  const transferFee = isInternal ? targetUni.internalTransferFee : targetUni.externalTransferFee;

  const totalCostContinue = remainingCyclesCurrent * currentCostPerCycle;
  const totalCostSwitch = remainingCyclesTarget * targetCostPerCycle + transferFee;
  const totalCostFromZero = targetCareer.durationCycles * targetCostPerCycle + transferFee;
  const savingsFromConvalidation = Math.max(0, totalCostFromZero - totalCostSwitch);

  const estimatedEntryCycle = Math.min(5, Math.max(1, Math.floor(cyclesSaved) + 1));

  // Graduation semester calculation starting from 2026-2
  const calcGraduationTerm = (cyclesLeft) => {
    const startYear = 2026;
    const startSem = 2; // 2026-2
    const totalHalfYears = startYear * 2 + (startSem - 1) + cyclesLeft;
    const endYear = Math.floor((totalHalfYears - 1) / 2);
    const endSem = ((totalHalfYears - 1) % 2) + 1;
    return `${endYear}-${endSem}`;
  };

  return {
    isInternal,
    currentUni,
    targetUni,
    currentCareer,
    targetCareer,
    evaluated,
    convalidables,
    silabo,
    noConvalidables,
    totalApprovedCredits,
    directCredits,
    potentialCredits,
    estimatedRescuedCredits,
    rescuePercentage:
      totalApprovedCredits > 0
        ? Math.min(100, Math.round((estimatedRescuedCredits / totalApprovedCredits) * 100))
        : 0,
    cyclesSaved,
    estimatedEntryCycle,
    remainingCyclesCurrent,
    remainingCyclesTarget,
    extraCycles,
    transferFee,
    currentCostPerCycle,
    targetCostPerCycle,
    totalCostContinue,
    totalCostSwitch,
    savingsFromConvalidation,
    gradTermContinue: calcGraduationTerm(remainingCyclesCurrent),
    gradTermSwitch: calcGraduationTerm(remainingCyclesTarget),
  };
}
