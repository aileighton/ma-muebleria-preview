/* Contenido del sitio MA — una sola fuente para todas las páginas del prototipo.
   Textos tomados de la web actual y del catálogo 21.12. Lo marcado con "pendiente"
   debe confirmarlo el cliente. */
var IMG = '../img/';
var S = '-ma-muebleria-de-autor.jpg';
function im(n){ return IMG + n + S; }

var MA = {
  email: 'martin.acuna.landerretche@gmail.com',
  whatsapp: { num: '56982175508', ver: '+56 9 8217 5508' },
  catalogo: { url: 'assets/catalogo-ma-muebleria-de-autor-2026.pdf', peso: 'PDF · 8 MB' },
  instagram: 'https://www.instagram.com/ma.muebleriadeautor/',

  /* ALCANCES: cómo se filtra la sección Proyectos */
  alcances: {
    'casa-completa': 'Casa completa',
    'mobiliario': 'Mobiliario a medida',
    'pieza-unica': 'Pieza única'
  },

  proyectos: [
    { slug:'casa-4-bovedas', nombre:'Casa 4 Bóvedas', lugar:'Rilán, Chiloé', alcance:'casa-completa', conArq:true,
      resumen:'Una casa amoblada por completo en ciprés: libreros, cocina, vanitorio y clósets.',
      texto:'Una casa amoblada por completo en ciprés, madera de la zona: libreros, cocina, vanitorio y clósets. El desafío fue resolver todo con una sola madera y un mismo sistema constructivo, sin quincallería. El librero tiene repisas desmontables sobre tarugos que también sirven para colgar ropa: así pasa a ser chiflonera, el espacio de entrada de las casas del sur.',
      ficha:[['Ubicación','Rilán, Chiloé'],['Diseño','GAAA + MA'],['Materialidad','Ciprés'],['Ejecución','4 meses']],
      muebles:['Librero','Cocina','Vanitorio','Clósets'],
      portada:im('casa-4-bovedas-cocina-libreria-cipres'),
      fotos:[['casa-4-bovedas-cocina-libreria-cipres','Cocina, librero y mesa en ciprés'],['casa-4-bovedas-mueble-ventanal-cipres','Mueble bajo el ventanal de la bóveda'],['casa-4-bovedas-libreria-cocina-detalle','Librero y cocina en ciprés'],['casa-4-bovedas-libreria-cipres','Librero de repisas desmontables']] },

    { slug:'casa-a', nombre:'Casa A', lugar:'Lago Ranco', alcance:'casa-completa', conArq:true,
      resumen:'Un mismo sistema constructivo en fresno para cocina, isla, sofá, cama y baños.',
      texto:'Diseñada por el arquitecto Nicolás Domínguez, la casa se resolvió con un mismo sistema constructivo que cambia de proporciones y funciones: mesones de cocina, isla, sofá, cama y muebles de baño. Todo en fresno, con mesones de hasta cinco metros en una sola pieza y sin quincallería metálica: incluso los cajones se deslizan sobre soluciones en madera.',
      ficha:[['Ubicación','Lago Ranco'],['Arquitectura','Nicolás Domínguez'],['Fabricación e instalación','MA'],['Materialidad','Fresno'],['Ejecución','4 meses']],
      muebles:['Cocina e isla','Sofá','Cama','Muebles de baño'],
      portada:im('casa-a-comedor-fresno'),
      fotos:[['casa-a-comedor-fresno','Comedor y mesones en fresno'],['casa-a-dormitorio-boveda-fresno','Dormitorio bajo la cubierta'],['casa-a-meson-cocina-fresno','Mesón de cocina en fresno'],['casa-a-cama-listones-fresno','Cama de listones en fresno'],['casa-a-velador-fresno','Velador en fresno']] },

    { slug:'pata-futaleufu', nombre:'Pata Futaleufú', lugar:'Futaleufú', alcance:'casa-completa', conArq:true,
      resumen:'Cilindros de madera y cuerdas tensadas para sillones, sillas, camas y respaldos.',
      texto:'Mobiliario para una vivienda en Futaleufú, integrando el diseño de GAAA con referencias de diseño brasileño. El sistema de cilindros de madera y cuerdas tensadas se adaptó a sillones, sillas de comedor, camas y respaldos, combinando maderas chilenas, cuerdas, chiporros y textiles.',
      ficha:[['Ubicación','Futaleufú'],['Diseño','GAAA'],['Fabricación','MA'],['Materialidad','Maderas chilenas, cuerda, chiporro'],['Ejecución','9 meses']],
      muebles:['Sillones','Sillas de comedor','Camas','Respaldos'],
      portada:im('pata-futaleufu-living-encordado'),
      fotos:[['pata-futaleufu-living-encordado','Comedor con bancas encordadas'],['pata-futaleufu-comedor','Living con sillas de madera'],['pata-futaleufu-sillon-rojo','Sillón rojo de respaldo circular'],['pata-futaleufu-dormitorio','Dormitorio con mueble rojo'],['pata-futaleufu-mesa-roja','Mesa lacada en rojo']] },

    { slug:'casas-gemelas', nombre:'Casas Gemelas', lugar:'Cachagua', alcance:'casa-completa', conArq:false,
      resumen:'Todo el mobiliario interior de dos casas idénticas, de la puerta de acceso a los baños.',
      texto:'Diseño, fabricación e instalación de todo el mobiliario interior de dos viviendas idénticas en Cachagua, desde las puertas de acceso hasta cocinas, camas y muebles de baño. Fue la primera vez que trabajamos con chapa junto a madera sólida. La cercanía con el taller permitió estudiar en terreno cómo la luz natural incidía sobre los materiales.',
      ficha:[['Ubicación','Cachagua'],['Diseño, fabricación e instalación','MA'],['Materialidad','Madera maciza y chapa'],['Ejecución','4 meses']],
      muebles:['Puertas de acceso','Cocinas','Camas','Muebles de baño'],
      portada:im('casas-gemelas-dormitorio-cama'),
      fotos:[['casas-gemelas-dormitorio-cama','Dormitorio'],['casas-gemelas-puerta-acceso','Puerta de acceso'],['casas-gemelas-cocina','Cocina con muebles en madera'],['casas-gemelas-cama-detalle','Detalle de cama'],['casas-gemelas-puerta-detalle','Detalle de puerta de acceso']] },

    { slug:'casa-h6', nombre:'Casa H6', lugar:'Cachagua', alcance:'mobiliario', conArq:true,
      resumen:'Mesas, dormitorios y puertas de clóset revestidas en textil.',
      texto:'Con el arquitecto Christian Beals desarrollamos y fabricamos mesas, mobiliario de dormitorios y puertas de clóset. El desafío fue revestir las puertas con textil: con pruebas a pequeña escala resolvimos los encuentros entre madera y textil para que resistan el uso, la luz solar y el desgaste.',
      ficha:[['Ubicación','Cachagua'],['Arquitectura','Christian Beals'],['Desarrollo y fabricación','MA'],['Materialidad','Madera y textil']],
      muebles:['Mesas','Dormitorios','Puertas de clóset'],
      portada:im('casa-h6-closet-textil'),
      fotos:[['casa-h6-closet-textil','Clósets con puertas revestidas en textil'],['casa-h6-puertas-textil','Puertas revestidas en textil'],['casa-h6-mesa-centro','Mesa de centro'],['casa-h6-closet-madera','Clóset en madera'],['casa-h6-mesa-comedor','Mesa de comedor']] },

    { slug:'mesa-de-ajedrez', nombre:'Mesa de Ajedrez', lugar:'Galería BARCO', alcance:'pieza-unica', conArq:true,
      resumen:'Una mesa circular con asientos integrados y un tablero de cuerdas tensadas.',
      texto:'Para un encuentro de ajedrez en Galería BARCO. Las patas nacen de la mesa circular y sostienen los asientos; el tablero es un entramado de cuerdas tensadas.',
      ficha:[['Lugar','Galería BARCO'],['Diseño','GAAA'],['Fabricación','MA'],['Sistema','Cilindros de madera y cuerdas'],['Terminación','Yakisugi']],
      muebles:['Mesa con asientos integrados'],
      portada:im('mesa-ajedrez-yakisugi'),
      fotos:[['mesa-ajedrez-yakisugi','Mesa de ajedrez con terminación yakisugi'],['mesa-ajedrez-tablero-cuerdas','Tablero de cuerdas tensadas'],['mesa-ajedrez-vista-superior','Vista superior']] }
  ],

  /* PIEZAS: muebles que se pueden replicar o adaptar. Solo piezas sin diseño de terceros. */
  tipos: { mesas:'Mesas', asientos:'Asientos', almacenaje:'Almacenaje' },
  piezas: [
    { slug:'sillon-encordado', url:'sillon-encordado.html', nombre:'Sillón encordado', tipo:'asientos', origen:'Producto estrella · se puede pedir en línea',
      texto:'', ficha:[], acabado:'encordado', fotos:[['sillon-encordado-madera-nativa-chiporro','Sillón encordado de madera nativa con cojín de lino y chiporro']] },
    { slug:'mesa-zapallar', nombre:'Mesa Zapallar', tipo:'mesas', origen:'Encargo en Zapallar',
      texto:'Mesa de formas geométricas con canastos extraíbles para fruta. Trabajamos con proveedores de Chile.',
      ficha:[['Madera','Roble americano'],['Terminación','Teñido'],['Detalle','Canastos extraíbles']],
      acabado:null,
      fotos:[['mesa-zapallar-roble-canastos','Mesa Zapallar en roble con canastos'],['mesa-zapallar-cocina','Mesa Zapallar en la cocina']] },
    { slug:'mesa-quincho-pl', nombre:'Mesa y bancas Quincho PL', tipo:'mesas', origen:'Encargo para un quincho',
      texto:'En un quincho la mesa es el mueble que más se usa. Para sentar a muchas personas, las patas nacen de un tronco central y se abren como ramas hacia la cubierta.',
      ficha:[['Conjunto','Mesa de comedor, bancas y sillas'],['Terminación','Gris ceniza'],['Ejecución','Un mes y medio'],['Diseño y fabricación','MA']],
      acabado:null,
      fotos:[['quincho-pl-mesa-sillas','Mesa y sillas de quincho'],['quincho-pl-bancas','Bancas de quincho'],['quincho-pl-detalle-patas','Detalle de patas']] },
    { slug:'mesa-punta-chilen', nombre:'Mesa Punta Chilén', tipo:'mesas', origen:'Pieza de taller',
      texto:'Tablones grandes y pesados, con sus formas naturales, sobre patas finas de geometría precisa. La mesa se sostiene en sus encajes.',
      ficha:[['Cubierta','Tablones de forma natural'],['Patas','Finas, geometría precisa'],['Uniones','Encajes, sin clavos']],
      acabado:null,
      fotos:[['punta-chilen-mesa-patas','Mesa Punta Chilén, detalle de patas'],['punta-chilen-taller','Mesa Punta Chilén en el taller'],['punta-chilen-tablon','Tablón de forma natural']] },
    { slug:'mesa-yakisugi', nombre:'Mesa de comedor yakisugi', tipo:'mesas', origen:'Exploración de taller, 2025',
      texto:'Mesa de comedor en lenga con la superficie carbonizada. Nació de una pregunta en el taller: ¿qué pasa si quemamos una mesa?',
      ficha:[['Madera','Lenga'],['Terminación','Yakisugi'],['Tipo','Mesa de comedor'],['Diseño y fabricación','MA']],
      acabado:'yakisugi',
      fotos:[['yakisugi-mesa-comedor','Mesa de comedor yakisugi'],['yakisugi-canto-mesa','Canto de mesa carbonizado']] },
    { slug:'mesa-patina-verde', nombre:'Mesa pátina verde cobre', tipo:'mesas', origen:'Encargo de cliente',
      texto:'La pátina trae las huellas del paso del tiempo a una pieza nueva. A pedido del cliente, se tomó como referencia el cobre oxidado.',
      ficha:[['Terminación','Pátina verde'],['Referencia','Cobre oxidado'],['Diseño y fabricación','MA']],
      acabado:'patina',
      fotos:[['patina-verde-cobre-mesa','Mesa con pátina verde cobre'],['patina-verde-cobre-textura','Textura de la pátina']] },
    { slug:'banca-yakisugi', nombre:'Banca yakisugi', tipo:'asientos', origen:'Exploración de taller',
      texto:'Banca con la superficie carbonizada con la técnica yakisugi, que oscurece y protege la madera.',
      ficha:[['Terminación','Yakisugi'],['Diseño y fabricación','MA']],
      acabado:'yakisugi',
      fotos:[['yakisugi-banca','Banca con terminación yakisugi']] },
    { slug:'piso-tronco-quemado', nombre:'Piso de tronco quemado', tipo:'asientos', origen:'Exploración de taller',
      texto:'Piso tallado de un tronco, con la grieta natural de la madera quemada.',
      ficha:[['Pieza','Tronco macizo'],['Terminación','Quemado en la grieta']],
      acabado:'yakisugi',
      fotos:[['piso-quemado-tronco','Piso de tronco con grieta quemada'],['acabados-tronco-quemado','Detalle del tronco quemado']] },
    { slug:'closet-varillas', nombre:'Clóset de varillas', tipo:'almacenaje', origen:'Encargo de cliente',
      texto:'Clóset en madera con frentes de varillas torneadas y tiradores del mismo material.',
      ficha:[['Frentes','Varillas torneadas'],['Tiradores','Madera']],
      acabado:null,
      fotos:[['closet-varillas-madera','Clóset con frentes de varillas'],['closet-interior','Interior del clóset'],['closet-varillas-detalle','Detalle de varillas y tiradores']] }
  ],

  acabados: [
    { slug:'encordado', nombre:'Encordado', texto:'Cilindros de madera y cuerdas tensadas: un sistema constructivo que se adapta a sillones, sillas, camas y respaldos. El uso de cuerdas y chiporros se inspira en las monturas de los gauchos de la Patagonia.',
      ficha:[['Cuerda','Algodón trenzado nacional'],['Cojín','Lino crudo y chiporro de Valdivia'],['Se usa en','Sillones, sillas, camas, respaldos']],
      proyectos:['pata-futaleufu','mesa-de-ajedrez'],
      fotos:[['sillon-encordado-madera-nativa-chiporro','Sillón encordado de madera nativa con chiporro'],['sillon-encordado-chiporro','Sillón encordado con chiporro'],['sillon-encordado-detalle-cuerda','Detalle de cuerda tensada'],['sillones-encordados-taller','Sillones encordados en el taller'],['sillon-encordado-cojin','Cojín de lino crudo']] },
    { slug:'yakisugi', nombre:'Yakisugi (quemado)', texto:'Técnica japonesa que carboniza la superficie de la madera para oscurecerla y protegerla.',
      ficha:[['Efecto','Madera oscura, textura de carbón'],['Se usa en','Mesas, bancas, pisos']],
      proyectos:['mesa-de-ajedrez'],
      fotos:[['yakisugi-canto-mesa','Canto de mesa carbonizado'],['yakisugi-mesa-comedor','Mesa de comedor yakisugi'],['piso-quemado-tronco','Piso de tronco quemado']] },
    { slug:'patina', nombre:'Pátina verde cobre', texto:'La pátina trae las huellas del paso del tiempo a una pieza nueva. Se puede tomar como referencia un material, como el cobre oxidado.',
      ficha:[['Efecto','Superficie envejecida'],['Referencia','Cobre oxidado']],
      proyectos:[],
      fotos:[['patina-verde-cobre-referencia','Cobre oxidado, referencia de color'],['patina-verde-cobre-textura','Textura de la pátina'],['patina-verde-cobre-mesa','Mesa con pátina verde cobre']] }
  ]
};
MA.p = function(list, slug){ return MA[list].filter(function(x){return x.slug===slug})[0]; };

/* Agenda (prototipo con datos de ejemplo).
   En la web real: "cupos" se lee del calendario "MA · Taller" de Google Calendar
   y "reunion" es la página de citas de Google Calendar de Martín Acuña. */
MA.agenda = {
  responsable: 'Martín Acuña',
  // Cupo del taller para empezar un proyecto nuevo, desde el próximo mes
  cupos: ['completo','completo','pocos','disponible','disponible','disponible','pocos','disponible'],
  // Horarios de reunión (videollamada de 30 min) en días hábiles
  horas: ['10:00','12:30','16:00'],
  ocupado: [[0,1],[2,0],[3,2],[5,1],[6,0]] // [día hábil, índice de hora] ya tomados en su calendario
};
