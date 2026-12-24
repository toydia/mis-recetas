// Mundo de Recetas — servidor sin dependencias (Node http + node:sqlite)
// Puerto: PORT o 8094
const http = require('http');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const PORT = process.env.PORT || 8094;
const ROOT = __dirname;
const DATA = path.join(ROOT, 'data');
const FOTOS = path.join(DATA, 'fotos');
const SEMILLA = path.join(DATA, 'fotos-semilla');
fs.mkdirSync(FOTOS, { recursive: true });

const db = new DatabaseSync(path.join(DATA, 'recetas.db'));
db.exec(`CREATE TABLE IF NOT EXISTS recetas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  tiempo TEXT NOT NULL DEFAULT '',
  ingredientes TEXT NOT NULL DEFAULT '[]',
  pasos TEXT NOT NULL DEFAULT '[]',
  foto TEXT DEFAULT '',
  creada INTEGER NOT NULL DEFAULT (unixepoch())
)`);

// ---------- Recetas semilla ----------
const SEMILLAS = [
  {
    nombre: 'Chilaquiles rojos', categoria: 'Desayunos', tiempo: '25 min', foto: 'chilaquiles.jpg',
    ingredientes: [
      '12 tortillas de maíz cortadas en triángulos',
      'Aceite vegetal, el necesario para freír',
      '4 jitomates grandes',
      '2 chiles guajillo sin semillas',
      '1 chile de árbol (opcional, para más picante)',
      '1/4 de cebolla blanca',
      '1 diente de ajo',
      '1 taza de caldo de pollo o agua',
      'Sal al gusto',
      'Crema, queso fresco desmoronado, cebolla en rodajas y cilantro para servir',
      'Huevos o pollo deshebrado al gusto (opcional)'
    ],
    pasos: [
      'Fríe los triángulos de tortilla en aceite caliente hasta que queden dorados y crujientes. Escúrrelos sobre papel absorbente y ponles una pizca de sal.',
      'Hierve los jitomates con los chiles guajillo y el de árbol durante 8 minutos, hasta que los chiles estén suaves.',
      'Licúa los jitomates y los chiles con la cebolla, el ajo y el caldo, hasta obtener una salsa tersa.',
      'Calienta una cucharada de aceite en una cazuela, vierte la salsa colada, sazona con sal y deja hervir 5 minutos.',
      'Agrega los totopos a la salsa y mezcla con cuidado solo un par de minutos: deben bañarse sin deshacerse.',
      'Sirve de inmediato con crema, queso fresco, rodajas de cebolla y cilantro. Acompaña con huevo estrellado o pollo deshebrado si quieres.'
    ]
  },
  {
    nombre: 'Huevos rancheros', categoria: 'Desayunos', tiempo: '20 min', foto: 'huevos-rancheros.jpg',
    ingredientes: [
      '4 huevos',
      '4 tortillas de maíz',
      '3 jitomates',
      '1 o 2 chiles serranos',
      '1/4 de cebolla',
      '1 diente de ajo',
      'Aceite vegetal',
      'Sal al gusto',
      'Frijoles refritos para acompañar'
    ],
    pasos: [
      'Asa los jitomates, los chiles, la cebolla y el ajo en un comal hasta que estén tatemados por todos lados.',
      'Licúa todo con sal y un chorrito de agua: la salsa debe quedar martajada, no muy molida.',
      'Fríe la salsa en una cucharada de aceite caliente por 5 minutos y mantenla caliente.',
      'Pasa las tortillas por aceite caliente unos segundos, solo para suavizarlas, y escúrrelas.',
      'Fríe los huevos estrellados al punto que te gusten.',
      'Pon una tortilla en cada plato, encima el huevo estrellado y báñalo con bastante salsa caliente. Sirve con frijoles refritos.'
    ]
  },
  {
    nombre: 'Pozole rojo', categoria: 'Comidas', tiempo: '2 h 30 min', foto: 'pozole.jpg',
    ingredientes: [
      '1 kg de maíz pozolero precocido, bien enjuagado',
      '1 kg de carne de puerco (espinazo y maciza) en trozos',
      '1/2 cebolla y 4 dientes de ajo para el caldo',
      '5 chiles guajillo y 2 chiles anchos, sin semillas',
      '1 cucharadita de orégano seco',
      'Sal al gusto',
      'Para servir: lechuga o repollo rallado, rábanos en rodajas, cebolla picada, orégano, chile en polvo, limón y tostadas'
    ],
    pasos: [
      'Pon el maíz en una olla grande con bastante agua y cuece a fuego medio hasta que empiece a abrirse (reventar), como 1 hora.',
      'Agrega la carne, la media cebolla y los ajos. Cuece otra hora, espumando el caldo, hasta que la carne esté suave. Saca la carne, deshébrala grueso y regresa el caldo.',
      'Hierve los chiles 5 minutos y licúalos con un poco del agua de remojo y el orégano. Cuela la salsa.',
      'Vierte la salsa roja en la olla, sazona con sal y hierve todo junto 20 minutos más para que se amalgamen los sabores.',
      'Sirve bien caliente en plato hondo con carne y maíz, y que cada quien le ponga lechuga, rábano, cebolla, orégano, chile en polvo y limón. Acompaña con tostadas.'
    ]
  },
  {
    nombre: 'Tacos al pastor', categoria: 'Cenas', tiempo: '1 h + marinado', foto: 'tacos-pastor.jpg',
    ingredientes: [
      '1 kg de lomo o pierna de puerco en bisteces delgados',
      '3 chiles guajillo y 2 chiles anchos, sin semillas',
      '1/2 taza de jugo de piña',
      '1/4 de taza de vinagre de manzana',
      '2 cucharadas de pasta de achiote',
      '2 dientes de ajo, 1/2 cucharadita de comino y 1 cucharadita de orégano',
      'Sal al gusto',
      '1 piña en rebanadas',
      'Tortillas de maíz chicas, cebolla picada, cilantro, limones y salsa para servir'
    ],
    pasos: [
      'Hierve los chiles 5 minutos y licúalos con el jugo de piña, el vinagre, el achiote, el ajo, el comino, el orégano y la sal.',
      'Unta la carne con la marinada y déjala reposar en el refrigerador al menos 2 horas (toda la noche queda mejor).',
      'Asa la carne en una plancha o sartén muy caliente hasta dorarla; ásala por tandas para que no se cueza en su jugo. Asa también las rebanadas de piña.',
      'Pica la carne en trocitos y regresa un momento a la plancha para que tome color.',
      'Calienta las tortillas, arma los tacos con carne y un trozo de piña asada, y sirve con cebolla, cilantro, limón y tu salsa favorita.'
    ]
  },
  {
    nombre: 'Enchiladas rojas', categoria: 'Comidas', tiempo: '45 min', foto: 'enchiladas.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '4 chiles guajillo y 2 chiles anchos, sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de caldo de pollo',
      '2 tazas de pollo cocido y deshebrado (o queso para rellenar)',
      'Aceite vegetal',
      'Sal al gusto',
      'Crema, queso fresco, cebolla en rodajas y lechuga para servir'
    ],
    pasos: [
      'Hierve los chiles con los jitomates 8 minutos. Licúa con la cebolla, el ajo y el caldo; cuela la salsa.',
      'Fríe la salsa en una cucharada de aceite, sazona con sal y hierve 5 minutos. Debe quedar ligera.',
      'Pasa cada tortilla por aceite caliente unos segundos para suavizarla y escúrrela.',
      'Sumerge la tortilla en la salsa caliente, rellena con pollo o queso, enrolla y acomoda en el plato.',
      'Baña los rollitos con más salsa y decora con crema, queso, cebolla y lechuga. Sirve luego luego.'
    ]
  },
  {
    nombre: 'Mole poblano sencillo', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'mole.jpg',
    ingredientes: [
      '6 piezas de pollo (muslo y pierna)',
      '4 chiles anchos, 4 chiles mulatos y 2 chiles pasilla, sin semillas',
      '2 jitomates y 4 tomatillos',
      '1/2 cebolla y 2 dientes de ajo',
      '1/4 de taza de pasas y 1/4 de taza de almendras',
      '2 cucharadas de ajonjolí tostado',
      '1 tortilla dura y 1/2 bolillo frito',
      '1 rajita de canela, 2 clavos y 4 pimientas gordas',
      '1 tablilla de chocolate de mesa (90 g aprox.)',
      '1 litro de caldo de pollo',
      'Manteca o aceite y sal al gusto'
    ],
    pasos: [
      'Cuece el pollo en agua con sal, cebolla y ajo. Reserva el caldo y el pollo.',
      'Fríe los chiles en manteca caliente solo unos segundos por lado, sin quemarlos (amargan). Remójalos en caldo caliente 20 minutos.',
      'Asa los jitomates, tomatillos, cebolla y ajo. Fríe aparte las pasas, las almendras, la tortilla y el bolillo.',
      'Licúa los chiles con todo lo asado y frito, las especias y caldo suficiente, hasta lograr una pasta muy fina. Cuélala.',
      'Fríe la pasta en manteca caliente moviendo sin parar 10 minutos, hasta que oscurezca y brille.',
      'Agrega caldo poco a poco hasta que quede una salsa espesa que nape la cuchara. Añade el chocolate y deja que se derrita; ajusta la sal.',
      'Mete el pollo en el mole, hierve 10 minutos más y sirve con ajonjolí tostado por encima y arroz rojo al lado.'
    ]
  },
  {
    nombre: 'Agua de horchata', categoria: 'Bebidas', tiempo: '15 min + remojo', foto: 'horchata.jpg',
    ingredientes: [
      '1 taza de arroz blanco, enjuagado',
      '1 raja de canela',
      '4 tazas de agua para el remojo + 2 tazas más al licuar',
      '1 lata de leche evaporada (354 ml) o 1 taza de leche',
      '1/2 taza de azúcar (ajusta a tu gusto)',
      '1 cucharadita de vainilla',
      'Hielo y canela en polvo para servir'
    ],
    pasos: [
      'Remoja el arroz con la raja de canela en 4 tazas de agua caliente por lo menos 4 horas (toda la noche, mejor).',
      'Licúa el arroz con su agua y la canela muy bien, hasta que se sienta casi sin grumos.',
      'Cuela con una manta de cielo o colador fino sobre una jarra, apretando bien para sacar todo el sabor.',
      'Agrega la leche evaporada, el azúcar, la vainilla y 2 tazas más de agua. Mezcla y prueba el dulzor.',
      'Refrigera y sirve con mucho hielo y un toque de canela en polvo.'
    ]
  },
  {
    nombre: 'Arroz rojo', categoria: 'Comidas', tiempo: '30 min', foto: 'arroz.jpg',
    ingredientes: [
      '1 taza de arroz blanco, enjuagado y escurrido',
      '2 jitomates grandes',
      '1/4 de cebolla y 1 diente de ajo',
      '2 tazas de caldo de pollo o agua caliente',
      '2 cucharadas de aceite',
      '1 zanahoria en cubitos y 1/2 taza de chícharos (opcional)',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla, el ajo y media taza de caldo. Debes completar 2 tazas de líquido en total con el resto del caldo.',
      'Fríe el arroz en el aceite caliente, moviendo, hasta que se vea dorado y suene como arenita.',
      'Vierte la mezcla de jitomate, agrega la zanahoria, los chícharos y la sal. Cuando hierva, baja el fuego al mínimo.',
      'Tapa y cuece 18 a 20 minutos sin destapar ni mover.',
      'Apaga, deja reposar tapado 10 minutos y esponja con un tenedor antes de servir.'
    ]
  },
  {
    nombre: 'Frijoles de la olla', categoria: 'Comidas', tiempo: '2 h', foto: 'frijoles.jpg',
    ingredientes: [
      '500 g de frijol bayo o pinto, limpio y enjuagado',
      '2 litros de agua',
      '1/2 cebolla',
      '2 dientes de ajo',
      '1 rama de epazote (opcional)',
      'Sal al gusto (se pone al final)',
      'Un chorrito de aceite o un trozo de manteca (opcional)'
    ],
    pasos: [
      'Si puedes, remoja los frijoles toda la noche; si no, también salen, solo tardan más.',
      'Pon los frijoles en la olla con el agua, la cebolla y el ajo. Cuando hiervan, baja el fuego y quita la espuma.',
      'Cuece a fuego lento entre 1 hora y media y 2 horas, agregando agua caliente si se resecan. Deben quedar caldosos.',
      'Cuando ya estén suaves, agrega el epazote, la sal y el chorrito de aceite. Hierve 10 minutos más.',
      'Sirve en plato hondo con su caldo, con tortillas calientes y queso, o úsalos de base para enfrijoladas.'
    ]
  },
  {
    nombre: 'Flan napolitano', categoria: 'Postres', tiempo: '1 h 15 min + enfriado', foto: 'flan.jpg',
    ingredientes: [
      '1 taza de azúcar para el caramelo',
      '1 lata de leche condensada (397 g)',
      '1 lata de leche evaporada (354 ml)',
      '4 huevos',
      '1 cucharada de vainilla',
      '90 g de queso crema (opcional, lo hace más firme y cremoso)'
    ],
    pasos: [
      'Derrite el azúcar en un sartén a fuego medio hasta lograr un caramelo dorado. Viértelo en el molde y gira para cubrir el fondo. Deja que endurezca.',
      'Licúa la leche condensada, la evaporada, los huevos, la vainilla y el queso crema hasta que quede liso.',
      'Vierte la mezcla en el molde caramelizado y tápalo con papel aluminio.',
      'Cuece a baño maría: en el horno a 180 °C por 1 hora, o en la estufa en olla tapada con agua a la mitad del molde por 50 minutos.',
      'Está listo cuando al moverlo se siente firme y un palillo sale limpio. Deja enfriar y refrigera al menos 4 horas.',
      'Desmolda sobre un plato con borde para que el caramelo bañe el flan y sirve en rebanadas.'
    ]
  },
  {
    nombre: 'Chilaquiles verdes', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/92/01_Chilaquiles_verdes_con_frijoles_chinos.jpg',
    ingredientes: [
      '12 tortillas de maíz cortadas en triángulos',
      'Aceite vegetal para freír',
      '500 g de tomatillo',
      '2 chiles serranos',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1 taza de caldo de pollo',
      '1 ramita de epazote',
      'Sal al gusto',
      'Crema, queso fresco, cebolla en rodajas y cilantro para servir'
    ],
    pasos: [
      'Fríe los triángulos de tortilla en aceite caliente hasta que estén dorados y crujientes; escúrrelos y sala ligeramente.',
      'Hierve los tomatillos con los chiles 5 minutos, hasta que cambien de color (no más, porque amargan).',
      'Licúa los tomatillos y chiles con la cebolla, el ajo y el caldo.',
      'Fríe la salsa en una cucharada de aceite, agrega el epazote y la sal, y hierve 5 minutos.',
      'Añade los totopos, mezcla un par de minutos para que se bañen sin deshacerse y sirve con crema, queso, cebolla y cilantro.'
    ]
  },
  {
    nombre: 'Chilaquiles suizos', categoria: 'Desayunos', tiempo: '35 min', foto: '',
    ingredientes: [
      '12 tortillas de maíz en triángulos, fritas o tostadas',
      '500 g de tomatillo',
      '2 chiles serranos',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de crema ácida',
      '1 taza de caldo de pollo',
      '150 g de queso manchego o Oaxaca rallado',
      'Sal al gusto',
      'Cilantro picado para servir'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo y el caldo.',
      'Fríe la salsa en poco aceite, sazona y hierve 5 minutos; apaga el fuego y mezcla la crema poco a poco para que no se corte.',
      'Baña los totopos con la salsa cremosa en un refractario, cubre con el queso rallado.',
      'Hornea a 180 °C por 10 minutos o tapa y calienta a fuego bajo hasta que el queso gratine.',
      'Sirve con cilantro picado y, si quieres, pollo deshebrado encima.'
    ]
  },
  {
    nombre: 'Huevos a la mexicana', categoria: 'Desayunos', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Huevos_a_la_mexicana_y_quesadillas.png',
    ingredientes: [
      '6 huevos',
      '2 jitomates picados',
      '1/2 cebolla picada',
      '1 o 2 chiles serranos picados',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Tortillas calientes para acompañar'
    ],
    pasos: [
      'Calienta el aceite y sofríe la cebolla y el chile 2 minutos.',
      'Agrega el jitomate con sal y cocina 3 minutos, hasta que suelte su jugo.',
      'Bate los huevos con una pizca de sal y viértelos en el sartén.',
      'Mueve suavemente con una pala hasta que cuajen jugosos, sin resecarlos.',
      'Sirve de inmediato con tortillas calientes y frijoles si hay.'
    ]
  },
  {
    nombre: 'Huevos divorciados', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Hotel_Aitana_Huevos_Divorciados.jpg',
    ingredientes: [
      '4 huevos',
      '2 tortillas de maíz pasadas por aceite',
      '1 taza de salsa verde caliente',
      '1 taza de salsa roja caliente',
      '1 taza de frijoles refritos',
      'Aceite para freír los huevos',
      'Sal al gusto',
      'Queso fresco y crema para decorar'
    ],
    pasos: [
      'Ten listas y calientes las dos salsas: una verde de tomatillo y una roja de jitomate con guajillo.',
      'Fríe los huevos estrellados con la yema al punto que te guste.',
      'Pon una tortilla en cada plato, encima dos huevos estrellados.',
      'Baña un huevo con salsa verde y el otro con salsa roja, separados como buenos divorciados.',
      'Acompaña con frijoles refritos y decora con queso y crema.'
    ]
  },
  {
    nombre: 'Huevos motuleños', categoria: 'Desayunos', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Huevos_motule%C3%B1os_servidos_en_Tabasco.jpg',
    ingredientes: [
      '4 huevos',
      '4 tostadas de maíz',
      '1 taza de frijoles negros refritos',
      '3 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 chile habanero (opcional)',
      '1/2 taza de chícharos cocidos',
      '2 rebanadas de jamón en cuadritos',
      '1 plátano macho maduro en rebanadas fritas',
      '50 g de queso fresco o de bola rallado',
      'Aceite y sal al gusto'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla y el ajo; fríe la salsa en poco aceite con el habanero entero, sazona y mantenla caliente.',
      'Unta las tostadas con frijoles refritos calientes.',
      'Fríe los huevos estrellados y coloca uno sobre cada tostada.',
      'Baña con la salsa de jitomate y reparte encima los chícharos, el jamón, el plátano frito y el queso.',
      'Sirve luego luego, como en el mercado de Motul, Yucatán.'
    ]
  },
  {
    nombre: 'Huevos con machaca', categoria: 'Desayunos', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Fulgora.jpg',
    ingredientes: [
      '150 g de machaca de res deshebrada',
      '6 huevos',
      '1 jitomate picado',
      '1/2 cebolla picada',
      '1 chile serrano o poblano picado',
      '2 cucharadas de aceite',
      'Sal con cuidado (la machaca ya es salada)',
      'Tortillas de harina calientes para servir'
    ],
    pasos: [
      'Si la machaca está muy salada, enjuágala rápido y escúrrela bien.',
      'Fríe la machaca en el aceite 3 minutos, hasta que se tueste un poco.',
      'Agrega la cebolla, el chile y el jitomate; cocina 4 minutos a que se haga un sofrito jugoso.',
      'Bate los huevos, viértelos y revuelve hasta que cuajen suaves.',
      'Sirve con tortillas de harina recién hechas, al estilo del norte.'
    ]
  },
  {
    nombre: 'Huevos con chorizo', categoria: 'Desayunos', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Lanjar%C3%B3n_-_Huevos_con_chorizo.jpg',
    ingredientes: [
      '200 g de chorizo de puerco',
      '6 huevos',
      '2 cucharadas de cebolla picada (opcional)',
      'Tortillas de maíz o de harina para acompañar',
      'Salsa al gusto'
    ],
    pasos: [
      'Desmenuza el chorizo y fríelo en su propia grasa a fuego medio, 6 u 8 minutos, hasta que esté cocido y doradito. Quita el exceso de grasa.',
      'Si quieres, sofríe la cebolla con el chorizo un minuto.',
      'Bate los huevos y agrégalos al sartén, moviendo hasta que cuajen al punto que te guste.',
      'Sirve en tacos con tortillas calientes y tu salsa favorita.'
    ]
  },
  {
    nombre: 'Huevos al albañil', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '6 huevos',
      '4 jitomates',
      '2 chiles serranos',
      '1/4 de cebolla',
      '1 diente de ajo',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Frijoles de la olla y tortillas para acompañar'
    ],
    pasos: [
      'Asa los jitomates, los chiles, la cebolla y el ajo en el comal hasta que estén tatemados.',
      'Licúa todo martajado, con sal y media taza de agua: debe quedar una salsa rústica con tropezones.',
      'Fríe la salsa en el aceite por 5 minutos.',
      'Agrega los huevos uno por uno sobre la salsa (o revueltos, al gusto), tapa y cocina hasta que cuajen en la salsa.',
      'Sirve con frijoles de la olla y tortillas para sopear.'
    ]
  },
  {
    nombre: 'Huevos en salsa verde', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '6 huevos',
      '400 g de tomatillo',
      '2 chiles serranos',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1 ramita de cilantro',
      '1 taza de agua o caldo',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo, el cilantro y el agua.',
      'Fríe la salsa en el aceite, sazona y deja hervir 5 minutos.',
      'Casca los huevos directamente en la salsa hirviendo, separados entre sí.',
      'Tapa y cocina 4 o 5 minutos, hasta que las claras cuajen y las yemas queden al punto deseado.',
      'Sirve con tortillas y frijoles refritos.'
    ]
  },
  {
    nombre: 'Huevos en salsa de chipotle', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '6 huevos',
      '3 jitomates',
      '2 chiles chipotle en adobo (o al gusto)',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1/2 taza de agua',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Crema y queso fresco para servir'
    ],
    pasos: [
      'Hierve o asa los jitomates y licúalos con los chipotles, la cebolla, el ajo y el agua.',
      'Fríe la salsa en el aceite, sazona con sal y hierve 5 minutos.',
      'Baja el fuego, casca los huevos en la salsa y tapa el sartén.',
      'Cocina 4 o 5 minutos hasta que cuajen a tu gusto.',
      'Sirve con un hilo de crema y queso fresco desmoronado.'
    ]
  },
  {
    nombre: 'Huevos ahogados', categoria: 'Desayunos', tiempo: '25 min', foto: '',
    ingredientes: [
      '6 huevos',
      '4 jitomates',
      '1/2 cebolla en rebanadas',
      '2 chiles poblanos en rajas',
      '2 dientes de ajo',
      '2 tazas de caldo de pollo',
      '2 cucharadas de aceite',
      'Sal y pimienta al gusto',
      'Queso fresco en cubos (opcional)'
    ],
    pasos: [
      'Asa y pela los chiles poblanos; córtalos en rajas. Asa también los jitomates.',
      'Licúa los jitomates con un diente de ajo y media taza de caldo.',
      'Sofríe la cebolla y el ajo picado en el aceite, agrega las rajas y luego la salsa y el resto del caldo; sazona y hierve 8 minutos.',
      'Casca los huevos en el caldo de jitomate, tapa y cocina a fuego bajo 5 minutos.',
      'Sirve en plato hondo con su caldo, rajas y queso fresco si quieres.'
    ]
  },
  {
    nombre: 'Huevos tirados', categoria: 'Desayunos', tiempo: '15 min', foto: '',
    ingredientes: [
      '6 huevos',
      '1 taza de frijoles negros cocidos con poco caldo',
      '2 cucharadas de manteca o aceite',
      '1/4 de cebolla picada',
      'Sal al gusto',
      'Plátano macho frito y queso fresco para acompañar'
    ],
    pasos: [
      'Licúa los frijoles con un poco de su caldo hasta obtener un puré espeso.',
      'Fríe la cebolla en la manteca, agrega el puré de frijol y cocina 3 minutos moviendo.',
      'Bate los huevos con sal y viértelos en chorro sobre los frijoles, moviendo sin parar para que se formen hebras (de ahí el nombre).',
      'Cocina hasta que el huevo cuaje pero quede jugoso.',
      'Sirve al estilo veracruzano, con plátano macho frito y queso fresco.'
    ]
  },
  {
    nombre: 'Huevos con rajas', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '6 huevos',
      '2 chiles poblanos',
      '1/2 cebolla en rebanadas delgadas',
      '1/2 taza de crema (opcional)',
      '2 cucharadas de aceite o mantequilla',
      'Sal al gusto',
      'Tortillas calientes'
    ],
    pasos: [
      'Asa los poblanos, déjalos sudar en una bolsa, pélalos, quítales las semillas y córtalos en rajas.',
      'Sofríe la cebolla en el aceite hasta que se ablande y agrega las rajas; cocina 3 minutos.',
      'Bate los huevos con sal y viértelos al sartén; revuelve suavemente.',
      'Cuando estén casi cuajados, agrega la crema si la usas y cocina un minuto más.',
      'Sirve con tortillas calientes.'
    ]
  },
  {
    nombre: 'Migas con huevo', categoria: 'Desayunos', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Migas.PNG',
    ingredientes: [
      '6 tortillas de maíz frías, en cuadritos',
      '6 huevos',
      '1 jitomate picado',
      '1/2 cebolla picada',
      '1 chile serrano picado',
      '3 cucharadas de aceite',
      'Sal al gusto',
      'Queso rallado y salsa para servir'
    ],
    pasos: [
      'Fríe los cuadritos de tortilla en el aceite hasta que estén dorados y crujientes.',
      'Agrega la cebolla, el chile y el jitomate; sofríe 3 minutos.',
      'Bate los huevos con sal y viértelos sobre las migas.',
      'Revuelve hasta que el huevo cuaje envolviendo las tortillitas, que deben quedar entre crujientes y suaves.',
      'Sirve con queso rallado y salsa al gusto.'
    ]
  },
  {
    nombre: 'Molletes', categoria: 'Desayunos', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Molletes_%2834965662722%29.jpg',
    ingredientes: [
      '2 bolillos partidos por la mitad',
      '1 taza de frijoles refritos calientes',
      '150 g de queso Oaxaca, manchego o asadero rallado',
      'Mantequilla (opcional)',
      'Pico de gallo: jitomate, cebolla, chile serrano y cilantro picados con limón y sal'
    ],
    pasos: [
      'Unta las mitades de bolillo con un poco de mantequilla si quieres y tuéstalas ligeramente.',
      'Cubre cada mitad con una capa generosa de frijoles refritos calientes.',
      'Reparte el queso rallado encima y gratina en el horno o en sartén tapado hasta que se derrita.',
      'Haz el pico de gallo mezclando todo con limón y sal.',
      'Sirve los molletes con pico de gallo por encima o al lado.'
    ]
  },
  {
    nombre: 'Enfrijoladas', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Desayuno_Veracruzano.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '2 tazas de frijoles cocidos con su caldo',
      '1 chile chipotle en adobo (opcional)',
      '1/4 de cebolla y 1 diente de ajo',
      'Aceite el necesario',
      'Sal al gusto',
      'Crema, queso fresco, cebolla en rodajas y aguacate para servir',
      'Pollo deshebrado o queso para rellenar (opcional)'
    ],
    pasos: [
      'Licúa los frijoles con su caldo, el chipotle, la cebolla y el ajo hasta lograr una salsa espesa pero fluida; agrega caldo si hace falta.',
      'Fríe la salsa en una cucharada de aceite, sazona y mantenla caliente a fuego bajo.',
      'Pasa las tortillas por aceite caliente unos segundos para suavizarlas.',
      'Sumerge cada tortilla en la salsa de frijol, dóblala en el plato (rellena si quieres) y acomoda 3 o 4 por porción.',
      'Decora con crema, queso, cebolla y aguacate. Sirve de inmediato.'
    ]
  },
  {
    nombre: 'Entomatadas', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Entomatadas_preparadas.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '5 jitomates grandes',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1 chile serrano (opcional)',
      '1 taza de agua o caldo',
      'Aceite el necesario',
      'Sal al gusto',
      'Crema, queso fresco desmoronado y cebolla picada para servir'
    ],
    pasos: [
      'Hierve los jitomates 8 minutos y licúalos con la cebolla, el ajo, el chile y el agua.',
      'Fríe la salsa en una cucharada de aceite, sazona con sal y hierve 8 minutos; debe quedar ligera.',
      'Pasa las tortillas por aceite caliente para suavizarlas y escúrrelas.',
      'Baña cada tortilla en la salsa caliente, dóblala en dos o en cuatro y acomódalas en el plato.',
      'Pon más salsa encima y decora con crema, queso y cebolla.'
    ]
  },
  {
    nombre: 'Papadzules', categoria: 'Desayunos', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Papadzules_%284072432165%29.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '250 g de pepita de calabaza tostada y molida',
      '2 ramitas de epazote',
      '2 tazas de agua caliente',
      '8 huevos duros, picados grueso',
      '4 jitomates',
      '1/4 de cebolla y 1 chile habanero (opcional)',
      'Sal al gusto',
      'Aceite el necesario'
    ],
    pasos: [
      'Hierve el agua con el epazote 5 minutos y cuélala. Licúa la pepita con esa agua caliente y sal hasta formar una salsa espesa; mantenla tibia (si hierve, se corta).',
      'Asa los jitomates y licúalos con la cebolla; fríe la salsa con el habanero entero y sazona.',
      'Pasa las tortillas por aceite caliente para suavizarlas.',
      'Rellena cada tortilla con huevo duro picado, enrolla y acomoda en el plato.',
      'Baña los rollitos con la salsa de pepita y encima un poco de la salsa de jitomate, como se sirve en Yucatán.'
    ]
  },
  {
    nombre: 'Torta de tamal (guajolota)', categoria: 'Desayunos', tiempo: '10 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Guajolota.jpg',
    ingredientes: [
      '1 bolillo o telera por persona',
      '1 tamal de tu gusto por persona (verde, rojo, de rajas o de dulce)',
      'Atole caliente para acompañar (el clásico combo)'
    ],
    pasos: [
      'Calienta los tamales al vapor hasta que estén bien calientes y suaves.',
      'Calienta el bolillo en el comal para que quede crujiente por fuera.',
      'Abre el bolillo, quítale un poco de migajón si quieres, y mete el tamal sin hoja.',
      'Aprieta ligeramente la torta y sirve de inmediato, con su atole al lado, como en la Ciudad de México.'
    ]
  },
  {
    nombre: 'Nopales con huevo', categoria: 'Desayunos', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Nopales_con_huevo_%2833798458511%29.jpg',
    ingredientes: [
      '4 nopales tiernos en cuadritos',
      '6 huevos',
      '1/2 cebolla picada',
      '1 jitomate picado',
      '1 chile serrano picado',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece los nopales en agua con sal y un trozo de cebolla por 8 minutos; escurre y enjuaga para quitar la baba.',
      'Sofríe la cebolla, el chile y el jitomate en el aceite por 3 minutos.',
      'Agrega los nopales y cocina 3 minutos más para que se sazonen.',
      'Bate los huevos con sal, viértelos y revuelve hasta que cuajen.',
      'Sirve con tortillas y salsa al gusto.'
    ]
  },
  {
    nombre: 'Papas con chorizo', categoria: 'Desayunos', tiempo: '30 min', foto: '',
    ingredientes: [
      '3 papas medianas en cubitos',
      '200 g de chorizo',
      '1/2 cebolla picada',
      '2 cucharadas de aceite (si el chorizo es muy seco)',
      'Sal al gusto',
      'Tortillas calientes para hacer tacos'
    ],
    pasos: [
      'Cuece las papas en agua con sal 10 minutos, hasta que estén casi suaves; escúrrelas.',
      'Fríe el chorizo desmenuzado en su propia grasa hasta que esté cocido; retira el exceso de grasa.',
      'Agrega la cebolla y las papas escurridas y fríe todo junto 8 minutos, hasta que las papas se doren con el chorizo.',
      'Ajusta la sal y sirve en tacos con tortillas calientes y salsa.'
    ]
  },
  {
    nombre: 'Sincronizadas', categoria: 'Desayunos', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Sincronizada_mexicana.jpg',
    ingredientes: [
      '8 tortillas de harina',
      '4 rebanadas de jamón',
      '200 g de queso Oaxaca o asadero deshebrado',
      '1 jitomate en rebanadas (opcional)',
      'Guacamole o salsa para acompañar'
    ],
    pasos: [
      'Pon sobre una tortilla una rebanada de jamón y queso deshebrado; cubre con otra tortilla.',
      'Cocina en el comal a fuego medio, volteando, hasta que el queso se derrita y las tortillas se doren por ambos lados.',
      'Si quieres, agrega rebanadas de jitomate antes de cerrar.',
      'Corta en triángulos y sirve con guacamole o salsa.'
    ]
  },
  {
    nombre: 'Tacos de canasta', categoria: 'Desayunos', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Puesto_de_tacos_de_canasta_atr%C3%A1s_de_correos_%28CROPPED%29.jpg',
    ingredientes: [
      '20 tortillas de maíz chicas',
      'Para el relleno: 2 tazas de frijoles refritos, 2 papas cocidas y machacadas con chorizo frito, y 1 taza de chicharrón prensado en salsa verde',
      '1/2 taza de aceite caliente con 2 chiles guajillo y 1/4 de cebolla (aceite de canasta)',
      'Papel estraza y un trapo limpio o plástico para la canasta',
      'Salsa verde y cebolla con cilantro para servir'
    ],
    pasos: [
      'Prepara los rellenos calientes: frijoles, papa con chorizo y chicharrón en salsa verde bien sazonado.',
      'Calienta las tortillas, rellena cada una con una cucharada del guiso y dóblala por la mitad.',
      'Forra una canasta o recipiente hondo con papel estraza y un trapo; acomoda los tacos en capas.',
      'Rocía cada capa con un poco del aceite caliente de guajillo y cebolla.',
      'Tapa muy bien con el trapo y deja sudar los tacos 30 minutos: deben quedar suaves y brillosos.',
      'Sirve con salsa verde y cebolla con cilantro.'
    ]
  },
  {
    nombre: 'Memelas', categoria: 'Desayunos', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Memelas_Oaxaquenos.jpg',
    ingredientes: [
      '500 g de masa de maíz nixtamalizado',
      '1 taza de frijoles negros refritos con manteca',
      '150 g de quesillo (queso Oaxaca) deshebrado o queso fresco',
      'Salsa verde o roja al gusto',
      'Sal al gusto',
      'Asiento (manteca de puerco) para la masa, opcional'
    ],
    pasos: [
      'Mezcla la masa con sal y un poco de asiento si lo usas; forma tortillas gruesas ovaladas con las manos o con tortillero.',
      'Cuece las memelas en el comal por ambos lados; pellizca el borde con los dedos para formar un reborde.',
      'Unta cada memela con frijoles refritos calientes.',
      'Reparte el quesillo encima y regresa un momento al comal para que se funda.',
      'Sirve con salsa verde o roja al gusto, como en los mercados de Oaxaca.'
    ]
  },
  {
    nombre: 'Bocoles huastecos', categoria: 'Desayunos', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Bocoles.JPG',
    ingredientes: [
      '500 g de masa de maíz',
      '100 g de manteca de puerco',
      '1 cucharadita de sal',
      '1 taza de frijoles negros refritos o queso fresco para rellenar',
      'Salsa de chile al gusto'
    ],
    pasos: [
      'Amasa la masa con la manteca y la sal hasta que quede suave y manejable.',
      'Forma gorditas gruesas como de un centímetro y del tamaño de la palma.',
      'Cuécelas en el comal caliente, volteando, hasta que se inflen un poco y se doren por fuera (unos 4 minutos por lado).',
      'Ábrelas por la mitad con un cuchillo, como una bolsita.',
      'Rellena con frijoles refritos o queso y sirve con salsa, como se desayuna en la Huasteca.'
    ]
  },
  {
    nombre: 'Tamales de rajas con queso', categoria: 'Desayunos', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Tamales_mexicanos.jpg',
    ingredientes: [
      '1 kg de masa para tamales (o masa de maíz con 250 g de manteca batida, 1 cucharada de polvo para hornear, sal y caldo)',
      '4 chiles poblanos asados, pelados y en rajas',
      '300 g de queso Oaxaca o panela en tiras',
      '2 jitomates licuados con 1/4 de cebolla (opcional, para la masa)',
      '20 hojas de maíz remojadas en agua caliente',
      'Sal al gusto'
    ],
    pasos: [
      'Bate la manteca hasta que esponje, agrega la masa, el polvo para hornear, sal y caldo poco a poco hasta lograr una masa suave que flote un trozo en agua.',
      'Si quieres, mezcla el jitomate licuado a la masa para darle color y sabor.',
      'Unta una cucharada grande de masa en cada hoja de maíz, pon en el centro rajas y tiras de queso, y dobla la hoja.',
      'Cuece los tamales al vapor, parados, en una vaporera con agua sin tocar los tamales, por 1 hora o hasta que se despeguen de la hoja.',
      'Déjalos reposar 10 minutos y sírvelos con atole o café de olla.'
    ]
  },
  {
    nombre: 'Huevos con ejotes', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '250 g de ejotes en trozos',
      '6 huevos',
      '1/2 cebolla picada',
      '1 jitomate picado',
      '1 chile serrano picado',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece los ejotes en agua con sal 6 minutos, hasta que estén tiernos pero firmes; escúrrelos.',
      'Sofríe la cebolla, el chile y el jitomate en el aceite 3 minutos.',
      'Agrega los ejotes y saltea 2 minutos para que tomen sabor.',
      'Bate los huevos con sal, viértelos y revuelve hasta que cuajen jugosos.',
      'Sirve con tortillas calientes.'
    ]
  },
  {
    nombre: 'Frijoles maneados', categoria: 'Desayunos', tiempo: '40 min', foto: '',
    ingredientes: [
      '2 tazas de frijoles bayos o pintos cocidos con su caldo',
      '2 cucharadas de manteca de puerco',
      '150 g de queso regional (asadero o queso de rancho) en cubos',
      '2 chiles verdes tatemados (anaheim o poblano) en rajas, opcional',
      'Sal al gusto',
      'Tortillas de harina para acompañar'
    ],
    pasos: [
      'Calienta la manteca en una cazuela de barro o sartén grueso.',
      'Agrega los frijoles con parte de su caldo y machácalos parcialmente con el machacador.',
      'Cocina moviendo con cuchara de madera, como meneando (de ahí «maneados»), hasta que espesen y se vean cremosos.',
      'Incorpora el queso en cubos y las rajas si las usas; mezcla hasta que el queso se funda en hebras.',
      'Sirve bien calientes con tortillas de harina, al estilo de Sonora.'
    ]
  },
  {
    nombre: 'Peneques', categoria: 'Desayunos', tiempo: '30 min', foto: '',
    ingredientes: [
      '8 tortillas de maíz',
      '200 g de queso fresco o panela en rebanadas',
      '3 huevos, claras y yemas separadas',
      '2 cucharadas de harina',
      '3 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de caldo de pollo',
      'Aceite para freír',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla, el ajo y el caldo; fríe la salsa, sazona y mantenla caliente y ligera.',
      'Pon una rebanada de queso entre dos tortillas (o dobla una tortilla con queso), sujétalas con un palillo.',
      'Bate las claras a punto de turrón, agrega las yemas y la harina con sal, y cape los peneques con esta mezcla.',
      'Fríelos en aceite caliente hasta que se doren por ambos lados y escúrrelos.',
      'Sírvelos bañados en la salsa de jitomate caliente, como en las fondas de la Ciudad de México.'
    ]
  },
  {
    nombre: 'Huevos con longaniza', categoria: 'Desayunos', tiempo: '20 min', foto: '',
    ingredientes: [
      '200 g de longaniza (de Valladolid si la encuentras)',
      '6 huevos',
      '1/2 cebolla picada',
      '2 cucharadas de aceite si hace falta',
      'Sal con cuidado',
      'Tortillas y frijoles para acompañar'
    ],
    pasos: [
      'Quita la tripa de la longaniza y desmenúzala.',
      'Fríela en sartén a fuego medio hasta que esté cocida y doradita, moviendo para que se deshaga en trocitos.',
      'Agrega la cebolla y sofríe un minuto.',
      'Bate los huevos, viértelos y revuelve hasta que cuajen al punto deseado.',
      'Sirve con tortillas calientes y frijoles, desayuno típico de Yucatán.'
    ]
  },
  {
    nombre: 'Burritos de machaca con huevo', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Burrito.JPG',
    ingredientes: [
      '4 tortillas de harina grandes',
      '120 g de machaca de res',
      '5 huevos',
      '1/2 taza de frijoles refritos',
      '1 jitomate y 1/4 de cebolla picados',
      '1 chile verde picado',
      '2 cucharadas de aceite',
      'Salsa al gusto'
    ],
    pasos: [
      'Fríe la machaca en el aceite 3 minutos; agrega la cebolla, el chile y el jitomate y cocina 3 minutos más.',
      'Bate los huevos y agrégalos al sartén; revuelve hasta que cuajen suaves.',
      'Calienta las tortillas de harina hasta que estén flexibles.',
      'Unta cada tortilla con frijoles refritos, reparte el huevo con machaca y enrolla doblando los extremos.',
      'Si quieres, sella los burritos en el comal y sirve con salsa.'
    ]
  },
  {
    nombre: 'Gorditas de huevo en chile colorado', categoria: 'Desayunos', tiempo: '45 min', foto: '',
    ingredientes: [
      '500 g de masa de maíz',
      '6 huevos revueltos ya cocidos',
      '4 chiles colorados (guajillo o ancho) sin semillas',
      '1 diente de ajo',
      '1/2 cucharadita de comino',
      '1 taza de agua caliente',
      '2 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Remoja los chiles en agua caliente 15 minutos y licúalos con el ajo, el comino, sal y el agua de remojo.',
      'Fríe la salsa en la manteca por 5 minutos; mezcla la mitad con los huevos revueltos para el relleno.',
      'Forma gorditas de masa, cuécelas en el comal y ábrelas por un costado.',
      'Rellena con el huevo en chile colorado y baña con más salsa si quieres.',
      'Sirve calientes, desayuno ranchero del norte y Durango.'
    ]
  },
  {
    nombre: 'Chile con queso estilo norteño', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Chili_con_queso_%28cropped%29.jpg',
    ingredientes: [
      '4 chiles poblanos o verdes largos (anaheim)',
      '300 g de queso asadero o Chihuahua en cubos',
      '1/2 cebolla en rebanadas',
      '2 cucharadas de manteca o aceite',
      '1/2 taza de leche o crema (opcional)',
      'Sal al gusto',
      'Tortillas de harina para acompañar'
    ],
    pasos: [
      'Asa los chiles, déjalos sudar, pélalos, quita las semillas y córtalos en rajas.',
      'Sofríe la cebolla en la manteca hasta que se ablande y agrega las rajas; cocina 3 minutos.',
      'Baja el fuego, agrega el queso en cubos y la leche si la usas.',
      'Tapa y cocina a fuego bajo hasta que el queso se funda y se haga una salsa espesa, moviendo de vez en cuando.',
      'Sirve de inmediato con tortillas de harina para taquear.'
    ]
  },
  {
    nombre: 'Huevos con papa', categoria: 'Desayunos', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Ensalada_rusa_argentina_con_papa%2C_arvejas_y_huevo_%28Argentina%29.png',
    ingredientes: [
      '2 papas medianas en cubitos chicos',
      '6 huevos',
      '1/2 cebolla picada',
      '3 cucharadas de aceite',
      'Sal y pimienta al gusto',
      'Perejil o cilantro picado (opcional)'
    ],
    pasos: [
      'Fríe los cubitos de papa en el aceite a fuego medio, moviendo, hasta que estén dorados y cocidos (12 minutos aprox.).',
      'Agrega la cebolla y sofríe 2 minutos; sazona con sal.',
      'Bate los huevos con sal y pimienta y viértelos sobre las papas.',
      'Mueve suavemente hasta que el huevo cuaje envolviendo la papa, sin resecar.',
      'Sirve con tortillas y salsa al gusto.'
    ]
  },
  {
    nombre: 'Huevos en cazuela', categoria: 'Desayunos', tiempo: '25 min', foto: '',
    ingredientes: [
      '6 huevos',
      '3 jitomates',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1 chile chipotle en adobo (opcional)',
      '100 g de queso fresco o panela en rebanadas',
      '2 cucharadas de aceite',
      '1 taza de agua o caldo',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla, el ajo, el chipotle y el agua.',
      'Fríe la salsa en una cazuela baja o sartén que pueda ir a la mesa, sazona y hierve 6 minutos.',
      'Reparte las rebanadas de queso en la salsa y casca los huevos encima, separados.',
      'Tapa y cocina a fuego bajo 5 minutos, hasta que las claras cuajen y las yemas queden tiernas.',
      'Lleva la cazuela a la mesa y sirve con tortillas para sopear.'
    ]
  },
  {
    nombre: 'Sopa de tortilla', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Tortilla_Soup.jpg',
    ingredientes: [
      '8 tortillas de maíz en tiras, fritas o tostadas',
      '4 jitomates',
      '2 chiles pasilla',
      '1/4 de cebolla',
      '2 dientes de ajo',
      '1.5 litros de caldo de pollo',
      '1 ramita de epazote',
      'Aceite el necesario',
      'Sal al gusto',
      'Para servir: aguacate en cubos, queso fresco o panela, crema, chile pasilla frito en aros y tiras de tortilla extra'
    ],
    pasos: [
      'Fríe las tiras de tortilla hasta que estén crujientes y reserva. Fríe también un chile pasilla en aros para decorar.',
      'Licúa los jitomates con la cebolla, el ajo y un chile pasilla remojado, con un poco de caldo.',
      'Fríe la salsa en una cucharada de aceite, agrega el resto del caldo y el epazote, sazona y hierve 10 minutos.',
      'Sirve el caldo bien caliente en platos hondos con un puñado de tiras de tortilla.',
      'Decora con aguacate, queso, crema y aros de chile pasilla. La tortilla debe tronar todavía al comerla.'
    ]
  },
  {
    nombre: 'Caldo tlalpeño', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Caldo_tlalpe%C3%B1o_con_arroz_rojo_y_tortillas.jpg',
    ingredientes: [
      '2 pechugas de pollo',
      '2 litros de agua',
      '2 zanahorias en cubos',
      '1 chayote en cubos',
      '1 taza de ejotes en trozos',
      '1 taza de garbanzos cocidos',
      '1 taza de arroz cocido (opcional)',
      '2 jitomates licuados con 1/4 de cebolla y 1 diente de ajo',
      '1 o 2 chiles chipotle en adobo',
      '100 g de queso Oaxaca en cubos',
      'Aguacate en cubos, limón y sal al gusto'
    ],
    pasos: [
      'Cuece el pollo en el agua con sal y cebolla; deshébralo y reserva el caldo.',
      'Agrega al caldo las verduras por tiempos: primero la zanahoria y el chayote, luego los ejotes, hasta que estén tiernas.',
      'Incorpora el jitomate licuado y frito, los garbanzos y el chipotle; hierve 8 minutos.',
      'Regresa el pollo deshebrado y ajusta la sal.',
      'Sirve con queso Oaxaca, aguacate, arroz si lo usas y unas gotas de limón.'
    ]
  },
  {
    nombre: 'Caldo de pollo', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Bowl_of_chicken_soup.jpg',
    ingredientes: [
      '1 pollo en piezas (o 4 piezas grandes)',
      '2.5 litros de agua',
      '2 zanahorias en trozos',
      '2 papas en cuartos',
      '1 chayote en trozos',
      '1 elote en rodajas',
      '1/2 taza de arroz (opcional)',
      '1/2 cebolla, 2 dientes de ajo y 1 ramita de hierbabuena o cilantro',
      'Sal al gusto',
      'Limón, cebolla picada, cilantro y chile al gusto para servir'
    ],
    pasos: [
      'Pon el pollo en el agua con la cebolla, el ajo y sal; cuando hierva, quita la espuma.',
      'Cuece 25 minutos y agrega el elote, la zanahoria, el chayote y la papa.',
      'Si usas arroz, échalo lavado a media cocción.',
      'Cuando todo esté suave, agrega la hierbabuena o cilantro y apaga.',
      'Sirve con limón, cebolla, cilantro y chile al gusto. Es el caldo que cura todo.'
    ]
  },
  {
    nombre: 'Caldo de res', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Caldo_de_res_%28Tepoztl%C3%A1n%29.jpg',
    ingredientes: [
      '1 kg de carne de res para caldo (chamberete, costilla y hueso con tuétano)',
      '2.5 litros de agua',
      '2 elotes en rodajas',
      '2 zanahorias en trozos',
      '2 papas en cuartos',
      '1 chayote en trozos',
      '1/4 de repollo en trozos grandes',
      '1 taza de ejotes',
      '1/2 cebolla, 2 dientes de ajo y cilantro',
      'Sal al gusto',
      'Arroz rojo, limón y salsa para acompañar'
    ],
    pasos: [
      'Cuece la carne en el agua con la cebolla, el ajo y sal por 1 hora y media, espumando, hasta que esté suave.',
      'Agrega el elote y la zanahoria; 10 minutos después la papa, el chayote y los ejotes.',
      'Al final pon el repollo y el cilantro; cuece 8 minutos más para que el repollo no se deshaga.',
      'Ajusta la sal y sirve las piezas con verduras y mucho caldo.',
      'Acompaña con arroz rojo, limón y salsa de molcajete.'
    ]
  },
  {
    nombre: 'Mole de olla', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Mole_de_olla.jpg',
    ingredientes: [
      '1 kg de carne de res (chamberete y espinazo) en trozos',
      '2.5 litros de agua',
      '3 chiles pasilla y 2 chiles anchos sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 elotes en rodajas',
      '2 chayotes y 2 zanahorias en trozos',
      '1 taza de ejotes',
      '2 ramitas de epazote',
      'Sal al gusto',
      'Limón, cebolla picada y tortillas para servir'
    ],
    pasos: [
      'Cuece la carne en el agua con sal, cebolla y ajo por 1 hora y cuarto, hasta que esté suave. Reserva el caldo.',
      'Remoja los chiles en agua caliente y licúalos con los jitomates asados, la cebolla y el ajo.',
      'Fríe la salsa en poco aceite y viértela en el caldo de la carne; hierve 10 minutos.',
      'Agrega el elote, la zanahoria, el chayote y los ejotes por tiempos, y al final el epazote.',
      'Sirve bien caliente con limón y cebolla picada.'
    ]
  },
  {
    nombre: 'Menudo norteño', categoria: 'Comidas', tiempo: '3 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Menudo_soup_Ortegas_La_Jolla_20050220.jpg',
    ingredientes: [
      '1.5 kg de panza de res limpia, en cuadros',
      '1 pata de res en trozos (opcional)',
      '3 litros de agua',
      '1 cebolla y 4 dientes de ajo',
      '4 chiles guajillo y 2 chiles anchos sin semillas',
      '1 cucharadita de orégano',
      '500 g de maíz pozolero precocido (al estilo norteño, opcional)',
      'Sal al gusto',
      'Para servir: cebolla picada, orégano, chile de árbol en polvo, limón y pan o tortillas'
    ],
    pasos: [
      'Lava muy bien la panza, escáldala 5 minutos en agua hirviendo, tira esa agua y enjuaga.',
      'Cuece la panza y la pata en los 3 litros de agua con la cebolla y el ajo por 2 horas y media, hasta que esté suave.',
      'Remoja los chiles, licúalos con el orégano y un poco del caldo, cuela y vierte la salsa en la olla.',
      'Si usas maíz, agrégalo cocido aparte; sazona con sal y hierve todo 20 minutos más.',
      'Sirve con cebolla, orégano, chile en polvo y limón. Es el desayuno de domingo y el remedio de la cruda.'
    ]
  },
  {
    nombre: 'Sopa de lima', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Sopa_de_lima.jpg',
    ingredientes: [
      '2 pechugas de pollo',
      '2 litros de agua',
      '1/2 cebolla y 2 dientes de ajo',
      '1 pimiento verde y 1 jitomate, picados',
      'El jugo de 4 limas agrias (o limón)',
      '1 cucharadita de orégano yucateco',
      'Tiras de tortilla frita para servir',
      'Sal al gusto',
      'Rebanadas de lima para decorar'
    ],
    pasos: [
      'Cuece el pollo en el agua con cebolla, ajo y sal; deshébralo y cuela el caldo.',
      'Sofríe el pimiento y el jitomate en poco aceite y agrégalos al caldo junto con el orégano.',
      'Hierve 8 minutos, regresa el pollo deshebrado y apaga el fuego.',
      'Agrega el jugo de lima al final, fuera del fuego, para que no amargue.',
      'Sirve con tiras de tortilla frita y una rebanada de lima, como en Mérida.'
    ]
  },
  {
    nombre: 'Caldo de queso sonorense', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Caldo_de_queso.jpg',
    ingredientes: [
      '300 g de queso regional sonorense o asadero en cubos grandes',
      '3 papas en cubos',
      '2 chiles verdes tatemados (anaheim o poblano) en rajas',
      '2 jitomates',
      '1/2 cebolla en rebanadas',
      '2 dientes de ajo',
      '1.5 litros de agua o caldo de pollo',
      '1/2 taza de leche o media crema (opcional)',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa los jitomates con el ajo y un poco de agua.',
      'Sofríe la cebolla en el aceite, agrega las rajas y luego el jitomate licuado; fríe 5 minutos.',
      'Añade el agua o caldo y las papas; cuece hasta que las papas estén suaves.',
      'Baja el fuego, agrega la leche si la usas y los cubos de queso.',
      'Apaga en cuanto el queso empiece a fundirse en hebras y sirve luego luego, antes de que se deshaga de más.'
    ]
  },
  {
    nombre: 'Sopa tarasca', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Sopatarasca.png',
    ingredientes: [
      '2 tazas de frijoles bayos cocidos con su caldo',
      '3 jitomates',
      '1 chile pasilla y 1 chile ancho sin semillas',
      '1/4 de cebolla y 1 diente de ajo',
      '1 litro de caldo de pollo',
      'Tiras de tortilla frita',
      '100 g de queso fresco o cotija',
      'Crema y aguacate para servir',
      'Aceite y sal al gusto'
    ],
    pasos: [
      'Remoja los chiles en agua caliente y licúalos con los jitomates asados, la cebolla y el ajo.',
      'Fríe la salsa en poco aceite por 5 minutos.',
      'Licúa los frijoles con su caldo y agrégalos a la salsa junto con el caldo de pollo; hierve 10 minutos hasta que espese ligeramente.',
      'Sirve en platos hondos con tiras de tortilla frita.',
      'Decora con queso, crema y aguacate. Es la sopa emblemática de Pátzcuaro, Michoacán.'
    ]
  },
  {
    nombre: 'Caldo de piedra', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Caldo_de_piedra_2.jpg',
    ingredientes: [
      '500 g de pescado en trozos y 250 g de camarón limpio',
      '2 jitomates picados',
      '1/2 cebolla picada',
      '2 chiles serranos o de agua',
      '1 ramita de epazote y hojas de hierba santa (opcional)',
      '2 dientes de ajo picados',
      '1.5 litros de agua',
      'Sal al gusto',
      'Limón para servir'
    ],
    pasos: [
      'En la versión tradicional de Oaxaca se cocina con piedras de río al rojo vivo dentro de la jícara; en casa se hace en olla, igual de sabroso.',
      'Pon en la olla el agua con el jitomate, la cebolla, el ajo, los chiles, el epazote y sal; hierve 8 minutos.',
      'Agrega el pescado y cuece 5 minutos.',
      'Añade los camarones y cocina 3 minutos más, hasta que cambien de color.',
      'Sirve con limón. Si un día tienes piedras de río y una jícara, pruébalo al modo chinanteco.'
    ]
  },
  {
    nombre: 'Chilpachole de jaiba', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Chilpachole_de_mariscos.jpg',
    ingredientes: [
      '6 jaibas limpias y partidas',
      '4 jitomates',
      '2 chiles chipotle o serranos secos',
      '1/4 de cebolla y 2 dientes de ajo',
      '1.5 litros de agua o caldo de pescado',
      '1 ramita de epazote',
      '2 cucharadas de masa de maíz disuelta en agua (para espesar, opcional)',
      'Aceite y sal al gusto',
      'Limón para servir'
    ],
    pasos: [
      'Licúa los jitomates con los chiles, la cebolla y el ajo.',
      'Fríe la salsa en el aceite por 6 minutos, hasta que cambie de color.',
      'Agrega el agua o caldo y el epazote; cuando hierva, mete las jaibas.',
      'Cuece 15 minutos; si quieres el caldo más cuerpo, añade la masa disuelta y hierve 5 minutos moviendo.',
      'Sirve con limón. Es el caldo de mariscos más famoso de Veracruz.'
    ]
  },
  {
    nombre: 'Caldo de camarón', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Caldo_de_pez_y_camar%C3%B3n.jpg',
    ingredientes: [
      '500 g de camarón con cáscara (y cabezas si las tienes)',
      '2 litros de agua',
      '3 jitomates',
      '2 chiles guajillo sin semillas',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 papas y 2 zanahorias en cubos',
      '1 ramita de epazote',
      'Aceite y sal al gusto',
      'Limón, cebolla picada y chile al gusto'
    ],
    pasos: [
      'Hierve las cáscaras y cabezas en el agua 10 minutos para hacer un caldo con sabor; cuélalo.',
      'Licúa los jitomates con los chiles remojados, la cebolla y el ajo; fríe la salsa en poco aceite.',
      'Vierte el caldo de camarón, agrega la papa y la zanahoria y cuece hasta que estén suaves.',
      'Añade los camarones y el epazote; cuece 4 minutos, hasta que los camarones estén rosas.',
      'Sirve con limón, cebolla y chile. El de cantina lleva su chorrito de brandy, si gustas.'
    ]
  },
  {
    nombre: 'Sopa de mariscos', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Sopa_de_mariscos_.jpg',
    ingredientes: [
      '300 g de pescado en trozos',
      '200 g de camarón',
      '200 g de pulpo cocido en trozos',
      '200 g de almejas o mejillones',
      '4 jitomates',
      '2 chiles guajillo',
      '1/2 cebolla y 3 dientes de ajo',
      '1.5 litros de caldo de pescado o agua',
      '1 ramita de epazote',
      'Aceite y sal al gusto',
      'Limón y pan tostado para servir'
    ],
    pasos: [
      'Licúa los jitomates con los chiles remojados, la cebolla y el ajo.',
      'Fríe la salsa en el aceite 6 minutos y agrega el caldo; hierve 10 minutos con el epazote.',
      'Mete primero el pescado y las almejas, cuece 6 minutos.',
      'Agrega el pulpo cocido y los camarones; cuece 4 minutos más y ajusta la sal.',
      'Sirve con limón y pan tostado. No sobrecuezas los mariscos o se hacen duros.'
    ]
  },
  {
    nombre: 'Sopa de fideo', categoria: 'Comidas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Sopita_de_fideo_%28regular%29%2C_chicken%2C_avocado%2C_corn.jpg',
    ingredientes: [
      '200 g de fideo delgado',
      '3 jitomates',
      '1/4 de cebolla',
      '1 diente de ajo',
      '1.5 litros de caldo de pollo o agua',
      '3 cucharadas de aceite',
      'Sal al gusto',
      'Queso fresco y crema para servir (opcional)'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla, el ajo y un poco de caldo.',
      'Dora el fideo en el aceite caliente, moviendo sin parar, hasta que tome un color dorado parejo.',
      'Vierte el jitomate licuado (va a chisporrotear) y fríe 3 minutos.',
      'Agrega el resto del caldo, sazona y cuece 8 minutos, hasta que el fideo esté suave pero no batido.',
      'Sirve con queso fresco y crema si quieres. La sopa de todos los días.'
    ]
  },
  {
    nombre: 'Sopa de verduras', categoria: 'Comidas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Olla_gitana.jpg',
    ingredientes: [
      '1.5 litros de caldo de pollo o de verduras',
      '2 zanahorias en cubos',
      '1 chayote en cubos',
      '1 calabacita en cubos',
      '1 papa en cubos',
      '1 taza de ejotes en trozos',
      '1/2 taza de elote desgranado',
      '1 jitomate picado',
      '1/4 de cebolla y 1 diente de ajo picados',
      '1 ramita de cilantro',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Sofríe la cebolla, el ajo y el jitomate en el aceite por 3 minutos.',
      'Agrega el caldo y las verduras duras: papa, zanahoria, chayote y ejotes.',
      'Cuece 12 minutos y añade la calabacita y el elote.',
      'Cocina 5 minutos más, agrega el cilantro, ajusta la sal y apaga.',
      'Sirve con limón y salsa si la quieres picosita.'
    ]
  },
  {
    nombre: 'Caldo de albóndigas', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Alb%C3%B3ndigas_con_pur%C3%A9_de_papas_y_salsa.jpg',
    ingredientes: [
      '500 g de carne molida de res',
      '1/4 de taza de arroz crudo lavado',
      '1 huevo',
      '1.5 litros de agua o caldo',
      '2 jitomates licuados con 1/4 de cebolla y 1 diente de ajo',
      '2 zanahorias y 2 calabacitas en trozos',
      '1 papa en cubos',
      '1 ramita de hierbabuena',
      'Sal, pimienta y comino al gusto'
    ],
    pasos: [
      'Mezcla la carne con el arroz, el huevo, sal, pimienta y una pizca de comino; forma albóndigas del tamaño de una nuez.',
      'Fríe el jitomate licuado en poco aceite, agrega el agua o caldo y la hierbabuena; cuando hierva, sazona.',
      'Mete las albóndigas con cuidado y cuece 15 minutos.',
      'Agrega la papa, la zanahoria y la calabacita y cuece hasta que todo esté suave.',
      'Sirve con limón y tortillas. El arroz de adentro de la albóndiga se esponja al cocerse.'
    ]
  },
  {
    nombre: 'Caldo de gallina', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Bowl_of_chicken_soup.jpg',
    ingredientes: [
      '1 gallina en piezas (o pollo grande)',
      '2.5 litros de agua',
      '2 papas en trozos',
      '2 zanahorias en trozos',
      '1 taza de garbanzos remojados',
      '1/2 taza de arroz',
      '1/2 cebolla, 2 dientes de ajo y cilantro',
      'Sal al gusto',
      'Limón, cebolla picada y chile de árbol al gusto'
    ],
    pasos: [
      'Cuece los garbanzos aparte hasta que estén casi suaves.',
      'Pon la gallina en el agua con cebolla, ajo y sal; cuece a fuego medio 45 minutos espumando (la gallina es más dura que el pollo).',
      'Agrega los garbanzos, la papa, la zanahoria y el arroz lavado.',
      'Cuece 25 minutos más, hasta que todo esté suave, y agrega el cilantro al final.',
      'Sirve con limón, cebolla y chile. Caldo de mercado, de los de antes.'
    ]
  },
  {
    nombre: 'Caldo de hongos', categoria: 'Comidas', tiempo: '35 min', foto: '',
    ingredientes: [
      '500 g de hongos o setas limpios y en trozos',
      '1.5 litros de caldo de pollo o agua',
      '2 jitomates',
      '1 chile pasilla sin semillas',
      '1/4 de cebolla y 2 dientes de ajo',
      '1 ramita de epazote',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Limón para servir'
    ],
    pasos: [
      'Licúa los jitomates con el chile pasilla remojado, la cebolla y el ajo.',
      'Fríe la salsa en el aceite por 5 minutos.',
      'Agrega el caldo y el epazote; cuando hierva, mete los hongos.',
      'Cuece 10 minutos: los hongos se hacen rápido y sueltan su sabor.',
      'Sirve con limón. En temporada de lluvias, con hongos silvestres es otra cosa.'
    ]
  },
  {
    nombre: 'Sopa de haba', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Sopa_de_haba_con_queso.jpg',
    ingredientes: [
      '500 g de haba seca pelada',
      '2 litros de agua',
      '3 jitomates',
      '1/2 cebolla',
      '2 dientes de ajo',
      '1 ramita de hierbabuena',
      '2 cucharadas de aceite de oliva o vegetal',
      'Sal al gusto',
      'Nopales cocidos en cuadritos (opcional, muy de Cuaresma)'
    ],
    pasos: [
      'Remoja las habas toda la noche; escúrrelas y cuécelas en el agua nueva hasta que se deshagan (40 minutos aprox.).',
      'Licúa los jitomates con la cebolla y el ajo.',
      'Fríe la salsa en el aceite y viértela en la olla de las habas.',
      'Agrega la hierbabuena y los nopales si los usas; hierve 10 minutos y ajusta la sal.',
      'Debe quedar espesa y cremosa. Sirve con un chorrito de aceite de oliva.'
    ]
  },
  {
    nombre: 'Pozole verde de Guerrero', categoria: 'Comidas', tiempo: '2 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Pozole_verde_preparado_estilo_Guerrero.jpg',
    ingredientes: [
      '1 kg de maíz pozolero precocido',
      '1 kg de carne de puerco en trozos (o pollo)',
      '500 g de tomatillo',
      '250 g de pepita de calabaza tostada',
      '3 chiles poblanos y 2 serranos',
      '1 manojo de hojas de rábano, lechuga y espinaca (las hojas verdes clásicas)',
      '1 ramita de epazote',
      '1/2 cebolla y 3 dientes de ajo',
      'Sal al gusto',
      'Para servir: cebolla picada, orégano, limón, tostadas y chicharrón en trozos'
    ],
    pasos: [
      'Cuece el maíz en bastante agua hasta que reviente; agrega la carne con cebolla y ajo y cuece hasta que esté suave.',
      'Asa los tomatillos, los poblanos y los serranos; licúalos con las hojas verdes, el epazote y la pepita, con un poco del caldo.',
      'Fríe la salsa verde en un poco de manteca o aceite por 8 minutos.',
      'Viértela en la olla del pozole, sazona y hierve 20 minutos todo junto.',
      'Sirve con cebolla, orégano, limón, tostadas y trocitos de chicharrón, como en Guerrero.'
    ]
  },
  {
    nombre: 'Birria de res estilo Jalisco', categoria: 'Comidas', tiempo: '3 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Plato_de_birria.jpg',
    ingredientes: [
      '2 kg de carne de res en trozos (chamberete, costilla y pulpa)',
      '6 chiles guajillo, 4 chiles anchos y 2 chiles de árbol, sin semillas',
      '4 jitomates',
      '1/2 cebolla y 4 dientes de ajo',
      '1 cucharadita de comino, 1 de orégano, 4 clavos, 6 pimientas y 1 rajita de canela',
      '1/4 de taza de vinagre de manzana',
      '3 litros de agua',
      'Sal al gusto',
      'Para servir: cebolla picada, cilantro, limón, salsa y tortillas'
    ],
    pasos: [
      'Remoja los chiles en agua caliente 20 minutos y licúalos con los jitomates, la cebolla, el ajo, las especias y el vinagre.',
      'Unta la carne con la marinada y déjala reposar al menos 2 horas (toda la noche, mejor).',
      'Pon la carne con la marinada y el agua en una olla gruesa; cuece tapada a fuego bajo 3 horas, hasta que se deshebre sola.',
      'Deshebra la carne grueso, regresa el caldo colado y ajusta la sal.',
      'Sirve el plato de birria con su caldo, cebolla, cilantro y limón; y aparte tacos con consomé para chopear.'
    ]
  },
  {
    nombre: 'Caldo de pescado', categoria: 'Comidas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Caldo_de_pescado_servido_en_Campeche_02.jpg',
    ingredientes: [
      '800 g de pescado en trozos (bagre, mojarra o robalo)',
      '1.5 litros de agua',
      '3 jitomates',
      '1 chile chipotle en adobo o 1 guajillo',
      '1/2 cebolla y 2 dientes de ajo',
      '2 papas y 1 zanahoria en trozos',
      '1 ramita de epazote',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Limón para servir'
    ],
    pasos: [
      'Licúa los jitomates con el chile, la cebolla y el ajo.',
      'Fríe la salsa en el aceite 5 minutos, agrega el agua y el epazote y hierve.',
      'Mete la papa y la zanahoria y cuece hasta que estén casi suaves.',
      'Agrega el pescado y cuece 8 minutos, sin mover mucho para que no se deshaga.',
      'Sirve con limón. Cuidado con las espinas al comer.'
    ]
  },
  {
    nombre: 'Tinga de pollo', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Tinga.jpg',
    ingredientes: [
      '2 pechugas de pollo cocidas y deshebradas',
      '4 jitomates',
      '1 cebolla grande en rebanadas',
      '2 dientes de ajo',
      '2 o 3 chiles chipotle en adobo (al gusto)',
      '1 taza de caldo de pollo',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Tostadas, crema, queso y lechuga para servir'
    ],
    pasos: [
      'Licúa los jitomates con el ajo, los chipotles y el caldo.',
      'Sofríe la cebolla en el aceite hasta que se ablande y se vea transparente.',
      'Vierte la salsa de jitomate, sazona y hierve 8 minutos.',
      'Agrega el pollo deshebrado y cocina 8 minutos más, hasta que se reseque un poco y tome todo el sabor.',
      'Sirve en tostadas con crema, queso y lechuga, o en tacos.'
    ]
  },
  {
    nombre: 'Rajas con crema', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/BrunchRajas_con_crema.png',
    ingredientes: [
      '5 chiles poblanos',
      '1 cebolla en rebanadas',
      '1 taza de crema ácida',
      '1/2 taza de elote desgranado (opcional)',
      '2 cucharadas de mantequilla o aceite',
      'Sal al gusto',
      'Queso rallado (opcional)'
    ],
    pasos: [
      'Asa los poblanos, déjalos sudar en bolsa, pélalos, quítales semillas y venas y córtalos en rajas.',
      'Derrite la mantequilla y sofríe la cebolla hasta que se ablande.',
      'Agrega las rajas y el elote; cocina 4 minutos y sazona.',
      'Baja el fuego, incorpora la crema y cocina 3 minutos sin que hierva fuerte.',
      'Si quieres, gratina con queso. Sirve con arroz o en tacos.'
    ]
  },
  {
    nombre: 'Cerdo en salsa verde', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Carne_de_cerdo_en_salsa_verde_con_frijoles.jpg',
    ingredientes: [
      '1 kg de carne de puerco en trozos (espaldilla o costilla)',
      '500 g de tomatillo',
      '3 chiles serranos',
      '1/2 cebolla',
      '2 dientes de ajo',
      '1 ramita de cilantro',
      '2 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal hasta que esté suave; luego dórala en su propia grasa o en manteca.',
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo y el cilantro, con un poco del caldo de la carne.',
      'Vierte la salsa sobre la carne dorada, sazona y hierve 15 minutos para que se amalgue.',
      'Sirve con frijoles de la olla y tortillas. Con costilla queda de lujo.'
    ]
  },
  {
    nombre: 'Bistec a la mexicana', categoria: 'Comidas', tiempo: '30 min', foto: '',
    ingredientes: [
      '600 g de bistec de res en tiras o cuadros',
      '3 jitomates en cubos',
      '1 cebolla en rebanadas',
      '2 chiles serranos o jalapeños en rajas',
      '2 dientes de ajo picados',
      '3 cucharadas de aceite',
      'Sal y pimienta al gusto'
    ],
    pasos: [
      'Calienta el aceite y sella el bistec por tandas a fuego alto; sazona con sal y pimienta y reserva.',
      'En el mismo sartén sofríe la cebolla, el ajo y los chiles 3 minutos.',
      'Agrega el jitomate y cocina 6 minutos, hasta que se forme una salsa jugosa.',
      'Regresa el bistec con sus jugos y cocina 4 minutos más.',
      'Sirve con frijoles y tortillas. También queda muy bien con papas en cubos fritas mezcladas.'
    ]
  },
  {
    nombre: 'Chilorio sinaloense', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Chilorio_Tacos.jpg',
    ingredientes: [
      '1 kg de pierna de puerco en trozos',
      '4 chiles anchos y 2 chiles pasilla sin semillas',
      '4 dientes de ajo',
      '1 cucharadita de comino',
      '1 cucharadita de orégano',
      '1/4 de taza de vinagre',
      '3 cucharadas de manteca de puerco',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal hasta que esté suave; deshébrala y reserva un poco del caldo.',
      'Remoja los chiles en agua caliente y licúalos con el ajo, el comino, el orégano, el vinagre y media taza de caldo.',
      'Fríe la salsa en la manteca por 5 minutos.',
      'Agrega la carne deshebrada y cocina a fuego bajo 25 minutos, moviendo, hasta que se reseque y se fría en la salsa.',
      'Sirve en burritos con tortilla de harina o con huevos en el desayuno, como en Sinaloa.'
    ]
  },
  {
    nombre: 'Discada norteña', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/DISCADA.JPG',
    ingredientes: [
      '300 g de carne de res en cubos',
      '300 g de carne de puerco en cubos',
      '200 g de tocino en trozos',
      '2 salchichas y 150 g de chorizo',
      '1 cebolla grande en cubos',
      '2 pimientos en cubos',
      '3 jitomates en cubos',
      '2 chiles jalapeños',
      '1 cerveza oscura (opcional, la clásica)',
      'Sal, pimienta y ajo en polvo al gusto',
      'Tortillas de harina o maíz'
    ],
    pasos: [
      'En un disco o sartén grande y grueso, fríe el tocino y retira un poco de su grasa si es mucha.',
      'Sella la carne de res y luego la de puerco, por tandas, hasta que se doren.',
      'Agrega el chorizo desmenuzado y las salchichas en rodajas; fríe unos minutos.',
      'Incorpora la cebolla, los pimientos, los jalapeños y al final el jitomate; sazona.',
      'Vierte la cerveza si la usas, deja que se reduzca 10 minutos y sirve en tacos, directo del disco.'
    ]
  },
  {
    nombre: 'Asado de puerco', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/PAGA_asadodepuerco_02.jpg',
    ingredientes: [
      '1 kg de pierna o espaldilla de puerco en cubos',
      '5 chiles anchos y 3 chiles guajillo sin semillas',
      '3 dientes de ajo',
      '1 cucharadita de comino',
      '1 cucharadita de orégano',
      '2 hojas de laurel',
      '1 rajita de canela y 3 clavos',
      '1/4 de taza de vinagre (opcional)',
      '3 cucharadas de manteca',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal hasta que esté suave; reserva el caldo y dora la carne en la manteca.',
      'Remoja los chiles y licúalos con el ajo, las especias, el vinagre y una taza de caldo.',
      'Fríe la salsa en la manteca donde se doró la carne, 6 minutos.',
      'Agrega la carne y caldo suficiente para una salsa espesa; hierve 20 minutos a fuego bajo.',
      'Es el asado de las bodas del norte: se sirve con arroz rojo y frijoles.'
    ]
  },
  {
    nombre: 'Carne en su jugo', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Carne_En_Su_Jugo_.jpg',
    ingredientes: [
      '800 g de bistec de res picado fino',
      '150 g de tocino picado',
      '2 tazas de frijoles bayos cocidos con su caldo',
      '6 tomatillos',
      '2 chiles serranos',
      '1/2 cebolla y 2 dientes de ajo',
      '1 manojo chico de cilantro',
      'Sal al gusto',
      'Cebolla picada, cilantro, limón y rábanos para servir'
    ],
    pasos: [
      'Fríe el tocino hasta que suelte su grasa y se dore; retíralo y reserva.',
      'En la grasa del tocino sella la carne picada hasta que suelte su jugo.',
      'Licúa los tomatillos con los chiles, la cebolla, el ajo y el cilantro, con un poco de agua.',
      'Vierte la salsa en la carne, agrega los frijoles con parte de su caldo y hierve 20 minutos; debe quedar caldoso.',
      'Sirve en plato hondo con el tocino encima, cebolla, cilantro, limón y rábanos. Platillo de Guadalajara, Jalisco.'
    ]
  },
  {
    nombre: 'Albóndigas en chipotle', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Arroz_Blanco_y_Alb%C3%B3ndigas_en_Chile_Chipotle.jpg',
    ingredientes: [
      '600 g de carne molida (res o mixta)',
      '1/4 de taza de arroz crudo',
      '1 huevo',
      '4 jitomates',
      '2 chiles chipotle en adobo',
      '1/4 de cebolla y 2 dientes de ajo',
      '3 tazas de agua o caldo',
      '2 cucharadas de aceite',
      'Sal, pimienta y comino al gusto',
      'Huevos duros en trozos para rellenar (opcional, el estilo casero)'
    ],
    pasos: [
      'Mezcla la carne con el arroz, el huevo, sal, pimienta y comino; forma albóndigas (rellena algunas con trozo de huevo duro si quieres).',
      'Licúa los jitomates con los chipotles, la cebolla y el ajo.',
      'Fríe la salsa en el aceite, agrega el agua o caldo y sazona.',
      'Cuando hierva, mete las albóndigas y cuece 25 minutos a fuego medio.',
      'Sirve con arroz blanco y tortillas.'
    ]
  },
  {
    nombre: 'Pollo en salsa de chipotle', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Filetes_de_pollo_empanizados_en_salsa_al_pesto_de_chipotle_%28Los_Bisquets_de_Obreg%C3%B3n%29.jpg',
    ingredientes: [
      '1 kg de piezas de pollo',
      '3 jitomates',
      '2 o 3 chiles chipotle en adobo',
      '1/2 taza de crema',
      '1/4 de cebolla y 2 dientes de ajo',
      '1 taza de caldo de pollo',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Sazona el pollo y dóralo en el aceite por todos lados; reserva.',
      'Licúa los jitomates con los chipotles, la cebolla, el ajo y el caldo.',
      'Fríe la salsa en el mismo sartén y hierve 5 minutos.',
      'Regresa el pollo, tapa y cuece 25 minutos hasta que esté suave.',
      'Apaga el fuego, mezcla la crema y sirve con arroz blanco.'
    ]
  },
  {
    nombre: 'Chicharrón en salsa verde', categoria: 'Comidas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Chicharr%C3%B3n_en_salsa_verde.jpg',
    ingredientes: [
      '250 g de chicharrón de puerco en trozos',
      '500 g de tomatillo',
      '3 chiles serranos',
      '1/2 cebolla',
      '2 dientes de ajo',
      '1 ramita de cilantro',
      '2 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo y el cilantro.',
      'Fríe la salsa en la manteca y hierve 6 minutos.',
      'Agrega el chicharrón en trozos y cuece 12 minutos, hasta que se ablande pero sin deshacerse.',
      'Ajusta la sal (el chicharrón ya aporta) y sirve con frijoles y tortillas recién hechas.'
    ]
  },
  {
    nombre: 'Frijoles charros', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Frijoles_charros_10293.jpg',
    ingredientes: [
      '500 g de frijol bayo o pinto',
      '150 g de tocino picado',
      '150 g de chorizo',
      '100 g de salchicha en rodajas (opcional)',
      '1 cebolla picada',
      '2 jitomates picados',
      '2 chiles serranos picados',
      '2 dientes de ajo',
      '1 manojo de cilantro',
      '2 litros de agua',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece los frijoles en el agua con media cebolla y sal hasta que estén suaves y caldosos.',
      'Fríe el tocino, el chorizo y la salchicha; retira el exceso de grasa.',
      'Agrega la cebolla picada, el ajo, los chiles y el jitomate; sofríe 5 minutos.',
      'Vierte el sofrito en la olla de los frijoles y hierve 15 minutos todo junto.',
      'Al final pon el cilantro picado y sirve en plato hondo con tortillas.'
    ]
  },
  {
    nombre: 'Frijoles puercos', categoria: 'Comidas', tiempo: '45 min', foto: '',
    ingredientes: [
      '3 tazas de frijoles bayos cocidos',
      '150 g de chorizo',
      '100 g de tocino picado',
      '2 cucharadas de manteca de puerco',
      '2 chiles chipotle en adobo o chiles en escabeche con su jugo',
      '150 g de queso asadero o chihuahua rallado',
      'Aceitunas en rebanadas (opcional, muy sinaloense)',
      'Sal al gusto'
    ],
    pasos: [
      'Fríe el tocino y el chorizo en la manteca; retira el exceso de grasa.',
      'Agrega los frijoles y machácalos parcialmente; cocina 10 minutos moviendo.',
      'Incorpora los chipotles picados con un poco de su adobo y las aceitunas si las usas.',
      'Añade el queso rallado y mezcla hasta que se funda y los frijoles queden espesos y cremosos.',
      'Sirve con tortillas de harina o totopos. Son los frijoles de fiesta en Sinaloa.'
    ]
  },
  {
    nombre: 'Frijoles refritos', categoria: 'Comidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Frijoles_refritos.jpg',
    ingredientes: [
      '3 tazas de frijoles cocidos (bayos, pintos o negros) con un poco de su caldo',
      '3 cucharadas de manteca de puerco o aceite',
      '1/4 de cebolla finamente picada',
      '1 chile de árbol seco (opcional)',
      'Sal al gusto',
      'Queso fresco desmoronado para servir'
    ],
    pasos: [
      'Calienta la manteca y fríe la cebolla hasta que se dore; si usas el chile, fríelo unos segundos y retíralo o déjalo al gusto.',
      'Agrega los frijoles con un poco de su caldo (va a saltar, ten cuidado).',
      'Machaca con el machacador o una taza, moviendo sin parar, hasta lograr la consistencia deseada.',
      'Cocina hasta que los frijoles se despeguen del sartén al moverlos: ese es el punto.',
      'Sirve con queso fresco encima. La manteca es el secreto, como decían las abuelas.'
    ]
  },
  {
    nombre: 'Calabacitas con puerco', categoria: 'Comidas', tiempo: '50 min', foto: '',
    ingredientes: [
      '600 g de carne de puerco en cubos',
      '4 calabacitas en cubos',
      '1 taza de elote desgranado',
      '3 jitomates',
      '1/2 cebolla',
      '2 dientes de ajo',
      '1 chile serrano (opcional)',
      '2 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal hasta que esté suave; dórala ligeramente en la manteca.',
      'Licúa los jitomates con la cebolla, el ajo y el chile.',
      'Vierte la salsa sobre la carne y hierve 8 minutos.',
      'Agrega la calabacita y el elote; cuece 10 minutos, hasta que la calabaza esté tierna pero no deshecha.',
      'Sirve con arroz y tortillas.'
    ]
  },
  {
    nombre: 'Verdolagas en salsa verde', categoria: 'Comidas', tiempo: '40 min', foto: '',
    ingredientes: [
      '2 manojos grandes de verdolagas limpias',
      '400 g de carne de puerco en trozos (opcional, también se hace sola)',
      '500 g de tomatillo',
      '3 chiles serranos',
      '1/2 cebolla',
      '2 dientes de ajo',
      '2 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Si usas carne, cuécela en agua con sal hasta que esté suave y dórala un poco.',
      'Blanquea las verdolagas en agua hirviendo con sal por 3 minutos y escúrrelas.',
      'Hierve los tomatillos y los chiles y licúalos con la cebolla y el ajo.',
      'Fríe la salsa en la manteca, agrega la carne y las verdolagas y hierve 10 minutos.',
      'Sirve con frijoles de la olla y tortillas.'
    ]
  },
  {
    nombre: 'Huazontles en salsa de pasilla', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Torta_de_Huazontle.jpg',
    ingredientes: [
      '1 kg de ramas de huazontle limpias',
      '200 g de queso fresco o panela en bastones',
      '3 huevos para capear',
      '1/2 taza de harina',
      '4 chiles pasilla sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de caldo de pollo',
      'Aceite para freír',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece los huazontles en agua con sal 10 minutos; escúrrelos y exprímelos muy bien.',
      'Forma tortitas alargadas poniendo un bastón de queso en el centro y apretando las ramas.',
      'Pásalas por harina y por el huevo batido a punto de turrón; fríelas hasta dorar y escúrrelas.',
      'Licúa los chiles pasilla remojados con los jitomates, la cebolla y el ajo; fríe la salsa con el caldo y sazona.',
      'Sirve las tortitas bañadas en la salsa caliente. Platillo de temporada en Puebla y el centro del país.'
    ]
  },
  {
    nombre: 'Romeritos con mole', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Romeritos.jpg',
    ingredientes: [
      '1 kg de romeritos limpios',
      '2 papas en cubos, cocidas',
      '1 taza de nopales cocidos en cuadritos',
      '300 g de pasta de mole poblano (o mole ya preparado)',
      '2 tazas de caldo de pollo',
      '200 g de camarón seco (opcional, el clásico de Cuaresma)',
      'Aceite y sal al gusto',
      'Tortitas de camarón para acompañar (opcional)'
    ],
    pasos: [
      'Cuece los romeritos en agua con sal por 8 minutos; escúrrelos y enjuágalos.',
      'Disuelve la pasta de mole en el caldo caliente y hiérvela moviendo hasta que espese ligeramente.',
      'Si usas camarón seco, enjuágalo y hiérvelo aparte unos minutos para quitarle sal.',
      'Agrega al mole los romeritos, las papas, los nopales y el camarón; hierve todo junto 10 minutos.',
      'Sirve en plato hondo. Es platillo de Cuaresma y de Navidad en el centro de México.'
    ]
  },
  {
    nombre: 'Adobo de puerco', categoria: 'Comidas', tiempo: '1 h 15 min', foto: '',
    ingredientes: [
      '1 kg de carne de puerco en trozos',
      '4 chiles anchos y 3 chiles guajillo sin semillas',
      '3 dientes de ajo',
      '1/2 cucharadita de comino',
      '1 cucharadita de orégano',
      '3 cucharadas de vinagre',
      '1 taza de caldo o agua',
      '3 cucharadas de manteca',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal hasta que esté suave; reserva el caldo.',
      'Tuesta ligeramente los chiles en el comal y remójalos en agua caliente 20 minutos.',
      'Licúa los chiles con el ajo, el comino, el orégano, el vinagre y el caldo de remojo.',
      'Dora la carne en la manteca, vierte el adobo colado y cocina a fuego bajo 25 minutos, agregando caldo si se espesa mucho.',
      'Sirve con arroz blanco y frijoles.'
    ]
  },
  {
    nombre: 'Pollo en escabeche yucateco', categoria: 'Comidas', tiempo: '1 h', foto: '',
    ingredientes: [
      '1 kg de piezas de pollo',
      '2 cebollas moradas o blancas en rebanadas gruesas',
      '1/2 taza de vinagre o jugo de naranja agria',
      '4 dientes de ajo asados',
      '1 cucharadita de orégano yucateco',
      '6 pimientas gordas, 2 clavos y 1 rajita de canela',
      '2 chiles xcatik o güeros (opcional)',
      '3 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Unta el pollo con ajo asado machacado, orégano, pimienta y sal; déjalo reposar 30 minutos.',
      'Asa o dora las piezas de pollo en el aceite hasta que tomen color.',
      'Agrega agua apenas a cubrir, las especias y cuece hasta que el pollo esté suave.',
      'Aparte, hierve la cebolla en agua 2 minutos, escúrrela y marínala con el vinagre y sal.',
      'Sirve el pollo con su caldo ligero, la cebolla encurtida encima y un chile asado. Acompaña con tortillas y frijoles negros.'
    ]
  },
  {
    nombre: 'Cochinita pibil', categoria: 'Comidas', tiempo: '3 h + marinado', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Cochinita_pibil_2.jpg',
    ingredientes: [
      '2 kg de pierna o espaldilla de puerco en trozos grandes',
      '100 g de pasta de achiote',
      '1 taza de jugo de naranja agria (o naranja dulce con limón)',
      '4 dientes de ajo',
      '1 cucharadita de comino y 1 de orégano',
      'Hojas de plátano (las tradicionales)',
      'Sal al gusto',
      'Para servir: cebolla morada encurtida con naranja agria y chile habanero, tortillas'
    ],
    pasos: [
      'Licúa el achiote con el jugo de naranja agria, el ajo, el comino, el orégano y la sal.',
      'Unta la carne con la mezcla y déjala marinar toda la noche si puedes.',
      'Pasa las hojas de plátano por la flama para suavizarlas y forra una olla gruesa o refractario.',
      'Acomoda la carne con toda su marinada, tapa con más hojas y cocina a fuego muy bajo en la estufa 3 horas, o al horno a 160 °C (en Yucatán se entierra en el píib).',
      'Deshebra la carne y mézclala con sus jugos.',
      'Sirve en tacos con cebolla encurtida y habanero.'
    ]
  },
  {
    nombre: 'Relleno negro yucateco', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Relleno_negro_del_Museo_de_la_Gastronom%C3%ADa_01.jpg',
    ingredientes: [
      '1 kg de carne de puerco molida o en trozos',
      '8 a 10 chiles secos yucatecos quemados (chile de árbol y ancho, para el recado negro) o 100 g de recado negro ya hecho',
      '1 kg de piezas de pollo o pavo (el tradicional es de pavo)',
      '4 huevos duros',
      '2 jitomates',
      '1 cebolla',
      '3 dientes de ajo',
      '1 cucharadita de orégano y comino',
      'Sal al gusto',
      'El but: 300 g de carne molida sazonada con recado, en forma de salchicha gruesa (opcional)'
    ],
    pasos: [
      'El recado negro se hace quemando los chiles hasta que queden ceniza negra y moliéndolos con las especias, el ajo y sal; si lo compras hecho, adelantas mucho.',
      'Disuelve el recado en agua y cuece ahí el pollo o pavo hasta que esté suave; reserva el caldo negro.',
      'Mezcla la carne molida con recado y sal, forma el but (una salchicha gruesa) y cuécelo en el caldo; luego rebánalo.',
      'Sirve el caldo negro con una pieza de ave, rebanadas de but y medio huevo duro.',
      'Es el platillo de las fiestas y los rezos en Yucatán: negro, ahumado y profundo.'
    ]
  },
  {
    nombre: 'Poc chuc', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Poc_chuc.jpg',
    ingredientes: [
      '800 g de lomo o pierna de puerco en bisteces delgados',
      '1/2 taza de jugo de naranja agria',
      '3 dientes de ajo machacados',
      'Sal y pimienta al gusto',
      '2 cebollas en rebanadas, asadas',
      '2 jitomates asados para una salsa sencilla (chiltomate)',
      'Frijoles negros colados, aguacate y tortillas para servir'
    ],
    pasos: [
      'Marina los bisteces con el jugo de naranja agria, el ajo, sal y pimienta por 30 minutos.',
      'Asa la carne sobre carbón o en un comal muy caliente, hasta que se dore por ambos lados (poc chuc significa carne asada al carbón).',
      'Asa las rebanadas de cebolla en el mismo comal y los jitomates para licuar un chiltomate con sal.',
      'Corta la carne en trozos y sírvela con la cebolla asada encima.',
      'Acompaña con frijoles negros, aguacate, chiltomate y tortillas.'
    ]
  },
  {
    nombre: 'Pipián rojo', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Pepita_de_calabaza.jpg',
    ingredientes: [
      '1 kg de piezas de pollo o de puerco',
      '200 g de pepita de calabaza pelada',
      '3 chiles anchos y 2 chiles guajillo sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 cucharadas de ajonjolí',
      '2 tazas de caldo de la cocción',
      '3 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne en agua con sal y reserva el caldo.',
      'Tuesta la pepita y el ajonjolí en el comal con cuidado de no quemarlos; los chiles se tuestan y se remojan.',
      'Asa los jitomates, la cebolla y el ajo.',
      'Licúa todo con el caldo hasta lograr una salsa fina.',
      'Fríe la salsa en la manteca 10 minutos moviendo, agrega más caldo hasta que quede espesa y mete la carne 10 minutos más.',
      'Sirve con arroz blanco.'
    ]
  },
  {
    nombre: 'Pipián verde', categoria: 'Comidas', tiempo: '1 h', foto: '',
    ingredientes: [
      '1 kg de piezas de pollo',
      '200 g de pepita de calabaza pelada y tostada',
      '400 g de tomatillo',
      '2 chiles serranos',
      '1 manojo de hojas de rábano y unas hojas de lechuga',
      '1 ramita de epazote y un poco de cilantro',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 tazas de caldo de pollo',
      '3 cucharadas de manteca o aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece el pollo y reserva el caldo.',
      'Hierve los tomatillos y los chiles 5 minutos.',
      'Licúa los tomatillos con la pepita tostada, las hojas verdes, el epazote, el cilantro, la cebolla y el ajo, con caldo.',
      'Fríe la salsa en la manteca 10 minutos, moviendo para que no se pegue.',
      'Ajusta el espesor con caldo, mete el pollo y hierve 10 minutos más.',
      'Sirve con arroz blanco. Es el mole verde de pepita del centro del país.'
    ]
  },
  {
    nombre: 'Mole verde poblano', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Sweet_Verde_Mole_%283366610685%29.jpg',
    ingredientes: [
      '1 kg de piezas de pollo o puerco',
      '500 g de tomatillo',
      '150 g de pepita de calabaza tostada',
      '3 chiles poblanos asados y pelados',
      '2 chiles serranos',
      '1 manojo de hojas de rábano, lechuga romana y cilantro',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 tazas de caldo',
      '3 cucharadas de manteca',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne y reserva el caldo.',
      'Hierve los tomatillos con los serranos sin que se pasen de cocción.',
      'Licúa los tomatillos con los poblanos, la pepita, las hojas verdes, la cebolla y el ajo, con el caldo necesario.',
      'Fríe la salsa en la manteca 10 minutos, agregando caldo hasta lograr un mole espeso que nape la cuchara.',
      'Mete la carne, hierve 10 minutos y sirve con arroz. Es el mole de las fiestas de Puebla junto al rojo.'
    ]
  },
  {
    nombre: 'Mole negro oaxaqueño', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Mole_negro_de_Oaxaca_con_arroz.jpg',
    ingredientes: [
      '1 kg de piezas de pollo o guajolote',
      '4 chiles chilhuacle negros (o ancho y pasilla en su lugar)',
      '3 chiles pasilla y 2 chiles mulato',
      '2 jitomates y 2 tomatillos',
      '1/2 cebolla y 3 dientes de ajo',
      '1/4 de taza de pasas y 1/4 de almendras',
      '2 cucharadas de ajonjolí y 2 de cacahuate',
      '1 tortilla quemada y 1/2 bolillo frito',
      'Especias: canela, clavo, pimienta, tomillo y mejorana',
      '1 tablilla de chocolate oaxaqueño',
      '1 litro de caldo',
      'Manteca y sal al gusto'
    ],
    pasos: [
      'Cuece el ave y reserva el caldo.',
      'Tuesta los chiles (el negro se tuesta más, casi quemado: de ahí el color), y remójalos en caldo caliente.',
      'Asa los jitomates, tomatillos, cebolla y ajo; fríe las pasas, almendras, ajonjolí, cacahuate, tortilla y bolillo.',
      'Licúa todo por partes con caldo hasta lograr una pasta finísima; cuélala.',
      'Fríe la pasta en manteca 15 minutos moviendo sin parar, agrega caldo poco a poco y el chocolate.',
      'Mete el ave y hierve 15 minutos. Debe quedar negro, brillante y complejo. Es el rey de los siete moles de Oaxaca.'
    ]
  },
  {
    nombre: 'Mole amarillo oaxaqueño', categoria: 'Comidas', tiempo: '1 h 15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Mole_negro_de_Oaxaca_con_arroz.jpg',
    ingredientes: [
      '1 kg de piezas de pollo o de res',
      '3 chiles chilhuacle amarillos (o guajillo con un chile de árbol)',
      '3 tomatillos y 2 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '1 cucharadita de comino y 2 clavos',
      '3 hojas de hierba santa',
      '2 cucharadas de masa de maíz disuelta en caldo',
      '1 chayote, 1 taza de ejotes y 200 g de hongos o calabacita (las verduras clásicas)',
      '1 litro de caldo',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece la carne y reserva el caldo.',
      'Remoja los chiles y licúalos con los tomatillos, jitomates, cebolla, ajo y especias.',
      'Fríe la salsa en poco aceite, agrega el caldo y la hierba santa.',
      'Espesa con la masa disuelta, moviendo para que no se haga grumos.',
      'Agrega las verduras por tiempos y la carne; hierve hasta que todo esté cocido.',
      'Sirve con limón. Es el mole de los lunes en Oaxaca.'
    ]
  },
  {
    nombre: 'Mole rosa de Taxco', categoria: 'Comidas', tiempo: '1 h 15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Mole_rosa_de_Taxco.jpg',
    ingredientes: [
      '1 kg de piezas de pollo',
      '150 g de piñón rosa (o almendra)',
      '2 chiles chipotle mecos (claros) sin semillas',
      '1 betabel chico cocido (da el color rosa)',
      '2 cucharadas de ajonjolí tostado',
      '1/4 de cebolla y 1 diente de ajo',
      '1 rajita de canela y 2 clavos',
      '2 tazas de caldo de pollo',
      '3 cucharadas de manteca o aceite',
      'Sal al gusto',
      'Pétalos de rosa de castilla para decorar (opcional)'
    ],
    pasos: [
      'Cuece el pollo y reserva el caldo.',
      'Tuesta el piñón y el ajonjolí con cuidado; remoja los chipotles en caldo caliente.',
      'Licúa el piñón, el ajonjolí, los chipotles, el betabel, la cebolla, el ajo y las especias con el caldo, hasta lograr una salsa rosa y tersa.',
      'Fríe la salsa en la manteca 10 minutos moviendo; ajusta el espesor con caldo.',
      'Mete el pollo y hierve 10 minutos más.',
      'Sirve decorado con pétalos si los tienes. Es el mole emblemático de Taxco, Guerrero.'
    ]
  },
  {
    nombre: 'Enmoladas', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Enmoladas_rojas.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '2 tazas de mole poblano ya preparado (pasta disuelta en caldo)',
      '2 tazas de pollo cocido deshebrado',
      'Aceite el necesario',
      'Crema, queso fresco, cebolla en rodajas y ajonjolí tostado para servir'
    ],
    pasos: [
      'Calienta el mole hasta que quede fluido y mantenlo a fuego bajo.',
      'Pasa las tortillas por aceite caliente unos segundos para suavizarlas.',
      'Sumerge cada tortilla en el mole, rellena con pollo, enrolla y acomoda en el plato.',
      'Baña con más mole y decora con crema, queso, cebolla y ajonjolí.',
      'Sirve de inmediato, con arroz rojo al lado si quieres.'
    ]
  },
  {
    nombre: 'Enchiladas suizas', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Enchiladas.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '500 g de tomatillo',
      '2 chiles serranos',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de crema',
      '1 taza de caldo de pollo',
      '2 tazas de pollo cocido deshebrado',
      '200 g de queso manchego o suizo rallado',
      'Aceite y sal al gusto'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles y licúalos con la cebolla, el ajo y el caldo.',
      'Fríe la salsa, sazona y hierve 5 minutos; mezcla la crema fuera del fuego fuerte para que no se corte.',
      'Pasa las tortillas por aceite caliente, rellena con pollo y enrolla en un refractario.',
      'Baña con la salsa cremosa, cubre con el queso y gratina en el horno a 180 °C por 10 minutos.',
      'Sirve con cebolla y cilantro. Se llaman suizas por la crema y el queso, como los quesos de Suiza.'
    ]
  },
  {
    nombre: 'Enchiladas verdes de pollo', categoria: 'Comidas', tiempo: '40 min', foto: '',
    ingredientes: [
      '12 tortillas de maíz',
      '500 g de tomatillo',
      '3 chiles serranos',
      '1/4 de cebolla y 1 diente de ajo',
      '1 ramita de cilantro',
      '1 taza de caldo de pollo',
      '2 tazas de pollo cocido deshebrado',
      'Aceite el necesario',
      'Sal al gusto',
      'Crema, queso fresco, cebolla y lechuga para servir'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo, el cilantro y el caldo.',
      'Fríe la salsa en una cucharada de aceite, sazona y hierve 5 minutos.',
      'Pasa las tortillas por aceite caliente para suavizarlas.',
      'Rellena con pollo, enrolla y acomoda en el plato.',
      'Baña con la salsa bien caliente y decora con crema, queso, cebolla y lechuga.'
    ]
  },
  {
    nombre: 'Enchiladas mineras', categoria: 'Comidas', tiempo: '45 min', foto: '',
    ingredientes: [
      '12 tortillas de maíz',
      '5 chiles guajillo sin semillas',
      '1 diente de ajo y 1/2 cucharadita de comino',
      '1 taza de agua de remojo de los chiles',
      '2 papas y 2 zanahorias en cubitos, cocidas',
      '200 g de queso fresco o ranchero desmoronado',
      'Aceite el necesario',
      'Lechuga rallada, crema y queso para servir',
      'Sal al gusto'
    ],
    pasos: [
      'Remoja los guajillos y licúalos con el ajo, el comino, sal y el agua de remojo; cuela la salsa y fríela ligeramente.',
      'Fríe los cubitos de papa y zanahoria ya cocidos hasta que se doren un poco.',
      'Pasa cada tortilla por la salsa y luego por aceite caliente; rellena con queso.',
      'Enrolla y sirve con la papa y zanahoria doradas encima, lechuga, crema y más queso.',
      'Son las enchiladas de Guanajuato, las que comían los mineros.'
    ]
  },
  {
    nombre: 'Chile relleno de queso', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Chile_Rellenos.jpg',
    ingredientes: [
      '6 chiles poblanos grandes',
      '300 g de queso Oaxaca, panela o asadero en bastones',
      '3 huevos, claras y yemas separadas',
      '1/2 taza de harina',
      '4 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de caldo de pollo',
      'Aceite para freír',
      'Sal al gusto'
    ],
    pasos: [
      'Asa los chiles, déjalos sudar, pélalos y hazles una abertura para quitar semillas y venas.',
      'Rellena cada chile con queso y cierra con un palillo; enharínalos ligeramente.',
      'Bate las claras a punto de turrón, incorpora las yemas y capea los chiles.',
      'Fríelos en aceite caliente hasta que estén dorados y escúrrelos.',
      'Licúa los jitomates con cebolla, ajo y caldo; fríe la salsa y sirve los chiles bañados en ella.'
    ]
  },
  {
    nombre: 'Chiles en nogada', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Chile_relleno_en_nogada_con_granada.jpg',
    ingredientes: [
      '6 chiles poblanos grandes',
      '400 g de carne molida de puerco y res (picadillo)',
      '1/2 cebolla y 2 dientes de ajo picados',
      '2 jitomates licuados',
      '1 manzana panochera, 1 pera de leche y 1 durazno, en cubitos',
      '1/4 de taza de pasas, 1/4 de almendras y 1/4 de piñones',
      '1 plátano macho frito en cubitos',
      'Para la nogada: 200 g de nuez de Castilla pelada, 200 g de queso de cabra o fresco, 1 taza de leche, 1/2 taza de crema y 2 cucharadas de jerez (opcional)',
      'Granos de granada y perejil picado para decorar',
      'Aceite, sal, canela y una pizca de azúcar'
    ],
    pasos: [
      'Asa, suda y pela los poblanos; ábrelos y quita las semillas con cuidado de no romperlos.',
      'Haz el picadillo: sofríe la cebolla y el ajo, agrega la carne y el jitomate licuado; cuando se cocine, incorpora las frutas en cubitos, las pasas, las almendras, los piñones y el plátano; sazona con sal, canela y una pizca de azúcar. Debe quedar jugoso y agridulce.',
      'Rellena los chiles con el picadillo y ciérralos.',
      'Licúa la nogada: nuez, queso, leche, crema y jerez, hasta lograr una salsa espesa y blanca; sazona apenas.',
      'Sirve los chiles a temperatura ambiente, bañados con la nogada fría y decorados con granada y perejil: verde, blanco y rojo.',
      'Es el platillo patrio de Puebla, de temporada de agosto y septiembre.'
    ]
  },
  {
    nombre: 'Nopalitos navegantes', categoria: 'Comidas', tiempo: '35 min', foto: '',
    ingredientes: [
      '6 nopales tiernos en cuadritos',
      '3 jitomates',
      '2 chiles chipotle en adobo o secos',
      '1/4 de cebolla y 1 diente de ajo',
      '2 tazas de caldo de pollo o agua',
      '2 huevos (opcional, el toque casero)',
      '2 cucharadas de aceite',
      '1 ramita de epazote',
      'Sal al gusto'
    ],
    pasos: [
      'Cuece los nopales en agua con sal 8 minutos; escúrrelos y enjuágalos.',
      'Licúa los jitomates con los chipotles, la cebolla y el ajo.',
      'Fríe la salsa en el aceite, agrega el caldo y el epazote y hierve 8 minutos.',
      'Añade los nopales y cuece 5 minutos más.',
      'Si quieres, casca los huevos en el caldo y tapa hasta que cuajen entre los nopales. Sirve con tortillas.'
    ]
  },
  {
    nombre: 'Ceviche de pescado', categoria: 'Comidas', tiempo: '30 min + marinado', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Ceviche_at_Peru.jpg',
    ingredientes: [
      '600 g de filete de pescado blanco fresco (sierra, robalo o tilapia) en cubitos',
      '1 taza de jugo de limón recién exprimido',
      '2 jitomates en cubitos sin semillas',
      '1/2 cebolla morada finamente picada',
      '2 chiles serranos picados',
      '1 manojo de cilantro picado',
      '2 cucharadas de aceite de oliva',
      'Sal al gusto',
      'Tostadas, aguacate y salsa catsup o huichol al gusto para servir'
    ],
    pasos: [
      'Pon el pescado en un recipiente de vidrio con el jugo de limón y sal; debe quedar cubierto.',
      'Refrigera de 30 minutos a 1 hora, hasta que el pescado se vea blanco y firme (se cuece en el limón).',
      'Escurre parte del limón si está muy ácido y agrega el jitomate, la cebolla, los chiles y el cilantro.',
      'Mezcla con el aceite de oliva, ajusta la sal y deja reposar 10 minutos.',
      'Sirve en tostadas con aguacate. La frescura del pescado es lo más importante.'
    ]
  },
  {
    nombre: 'Cóctel de camarón', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Marco_polo_shrimp_cocktail.jpg',
    ingredientes: [
      '500 g de camarón cocido y pelado',
      '1 taza de salsa catsup',
      '1/2 taza de jugo de naranja',
      '1/4 de taza de jugo de limón',
      '1/2 taza del caldo de cocción de los camarones, frío',
      '2 jitomates en cubitos',
      '1/2 cebolla picada',
      '1 manojo de cilantro picado',
      '1 chile serrano picado',
      'Salsa picante al gusto',
      'Aguacate en cubos y galletas saladas para servir'
    ],
    pasos: [
      'Cuece los camarones en agua con sal 3 minutos; escúrrelos y guarda el caldo. Enfríalos.',
      'Mezcla la catsup con el jugo de naranja, el limón, el caldo frío y la salsa picante.',
      'Agrega el jitomate, la cebolla, el cilantro y el chile.',
      'Incorpora los camarones y refrigera 20 minutos para que se junten los sabores.',
      'Sirve en copas con aguacate y galletas saladas, como en las marisquerías.'
    ]
  },
  {
    nombre: 'Vuelve a la vida', categoria: 'Comidas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Rompecolch%C3%B3n.jpg',
    ingredientes: [
      '200 g de camarón cocido',
      '200 g de pulpo cocido en trozos',
      '200 g de ostiones o almejas (opcional)',
      '1 taza de salsa catsup',
      '1/2 taza de jugo de limón y 1/4 de jugo de naranja',
      '1/2 taza de caldo de mariscos frío',
      '1 jitomate, 1/2 cebolla y cilantro picados',
      '1 chile serrano picado',
      'Salsa picante al gusto',
      'Aguacate y galletas saladas para servir'
    ],
    pasos: [
      'Ten todos los mariscos cocidos y fríos: el camarón y el pulpo se cuecen aparte hasta que estén suaves.',
      'Mezcla la catsup con los jugos y el caldo hasta formar la salsa del cóctel.',
      'Agrega las verduras picadas y la salsa picante.',
      'Incorpora los mariscos y mezcla con cuidado.',
      'Sirve bien frío con aguacate y galletas. Dicen que revive a cualquiera después de la fiesta.'
    ]
  },
  {
    nombre: 'Aguachile de camarón', categoria: 'Comidas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Aguachiles.jpg',
    ingredientes: [
      '500 g de camarón grande, pelado y abierto en mariposa',
      '1 taza de jugo de limón',
      '3 chiles serranos',
      '1/4 de cebolla morada en rebanadas finas',
      '1 pepino en medias lunas',
      '1 manojo chico de cilantro',
      'Sal al gusto',
      'Tostadas para servir'
    ],
    pasos: [
      'Licúa el jugo de limón con los chiles serranos, el cilantro y la sal: ese es el aguachile.',
      'Pon los camarones en un platón extendido y báñalos con la mezcla.',
      'Deja marinar 10 a 15 minutos en el refrigerador, hasta que el camarón cambie de color.',
      'Reparte encima la cebolla morada y el pepino.',
      'Sirve con tostadas, bien frío y bien picoso, como en Sinaloa.'
    ]
  },
  {
    nombre: 'Pescado a la veracruzana', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Huachinangoalaveracruzana.png',
    ingredientes: [
      '4 filetes o 1 pescado entero de 1 kg (huachinango clásico)',
      '4 jitomates en cubos o rebanadas',
      '1 cebolla en rebanadas',
      '2 dientes de ajo picados',
      '1 pimiento verde en rajas',
      '1/4 de taza de aceitunas',
      '2 cucharadas de alcaparras',
      '2 chiles güeros o jalapeños en escabeche',
      '1 hoja de laurel y 1 cucharadita de orégano',
      '1/4 de taza de aceite de oliva',
      'Sal y pimienta al gusto'
    ],
    pasos: [
      'Sazona el pescado con sal, pimienta y limón y déjalo reposar 15 minutos.',
      'Sofríe en el aceite de oliva la cebolla, el ajo y el pimiento; agrega el jitomate, el laurel y el orégano y cocina 10 minutos hasta formar la salsa.',
      'Incorpora las aceitunas, las alcaparras y los chiles.',
      'Acomoda el pescado en la salsa, tapa y cuece a fuego bajo 12 minutos (entero, 20).',
      'Sirve con arroz blanco. Es el platillo más famoso del puerto de Veracruz.'
    ]
  },
  {
    nombre: 'Pescado zarandeado', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Pescado_zarandeado%2C_Mazatl%C3%A1n%2C_31_de_enero_de_2023_05.jpg',
    ingredientes: [
      '1 pescado entero de 1.5 kg (pargo o huachinango), abierto en mariposa',
      '3 chiles guajillo sin semillas',
      '2 dientes de ajo',
      '2 cucharadas de mayonesa',
      '1 cucharada de mostaza',
      '1 cucharada de salsa inglesa y 1 de salsa picante',
      'El jugo de 2 limones',
      'Sal y pimienta al gusto',
      'Tortillas, cebolla asada y salsa para servir'
    ],
    pasos: [
      'Remoja los guajillos y licúalos con el ajo, la mayonesa, la mostaza, las salsas, el limón, sal y pimienta.',
      'Unta el pescado por ambos lados con la mezcla y déjalo 20 minutos.',
      'Ásalo sobre carbón (o en parrilla) en una rejilla para zarandear, primero con la piel hacia abajo, unos 10 minutos por lado, untando más adobo.',
      'Debe quedar dorado, jugoso y con sabor ahumado.',
      'Sirve con tortillas, cebolla asada y salsa. Es el orgullo de las playas de Nayarit.'
    ]
  },
  {
    nombre: 'Pescado a la talla', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Pescado_a_la_talla.jpg',
    ingredientes: [
      '1 pescado entero de 1.2 kg abierto en mariposa (huachinango o sierra)',
      '4 chiles guajillo y 1 chile ancho sin semillas',
      '2 dientes de ajo',
      '1/4 de cebolla',
      '2 cucharadas de mayonesa',
      '1 cucharada de vinagre',
      'Sal y pimienta al gusto',
      'Limón, tortillas y ensalada para servir'
    ],
    pasos: [
      'Remoja los chiles y licúalos con el ajo, la cebolla, el vinagre, la mayonesa, sal y pimienta.',
      'Unta el pescado con el adobo por la parte de la carne y déjalo reposar 20 minutos.',
      'Ásalo al carbón o a la plancha con la piel hacia abajo casi todo el tiempo, hasta que la carne esté cocida y el adobo dorado.',
      'Voltéalo solo un momento al final para marcarlo.',
      'Sirve con limón y tortillas. Es el clásico de las playas de Acapulco y Barra Vieja, Guerrero.'
    ]
  },
  {
    nombre: 'Tikin xic', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/-tikinXic_-islaMujeres_-justiciasocial_gracias_Geovanny_%2823433781070%29.jpg',
    ingredientes: [
      '1 pescado entero de 1.2 kg (mero o huachinango) abierto en mariposa',
      '50 g de pasta de achiote',
      '1/2 taza de jugo de naranja agria',
      '2 dientes de ajo',
      '1 cucharadita de orégano y 1 de comino',
      '1 cebolla morada en rebanadas',
      '2 jitomates en rebanadas',
      '1 pimiento verde en rajas',
      'Hojas de plátano para envolver',
      'Sal al gusto',
      'Limón y tortillas para servir'
    ],
    pasos: [
      'Disuelve el achiote en el jugo de naranja agria con el ajo machacado, el orégano, el comino y sal.',
      'Unta el pescado por dentro y por fuera y déjalo marinar 30 minutos.',
      'Pasa la hoja de plátano por la flama para suavizarla y pon el pescado encima.',
      'Reparte la cebolla, el jitomate y el pimiento sobre el pescado y envuélvelo bien con la hoja.',
      'Ásalo sobre carbón o en horno a 200 °C por 30 minutos, hasta que la carne se despegue fácil.',
      'Sirve con limón y tortillas. Tikin xic significa pescado seco al sol en maya, pero hoy se asa envuelto, jugoso.'
    ]
  },
  {
    nombre: 'Camarones al mojo de ajo', categoria: 'Comidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Camaronesalmojo.jpg',
    ingredientes: [
      '600 g de camarón grande con cáscara o pelado',
      '8 dientes de ajo finamente picados o en láminas',
      '4 cucharadas de mantequilla',
      '2 cucharadas de aceite de oliva',
      'El jugo de 1 limón',
      '2 cucharadas de perejil picado',
      'Sal y pimienta al gusto',
      'Arroz blanco y ensalada para servir'
    ],
    pasos: [
      'Sazona los camarones con sal y pimienta.',
      'Calienta la mantequilla con el aceite y fríe el ajo a fuego bajo hasta que se dore apenas (si se quema, amarga).',
      'Sube el fuego, agrega los camarones y saltéalos 3 o 4 minutos, hasta que estén rosas y firmes.',
      'Apaga, agrega el jugo de limón y el perejil.',
      'Sirve con arroz blanco para aprovechar el mojo.'
    ]
  },
  {
    nombre: 'Camarones a la diabla', categoria: 'Comidas', tiempo: '25 min', foto: '',
    ingredientes: [
      '600 g de camarón pelado',
      '4 chiles de árbol secos',
      '2 chiles guajillo sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 3 dientes de ajo',
      '2 cucharadas de mantequilla',
      '1 cucharada de aceite',
      'Sal al gusto',
      'Arroz blanco para servir'
    ],
    pasos: [
      'Tuesta los chiles de árbol unos segundos y remoja los guajillos; licúa todo con los jitomates, la cebolla y el ajo.',
      'Cuela la salsa y fríela en el aceite por 5 minutos; sazona.',
      'Derrite la mantequilla en otro sartén y saltea los camarones 2 minutos.',
      'Vierte la salsa sobre los camarones y cocina 3 minutos más.',
      'Sirve con arroz blanco. Pica con ganas: por eso se llama a la diabla.'
    ]
  },
  {
    nombre: 'Camarones empanizados', categoria: 'Comidas', tiempo: '30 min', foto: '',
    ingredientes: [
      '500 g de camarón grande pelado, con cola',
      '1 taza de harina',
      '2 huevos batidos con sal',
      '1.5 tazas de pan molido o panko',
      '1 cucharadita de ajo en polvo y 1 de paprika',
      'Aceite para freír',
      'Sal y pimienta al gusto',
      'Ensalada, arroz y salsa tártara o chipotle para servir'
    ],
    pasos: [
      'Abre los camarones en mariposa, sazona con sal, pimienta, ajo en polvo y paprika.',
      'Pásalos por harina, luego por huevo batido y al final por pan molido, apretando para que se pegue.',
      'Refrigera 15 minutos para que el empanizado se fije.',
      'Fríe en aceite caliente 2 o 3 minutos por lado, hasta que estén dorados y crujientes; escúrrelos.',
      'Sirve con ensalada, arroz y tu salsa favorita.'
    ]
  },
  {
    nombre: 'Arroz a la tumbada', categoria: 'Comidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/ShrimpTlacotalpan_02.JPG',
    ingredientes: [
      '1.5 tazas de arroz',
      '300 g de camarón',
      '200 g de pulpo cocido en trozos',
      '200 g de pescado en trozos',
      '200 g de jaiba o almejas',
      '4 jitomates',
      '1/2 cebolla y 3 dientes de ajo',
      '2 chiles jalapeños o serranos',
      '1.5 litros de caldo de pescado',
      '1 ramita de epazote',
      '1/4 de taza de aceite',
      'Sal al gusto',
      'Limón para servir'
    ],
    pasos: [
      'Licúa los jitomates con la cebolla y el ajo.',
      'Fríe el arroz en el aceite hasta que se dore ligeramente, agrega la salsa y fríe 3 minutos.',
      'Vierte el caldo caliente, sazona y cuece tapado 12 minutos.',
      'Reparte los mariscos encima (el pescado y la jaiba primero, el camarón al final), agrega el epazote y los chiles y cuece 8 minutos más: debe quedar caldoso, no seco.',
      'Sirve con limón. Se llama a la tumbada porque se echa todo junto a la olla, como caiga.'
    ]
  },
  {
    nombre: 'Filete de pescado empapelado', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Filete_de_pescado_empapelado_en_Restaurante_el_Balc%C3%B3n_en_Tlaxcala.jpg',
    ingredientes: [
      '4 filetes de pescado blanco',
      '2 jitomates en rebanadas',
      '1/2 cebolla en rebanadas',
      '1 pimiento en rajas',
      '1 ramita de epazote por filete',
      '4 camarones por filete (opcional)',
      'Mantequilla o aceite de oliva',
      'Sal, pimienta y limón al gusto',
      'Papel aluminio o hojas de plátano'
    ],
    pasos: [
      'Sazona los filetes con sal, pimienta y limón.',
      'Sobre cada cuadro de aluminio pon un filete, encima jitomate, cebolla, pimiento, epazote, camarones y un trozo de mantequilla.',
      'Cierra los paquetes sellando bien las orillas.',
      'Cuécelos al vapor, sobre el comal o en el horno a 200 °C por 15 minutos.',
      'Abre el paquete en la mesa para que salga todo el aroma. Sirve con arroz blanco.'
    ]
  },
  {
    nombre: 'Pulpo al ajillo', categoria: 'Comidas', tiempo: '1 h', foto: '',
    ingredientes: [
      '1 pulpo de 1 kg aprox.',
      '6 dientes de ajo en láminas',
      '2 chiles guajillo en aros sin semillas',
      '1/4 de taza de aceite de oliva',
      'El jugo de 1 limón',
      '2 cucharadas de perejil picado',
      'Sal al gusto',
      '1 hoja de laurel y 1 corcho (el truco de las cocinas para ablandarlo)'
    ],
    pasos: [
      'Asusta el pulpo: sumérgelo 3 veces en agua hirviendo unos segundos, y luego cuécelo 40 minutos con el laurel hasta que un tenedor entre fácil. Déjalo enfriar en su agua y córtalo en trozos.',
      'Calienta el aceite de oliva y dora el ajo y los aros de guajillo a fuego bajo.',
      'Agrega el pulpo en trozos y saltéalo 4 minutos para que se impregne del ajillo.',
      'Termina con el limón y el perejil.',
      'Sirve con papas o arroz y pan para el aceite.'
    ]
  },
  {
    nombre: 'Tamales rojos de puerco', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Tamal_oaxaque%C3%B1o.jpg',
    ingredientes: [
      '1 kg de masa para tamales',
      '250 g de manteca de puerco batida',
      '1 cucharada de polvo para hornear y 1 de sal',
      '1.5 tazas de caldo de la carne',
      '600 g de carne de puerco cocida y deshebrada',
      '5 chiles guajillo y 2 chiles anchos sin semillas',
      '2 dientes de ajo y 1/2 cucharadita de comino',
      '25 hojas de maíz remojadas'
    ],
    pasos: [
      'Cuece la carne en agua con sal, deshébrala y reserva el caldo.',
      'Remoja los chiles, licúalos con el ajo y el comino, fríe la salsa y mezcla la carne deshebrada; hierve 10 minutos.',
      'Bate la manteca hasta que esponje; agrega la masa, el polvo para hornear, la sal y el caldo poco a poco hasta lograr una masa suave.',
      'Unta masa en cada hoja, pon una cucharada de carne en salsa al centro y dobla.',
      'Cuece al vapor 1 hora y cuarto, hasta que el tamal se despegue de la hoja. Deja reposar 15 minutos.'
    ]
  },
  {
    nombre: 'Tamales verdes de pollo', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Tamal_de_pollo.jpg',
    ingredientes: [
      '1 kg de masa para tamales',
      '250 g de manteca batida',
      '1 cucharada de polvo para hornear y 1 de sal',
      '1.5 tazas de caldo de pollo',
      '2 pechugas cocidas y deshebradas',
      '500 g de tomatillo',
      '3 chiles serranos',
      '1/4 de cebolla, 1 diente de ajo y 1 ramita de cilantro',
      '25 hojas de maíz remojadas'
    ],
    pasos: [
      'Hierve los tomatillos y los chiles 5 minutos y licúalos con la cebolla, el ajo y el cilantro; fríe la salsa, agrega el pollo deshebrado y hierve 8 minutos.',
      'Prepara la masa batiendo la manteca e incorporando la masa, el polvo para hornear, la sal y el caldo.',
      'Unta masa en las hojas, rellena con el pollo en salsa verde y dobla.',
      'Cuece al vapor 1 hora y cuarto.',
      'Reposa 15 minutos antes de servir. Con café de olla o atole, desayuno completo.'
    ]
  },
  {
    nombre: 'Tamales oaxaqueños de mole negro', categoria: 'Comidas', tiempo: '2 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Agregados_a_la_gastronom%C3%ADa_mexicana%2C_sincretismo_08%2C_pan_blanco_y_panqu%C3%A9_con_chocolate.jpg',
    ingredientes: [
      '1 kg de masa para tamales (más fina y aguada que la de hoja de maíz)',
      '200 g de manteca batida',
      'Sal y caldo de pollo, el necesario',
      '2 tazas de mole negro ya preparado',
      '2 pechugas de pollo cocidas en piezas o deshebradas grueso',
      'Hojas de plátano pasadas por la flama'
    ],
    pasos: [
      'Bate la manteca con la masa, la sal y caldo hasta lograr una masa untable, más suave que la de los tamales comunes.',
      'Extiende una capa delgada de masa sobre un cuadro de hoja de plátano.',
      'Pon en el centro una cucharada de mole negro y un trozo de pollo.',
      'Dobla la hoja formando un paquete cuadrado y amarra si hace falta.',
      'Cuece al vapor 1 hora y media. Se sirven desenvueltos en la misma hoja, con el mole brillando.'
    ]
  },
  {
    nombre: 'Tamales de elote', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Tamales_Mexicanos_sweet_corn_tamales_01.jpg',
    ingredientes: [
      '10 elotes tiernos desgranados (unas 6 tazas de grano)',
      '150 g de mantequilla o manteca',
      '1/2 taza de azúcar (al gusto)',
      '1 cucharadita de sal',
      '1 cucharadita de polvo para hornear',
      '1/2 taza de leche si la masa queda seca',
      'Las hojas de los mismos elotes, lavadas'
    ],
    pasos: [
      'Licúa los granos de elote por tandas, sin agua, hasta lograr una masa grumosa.',
      'Mezcla con la mantequilla derretida, el azúcar, la sal y el polvo para hornear; agrega leche solo si hace falta.',
      'Pon dos cucharadas de la mezcla en cada hoja de elote y dobla como tamal.',
      'Cuece al vapor 1 hora, hasta que se despeguen de la hoja y se sientan firmes.',
      'Se comen calientes, con crema y queso si quieres, o así solos con café.'
    ]
  },
  {
    nombre: 'Uchepos michoacanos', categoria: 'Comidas', tiempo: '1 h 15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Tamales_Mexicanos_sweet_corn_tamales_01.jpg',
    ingredientes: [
      '8 elotes muy tiernos (de leche) desgranados',
      '100 g de manteca o mantequilla',
      '1/2 taza de azúcar',
      '1 cucharadita de sal',
      '1/2 cucharadita de polvo para hornear',
      'Hojas frescas de los mismos elotes',
      'Crema y queso fresco para servir'
    ],
    pasos: [
      'Licúa el elote tierno hasta obtener una masa suave y lechosa.',
      'Mézclala con la manteca derretida, el azúcar, la sal y el polvo para hornear.',
      'Unta la mezcla en las hojas frescas de elote y dobla los uchepos (son más chicos que un tamal común).',
      'Cuece al vapor 45 minutos.',
      'Sirve con crema y queso fresco. Uchepo en purépecha es el tamal de elote tierno, orgullo de Michoacán.'
    ]
  },
  {
    nombre: 'Corundas michoacanas', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/TianguiaPurhepechaFood34.JPG',
    ingredientes: [
      '1 kg de masa de maíz',
      '200 g de manteca batida',
      '1 cucharada de polvo para hornear',
      '1 cucharadita de sal',
      '1 taza de caldo o agua tibia',
      'Hojas verdes de la planta del maíz (o de plátano)',
      'Para servir: crema, queso cotija y salsa verde o roja'
    ],
    pasos: [
      'Bate la manteca e incorpórale la masa, el polvo para hornear, la sal y el líquido, hasta lograr una masa esponjosa.',
      'Toma una hoja larga y pon una porción de masa; envuélvela doblando en forma triangular, que es la forma clásica de la corunda.',
      'Acomoda las corundas en la vaporera y cuece 1 hora.',
      'Se sirven sin relleno, para acompañar: con crema, queso y salsa, o junto a un churipo o un guisado.',
      'Su nombre viene del purépecha kúrhaunda, juntar o reunir.'
    ]
  },
  {
    nombre: 'Zacahuil huasteco', categoria: 'Comidas', tiempo: '4 h (es de horno y de fiesta)', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Tamales_mexicanos.jpg',
    ingredientes: [
      '3 kg de masa de maíz martajada (quebrada, no fina)',
      '500 g de manteca de puerco',
      '6 chiles anchos y 4 chiles guajillo sin semillas',
      '4 dientes de ajo y 1 cucharadita de comino',
      '1 kg de carne de puerco en trozos grandes y 1 pollo en piezas',
      'Hojas de plátano en cantidad (o de papatla)',
      'Caldo, sal y pimienta al gusto'
    ],
    pasos: [
      'El zacahuil es el tamal gigante de la Huasteca, para fiestas: puede medir más de un metro. En casa se hace una versión de horno.',
      'Remoja los chiles y licúalos con el ajo y el comino; mezcla esa salsa con la masa martajada, la manteca derretida y caldo hasta lograr una masa aguada y rojiza.',
      'Forra un refractario grande o una charola honda con hojas de plátano asadas.',
      'Vierte la mitad de la masa, acomoda las carnes crudas sazonadas y cubre con el resto de la masa; envuelve con más hojas.',
      'Hornea tapado a 170 °C por 3 o 4 horas, hasta que la carne esté suave y la masa cocida.',
      'Se corta en rebanadas y se sirve con café o atole. Es comida de boda y de fiesta patronal.'
    ]
  },
  {
    nombre: 'Tamales de chipilín', categoria: 'Comidas', tiempo: '1 h 45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Tabasco_Tamal_de_Chipil%C3%ADn.jpg',
    ingredientes: [
      '1 kg de masa para tamales',
      '200 g de manteca batida',
      '2 tazas de hojas de chipilín limpias',
      '1.5 tazas de caldo de pollo',
      '300 g de queso fresco en cubitos o pollo deshebrado (opcional)',
      '1 cucharada de sal',
      'Hojas de plátano o de maíz para envolver'
    ],
    pasos: [
      'Bate la manteca y mézclala con la masa, la sal y el caldo hasta que quede suave.',
      'Incorpora las hojas de chipilín enteras a la masa (le dan color verde y un sabor único).',
      'Extiende masa sobre las hojas, pon queso o pollo en el centro si lo usas y envuelve.',
      'Cuece al vapor 1 hora y cuarto.',
      'Sirve con salsa de jitomate. Son los tamales de Chiapas y Tabasco, donde el chipilín crece en los patios.'
    ]
  },
  {
    nombre: 'Mucbipollo yucateco', categoria: 'Comidas', tiempo: '2 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/DSC02563.png',
    ingredientes: [
      '1.5 kg de masa de maíz',
      '250 g de manteca',
      '100 g de pasta de achiote disuelta en la manteca derretida (para el color)',
      '1 pollo cocido y deshebrado, y 500 g de puerco cocido en trozos',
      '4 jitomates en rebanadas',
      '1 cebolla en rebanadas',
      'Hojas de epazote',
      '1 taza de frijol espelón cocido (el frijol negro chico yucateco, opcional)',
      'Hojas de plátano',
      'Sal al gusto'
    ],
    pasos: [
      'El mucbipollo es el tamal grande de Día de Muertos (Hanal Pixán) en Yucatán: significa pollo enterrado.',
      'Mezcla la masa con la manteca con achiote y sal hasta que quede rojiza y suave.',
      'Forra un molde o latas con hojas de plátano y extiende una base de masa.',
      'Reparte el pollo, el puerco, el jitomate, la cebolla, el epazote y el espelón; cubre con más masa y tapa con hojas.',
      'Hornea a 180 °C por 1 hora y media (el tradicional se entierra en el píib).',
      'Se corta en cuadros y se comparte con las ánimas y la familia.'
    ]
  },
  {
    nombre: 'Tamales nejos', categoria: 'Comidas', tiempo: '1 h 30 min', foto: '',
    ingredientes: [
      '1 kg de masa de maíz preparada con ceniza (maíz nejado) o masa común con 1 cucharada de cal',
      '200 g de manteca batida',
      '1.5 tazas de caldo',
      'Sal al gusto',
      'Hojas de plátano o de maíz',
      'Para servir: mole verde o rojo, crema y queso'
    ],
    pasos: [
      'Los tamales nejos de Guerrero se hacen con maíz cocido en ceniza, lo que les da un color grisáceo y un sabor especial; en casa se vale masa común.',
      'Bate la manteca con la masa, la sal y el caldo hasta lograr una textura suave.',
      'Extiende la masa en las hojas y envuelve tamales sencillos, sin relleno.',
      'Cuece al vapor 1 hora.',
      'Se sirven como acompañamiento del mole verde guerrerense, con crema y queso: el tamal es el que moja el mole.'
    ]
  },
  {
    nombre: 'Carne asada a la tampiqueña', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Carne_a_la_tampique%C3%B1a.jpg',
    ingredientes: [
      '4 bisteces delgados de filete o arrachera (la tira larga clásica)',
      'Sal, pimienta y ajo al gusto',
      'Para la guarnición clásica: 1 enchilada roja o entomatada por plato',
      'Frijoles refritos',
      'Guacamole',
      '1 quesadilla o queso asado',
      'Rajas con crema y arroz',
      'Cebolla asada y limón'
    ],
    pasos: [
      'Sazona la carne con sal, pimienta y ajo y déjala reposar 15 minutos.',
      'Ásala al carbón o en plancha muy caliente, 3 o 4 minutos por lado, sin sobrecocerla.',
      'Prepara las guarniciones: la enchilada, los frijoles, el guacamole, las rajas y el queso asado.',
      'Sirve todo en un platón grande: la carne al centro y las guarniciones alrededor, que es la presentación clásica creada en Tampico y popularizada en la Ciudad de México.',
      'Acompaña con tortillas y salsa.'
    ]
  },
  {
    nombre: 'Barbacoa de borrego estilo Hidalgo', categoria: 'Comidas', tiempo: '5 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Barbacoa_%28en_Hidalgo%29.JPG',
    ingredientes: [
      '3 kg de carne de borrego en trozos (pierna, costilla y espaldilla)',
      'Hojas de maguey (las clásicas) u hojas de plátano',
      'Sal gruesa al gusto',
      'Para el consomé: 2 tazas de arroz o garbanzo, 2 zanahorias, 1 cebolla, 3 dientes de ajo, 3 chiles morita o chipotle secos y 1 ramita de hierbabuena',
      '3 litros de agua',
      'Tortillas, cebolla, cilantro, limón y salsa borracha para servir'
    ],
    pasos: [
      'La barbacoa tradicional se cuece en hoyo de tierra con pencas de maguey; en casa se hace en vaporera grande u horno, bien tapada.',
      'Pon en el fondo de la vaporera el agua con el arroz o garbanzo, las verduras y los chiles: eso será el consomé que se cocina con los jugos de la carne.',
      'Sazona la carne con sal gruesa, envuélvela en las hojas y colócala sobre la rejilla.',
      'Tapa muy bien (con más hojas y la tapa) y cuece al vapor 4 o 5 horas, hasta que la carne se deshaga.',
      'Sirve el consomé primero, con su arroz, y la carne en tacos con cebolla, cilantro, limón y salsa.'
    ]
  },
  {
    nombre: 'Mixiotes de pollo', categoria: 'Comidas', tiempo: '1 h 45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/00/RedMixioteTlax.JPG',
    ingredientes: [
      '1 kg de piezas de pollo',
      '4 chiles guajillo y 2 chiles anchos sin semillas',
      '2 dientes de ajo',
      '1/2 cucharadita de comino',
      '1 cucharadita de orégano',
      '3 cucharadas de vinagre',
      '2 hojas de aguacate (el toque clásico)',
      'Nopales en cuadritos (opcional)',
      'Papel para mixiote o papel encerado/aluminio (la piel de maguey es la original)',
      'Sal al gusto'
    ],
    pasos: [
      'Remoja los chiles y licúalos con el ajo, el comino, el orégano, el vinagre y sal.',
      'Marina el pollo en el adobo por lo menos 1 hora.',
      'Sobre cada hoja de papel pon una pieza de pollo con adobo, unos nopales y un trozo de hoja de aguacate.',
      'Amarra los paquetitos como tamales.',
      'Cuece al vapor 1 hora y cuarto. Se abren en la mesa: el aroma es el primer bocado.'
    ]
  },
  {
    nombre: 'Carnitas estilo Michoacán', categoria: 'Comidas', tiempo: '2 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Carnitas_in_Mexico.jpg',
    ingredientes: [
      '2 kg de carne de puerco surtida en trozos grandes (maciza, costilla, cuero, buche si lo consigues)',
      '1 kg de manteca de puerco',
      '1 taza de agua con 2 cucharadas de sal',
      '1 naranja partida a la mitad',
      '1 manojo de hierbas de olor',
      '1 taza de leche o un refresco de cola (los trucos de los carniceros, opcionales)',
      'Para servir: tortillas, cebolla, cilantro, limón, salsa y chiles en escabeche'
    ],
    pasos: [
      'Calienta la manteca en un cazo de cobre o grueso y sella los trozos de carne.',
      'Agrega el agua con sal, la naranja y las hierbas; cuece a fuego medio 1 hora, moviendo de vez en cuando.',
      'Baja el fuego y confita la carne otra hora, hasta que esté suave y tome un color dorado parejo.',
      'Si usas leche o refresco, agrégalo en la última media hora para dar color.',
      'Escurre las carnitas, pícalas grueso y sírvelas en tacos con todo el acompañamiento. Las de Quiroga y Santa Clara del Cobre son las famosas.'
    ]
  },
  {
    nombre: 'Cecina estilo Yecapixtla', categoria: 'Comidas', tiempo: '30 min + salado', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Cecina.jpg',
    ingredientes: [
      '800 g de cecina de res (carne salada y oreada) en tiras largas',
      'Aceite el necesario para untar',
      'Para servir: crema, queso fresco, nopales asados, cebolla asada, aguacate, frijoles y tortillas',
      'Salsa de molcajete'
    ],
    pasos: [
      'La cecina de Yecapixtla, Morelos, se sala y se orea al sol antes de venderse; cómprala ya preparada.',
      'Úntala apenas con aceite y ásala en comal o al carbón 2 o 3 minutos por lado: se hace muy rápido.',
      'Córtala en trozos y sírvela en tacos o en plato con nopales asados, cebolla y aguacate.',
      'Acompaña con crema, queso fresco, frijoles y salsa de molcajete.',
      'No le pongas sal: la cecina ya viene salada.'
    ]
  },
  {
    nombre: 'Arrachera a la parrilla', categoria: 'Comidas', tiempo: '30 min + marinado', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/BeefCutPlate.png',
    ingredientes: [
      '1 kg de arrachera',
      '1/4 de taza de jugo de limón',
      '1/4 de taza de cerveza (opcional)',
      '3 dientes de ajo machacados',
      '2 cucharadas de salsa inglesa',
      'Sal gruesa y pimienta al gusto',
      'Para servir: cebollines asados, nopales, guacamole, tortillas y salsa'
    ],
    pasos: [
      'Marina la arrachera con el limón, la cerveza, el ajo, la salsa inglesa, sal y pimienta, por lo menos 1 hora.',
      'Calienta la parrilla o el carbón hasta que esté muy caliente.',
      'Asa la carne 5 o 6 minutos por lado para término medio; déjala reposar 5 minutos tapada.',
      'Córtala en tiras en contra de la fibra, para que quede suave.',
      'Sirve con cebollines y nopales asados, guacamole y tortillas. Carne asada norteña en su forma más simple.'
    ]
  },
  {
    nombre: 'Mole de caderas', categoria: 'Comidas', tiempo: '2 h', foto: '',
    ingredientes: [
      '1.5 kg de cadera y espinazo de chivo (o de res si no hay chivo)',
      '4 chiles guajillo y 2 chiles costeños o serranos secos',
      '2 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '1 taza de ejotes o de guajes (las vainas tradicionales, opcional)',
      '1 ramita de epazote',
      '2 litros de agua',
      'Sal al gusto',
      'Limón y cebolla picada para servir'
    ],
    pasos: [
      'Cuece la carne de chivo en el agua con sal, cebolla y ajo por 1 hora y media, hasta que esté suave.',
      'Tuesta los chiles y licúalos con los jitomates asados.',
      'Fríe la salsa y agrégala al caldo de la carne.',
      'Añade los ejotes o guajes y el epazote; hierve 15 minutos.',
      'Sirve con limón y cebolla. Es el mole de temporada de la Mixteca poblana, de octubre y noviembre.'
    ]
  },
  {
    nombre: 'Chileatole', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Chileatole_en_Veracruz.jpg',
    ingredientes: [
      '6 elotes tiernos (4 desgranados y 2 en trozos)',
      '1.5 litros de agua',
      '2 chiles poblanos o serranos (al gusto)',
      '1 ramita grande de epazote',
      '3 cucharadas de masa de maíz disuelta en agua',
      'Sal al gusto',
      'Limón y queso fresco para servir (opcional)'
    ],
    pasos: [
      'Cuece los trozos de elote en el agua con sal por 10 minutos.',
      'Licúa parte del grano desgranado con un poco del agua de cocción y los chiles.',
      'Agrega a la olla el resto del grano, lo licuado y el epazote.',
      'Espesa con la masa disuelta, moviendo para que no se pegue, y hierve 10 minutos hasta que tenga cuerpo de atole.',
      'Sirve con limón. Es el atole salado y picoso de Puebla, Tlaxcala y Veracruz.'
    ]
  },
  {
    nombre: 'Cochito chiapaneco', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Cochi_al_horno.jpg',
    ingredientes: [
      '1.5 kg de costilla y pierna de puerco en trozos',
      '4 chiles anchos y 2 chiles guajillo sin semillas',
      '3 dientes de ajo',
      '1/2 cucharadita de comino',
      '1 cucharadita de orégano y 2 hojas de laurel',
      '1/4 de taza de vinagre',
      '1 pizca de canela y 2 clavos',
      'Sal al gusto',
      'Lechuga, cebolla curtida y arroz para servir'
    ],
    pasos: [
      'Remoja los chiles y licúalos con el ajo, las especias y el vinagre.',
      'Unta la carne con el adobo y déjala reposar toda la noche si puedes.',
      'Hornea tapada a 170 °C por 1 hora y media, bañando la carne con sus jugos.',
      'Destapa los últimos 20 minutos para que se dore.',
      'Sirve con lechuga, cebolla curtida y arroz. El cochito es el platillo de fiesta de Tuxtla Gutiérrez, Chiapas.'
    ]
  },
  {
    nombre: 'Pepita con tasajo chiapaneco', categoria: 'Comidas', tiempo: '1 h 15 min', foto: '',
    ingredientes: [
      '600 g de tasajo (carne salada) en trozos',
      '250 g de pepita de calabaza tostada y molida',
      '3 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '1 chile guajillo',
      '2 tazas de caldo o agua',
      '3 cucharadas de manteca o aceite',
      'Sal con cuidado (el tasajo es salado)'
    ],
    pasos: [
      'Remoja el tasajo en agua 1 hora para quitarle el exceso de sal; cuécelo hasta que esté suave y córtalo en trozos.',
      'Licúa los jitomates con la cebolla, el ajo y el guajillo remojado.',
      'Fríe la salsa en la manteca y agrega la pepita molida disuelta en el caldo, moviendo para que no se corte.',
      'Hierve 10 minutos a fuego bajo hasta que espese como mole ligero.',
      'Agrega el tasajo, cocina 10 minutos más y sirve con arroz y tortillas.'
    ]
  },
  {
    nombre: 'Relleno blanco yucateco', categoria: 'Comidas', tiempo: '1 h 30 min', foto: '',
    ingredientes: [
      '1 kg de piezas de pollo o pavo',
      'Para el recado blanco: 10 pimientas, 1 cucharadita de comino, 1 de orégano, 4 clavos, 1 rajita de canela, 6 dientes de ajo asados y sal',
      '300 g de carne molida de puerco para el but blanco (salchicha gruesa sazonada)',
      '3 huevos duros',
      '2 cucharadas de harina o masa para espesar',
      'Pasas y aceitunas para el but (opcional)',
      '2 litros de agua'
    ],
    pasos: [
      'Muele las especias con el ajo asado y la sal: ese es el recado blanco.',
      'Cuece el ave en el agua con parte del recado hasta que esté suave.',
      'Sazona la carne molida con recado, pasas y aceitunas; forma una salchicha gruesa (el but), envuélvela en un trapo o tela y cuécela en el caldo; rebánala al servir.',
      'Espesa el caldo con la harina disuelta, moviendo para que quede un caldo blanco y ligero.',
      'Sirve el ave con rebanadas de but y medio huevo duro. Es el hermano blanco del relleno negro.'
    ]
  },
  {
    nombre: 'Queso relleno yucateco', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/QuesoRelleno.jpg',
    ingredientes: [
      '1 queso de bola (tipo Edam) de 1 kg aprox.',
      '500 g de carne molida de puerco',
      '1/2 cebolla y 2 dientes de ajo picados',
      '2 jitomates picados',
      '1/4 de taza de pasas y 1/4 de aceitunas picadas',
      '2 cucharadas de alcaparras',
      '2 huevos duros picados',
      'Para la salsa blanca (k\'óol): 3 cucharadas de harina o masa, 2 tazas de caldo de pollo, epazote',
      'Para la salsa de jitomate: 4 jitomates licuados con cebolla, fritos',
      'Aceite, sal y pimienta al gusto'
    ],
    pasos: [
      'Haz el picadillo: sofríe la cebolla y el ajo, agrega la carne y el jitomate; cuando se cocine, incorpora pasas, aceitunas, alcaparras y el huevo duro.',
      'Corta la tapa del queso de bola, ahúecalo con una cuchara (guarda el queso raspado para otra cosa) y rellénalo con el picadillo.',
      'Envuelve el queso en un trapo limpio y cuécelo al vapor 30 minutos, hasta que se ablande sin derretirse.',
      'Haz el k\'óol espesando el caldo con la harina y epazote, y aparte la salsa de jitomate frita.',
      'Sirve rebanadas del queso bañadas con la salsa blanca y encima la de jitomate. Es de los platillos más refinados de Yucatán.'
    ]
  },
  {
    nombre: 'Mondongo yucateco (kabic)', categoria: 'Comidas', tiempo: '2 h 30 min', foto: '',
    ingredientes: [
      '1.5 kg de panza y pata de res limpios, en trozos',
      '3 litros de agua',
      'El jugo de 3 naranjas agrias',
      '4 dientes de ajo asados',
      '1 cucharadita de orégano yucateco',
      '2 jitomates y 1 cebolla asados',
      '1 chile xcatik (opcional)',
      'Sal al gusto',
      'Cebolla picada, orégano y limón para servir'
    ],
    pasos: [
      'Lava la panza con jugo de naranja agria y enjuaga muy bien.',
      'Cuécela con la pata en el agua con sal por 2 horas, hasta que esté suave.',
      'Licúa los ajos asados con el orégano y un poco de naranja agria y agrégalo al caldo junto con el jitomate y la cebolla asados y el chile.',
      'Hierve 20 minutos más y ajusta la sal y la acidez.',
      'Sirve con cebolla, orégano y limón. Kabic significa bañado en naranja agria.'
    ]
  },
  {
    nombre: 'Aporreadillo guerrerense', categoria: 'Comidas', tiempo: '40 min', foto: '',
    ingredientes: [
      '200 g de carne seca de res (cecina seca o tasajo seco) deshebrada',
      '4 huevos',
      '4 jitomates',
      '2 chiles serranos',
      '1/4 de cebolla y 1 diente de ajo',
      '3 cucharadas de aceite',
      'Sal con cuidado'
    ],
    pasos: [
      'Si la carne seca está muy dura, remójala 20 minutos y escúrrela; luego «aporréala» con una piedra o mazo para ablandarla y deshébrala.',
      'Fríe la carne en el aceite hasta que se dore un poco.',
      'Licúa los jitomates con los chiles, la cebolla y el ajo y vierte la salsa en el sartén.',
      'Cuando la salsa hierva, agrega los huevos batidos y revuelve hasta que cuajen entre la carne.',
      'Sirve con tortillas y frijoles. Es el desayuno-comida de la Tierra Caliente de Guerrero y Michoacán.'
    ]
  },
  {
    nombre: 'Frijol con puerco yucateco', categoria: 'Comidas', tiempo: '2 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Frijol_con_puerco_%28closeup%29.JPG',
    ingredientes: [
      '500 g de frijol negro',
      '800 g de carne de puerco en trozos (costilla y maciza)',
      '2 litros de agua',
      '1/2 cebolla y 3 dientes de ajo',
      '1 ramita de epazote',
      'Sal al gusto',
      'Para servir: arroz blanco, rábano, cebolla, cilantro, chile habanero y limón, todo picado'
    ],
    pasos: [
      'Remoja los frijoles toda la noche y escúrrelos.',
      'Cuécelos con la carne, la cebolla y el ajo en el agua, a fuego medio, 1 hora y media, hasta que frijoles y carne estén suaves.',
      'Agrega el epazote y la sal en la última media hora.',
      'Sirve los frijoles caldosos con trozos de carne y arroz blanco.',
      'Cada quien le pone la picada de rábano, cebolla, cilantro, habanero y limón. En Yucatán se come los lunes, sin discusión.'
    ]
  },
  {
    nombre: 'Puchero yucateco de tres carnes', categoria: 'Comidas', tiempo: '1 h 30 min', foto: '',
    ingredientes: [
      '400 g de carne de res en trozos',
      '400 g de pollo en piezas',
      '400 g de puerco en trozos',
      '2.5 litros de agua',
      '2 zanahorias, 1 chayote, 1 papa y 1/4 de repollo en trozos',
      '1 plátano macho en rodajas gruesas',
      '1 elote en rodajas',
      '1/2 cebolla, 2 dientes de ajo y cilantro',
      'Sal al gusto',
      'Rábano, cebolla, cilantro, habanero y limón picados para servir'
    ],
    pasos: [
      'Cuece la carne de res 30 minutos; agrega el puerco y 15 minutos después el pollo.',
      'Ve metiendo las verduras por dureza: elote, zanahoria, chayote, papa, plátano y al final el repollo.',
      'Cuando todo esté suave, agrega el cilantro y ajusta la sal.',
      'Sirve la carne y las verduras en un platón y el caldo aparte en tazones.',
      'Se acompaña con la picada fresca y tortillas. Es el puchero de los domingos en Yucatán.'
    ]
  },
  {
    nombre: 'Guacamaya de León', categoria: 'Comidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Macaws_at_Jurong_Bird_Park_-Singapore-8.jpg',
    ingredientes: [
      '4 bolillos crujientes',
      '200 g de chicharrón de puerco crujiente, en trozos',
      'Para la salsa: 3 jitomates, 1/4 de cebolla, 1 chile de árbol, limón y sal (salsa de pico de gallo licuada apenas)',
      '1 aguacate en rebanadas',
      'Cebolla picada y limón al gusto'
    ],
    pasos: [
      'Licúa apenas los ingredientes de la salsa o pícalos finos: debe quedar una salsa fresca y picosa.',
      'Abre los bolillos y rellénalos con trozos de chicharrón crujiente.',
      'Baña el chicharrón con la salsa, agrega aguacate y cebolla.',
      'Sirve de inmediato para que el chicharrón truene. La guacamaya es la torta emblemática de León, Guanajuato.'
    ]
  },
  {
    nombre: 'Pastes de Hidalgo', categoria: 'Comidas', tiempo: '1 h 15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Pastes_de_Hidalgo%2C_Mexico.jpg',
    ingredientes: [
      'Para la masa: 500 g de harina, 125 g de manteca, 1 cucharadita de sal, 1 huevo y agua tibia la necesaria',
      'Para el relleno clásico de papa: 3 papas en cubitos chicos, 300 g de carne molida, 1/2 cebolla picada, 1 chile serrano picado, sal y pimienta',
      '1 huevo batido para barnizar'
    ],
    pasos: [
      'Amasa la harina con la manteca, la sal, el huevo y el agua hasta lograr una masa suave; déjala reposar 30 minutos.',
      'Cocina el relleno: sofríe la cebolla y la carne, agrega la papa en cubitos y el chile y cuece hasta que la papa esté suave; deja enfriar.',
      'Extiende círculos de masa, rellena, dobla y repulga la orilla con el doblez grueso clásico del paste.',
      'Barniza con huevo y hornea a 180 °C por 30 minutos, hasta que se doren.',
      'Los pastes los trajeron los mineros ingleses de Cornualles a Real del Monte y Pachuca; el de papa con carne es el original.'
    ]
  },
  {
    nombre: 'Morisqueta michoacana', categoria: 'Comidas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Morisqueta_michoacana.jpg',
    ingredientes: [
      '2 tazas de arroz blanco cocido y suelto',
      '2 tazas de frijoles de la olla con caldo',
      '200 g de queso fresco o cotija en cubos',
      '300 g de costilla de puerco cocida y dorada (el acompañamiento clásico de Apatzingán)',
      'Salsa de jitomate cocida',
      'Sal al gusto'
    ],
    pasos: [
      'Ten el arroz blanco recién cocido y los frijoles caldosos calientes.',
      'Dora las costillas de puerco ya cocidas en su propia grasa.',
      'Sirve en el plato una cama de arroz, encima los frijoles con su caldo y los cubos de queso.',
      'Acompaña con la costilla dorada y la salsa de jitomate.',
      'Es el platillo de la Tierra Caliente de Michoacán: sencillo y contundente.'
    ]
  },
  {
    nombre: 'Fideo seco', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Aj%C3%AD_colorado_seco_en_vaina_para_aj%C3%AD_de_fideo.jpg',
    ingredientes: [
      '200 g de fideo delgado',
      '3 jitomates',
      '1 chile chipotle en adobo',
      '1/4 de cebolla y 1 diente de ajo',
      '2 tazas de caldo de pollo',
      '3 cucharadas de aceite',
      'Sal al gusto',
      'Crema, queso fresco, aguacate y chicharrón en trocitos para servir'
    ],
    pasos: [
      'Licúa los jitomates con el chipotle, la cebolla, el ajo y el caldo.',
      'Dora el fideo en el aceite hasta que esté dorado parejo.',
      'Vierte la salsa, sazona y cuece a fuego bajo tapado 10 minutos, hasta que el fideo absorba casi todo el líquido: debe quedar seco, no caldoso.',
      'Deja reposar 5 minutos.',
      'Sirve con crema, queso, aguacate y chicharrón encima.'
    ]
  },
  {
    nombre: 'Arroz blanco', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Half_a_cup_of_rice._Brown_rice_is_the_best_choice.JPG',
    ingredientes: [
      '1 taza de arroz blanco enjuagado',
      '2 tazas de caldo de pollo o agua caliente',
      '1/4 de cebolla y 1 diente de ajo',
      '2 cucharadas de aceite',
      '1 zanahoria en cubitos y 1/2 taza de chícharos (opcional)',
      '1 ramita de perejil o cilantro',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa media taza del caldo con la cebolla y el ajo.',
      'Fríe el arroz en el aceite hasta que se vea dorado claro y suene como arena.',
      'Agrega lo licuado y el resto del caldo caliente, las verduras si las usas, la ramita de perejil y la sal.',
      'Cuando hierva, baja el fuego al mínimo, tapa y cuece 18 minutos sin destapar.',
      'Reposa 10 minutos y esponja con tenedor.'
    ]
  },
  {
    nombre: 'Arroz verde', categoria: 'Comidas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Ensaladas_de_Argentina_%28Arroz_blanco_con_morr%C3%B3n_verde_y_mayonesa%29.jpg',
    ingredientes: [
      '1 taza de arroz blanco enjuagado',
      '1 chile poblano asado y pelado',
      '1 manojo chico de cilantro',
      '1/4 de cebolla y 1 diente de ajo',
      '2 tazas de caldo de pollo',
      '2 cucharadas de aceite',
      '1/2 taza de elote desgranado (opcional)',
      'Sal al gusto'
    ],
    pasos: [
      'Licúa el poblano con el cilantro, la cebolla, el ajo y una taza de caldo.',
      'Fríe el arroz en el aceite hasta que se dore ligeramente.',
      'Vierte lo licuado y el resto del caldo; agrega el elote y la sal.',
      'Tapa y cuece a fuego mínimo 18 minutos sin destapar.',
      'Reposa 10 minutos y esponja. Queda verde, aromático y perfecto para pescados y pollo.'
    ]
  },
  {
    nombre: 'Guacamole tradicional', categoria: 'Comidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Lindo_Mexico_II_-_November_3_2023_-_Sarah_Stierch_02.jpg',
    ingredientes: [
      '3 aguacates maduros',
      '1 jitomate picado sin semillas',
      '1/2 cebolla finamente picada',
      '1 o 2 chiles serranos picados',
      '1 manojo chico de cilantro picado',
      'El jugo de 1 limón',
      'Sal al gusto',
      'Totopos para servir'
    ],
    pasos: [
      'Machaca los aguacates en el molcajete o en un tazón con un tenedor: debe quedar con tropezones, no licuado.',
      'Agrega la cebolla, el chile y el cilantro y mezcla.',
      'Incorpora el jitomate al final, el jugo de limón y la sal.',
      'Sirve de inmediato con totopos. Si va a esperar, tápalo pegado al guacamole para que no se oxide.'
    ]
  },
  {
    nombre: 'Salsa macha', categoria: 'Comidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Salsa_macha.jpg',
    ingredientes: [
      '10 chiles de árbol secos',
      '2 chiles guajillo o morita sin semillas',
      '3 dientes de ajo',
      '1/4 de taza de cacahuate',
      '2 cucharadas de ajonjolí',
      '1 taza de aceite vegetal o de oliva suave',
      '1 cucharadita de sal',
      '1 cucharadita de vinagre (opcional)'
    ],
    pasos: [
      'Calienta el aceite a fuego medio y fríe el ajo en láminas hasta que se dore; retíralo.',
      'Fríe los cacahuates unos segundos y luego los chiles apenas unos segundos (si se queman, amarga todo); apaga el fuego y deja entibiar el aceite.',
      'Licúa o machaca los chiles con el ajo, el cacahuate, el ajonjolí, la sal y parte del aceite, dejando tropezones.',
      'Regresa todo al aceite restante, agrega el vinagre si lo usas y guarda en frasco.',
      'Dura semanas en el refrigerador y le entra a todo: huevos, tacos, sopas. Es originaria de Veracruz y Oaxaca.'
    ]
  },
  {
    nombre: 'Salsa de molcajete', categoria: 'Comidas', tiempo: '20 min', foto: '',
    ingredientes: [
      '4 jitomates',
      '2 o 3 chiles serranos o de árbol',
      '1/4 de cebolla',
      '1 diente de ajo',
      'Sal de grano al gusto',
      'Unas ramitas de cilantro picado (opcional)'
    ],
    pasos: [
      'Asa los jitomates, los chiles, la cebolla y el ajo en el comal hasta que estén tatemados.',
      'Machaca en el molcajete primero la sal con el ajo y los chiles.',
      'Agrega la cebolla y luego los jitomates uno por uno, machacando hasta lograr una salsa rústica con tropezones.',
      'Ajusta la sal y agrega el cilantro si quieres.',
      'Se sirve en el mismo molcajete. Si no tienes molcajete, licúa pulsando apenas: no es lo mismo, pero se defiende.'
    ]
  },
  {
    nombre: 'Mole de Xico', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Enmoladas_rellenas_de_pato_organico_con_mole_de_xico_%2843015418361%29.jpg',
    ingredientes: [
      '1 kg de piezas de pollo o puerco',
      '3 chiles anchos, 3 mulatos y 2 pasilla sin semillas',
      '2 jitomates',
      '1/2 cebolla y 2 dientes de ajo',
      '1/4 de taza de pasas y 1/4 de ciruela pasa',
      '1/4 de taza de almendras y 1/4 de avellanas o cacahuate',
      '1 plátano macho frito',
      '1/2 tablilla de chocolate',
      '1 cucharada de azúcar o piloncillo (es un mole dulzón)',
      '1 litro de caldo',
      'Manteca y sal al gusto'
    ],
    pasos: [
      'Cuece la carne y reserva el caldo.',
      'Fríe los chiles sin quemarlos y remójalos; asa los jitomates, la cebolla y el ajo.',
      'Fríe las pasas, las ciruelas, las almendras, las avellanas y el plátano.',
      'Licúa todo con el caldo hasta lograr una pasta fina y cuélala.',
      'Fríe la pasta en manteca 10 minutos, agrega caldo, el chocolate y el azúcar; hierve hasta que espese y brille.',
      'Mete la carne 10 minutos más. Es el mole dulce y afrutado de Xico, Veracruz.'
    ]
  },
  {
    nombre: 'Caldo de chacales', categoria: 'Comidas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Caldo_de_chacales.jpg',
    ingredientes: [
      '250 g de chacales (camarón de río seco) o camarón seco',
      '1.5 litros de agua',
      '3 jitomates',
      '1 chile guajillo',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 papas en cubos',
      '1 ramita de epazote',
      '2 cucharadas de aceite',
      'Sal con cuidado (el camarón seco es salado)',
      'Limón para servir'
    ],
    pasos: [
      'Enjuaga los chacales y remójalos en agua caliente 20 minutos para quitarles sal.',
      'Licúa los jitomates con el guajillo remojado, la cebolla y el ajo.',
      'Fríe la salsa en el aceite, agrega el agua y las papas y cuece hasta que estén casi suaves.',
      'Añade los chacales escurridos y el epazote; hierve 10 minutos.',
      'Sirve con limón. Es un caldo de Cuaresma del río en Chihuahua y Durango.'
    ]
  },
  {
    nombre: 'Caldillo durangueño', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Caldillo_Durangue%C3%B1o.jpg',
    ingredientes: [
      '800 g de carne de res en cubos (o machaca gruesa)',
      '3 jitomates',
      '2 chiles poblanos o verdes en rajas',
      '1/2 cebolla',
      '2 dientes de ajo',
      '2 papas en cubos',
      '1.5 litros de agua o caldo',
      '1 cucharadita de comino',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Sella la carne en el aceite hasta que se dore.',
      'Licúa los jitomates con la cebolla, el ajo y el comino y viértelos sobre la carne.',
      'Agrega el agua o caldo y cuece 35 minutos.',
      'Añade las papas y las rajas y cuece hasta que todo esté suave.',
      'Sirve con tortillas de harina. Es el caldillo ranchero de Durango.'
    ]
  },
  {
    nombre: 'Churipo purépecha', categoria: 'Comidas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Mujeres_migrantes_pur%C3%A9pechas_preparan_churipo.jpg',
    ingredientes: [
      '800 g de carne de res en trozos (o pescado, el otro clásico)',
      '3 chiles guajillo y 2 chiles pasilla sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 2 dientes de ajo',
      '2 zanahorias, 1 chayote y 1/4 de repollo en trozos',
      '2 litros de agua',
      'Sal al gusto',
      'Corundas para acompañar (así se sirve siempre)'
    ],
    pasos: [
      'Cuece la carne en el agua con sal hasta que esté suave.',
      'Remoja los chiles y licúalos con los jitomates asados, la cebolla y el ajo.',
      'Fríe la salsa y agrégala al caldo de la carne.',
      'Agrega las verduras por tiempos y cuece hasta que estén suaves.',
      'Sirve el caldo con la carne y las verduras, y corundas al lado para mojar. Es el caldo de fiesta de la meseta purépecha de Michoacán.'
    ]
  },
  {
    nombre: 'Cahuamanta', categoria: 'Comidas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Caguamanta_Checo_5_%286566697479%29.jpg',
    ingredientes: [
      '500 g de mantarraya cocida y deshebrada (o pescado blanco firme)',
      '300 g de camarón',
      '1.5 litros de caldo de pescado',
      '3 jitomates',
      '2 chiles guajillo',
      '1/2 cebolla y 3 dientes de ajo',
      '1 cucharadita de orégano y 1 de comino',
      '2 zanahorias en cubos',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Limón, cebolla, cilantro y salsa picante para servir'
    ],
    pasos: [
      'Licúa los jitomates con los guajillos remojados, la cebolla y el ajo.',
      'Fríe la salsa en el aceite con el orégano y el comino por 6 minutos.',
      'Agrega el caldo y la zanahoria y hierve 10 minutos.',
      'Incorpora la mantarraya deshebrada y al final los camarones; cuece 4 minutos más.',
      'Sirve con limón, cebolla, cilantro y salsa. Se llama cahuamanta porque antes se hacía con caguama (tortuga), hoy protegida: se sustituye con mantarraya. Es de Sonora y Sinaloa.'
    ]
  },
  {
    nombre: 'Tortas de camarón con nopales', categoria: 'Comidas', tiempo: '45 min', foto: '',
    ingredientes: [
      '150 g de camarón seco molido (o camarón fresco muy picado)',
      '4 huevos, claras y yemas separadas',
      '3 tazas de nopales cocidos en cuadritos',
      '3 chiles guajillo y 1 chile ancho',
      '2 jitomates',
      '1/4 de cebolla y 1 diente de ajo',
      '1 taza de caldo',
      'Aceite para freír',
      'Sal al gusto'
    ],
    pasos: [
      'Bate las claras a punto de turrón, agrega las yemas y el camarón molido; forma tortitas y fríelas hasta dorar. Escúrrelas.',
      'Remoja los chiles y licúalos con los jitomates, la cebolla y el ajo.',
      'Fríe la salsa con el caldo y hierve 8 minutos.',
      'Agrega los nopales y las tortitas y cuece 8 minutos para que se impregnen.',
      'Es platillo de Cuaresma y de vigilia en buena parte del país.'
    ]
  },
  {
    nombre: 'Conejo en chile ancho', categoria: 'Comidas', tiempo: '1 h 15 min', foto: '',
    ingredientes: [
      '1 conejo en piezas (o pollo, si no consigues conejo)',
      '4 chiles anchos y 2 chiles guajillo sin semillas',
      '2 jitomates',
      '1/4 de cebolla y 3 dientes de ajo',
      '1 cucharadita de comino y 1 hoja de laurel',
      '2 cucharadas de manteca o aceite',
      '1 taza de caldo o agua',
      'Sal al gusto'
    ],
    pasos: [
      'Sazona el conejo con sal y dóralo en la manteca por todos lados.',
      'Remoja los chiles y licúalos con los jitomates asados, la cebolla, el ajo y el comino.',
      'Fríe la salsa en la misma grasa, agrega el caldo y el laurel.',
      'Regresa el conejo y cuece tapado a fuego bajo 45 minutos, hasta que esté suave.',
      'Sirve con arroz y frijoles. Guiso ranchero del centro y norte del país.'
    ]
  },
  {
    nombre: 'Hígado encebollado', categoria: 'Comidas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Chicken_Livers.jpg',
    ingredientes: [
      '600 g de hígado de res en bisteces',
      '2 cebollas grandes en rebanadas',
      '2 dientes de ajo picados',
      '2 chiles serranos en rajas (opcional)',
      '3 cucharadas de aceite',
      'El jugo de 1 limón',
      'Sal y pimienta al gusto',
      'Tortillas y frijoles para servir'
    ],
    pasos: [
      'Si el hígado está muy fuerte, remójalo 20 minutos en agua con limón o en leche; escúrrelo y sécalo.',
      'Fríe la cebolla en el aceite hasta que se dore bien y se caramelice un poco; retírala.',
      'En el mismo sartén muy caliente, sella los bisteces de hígado 2 o 3 minutos por lado (si se pasa, se endurece).',
      'Regresa la cebolla, agrega el ajo y los chiles y cocina 2 minutos todo junto.',
      'Sirve con tortillas y frijoles. El de las fondas, con su cebolla bien dorada.'
    ]
  },
  {
    nombre: 'Tacos dorados de pollo', categoria: 'Cenas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Flautas_guacamole_tortillas.jpg',
    ingredientes: [
      '12 tortillas de maíz',
      '2 tazas de pollo cocido deshebrado y sazonado',
      'Aceite para freír',
      'Palillos para cerrar',
      'Lechuga rallada',
      'Crema',
      'Queso fresco rallado',
      'Salsa verde o roja',
      'Guacamole (opcional)'
    ],
    pasos: [
      'Calienta las tortillas para que se puedan enrollar sin romperse.',
      'Pon una tira de pollo en cada tortilla, enrolla apretado y sujeta con un palillo.',
      'Fríe en aceite caliente, volteando, hasta que estén dorados y crujientes por todos lados; escúrrelos en papel.',
      'Quita los palillos y sirve 3 o 4 por plato.',
      'Corona con lechuga, crema, queso y salsa. Los de fonda llevan también sopa del día antes.'
    ]
  },
  {
    nombre: 'Flautas de papa', categoria: 'Cenas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Shinobue_and_other_flutes-3.jpg',
    ingredientes: [
      '12 tortillas de maíz grandes o largas',
      '3 papas cocidas',
      '2 cucharadas de mantequilla o manteca',
      '1/4 de taza de leche caliente',
      'Sal al gusto',
      'Aceite para freír',
      'Lechuga, crema, queso y salsa para servir'
    ],
    pasos: [
      'Machaca las papas calientes con la mantequilla, la leche y sal, hasta lograr un puré firme.',
      'Calienta las tortillas, pon una cucharada de puré y enrolla largo y apretado, como flauta.',
      'Fríe en aceite caliente hasta que estén doradas y crujientes; escúrrelas.',
      'Sirve con lechuga, crema, queso y salsa.',
      'También se hacen de pollo, de res o de frijol: el chiste es que truenen.'
    ]
  },
  {
    nombre: 'Quesadillas de huitlacoche', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Ustilago_maydis_J1b.jpg',
    ingredientes: [
      '8 tortillas de maíz',
      '300 g de huitlacoche fresco o de lata, escurrido',
      '1/2 cebolla picada',
      '1 diente de ajo picado',
      '1 chile serrano picado',
      '1 ramita de epazote',
      '150 g de queso Oaxaca (opcional: hay quien dice que la quesadilla no lleva queso, tú decides)',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Sofríe la cebolla, el ajo y el chile en el aceite.',
      'Agrega el huitlacoche y el epazote, sazona y cocina 6 minutos hasta que se reseque un poco.',
      'Calienta las tortillas en el comal, pon una cucharada del guiso y el queso si lo usas.',
      'Dobla y cuece por ambos lados hasta que la tortilla se tueste y el queso se funda.',
      'Sirve con salsa verde. El huitlacoche es el hongo del maíz, el caviar mexicano.'
    ]
  },
  {
    nombre: 'Quesadillas de flor de calabaza', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Quesadilla_de_flor_de_calabaza_con_quesillo.jpg',
    ingredientes: [
      '8 tortillas de maíz',
      '2 manojos de flores de calabaza limpias (sin tallo ni pistilo)',
      '1/2 cebolla picada',
      '1 diente de ajo picado',
      '1 chile serrano picado',
      '1 ramita de epazote',
      '150 g de quesillo o queso Oaxaca deshebrado',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Pica grueso las flores de calabaza ya limpias.',
      'Sofríe la cebolla, el ajo y el chile; agrega las flores y el epazote y cocina 4 minutos (sueltan agua: deja que se consuma).',
      'Calienta las tortillas, rellena con el guiso y el quesillo.',
      'Dobla y cuece en el comal hasta que el queso se funda y la tortilla se dore.',
      'Sirve con salsa de molcajete. Son de temporada de lluvias.'
    ]
  },
  {
    nombre: 'Quesadillas de hongos', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Quesadillas_de_guisos.jpg',
    ingredientes: [
      '8 tortillas de maíz',
      '400 g de hongos o setas en láminas',
      '1/2 cebolla picada',
      '2 dientes de ajo picados',
      '1 chile serrano picado',
      '1 ramita de epazote',
      '150 g de queso Oaxaca deshebrado',
      '2 cucharadas de aceite',
      'Sal al gusto'
    ],
    pasos: [
      'Sofríe la cebolla, el ajo y el chile en el aceite.',
      'Agrega los hongos a fuego alto para que se doren y no se cueza en su jugo; sazona y pon el epazote.',
      'Calienta las tortillas, rellena con los hongos y el queso.',
      'Dobla y cuece en el comal por ambos lados.',
      'Sirve con salsa verde o roja.'
    ]
  },
  {
    nombre: 'Gorditas de chicharrón prensado', categoria: 'Cenas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/15/GORDITA.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      '300 g de chicharrón prensado',
      '3 chiles guajillo sin semillas',
      '1 diente de ajo',
      '1/2 taza de agua',
      'Sal al gusto',
      'Lechuga, crema, queso y salsa para servir'
    ],
    pasos: [
      'Remoja los guajillos y licúalos con el ajo y el agua; fríe la salsa y mezcla el chicharrón prensado desmenuzado; cocina 8 minutos hasta que se reseque.',
      'Forma gorditas de masa como de 1 cm de grueso y cuécelas en el comal por ambos lados.',
      'Ábrelas por un costado con un cuchillo, formando una bolsita.',
      'Rellena con el chicharrón en salsa y sirve con lechuga, crema, queso y salsa.'
    ]
  },
  {
    nombre: 'Sopes de pollo', categoria: 'Cenas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Sopes_in_Tepotzlan.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      '1 taza de frijoles refritos',
      '2 tazas de pollo cocido deshebrado',
      'Lechuga rallada',
      'Crema',
      'Queso fresco rallado',
      'Salsa verde o roja',
      'Aceite o manteca para freír ligeramente'
    ],
    pasos: [
      'Forma tortillas gruesas chicas con la masa y cuécelas en el comal.',
      'Recién salidas, pellizca la orilla con los dedos (con un trapo, queman) para formar el borde del sope.',
      'Pásalos por un poco de manteca o aceite caliente para dorarlos ligeramente.',
      'Unta frijoles, pon el pollo y corona con lechuga, crema, queso y salsa.',
      'También se hacen de picadillo, de chorizo con papa o de lo que haya sobrado.'
    ]
  },
  {
    nombre: 'Tostadas de tinga', categoria: 'Cenas', tiempo: '35 min', foto: '',
    ingredientes: [
      '8 tostadas de maíz',
      '2 tazas de tinga de pollo ya preparada',
      '1 taza de frijoles refritos',
      'Lechuga rallada',
      'Crema',
      'Queso fresco rallado',
      'Aguacate en rebanadas',
      'Salsa al gusto'
    ],
    pasos: [
      'Ten la tinga caliente (pollo deshebrado en salsa de jitomate con chipotle y mucha cebolla).',
      'Unta cada tostada con una capa delgada de frijoles refritos.',
      'Pon una porción generosa de tinga encima.',
      'Corona con lechuga, crema, queso y aguacate.',
      'Sirve de inmediato para que la tostada no se aguade.'
    ]
  },
  {
    nombre: 'Tostadas de pata', categoria: 'Cenas', tiempo: '30 min + escabeche', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Tostadas_de_guisados_y_pata_%28de_res%29_%286954617350%29.jpg',
    ingredientes: [
      '8 tostadas de maíz',
      '500 g de pata de res cocida y picada',
      '1/2 taza de vinagre',
      '1 cebolla en rebanadas',
      '2 zanahorias en rodajas cocidas',
      '2 chiles jalapeños en escabeche',
      '1 cucharadita de orégano',
      'Sal al gusto',
      'Lechuga rallada, crema, queso y aguacate para servir'
    ],
    pasos: [
      'Cuece la pata en agua con sal hasta que esté suave y gelatinosa; pícala en cuadritos.',
      'Marínala con el vinagre, la cebolla, la zanahoria, los jalapeños con su jugo, el orégano y sal, por lo menos 2 horas en el refrigerador.',
      'Escurre la pata y repártela sobre las tostadas.',
      'Corona con lechuga, crema, queso y aguacate.',
      'Son las tostadas de las cenadurías, frescas y ácidas.'
    ]
  },
  {
    nombre: 'Tlacoyos de frijol', categoria: 'Cenas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Tlacoyo_de_frijol_con_nopales_01.jpg',
    ingredientes: [
      '500 g de masa de maíz (azul si la consigues)',
      '1 taza de frijoles cocidos y machacados muy secos (o pasta de haba)',
      'Sal al gusto',
      'Para servir: salsa verde o roja, queso rallado, crema, cebolla picada y nopales asados en tiras'
    ],
    pasos: [
      'Sazona la masa con sal y forma bolitas; aplana, pon una cucharadita de frijol machacado al centro y cierra dándole la forma ovalada y puntiaguda del tlacoyo.',
      'Cuécelos en el comal sin grasa, volteando, hasta que se cuezan y se marquen (unos 5 minutos por lado).',
      'Si quieres, pásalos por un poco de manteca al final.',
      'Sirve con salsa, queso, crema, cebolla y nopales encima.',
      'Los de masa azul del centro del país son los más buscados.'
    ]
  },
  {
    nombre: 'Huaraches de bistec', categoria: 'Cenas', tiempo: '45 min', foto: '',
    ingredientes: [
      '500 g de masa de maíz',
      '1/2 taza de frijoles machacados secos para el relleno',
      '300 g de bistec de res asado y picado',
      'Lechuga rallada',
      'Queso rallado',
      'Crema',
      'Salsa verde o roja',
      'Cebolla picada',
      'Sal al gusto'
    ],
    pasos: [
      'Forma con la masa una tortilla grande y alargada, como suela de huarache, escondiendo un poco de frijol machacado en el centro.',
      'Cuécela en el comal por ambos lados y, si quieres, fríela ligeramente en manteca.',
      'Asa el bistec con sal y pícalo en trozos.',
      'Pon sobre el huarache el bistec, la lechuga, la crema, el queso, la cebolla y la salsa.',
      'Se come con las manos o con tenedor, según el hambre.'
    ]
  },
  {
    nombre: 'Pambazos', categoria: 'Cenas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/PambazosDF.JPG',
    ingredientes: [
      '4 panes para pambazo (o telera suave)',
      '4 chiles guajillo sin semillas',
      '1 diente de ajo',
      '1 taza de agua',
      '2 papas cocidas en cubitos',
      '150 g de chorizo frito',
      'Lechuga rallada',
      'Crema y queso rallado',
      'Aceite para freír',
      'Sal al gusto'
    ],
    pasos: [
      'Remoja los guajillos y licúalos con el ajo, sal y el agua; cuela el adobo.',
      'Mezcla la papa cocida con el chorizo frito: ese es el relleno clásico.',
      'Remoja los panes en el adobo de guajillo por ambos lados y fríelos en poco aceite hasta que se doren.',
      'Ábrelos, rellena con la papa con chorizo y corona con lechuga, crema y queso.',
      'El pambazo es el antojito de las fiestas patrias en la Ciudad de México.'
    ]
  },
  {
    nombre: 'Torta de milanesa', categoria: 'Cenas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Torta_de_milanesa.jpg',
    ingredientes: [
      '4 teleras o bolillos',
      '4 milanesas de res o pollo empanizadas y fritas',
      '1 taza de frijoles refritos',
      '1 jitomate en rebanadas',
      '1/2 cebolla en rebanadas',
      'Aguacate en rebanadas',
      'Quesillo o queso Oaxaca (opcional)',
      'Chiles en escabeche o chipotles en adobo',
      'Mayonesa al gusto'
    ],
    pasos: [
      'Fríe las milanesas empanizadas hasta que estén doradas y escúrrelas.',
      'Calienta las teleras en el comal o la plancha.',
      'Unta una tapa con frijoles refritos y la otra con mayonesa.',
      'Arma la torta: milanesa, quesillo si lo usas, jitomate, cebolla, aguacate y chiles.',
      'Apriétala en la plancha un momento y sírvela partida por la mitad.'
    ]
  },
  {
    nombre: 'Torta cubana', categoria: 'Cenas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Torta_Cubana.jpg',
    ingredientes: [
      '2 teleras grandes',
      '2 milanesas de puerco fritas',
      '2 salchichas fritas partidas a lo largo',
      '2 rebanadas de jamón',
      '2 rebanadas de queso amarillo y 100 g de quesillo',
      '1 huevo estrellado o revuelto por torta (opcional)',
      'Frijoles refritos, mayonesa, jitomate, cebolla, aguacate y chipotle al gusto'
    ],
    pasos: [
      'Fríe la milanesa, las salchichas y el jamón en la plancha.',
      'Calienta las teleras y úntales frijoles y mayonesa.',
      'Ve acomodando todo: milanesa, salchicha, jamón, quesos, huevo si lo lleva, jitomate, cebolla, aguacate y chipotle.',
      'Cierra la torta y caliéntala en la plancha, apretando, hasta que el queso se funda.',
      'Se parte por la mitad y se come con servilletas a la mano: es la torta de todo.'
    ]
  },
  {
    nombre: 'Torta de la barda', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Torta_de_la_barda.jpg',
    ingredientes: [
      '4 panes francés o bolillo (el pan de sal de Tampico)',
      'Frijoles negros refritos',
      'Jamón en rebanadas',
      'Queso de puerco (cabeza) en rebanadas',
      'Queso blanco fresco',
      'Carne de res deshebrada guisada',
      'Chorizo frito',
      'Jitomate, cebolla y aguacate',
      'Chicharrón en salsa verde (el toque final)',
      'Salsa de chile al gusto'
    ],
    pasos: [
      'Calienta el pan y úntale frijoles negros refritos.',
      'Acomoda el jamón, el queso de puerco y el queso blanco.',
      'Sigue con la carne deshebrada y el chorizo frito.',
      'Pon jitomate, cebolla y aguacate.',
      'Corona con chicharrón en salsa verde y más salsa si quieres. Es la torta de Tampico, Tamaulipas: lleva de todo porque nació junto a la barda del puerto.'
    ]
  },
  {
    nombre: 'Cemita poblana', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/CemitaRollsPuebla.JPG',
    ingredientes: [
      '4 cemitas (pan redondo con ajonjolí) o bolillos',
      '4 milanesas de puerco o pollo fritas',
      '200 g de quesillo (queso Oaxaca) deshebrado en cantidad',
      '1 aguacate en rebanadas',
      'Hojas de pápalo (indispensables en la clásica)',
      'Chipotles en adobo o chiles en escabeche',
      'Cebolla en rebanadas',
      'Aceite de oliva (un chorrito, el toque poblano)'
    ],
    pasos: [
      'Fríe las milanesas y escúrrelas.',
      'Calienta las cemitas partidas por la mitad.',
      'Pon la milanesa, una montaña de quesillo deshebrado y el aguacate.',
      'Agrega la cebolla, los chipotles y las hojas de pápalo.',
      'Termina con un chorrito de aceite de oliva y cierra. Sin pápalo no es cemita, dicen en Puebla.'
    ]
  },
  {
    nombre: 'Salbutes', categoria: 'Cenas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Salbutes.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      'Aceite para freír',
      '2 tazas de pollo o pavo cocido y deshebrado',
      'Lechuga o repollo rallado',
      '1 jitomate en cubitos',
      'Cebolla morada encurtida',
      'Aguacate en rebanadas',
      'Sal al gusto'
    ],
    pasos: [
      'Forma tortillas chicas con la masa y fríelas en aceite caliente: deben inflarse y quedar suaves por dentro (no son tostadas).',
      'Escúrrelas y pon encima el pollo deshebrado.',
      'Corona con lechuga, jitomate, cebolla encurtida y aguacate.',
      'Se comen con las manos, doblando un poco el salbut. Son de Yucatán, junto con los panuchos.'
    ]
  },
  {
    nombre: 'Panuchos', categoria: 'Cenas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Panuchos_%28El_Mestizo%29.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      '1 taza de frijoles negros refritos y colados (salsa de frijol)',
      'Aceite para freír',
      '2 tazas de pollo o cochinita deshebrada',
      'Lechuga rallada',
      'Jitomate en cubitos',
      'Cebolla morada encurtida',
      'Aguacate (opcional)'
    ],
    pasos: [
      'Forma tortillas chicas y cuécelas en el comal hasta que se inflen; hazles una abertura y rellénalas con un poco de frijol refrito.',
      'Fríe los panuchos rellenos en aceite caliente hasta que se doren ligeramente.',
      'Pon encima el pollo o la cochinita, la lechuga, el jitomate y la cebolla encurtida.',
      'Sirve con salsa de habanero si te gusta el picante. Es el antojito rey de las noches yucatecas.'
    ]
  },
  {
    nombre: 'Empanadas de camarón', categoria: 'Cenas', tiempo: '45 min', foto: '',
    ingredientes: [
      '500 g de masa de maíz',
      '300 g de camarón chico cocido y picado',
      '1 jitomate picado',
      '1/4 de cebolla picada',
      '1 chile serrano picado',
      '1 ramita de epazote o cilantro',
      '2 cucharadas de aceite',
      'Sal al gusto',
      'Salsa y limón para servir'
    ],
    pasos: [
      'Sofríe la cebolla, el jitomate y el chile; agrega el camarón picado y el epazote y cocina 3 minutos; deja enfriar.',
      'Forma tortillas de masa, pon una cucharada del guiso y dobla por la mitad sellando la orilla.',
      'Fríe en aceite caliente hasta que estén doradas y crujientes; escúrrelas.',
      'Ábrelas un poco, ponles limón y salsa y cómelas luego luego. Son las de las playas y las marisquerías.'
    ]
  },
  {
    nombre: 'Empanadas de picadillo', categoria: 'Cenas', tiempo: '50 min', foto: '',
    ingredientes: [
      '500 g de masa de maíz',
      '300 g de carne molida',
      '1 papa y 1 zanahoria en cubitos chicos, cocidas',
      '1/2 cebolla picada',
      '1 diente de ajo picado',
      '1 jitomate licuado',
      'Sal, pimienta y comino al gusto',
      'Aceite para freír',
      'Lechuga, crema, queso y salsa para servir'
    ],
    pasos: [
      'Haz el picadillo: sofríe la cebolla y el ajo, agrega la carne y el jitomate licuado; cuando se cocine, incorpora la papa y la zanahoria y sazona.',
      'Forma tortillas de masa, rellena con picadillo y dobla sellando bien la orilla.',
      'Fríe en aceite caliente hasta dorar; escúrrelas en papel.',
      'Sirve con lechuga, crema, queso y salsa.'
    ]
  },
  {
    nombre: 'Molotes poblanos', categoria: 'Cenas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Molotes.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      'Para el relleno: 2 papas cocidas machacadas con chorizo frito, o tinga de pollo',
      'Aceite para freír',
      'Lechuga rallada',
      'Crema',
      'Queso rallado',
      'Salsa verde o roja',
      'Sal al gusto'
    ],
    pasos: [
      'Sazona la masa con sal y forma tortillas alargadas.',
      'Pon una cucharada del relleno al centro y cierra doblando los bordes hacia adentro, dándole la forma de puro o balón del molote.',
      'Fríe en aceite caliente hasta que estén dorados y crujientes.',
      'Escúrrelos y sírvelos con lechuga, crema, queso y salsa.',
      'En Puebla los clásicos son de papa, de tinga y de requesón con rajas.'
    ]
  },
  {
    nombre: 'Chalupas poblanas', categoria: 'Cenas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Chalupa_poblana.jpg',
    ingredientes: [
      '12 tortillas de maíz chicas y delgadas',
      '1 taza de salsa verde caliente',
      '1 taza de salsa roja caliente',
      '2 tazas de carne de puerco cocida y deshebrada (o pollo)',
      '1/2 cebolla finamente picada',
      'Manteca o aceite para freír',
      'Queso fresco desmoronado (opcional)'
    ],
    pasos: [
      'Fríe las tortillas en manteca o aceite solo hasta que se ablanden y se doren ligeramente (no son tostadas).',
      'Pon sobre cada chalupa una cucharada de salsa verde o roja, alternando.',
      'Reparte la carne deshebrada y la cebolla picada encima.',
      'Sirve 4 o 5 por persona, calientes. En Puebla se comen en las tardes, en los portales y las ferias.'
    ]
  },
  {
    nombre: 'Esquites', categoria: 'Cenas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Esquites.jpg',
    ingredientes: [
      '6 elotes tiernos desgranados (o 4 tazas de grano)',
      '1.5 litros de agua',
      '1 ramita de epazote',
      '2 cucharadas de mantequilla o aceite',
      'Sal al gusto',
      'Para servir: limón, chile en polvo, mayonesa y queso rallado',
      'Caldo de pollo en polvo (opcional, el toque de puesto)'
    ],
    pasos: [
      'Cuece el grano de elote en el agua con sal y el epazote por 15 minutos, hasta que esté tierno.',
      'Si quieres, sofríe el grano con la mantequilla unos minutos (hay dos escuelas: hervido o asado).',
      'Sirve en vaso con su caldo caliente.',
      'Cada quien le pone limón, chile en polvo, mayonesa y queso rallado.',
      'En el centro del país se dice esquite, del náhuatl izquitl: maíz tostado.'
    ]
  },
  {
    nombre: 'Elote preparado', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Elote_preparado_de_Elotes_La_Purisima.jpg',
    ingredientes: [
      '4 elotes tiernos enteros, con palito',
      'Agua con sal para cocerlos',
      'Mayonesa',
      'Queso rallado (cotija o fresco)',
      'Chile en polvo',
      'Limón',
      'Mantequilla derretida (opcional)'
    ],
    pasos: [
      'Cuece los elotes en agua con sal por 15 minutos (o ásalos al carbón para más sabor).',
      'Ensarta cada elote en un palito de madera.',
      'Úntalo con mayonesa por todos lados.',
      'Reboza con queso rallado y espolvorea chile en polvo.',
      'Termina con gotas de limón y cómetelo dando vueltas, como en la feria.'
    ]
  },
  {
    nombre: 'Tlayuda oaxaqueña', categoria: 'Cenas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/82/TLAYUDA.jpg',
    ingredientes: [
      '2 tlayudas (tortillas grandes y tostadas de Oaxaca)',
      'Asiento (manteca de puerco) para untar',
      '1 taza de frijoles negros refritos',
      '200 g de quesillo deshebrado',
      '200 g de tasajo o cecina asada en tiras (o chorizo oaxaqueño)',
      'Lechuga o repollo rallado',
      '1 jitomate en rebanadas',
      'Aguacate',
      'Salsa de chile de árbol o de gusano al gusto'
    ],
    pasos: [
      'Unta la tlayuda con asiento y una capa de frijoles negros.',
      'Reparte el quesillo y la carne asada en tiras.',
      'Calienta sobre el comal o directo a las brasas hasta que el quesillo se funda y la tortilla esté crujiente.',
      'Corona con lechuga, jitomate y aguacate.',
      'Se dobla por la mitad al servirla y se acompaña con su salsa. Es la cena de Oaxaca por excelencia.'
    ]
  },
  {
    nombre: 'Enchiladas potosinas', categoria: 'Cenas', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Enchiladas_Potosinas.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      '3 chiles anchos o guajillo sin semillas, remojados y licuados (para teñir la masa)',
      '200 g de queso fresco desmoronado',
      '1/2 cebolla finamente picada',
      'Aceite o manteca para freír',
      'Crema, lechuga y queso para servir',
      'Sal al gusto'
    ],
    pasos: [
      'Mezcla la masa con el licuado de chiles colado y sal, hasta que quede roja parejo.',
      'Forma tortillas chicas, pon queso y cebolla al centro y dóblalas como quesadillas.',
      'Cuécelas en el comal y luego fríelas ligeramente en manteca o aceite para que se doren.',
      'Sirve con crema, lechuga y más queso.',
      'Son el antojito de San Luis Potosí, parientes de las quesadillas pero con la masa enchilada.'
    ]
  },
  {
    nombre: 'Burritos de frijoles con queso', categoria: 'Cenas', tiempo: '20 min', foto: '',
    ingredientes: [
      '4 tortillas de harina grandes',
      '2 tazas de frijoles refritos o maneados',
      '200 g de queso asadero o chihuahua rallado',
      'Salsa verde o roja al gusto',
      'Chiles en escabeche (opcional)'
    ],
    pasos: [
      'Calienta los frijoles refritos hasta que estén bien calientes y espesos.',
      'Calienta las tortillas de harina en el comal para que se ablanden.',
      'Unta una capa de frijoles, pon queso rallado y enrolla doblando los extremos.',
      'Sella los burritos en el comal con la unión hacia abajo hasta que se doren.',
      'Sirve con salsa y chiles en escabeche. El burrito nació en la frontera, en Ciudad Juárez.'
    ]
  },
  {
    nombre: 'Tacos de bistec', categoria: 'Cenas', tiempo: '25 min', foto: '',
    ingredientes: [
      '600 g de bistec de res picado',
      '1/2 cebolla picada',
      '2 cucharadas de aceite',
      'Sal y pimienta al gusto',
      'Tortillas de maíz chicas',
      'Cebolla y cilantro picados',
      'Limones',
      'Salsa verde o roja'
    ],
    pasos: [
      'Calienta la plancha o un sartén grueso con el aceite hasta que humee.',
      'Fríe el bistec picado a fuego alto, sazonando con sal y pimienta, hasta que se dore.',
      'Agrega la cebolla picada al final y saltea un minuto.',
      'Calienta las tortillas (doble tortilla por taco, como en los puestos).',
      'Arma los tacos con cebolla, cilantro, limón y salsa.'
    ]
  },
  {
    nombre: 'Tacos de suadero', categoria: 'Cenas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Tacos_de_suadero.jpg',
    ingredientes: [
      '1 kg de suadero de res en trozo',
      '2 litros de agua',
      '1/2 cebolla y 3 dientes de ajo',
      'Sal al gusto',
      'Grasa del propio suadero o manteca para dorar',
      'Tortillas de maíz chicas',
      'Cebolla, cilantro, limón y salsa para servir'
    ],
    pasos: [
      'Cuece el suadero en el agua con la cebolla, el ajo y sal por 1 hora, hasta que esté suave.',
      'Escúrrelo y pícalo en cuadritos.',
      'Dóralo en un comal grande o sartén con un poco de su grasa o manteca, hasta que tome color y las orillas se tuesten.',
      'Calienta las tortillas en el mismo comal para que agarren sabor.',
      'Arma los tacos con cebolla, cilantro, limón y salsa. El suadero es el taco callejero de la Ciudad de México por excelencia.'
    ]
  },
  {
    nombre: 'Tacos de tripa', categoria: 'Cenas', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Tacos_de_tripa_de_res_dorada_Cebollas_asadas%2C_aguacate%2C_cilantro_y_salsa_de_chile_de_agua_fermentado_%2841205551710%29.jpg',
    ingredientes: [
      '1 kg de tripa de res bien lavada',
      '2 litros de agua',
      '1/2 cebolla, 3 dientes de ajo y 2 hojas de laurel',
      'Sal al gusto',
      'Manteca o aceite para dorar',
      'Tortillas de maíz chicas',
      'Cebolla, cilantro, limón y salsa para servir'
    ],
    pasos: [
      'Lava la tripa muy bien, vuelta y vuelta, hasta que el agua salga limpia.',
      'Cuécela en el agua con la cebolla, el ajo, el laurel y sal por 1 hora, hasta que esté suave.',
      'Escúrrela y córtala en trozos de 3 o 4 cm.',
      'Dórala en manteca caliente hasta que esté crujiente por fuera (o suave, al gusto del cliente, como dicen los taqueros).',
      'Sirve en tacos con cebolla, cilantro, limón y salsa.'
    ]
  },
  {
    nombre: 'Tacos de carnitas', categoria: 'Cenas', tiempo: '25 min (con las carnitas ya hechas)', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Tacos_de_Carnitas_con_nopales.jpg',
    ingredientes: [
      '500 g de carnitas ya preparadas, calientes',
      'Tortillas de maíz',
      'Cebolla picada',
      'Cilantro picado',
      'Limones',
      'Salsa verde o roja',
      'Chiles en escabeche (opcional)'
    ],
    pasos: [
      'Calienta las carnitas en un sartén o comal con un poco de su grasa hasta que se doren ligeramente.',
      'Pícalas en trozos: maciza, cuerito y buche, para que cada quien pida su mezcla.',
      'Calienta las tortillas.',
      'Arma los tacos con cebolla, cilantro, limón y salsa.',
      'El secreto de un buen taco de carnitas es que la tortilla sea de comal y la salsa recién hecha.'
    ]
  },
  {
    nombre: 'Tacos de cochinita', categoria: 'Cenas', tiempo: '20 min (con la cochinita ya hecha)', foto: '',
    ingredientes: [
      '500 g de cochinita pibil ya preparada, con sus jugos',
      'Tortillas de maíz',
      'Cebolla morada encurtida en naranja agria',
      'Chile habanero en salsa o en rebanadas',
      'Limón (opcional)'
    ],
    pasos: [
      'Calienta la cochinita con sus jugos hasta que hierva suavemente.',
      'Calienta las tortillas en el comal.',
      'Pon una porción generosa de cochinita en cada tortilla, con un poco de su jugo.',
      'Corona con cebolla encurtida y habanero al gusto.',
      'No llevan nada más: la cochinita bien hecha no necesita ayuda.'
    ]
  },
  {
    nombre: 'Tacos gobernador', categoria: 'Cenas', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Taco_Gobernador.jpg',
    ingredientes: [
      '400 g de camarón pelado y picado',
      '1/2 cebolla picada',
      '1 chile poblano en rajas o 1 pimiento verde picado',
      '1 jitomate picado',
      '200 g de queso Oaxaca o manchego',
      '8 tortillas de maíz',
      '2 cucharadas de mantequilla',
      'Sal y pimienta al gusto',
      'Salsa y limón para servir'
    ],
    pasos: [
      'Saltea en la mantequilla la cebolla, el poblano y el jitomate 3 minutos.',
      'Agrega el camarón picado, sazona y cocina 3 minutos, hasta que cambie de color.',
      'Pon sobre cada tortilla una porción del guiso y queso; dóblala como quesadilla.',
      'Cuece en el comal hasta que la tortilla se tueste y el queso se funda.',
      'Sirve con salsa y limón. Nacieron en Mazatlán, Sinaloa, para agasajar a un gobernador.'
    ]
  },
  {
    nombre: 'Tacos de pescado estilo Ensenada', categoria: 'Cenas', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Tacos_de_pescado_Ensenada..jpg',
    ingredientes: [
      '500 g de filete de pescado blanco en tiras',
      'Para el capeado: 1 taza de harina, 1 cucharadita de polvo para hornear, 1 cucharadita de mostaza, 1/2 taza de cerveza o agua mineral, sal y pimienta',
      'Aceite para freír',
      '8 tortillas de maíz o de harina',
      'Repollo rallado fino',
      'Crema o mayonesa con limón y chipotle',
      'Pico de gallo',
      'Limones'
    ],
    pasos: [
      'Mezcla los ingredientes del capeado hasta lograr una masa ligera como de hot cakes; déjala reposar 15 minutos.',
      'Sazona las tiras de pescado con sal y pimienta, pásalas por el capeado.',
      'Fríe en aceite caliente hasta que estén doradas e infladas; escúrrelas.',
      'Calienta las tortillas y arma los tacos con el pescado, el repollo y el pico de gallo.',
      'Corona con la crema de chipotle y limón. Son los tacos de pescado de Ensenada y San Felipe, Baja California.'
    ]
  },
  {
    nombre: 'Tacos de camarón', categoria: 'Cenas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Tacos_de_camar%C3%B3n.jpg',
    ingredientes: [
      '500 g de camarón pelado',
      '2 dientes de ajo picados',
      '2 cucharadas de mantequilla',
      '1 chile chipotle en adobo picado (opcional)',
      '8 tortillas de maíz',
      'Repollo rallado',
      'Mayonesa con limón',
      'Sal y pimienta al gusto',
      'Aguacate (opcional)'
    ],
    pasos: [
      'Sazona los camarones con sal y pimienta.',
      'Saltéalos en la mantequilla con el ajo (y el chipotle si lo usas) 3 o 4 minutos, hasta que estén rosas.',
      'Calienta las tortillas.',
      'Arma los tacos con camarón, repollo, mayonesa con limón y aguacate si quieres.',
      'Un chorrito de salsa picante les va muy bien.'
    ]
  },
  {
    nombre: 'Tacos árabes', categoria: 'Cenas', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Tacos_%C3%A1rabes_en_Puebla_%28M%C3%A9xico%29.jpg',
    ingredientes: [
      '800 g de carne de puerco en bisteces (la clásica se asa en trompo)',
      '3 dientes de ajo',
      '1 cucharadita de comino y 1 de orégano',
      '1/4 de taza de vinagre',
      'Sal al gusto',
      '8 panes de pita o tortillas de harina gruesas (el pan árabe)',
      'Chipotles en adobo o salsa de chipotle',
      'Limón y cebolla para servir'
    ],
    pasos: [
      'Marina la carne con el ajo machacado, el comino, el orégano, el vinagre y la sal, por lo menos 1 hora.',
      'Asa la carne en plancha o sartén muy caliente hasta dorarla (en Puebla se hace en trompo, como el pastor).',
      'Pícala en tiras.',
      'Calienta el pan árabe y arma los tacos con la carne.',
      'Se sirven con salsa de chipotle y limón. Los trajeron los migrantes libaneses a Puebla y son los abuelos de los tacos al pastor.'
    ]
  },
  {
    nombre: 'Tacos de barbacoa', categoria: 'Cenas', tiempo: '20 min (con la barbacoa ya hecha)', foto: '',
    ingredientes: [
      '500 g de barbacoa de borrego o de res, caliente con su jugo',
      'Tortillas de maíz recién hechas',
      'Cebolla picada',
      'Cilantro picado',
      'Limones',
      'Salsa borracha o verde',
      'Un tazón del consomé para acompañar'
    ],
    pasos: [
      'Calienta la barbacoa con un poco de su consomé para que esté jugosa.',
      'Calienta las tortillas en el comal.',
      'Arma los tacos con cebolla, cilantro, limón y salsa.',
      'Acompaña con un tazón de consomé bien caliente para ir sopeando.',
      'Domingo sin tacos de barbacoa no es domingo.'
    ]
  },
  {
    nombre: 'Tacos de lengua', categoria: 'Cenas', tiempo: '2 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Tacos_de_lengua_y_cabeza_at_Tacos_El_Gordo_in_Chula_Vista%2C_California.jpg',
    ingredientes: [
      '1 lengua de res de 1.2 kg aprox.',
      '2 litros de agua',
      '1/2 cebolla, 4 dientes de ajo y 2 hojas de laurel',
      'Sal al gusto',
      'Tortillas de maíz chicas',
      'Cebolla, cilantro, limón y salsa verde para servir'
    ],
    pasos: [
      'Lava la lengua y cuécela en el agua con la cebolla, el ajo, el laurel y sal por 2 horas, hasta que esté muy suave.',
      'Sácala y, aún caliente, quítale la piel gruesa que la cubre.',
      'Córtala en cubitos y mantenla caliente en un poco de su caldo; dórala ligeramente si te gusta.',
      'Calienta las tortillas y arma los tacos con cebolla, cilantro, limón y salsa verde.',
      'Es de los tacos más suaves y sabrosos que hay.'
    ]
  },
  {
    nombre: 'Volcanes', categoria: 'Cenas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Complejo_Los_Volcanes.jpg',
    ingredientes: [
      '8 tostadas de maíz chicas (o tortillas tostadas en comal)',
      '300 g de bistec o arrachera asada y picada',
      '200 g de queso Oaxaca o asadero rallado',
      'Frijoles refritos (opcional)',
      'Salsa al gusto',
      'Cebolla y cilantro picados'
    ],
    pasos: [
      'Asa la carne a la plancha con sal y pícala.',
      'Si quieres, unta las tostadas con una capa delgada de frijoles.',
      'Pon queso rallado sobre cada tostada y calienta hasta que se funda y se desborde un poco, como lava de volcán.',
      'Corona con la carne picada, cebolla, cilantro y salsa.',
      'Son los volcanes de las taquerías del norte y la Ciudad de México.'
    ]
  },
  {
    nombre: 'Pellizcadas veracruzanas', categoria: 'Cenas', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Orden_de_Picadas.jpg',
    ingredientes: [
      '500 g de masa de maíz',
      '1 taza de salsa de jitomate cocida o salsa verde',
      '100 g de queso fresco desmoronado',
      '1/2 cebolla picada',
      'Manteca de puerco',
      'Crema (opcional)',
      'Sal al gusto'
    ],
    pasos: [
      'Forma tortillas gruesas con la masa y cuécelas en el comal.',
      'Recién hechas, pellizca la orilla y también el centro con los dedos para hacerles las marcas que les dan nombre.',
      'Úntalas con manteca caliente y ponles la salsa encima.',
      'Corona con queso y cebolla (y crema si quieres).',
      'En Veracruz se desayunan o se cenan con un café de olla al lado.'
    ]
  },
  {
    nombre: 'Arroz con leche', categoria: 'Postres', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Arroz_con_leche.png',
    ingredientes: [
      '1 taza de arroz blanco',
      '2 tazas de agua',
      '1 raja de canela',
      '1 litro de leche',
      '1 lata de leche condensada o 3/4 de taza de azúcar',
      '1 cucharadita de vainilla',
      '1/4 de taza de pasas (opcional)',
      'Canela en polvo para servir'
    ],
    pasos: [
      'Cuece el arroz en el agua con la raja de canela hasta que el agua se consuma y el arroz esté casi suave.',
      'Agrega la leche y la leche condensada o el azúcar; cuece a fuego bajo 20 minutos, moviendo seguido para que no se pegue.',
      'Debe quedar cremoso y caldoso: al enfriar espesa más.',
      'Agrega la vainilla y las pasas, retira la raja de canela.',
      'Sirve tibio o frío con canela en polvo. El postre de todas las abuelas.'
    ]
  },
  {
    nombre: 'Chongos zamoranos', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Chongos.jpg',
    ingredientes: [
      '2 litros de leche entera',
      '1 taza de azúcar',
      '1 raja de canela',
      '1/2 pastilla de cuajo (o el jugo de 2 limones, la versión casera)',
      '1 cucharadita de vainilla'
    ],
    pasos: [
      'Calienta la leche a fuego bajo hasta que esté tibia (que aguante el dedo).',
      'Disuelve el cuajo en un poco de agua y mézclalo con la leche; deja reposar 30 minutos hasta que cuaje.',
      'Corta la cuajada en cuadros grandes con un cuchillo, sin batir.',
      'Agrega el azúcar y la canela por encima y cuece a fuego muy bajo 30 minutos, sin mover, hasta que los cuadros se enrosquen como chongos y el suero se haga almíbar ligero.',
      'Enfría y sirve con su almíbar. Son de Zamora, Michoacán, y nacieron en los conventos.'
    ]
  },
  {
    nombre: 'Jericalla', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Jericalla.jpg',
    ingredientes: [
      '1 litro de leche',
      '5 yemas de huevo',
      '3/4 de taza de azúcar',
      '1 raja de canela',
      '1 cucharada de vainilla',
      '1 cucharada de fécula de maíz (opcional, da cuerpo)'
    ],
    pasos: [
      'Hierve la leche con la canela y la mitad del azúcar; deja entibiar.',
      'Bate las yemas con el resto del azúcar y la vainilla y vierte la leche tibia poco a poco, colando.',
      'Reparte en ramequines o tazas refractarias.',
      'Hornea a baño maría a 170 °C por 40 minutos, y al final gratina la superficie (la jericalla lleva la cara quemadita, es su sello).',
      'Enfría y refrigera. Es el postre de Guadalajara, Jalisco: entre flan y crema catalana.'
    ]
  },
  {
    nombre: 'Buñuelos con miel de piloncillo', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Fritulis.jpg',
    ingredientes: [
      'Para la masa: 2 tazas de harina, 1 cucharada de azúcar, 1/2 cucharadita de sal, 2 cucharadas de manteca, 1 huevo y 1/2 taza de agua tibia con cáscara de tomate o anís',
      'Aceite para freír',
      'Para la miel: 200 g de piloncillo, 1 taza de agua, 1 raja de canela y 2 guayabas en trozos (opcional)',
      'Azúcar con canela para espolvorear (opcional)'
    ],
    pasos: [
      'Amasa los ingredientes de la masa hasta que quede suave; déjala reposar tapada 30 minutos.',
      'Forma bolitas y extiéndelas muy delgadas con el rodillo (los buñuelos grandes se estiran sobre la rodilla cubierta con un trapo, como antes).',
      'Fríelos en aceite caliente hasta que se inflen y se doren; escúrrelos.',
      'Hierve los ingredientes de la miel 10 minutos hasta que espese ligeramente.',
      'Sirve los buñuelos con la miel caliente o espolvoreados con azúcar y canela. Son de Navidad y de feria.'
    ]
  },
  {
    nombre: 'Churros', categoria: 'Postres', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Bandeja_de_churros.jpg',
    ingredientes: [
      '1 taza de agua',
      '100 g de mantequilla',
      '1 cucharada de azúcar y 1 pizca de sal',
      '1 taza de harina',
      '2 huevos',
      '1 cucharadita de vainilla',
      'Aceite para freír',
      'Azúcar con canela para revolcar',
      'Chocolate caliente para acompañar'
    ],
    pasos: [
      'Hierve el agua con la mantequilla, el azúcar y la sal; de golpe agrega la harina y mueve hasta que la masa se despegue de la olla.',
      'Deja entibiar y agrega los huevos uno por uno, batiendo, y la vainilla.',
      'Pon la masa en una manga con duya de estrella gruesa.',
      'Fríe tiras de masa en aceite caliente, cortándolas con tijera, hasta que estén doradas y crujientes; escúrrelas.',
      'Revuelca en azúcar con canela y sirve con chocolate caliente.'
    ]
  },
  {
    nombre: 'Gorditas de nata', categoria: 'Postres', tiempo: '35 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/33/D%C3%ADa_de_la_Independencia_%28M%C3%A9xico%29_en_Coyoac%C3%A1n_10.jpg',
    ingredientes: [
      '2 tazas de harina',
      '1 taza de nata de leche (la crema espesa de la leche hervida)',
      '1/2 taza de azúcar',
      '1 huevo',
      '1 cucharadita de polvo para hornear',
      '1 cucharadita de vainilla',
      '1 pizca de sal'
    ],
    pasos: [
      'Mezcla la harina con el polvo para hornear, el azúcar y la sal.',
      'Agrega la nata, el huevo y la vainilla y amasa apenas hasta que se junte (si te pasas, quedan duras).',
      'Forma gorditas con las manos como de 1 cm de grueso.',
      'Cuécelas en el comal a fuego bajo, volteando, hasta que se inflen y se doren por ambos lados.',
      'Se comen calientes, solas o partidas con cajeta. Son las de las ferias y los tianguis.'
    ]
  },
  {
    nombre: 'Marquesitas yucatecas', categoria: 'Postres', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Calendula_officinalis%2C_pot_marigold.JPG',
    ingredientes: [
      '1 taza de harina',
      '1/2 taza de azúcar',
      '1 huevo',
      '1 taza de leche',
      '2 cucharadas de mantequilla derretida',
      '1 cucharadita de vainilla',
      'Para rellenar: queso de bola (Edam) rallado, el clásico; también cajeta, chocolate o crema de avellana'
    ],
    pasos: [
      'Licúa todos los ingredientes de la masa hasta lograr una mezcla líquida y sin grumos; déjala reposar 15 minutos.',
      'Calienta una plancha o crepera y vierte un cucharón de masa extendiéndola en un círculo muy delgado.',
      'Cocina hasta que se dore y se ponga firme.',
      'Pon el queso de bola rallado (o el relleno dulce), enrolla la marquesita en forma de cono o rollo y deja unos segundos para que se ponga crujiente.',
      'Se come caliente, tronando. Nació en Mérida en los años 30 y el relleno original es el queso de bola.'
    ]
  },
  {
    nombre: 'Cocadas', categoria: 'Postres', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Cocadas_ferrol.jpg',
    ingredientes: [
      '3 tazas de coco rallado fresco o seco',
      '1.5 tazas de azúcar',
      '1 taza de leche',
      '3 yemas de huevo',
      '1 raja de canela',
      '1 cucharadita de vainilla'
    ],
    pasos: [
      'Cuece el coco con la leche, el azúcar y la canela a fuego medio, moviendo, hasta que la mezcla espese y se despegue de la olla (20 minutos).',
      'Retira del fuego, deja entibiar un poco y agrega las yemas batidas con la vainilla, mezclando rápido.',
      'Regresa 2 minutos al fuego bajo sin dejar de mover.',
      'Forma montoncitos con una cuchara sobre una charola engrasada o con papel.',
      'Deja enfriar y endurecer. Hay cocadas blancas, rosas y quemadas: estas son las amarillas, de yema.'
    ]
  },
  {
    nombre: 'Jamoncillo de leche', categoria: 'Postres', tiempo: '50 min', foto: '',
    ingredientes: [
      '1 litro de leche entera',
      '2 tazas de azúcar',
      '1 raja de canela',
      '1/4 de cucharadita de bicarbonato',
      '1 taza de nuez picada (opcional)',
      'Colorante rosa vegetal (opcional, para el jamoncillo rosa)'
    ],
    pasos: [
      'Hierve la leche con el bicarbonato (ayuda a que no se corte) y la canela.',
      'Agrega el azúcar y cuece a fuego medio-bajo moviendo con cuchara de madera, hasta que espese y se vea el fondo de la olla (40 minutos aprox.).',
      'Debe quedar una pasta suave que se despegue.',
      'Si quieres, mezcla la nuez o tiñe una parte de rosa.',
      'Vierte en un molde engrasado, deja enfriar y corta en cuadros o barritas. Es el dulce de leche del norte y el centro del país.'
    ]
  },
  {
    nombre: 'Alegrías de amaranto', categoria: 'Postres', tiempo: '30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Alegrias03.JPG',
    ingredientes: [
      '4 tazas de amaranto reventado (tostado)',
      '1 taza de miel de abeja o de piloncillo',
      '1/2 taza de azúcar',
      'El jugo de 1/2 limón',
      '1/2 taza de pasas o nuez picada (opcional)'
    ],
    pasos: [
      'Si tu amaranto no está reventado, tuéstalo en un sartén seco y caliente hasta que reviente como palomitas miniatura.',
      'Hierve la miel con el azúcar y el limón 5 minutos, hasta punto de bola suave.',
      'Fuera del fuego, mezcla el amaranto (y las pasas o nuez) con la miel caliente hasta que todo se impregne.',
      'Vierte en un molde engrasado y aprieta muy bien con una cuchara mojada.',
      'Deja enfriar, desmolda y corta en cuadros. Es un dulce prehispánico que se sigue haciendo igual.'
    ]
  },
  {
    nombre: 'Palanquetas de cacahuate', categoria: 'Postres', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Bar_shot_fort_nelson.JPG',
    ingredientes: [
      '2 tazas de cacahuate tostado sin sal',
      '1 taza de azúcar',
      '1/2 taza de miel de maíz o de abeja',
      '1 cucharadita de vainilla',
      '1 pizca de sal',
      '1 cucharadita de mantequilla para el molde'
    ],
    pasos: [
      'Calienta el azúcar con la miel a fuego medio hasta que se haga un caramelo dorado claro.',
      'Agrega los cacahuates calientes (tibios) y la vainilla y mezcla rápido.',
      'Vierte sobre una charola engrasada y extiende con una cuchara mojada o rodillo, del grueso que quieras.',
      'Marca los cortes antes de que endurezca por completo.',
      'Deja enfriar y parte en cuadros. También se hacen de ajonjolí, de pepita o de nuez.'
    ]
  },
  {
    nombre: 'Muéganos', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/10/002_Elaboraci%C3%B3n_de_mu%C3%A9ganos_en_Chiautempan.png',
    ingredientes: [
      'Para la masa: 2 tazas de harina, 1 cucharadita de polvo para hornear, 2 cucharadas de manteca, 1 yema, 1/2 taza de agua tibia con anís y 1 pizca de sal',
      'Aceite para freír',
      'Para la miel: 200 g de piloncillo, 1/2 taza de agua, 1 raja de canela'
    ],
    pasos: [
      'Amasa los ingredientes hasta lograr una masa suave; déjala reposar 20 minutos.',
      'Extiende y corta cuadritos de masa; fríelos en aceite caliente hasta que se inflen y se doren; escúrrelos.',
      'Hierve el piloncillo con el agua y la canela hasta lograr una miel espesa.',
      'Baña los cuadritos fritos con la miel caliente y ve pegándolos en montoncitos o en forma de torre, que es la presentación clásica.',
      'Deja que la miel endurezca. Los muéganos de Huamantla, Tlaxcala, son los famosos.'
    ]
  },
  {
    nombre: 'Obleas con cajeta', categoria: 'Postres', tiempo: '15 min', foto: '',
    ingredientes: [
      '1 paquete de obleas de colores (hojas de harina muy delgadas)',
      '1 taza de cajeta de leche de cabra',
      'Nuez picada o coco rallado para la orilla (opcional)'
    ],
    pasos: [
      'Unta una oblea con una capa delgada de cajeta, sin llegar a la orilla.',
      'Pega otra oblea encima y presiona suavemente (se rompen fácil, con cuidado).',
      'Si quieres, pasa la orilla por nuez picada o coco rallado para que se pegue en la cajeta que se asoma.',
      'Déjalas reposar unos minutos para que se asienten.',
      'Son el dulce de las ferias y de la salida de la escuela: simples y perfectas.'
    ]
  },
  {
    nombre: 'Glorias de Linares', categoria: 'Postres', tiempo: '50 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Bolsa_de_Glorias_de_Linares.jpg',
    ingredientes: [
      '1 litro de leche (de cabra, la tradicional)',
      '2 tazas de azúcar',
      '1/4 de cucharadita de bicarbonato',
      '1 taza de nuez picada',
      '1 cucharadita de vainilla',
      'Papel celofán rojo para envolver'
    ],
    pasos: [
      'Hierve la leche con el bicarbonato y el azúcar, moviendo con cuchara de madera.',
      'Cuece a fuego medio-bajo hasta que espese como cajeta suave y se vea el fondo de la olla (40 minutos).',
      'Fuera del fuego, agrega la vainilla y la nuez picada.',
      'Deja enfriar hasta que se pueda manejar y forma bolitas o barritas.',
      'Envuelve en papel celofán rojo, como se venden en Linares, Nuevo León, desde los años 30.'
    ]
  },
  {
    nombre: 'Borrachitos', categoria: 'Postres', tiempo: '40 min', foto: '',
    ingredientes: [
      '2 tazas de azúcar',
      '1 taza de agua',
      '1/4 de taza de fécula de maíz',
      '1 cucharada de grenetina hidratada',
      '1/4 de taza de rompope, licor de café o tequila (el borracho)',
      'Colorante vegetal rosa o verde (opcional)',
      'Azúcar refinada para revolcar'
    ],
    pasos: [
      'Cuece el azúcar con el agua y la fécula disuelta, moviendo, hasta que espese como atole grueso.',
      'Agrega la grenetina hidratada y mezcla hasta que se disuelva.',
      'Fuera del fuego, incorpora el licor y el colorante si lo usas.',
      'Vierte en un molde engrasado, deja cuajar varias horas y corta en rectángulos.',
      'Revuelca en azúcar refinada. Son los dulces suaves y perfumados de las dulcerías de Puebla y la Ciudad de México.'
    ]
  },
  {
    nombre: 'Mazapán de cacahuate', categoria: 'Postres', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Mazap%C3%A1n-2009.jpg',
    ingredientes: [
      '2 tazas de cacahuate tostado sin sal y sin cáscara',
      '1 taza de azúcar glass',
      '1 pizca de sal'
    ],
    pasos: [
      'Muele el cacahuate en la licuadora o procesador por pulsos, hasta lograr una harina fina que empieza a soltar su grasa (no te pases o se hace mantequilla).',
      'Mezcla con el azúcar glass y la sal hasta formar una masa que se compacta al apretarla.',
      'Pon la mezcla en moldes redondos chicos (o en un aro sobre papel encerado) y aprieta muy bien con una cuchara.',
      'Desmolda con mucho cuidado: el mazapán se desmorona con verlo.',
      'Déjalos reposar unas horas para que se asienten. El de la rosa es el famoso, pero el casero sabe mejor.'
    ]
  },
  {
    nombre: 'Dulce de tamarindo', categoria: 'Postres', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Pithecellobium_dulce_in_Margarita_Island%2C_Venezuela.jpg',
    ingredientes: [
      '500 g de tamarindo pelado (la pulpa con semilla)',
      '2 tazas de azúcar',
      '1/2 taza de agua',
      '1 cucharadita de sal',
      'Chile en polvo al gusto (para la versión picosa)',
      'Azúcar o chile con azúcar para revolcar'
    ],
    pasos: [
      'Remoja el tamarindo en el agua caliente 20 minutos y apriétalo para sacar la pulpa; cuela las semillas y las fibras.',
      'Cuece la pulpa con el azúcar y la sal a fuego medio, moviendo, hasta que espese y se despegue de la olla.',
      'Para la versión picosa, agrega el chile en polvo al final.',
      'Deja enfriar hasta que se pueda manejar y forma bolitas o tarugos.',
      'Revuelca en azúcar o en chile con azúcar. Es el dulce de las playas y los mercados.'
    ]
  },
  {
    nombre: 'Ate de membrillo', categoria: 'Postres', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Ate_%28dulce_mexicano%29.jpg',
    ingredientes: [
      '1 kg de membrillos',
      '750 g de azúcar',
      'El jugo de 1 limón',
      'Agua la necesaria para cocer'
    ],
    pasos: [
      'Cuece los membrillos enteros en agua hasta que estén suaves (40 minutos).',
      'Pélalos, quítales el corazón y licúa o muele la pulpa; pásala por un colador.',
      'Cuece la pulpa con el azúcar y el limón a fuego medio, moviendo sin parar con cuchara de madera, hasta que espese mucho y cambie a un color rojizo (30 a 40 minutos). Cuidado: salpica como volcán.',
      'Vierte en un molde forrado y deja enfriar hasta que cuaje firme.',
      'Se sirve en rebanadas con queso: el famoso ate con queso de Morelia, Michoacán. También se hace de guayaba, de tejocote y de pera.'
    ]
  },
  {
    nombre: 'Pastel de tres leches', categoria: 'Postres', tiempo: '1 h + refrigerado', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Pastel_de_Tres_Leches.jpg',
    ingredientes: [
      'Para el pan: 6 huevos, 1 taza de azúcar, 1.5 tazas de harina, 1 cucharadita de polvo para hornear, 1 cucharadita de vainilla, 1/3 de taza de leche',
      'Para las tres leches: 1 lata de leche condensada, 1 lata de leche evaporada, 1 taza de media crema o leche entera',
      'Para cubrir: 1 taza de crema para batir con 3 cucharadas de azúcar glass, o merengue',
      'Canela en polvo y fruta para decorar'
    ],
    pasos: [
      'Bate los huevos con el azúcar hasta que esponjen y aclaren; agrega la vainilla.',
      'Incorpora la harina cernida con el polvo para hornear en forma envolvente y al final la leche.',
      'Hornea en molde engrasado a 180 °C por 30 minutos; deja enfriar y pica el pan con un tenedor.',
      'Mezcla las tres leches y baña el pan poco a poco hasta que las absorba todas.',
      'Refrigera al menos 4 horas (toda la noche, mejor).',
      'Cubre con la crema batida, espolvorea canela y decora con fruta.'
    ]
  },
  {
    nombre: 'Gelatina de mosaico', categoria: 'Postres', tiempo: '40 min + cuajado', foto: '',
    ingredientes: [
      '3 sobres de gelatina de sabores y colores distintos (fresa, limón, uva, piña)',
      '3 tazas de agua caliente y 3 de agua fría para las gelatinas de colores',
      'Para la gelatina de leche: 1 lata de leche condensada, 1 lata de leche evaporada, 1 taza de leche, 4 cucharadas de grenetina hidratada en 1/2 taza de agua, 1 cucharadita de vainilla'
    ],
    pasos: [
      'Prepara cada gelatina de sabor con menos agua de la indicada (para que queden firmes) y cuájalas en refractarios extendidos.',
      'Córtalas en cubitos y mézclalos con cuidado.',
      'Licúa las leches con la vainilla y la grenetina ya disuelta a baño maría.',
      'Pon los cubitos en un molde grande y vierte la gelatina de leche tibia (no caliente, para no derretir los cubos).',
      'Refrigera hasta que cuaje, desmolda y sirve. Es la gelatina de todas las fiestas infantiles.'
    ]
  },
  {
    nombre: 'Gelatina de rompope', categoria: 'Postres', tiempo: '25 min + cuajado', foto: '',
    ingredientes: [
      '1 taza de rompope',
      '1 lata de leche evaporada',
      '1 taza de leche',
      '1/2 lata de leche condensada (ajusta el dulzor)',
      '4 cucharadas de grenetina hidratada en 1/2 taza de agua',
      'Canela en polvo para decorar'
    ],
    pasos: [
      'Calienta las leches sin que hiervan.',
      'Disuelve la grenetina hidratada a baño maría y agrégala a las leches.',
      'Fuera del fuego, mezcla el rompope.',
      'Vierte en un molde o en copas y refrigera hasta que cuaje.',
      'Sirve con canela en polvo. Postre de las monjas poblanas, creadoras del rompope.'
    ]
  },
  {
    nombre: 'Carlota de limón', categoria: 'Postres', tiempo: '20 min + refrigerado', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Carlota_de_Lim%C3%B3n_2.jpg',
    ingredientes: [
      '1 lata de leche condensada',
      '1 lata de leche evaporada',
      'El jugo de 6 limones (1/2 taza aprox.)',
      '1 paquete de galletas Marías (200 g)',
      'Ralladura de limón para decorar'
    ],
    pasos: [
      'Licúa las leches y ve agregando el jugo de limón en chorro: la mezcla se espesa sola con el ácido.',
      'En un refractario pon una capa de galletas Marías y cúbrela con la crema de limón.',
      'Repite las capas hasta terminar con crema.',
      'Refrigera al menos 4 horas (toda la noche queda mejor).',
      'Decora con ralladura de limón. Sin horno y sin complicaciones.'
    ]
  },
  {
    nombre: 'Pay de queso', categoria: 'Postres', tiempo: '1 h + enfriado', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/36/01_Die_Mutter_aller_Kuchen_K%C3%A4sekuchen.jpg',
    ingredientes: [
      'Para la base: 1 paquete de galletas Marías molidas (200 g) y 90 g de mantequilla derretida',
      'Para el relleno: 500 g de queso crema o requesón, 1 lata de leche condensada, 3 huevos, 1 cucharadita de vainilla, el jugo de 1/2 limón'
    ],
    pasos: [
      'Mezcla la galleta molida con la mantequilla y forra el fondo de un molde para pay, apretando bien.',
      'Licúa todos los ingredientes del relleno hasta que quede liso.',
      'Vierte sobre la base y hornea a 170 °C por 45 minutos, hasta que el centro se mueva apenas.',
      'Apaga el horno y deja enfriar adentro para que no se agriete.',
      'Refrigera 4 horas y sirve con mermelada o fruta si quieres.'
    ]
  },
  {
    nombre: 'Pan de elote', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/0/08/PANDEELOTE09876567890987654323456789098765434567892987YBNMDKIUHXJI9876TDHJKIE.jpg',
    ingredientes: [
      '4 tazas de grano de elote tierno (6 elotes aprox.)',
      '1 lata de leche condensada',
      '4 huevos',
      '90 g de mantequilla derretida',
      '1 taza de harina',
      '1 cucharada de polvo para hornear',
      '1 pizca de sal'
    ],
    pasos: [
      'Licúa el elote con la leche condensada, los huevos y la mantequilla.',
      'Pasa a un tazón y agrega la harina cernida con el polvo para hornear y la sal; mezcla apenas.',
      'Vierte en un molde engrasado y enharinado.',
      'Hornea a 180 °C por 45 minutos, hasta que un palillo salga limpio.',
      'Se sirve tibio, con café o un vaso de leche. Húmedo y dulce, como debe ser.'
    ]
  },
  {
    nombre: 'Pan de muerto', categoria: 'Postres', tiempo: '3 h (con levado)', foto: 'https://upload.wikimedia.org/wikipedia/commons/4/47/MX_TV_TRADICIONAL_PAN_DE_MUERTO.jpg',
    ingredientes: [
      '500 g de harina',
      '100 g de azúcar',
      '10 g de levadura seca (o 25 g de fresca)',
      '100 g de mantequilla a temperatura ambiente',
      '4 huevos y 2 yemas',
      '1/3 de taza de leche tibia',
      'La ralladura de 1 naranja',
      '1 cucharada de agua de azahar',
      '1 cucharadita de sal',
      'Mantequilla derretida y azúcar para terminar'
    ],
    pasos: [
      'Activa la levadura en la leche tibia con una cucharada de azúcar y un poco de harina; deja que espume.',
      'Amasa la harina con el azúcar, la sal, los huevos, las yemas, la ralladura y el agua de azahar; agrega la levadura activada.',
      'Incorpora la mantequilla poco a poco y amasa 15 minutos hasta que la masa esté lisa y elástica; déjala levar tapada 1 hora y media.',
      'Forma los panes redondos y los huesitos con tiras de masa cruzadas encima y una bolita al centro.',
      'Deja levar 45 minutos más y hornea a 180 °C por 25 minutos.',
      'Barniza con mantequilla derretida y revuelca en azúcar. Es el pan del 1 y 2 de noviembre, para recordar a los que ya no están.'
    ]
  },
  {
    nombre: 'Rosca de reyes', categoria: 'Postres', tiempo: '3 h (con levado)', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Roscon_de_Reyes.jpg',
    ingredientes: [
      '500 g de harina',
      '100 g de azúcar',
      '10 g de levadura seca',
      '100 g de mantequilla',
      '4 huevos',
      '1/3 de taza de leche tibia',
      'Ralladura de naranja y 1 cucharada de agua de azahar',
      '1 cucharadita de sal',
      'Para decorar: pasta de azúcar (100 g de harina, 100 g de azúcar glass y 100 g de manteca), tiras de ate de colores, higos y cerezas confitadas',
      '1 o 2 muñequitos de plástico para esconder'
    ],
    pasos: [
      'Prepara la masa igual que la del pan de muerto: levadura activada, amasado con mantequilla y levado de 1 hora y media.',
      'Extiende la masa en una tira larga, esconde los muñequitos y forma la rosca en una charola, uniendo los extremos.',
      'Deja levar 45 minutos.',
      'Decora con tiras de la pasta de azúcar y las frutas confitadas y el ate.',
      'Hornea a 180 °C por 25 a 30 minutos, hasta que se dore.',
      'Se parte el 6 de enero: al que le toca el muñequito le tocan los tamales del 2 de febrero.'
    ]
  },
  {
    nombre: 'Capirotada', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Sopadeantruejo.jpg',
    ingredientes: [
      '4 bolillos duros en rebanadas, tostados o fritos',
      '300 g de piloncillo',
      '2 tazas de agua',
      '1 raja de canela y 3 clavos',
      '1 taza de cacahuate tostado',
      '1/2 taza de pasas',
      '200 g de queso fresco o cotija en cubos o rallado',
      '1 plátano macho frito en rebanadas (en algunas regiones)',
      'Mantequilla para el molde'
    ],
    pasos: [
      'Hierve el piloncillo con el agua, la canela y los clavos hasta lograr una miel ligera; cuélala.',
      'Engrasa una cazuela o refractario y pon una capa de pan tostado.',
      'Baña con la miel y reparte cacahuate, pasas, queso y plátano si lo usas.',
      'Repite las capas y termina con miel y queso.',
      'Hornea tapada a 180 °C por 25 minutos (o cuece a fuego bajo en la estufa).',
      'Se come caliente. Es el postre de Cuaresma por excelencia: cada ingrediente tiene su simbolismo, dicen las abuelas.'
    ]
  },
  {
    nombre: 'Calabaza en tacha', categoria: 'Postres', tiempo: '1 h 30 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Calabaza_en_tacha_en_plato_azul.jpg',
    ingredientes: [
      '1 calabaza de Castilla de 2 kg, en trozos con cáscara y semillas',
      '400 g de piloncillo en trozos',
      '2 rajas de canela',
      '4 clavos de olor',
      '1 taza de agua',
      'La cáscara de 1 naranja (opcional)'
    ],
    pasos: [
      'Lava la calabaza y córtala en trozos grandes, quitando solo las hebras sueltas.',
      'Acomoda los trozos en una olla gruesa con la cáscara hacia abajo.',
      'Reparte el piloncillo, la canela, los clavos y la cáscara de naranja y agrega el agua.',
      'Tapa y cuece a fuego bajo 1 hora y cuarto, hasta que la pulpa esté suave y brillosa de miel.',
      'Se come con una cuchara, sacando la pulpa de la cáscara, con un vaso de leche al lado. Es de Día de Muertos.'
    ]
  },
  {
    nombre: 'Dulce de camote', categoria: 'Postres', tiempo: '1 h', foto: '',
    ingredientes: [
      '1 kg de camote (amarillo o morado)',
      '300 g de piloncillo o azúcar',
      '1 raja de canela',
      '1 taza de agua',
      '1/2 taza de jugo de naranja (opcional)',
      'Leche fría para servir'
    ],
    pasos: [
      'Lava los camotes y córtalos en trozos grandes con cáscara.',
      'Cuécelos en el agua con el piloncillo, la canela y el jugo de naranja, tapados a fuego bajo, 40 minutos.',
      'Deben quedar suaves y bañados en una miel espesa.',
      'Se sirven calientes o fríos, con leche.',
      'En Puebla los camotes se venden en cajitas de madera, junto con los borrachitos y las tortitas de Santa Clara.'
    ]
  },
  {
    nombre: 'Coyotas sonorenses', categoria: 'Postres', tiempo: '1 h', foto: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Coyotas.JPG',
    ingredientes: [
      'Para la masa: 500 g de harina, 250 g de manteca vegetal o de puerco, 1 cucharadita de sal, 1 cucharada de azúcar, agua tibia la necesaria',
      'Para el relleno: 250 g de piloncillo rallado o molido mezclado con 3 cucharadas de harina (para que no se salga)',
      'También se rellenan de cajeta, jamoncillo o dátil'
    ],
    pasos: [
      'Amasa la harina con la manteca, la sal, el azúcar y el agua hasta lograr una masa suave; déjala reposar 30 minutos.',
      'Extiende círculos de masa como tortillas gruesas.',
      'Pon una cucharada del piloncillo con harina al centro, cubre con otro círculo y sella la orilla con un tenedor.',
      'Hornea a 200 °C por 20 minutos, hasta que se doren.',
      'Se comen con café o leche. Son las empanadas grandes y crujientes de Hermosillo, Sonora.'
    ]
  },
  {
    nombre: 'Torrejas', categoria: 'Postres', tiempo: '40 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Torrija_con_az%C3%BAcar.jpg',
    ingredientes: [
      '1 bolillo duro en rebanadas gruesas (o pan para torrejas)',
      '2 huevos batidos',
      'Aceite para freír',
      'Para la miel: 250 g de piloncillo, 1.5 tazas de agua, 1 raja de canela, 2 clavos y 1 anís estrella (opcional)',
      'Canela en polvo para servir'
    ],
    pasos: [
      'Hierve los ingredientes de la miel 10 minutos y mantenla caliente.',
      'Pasa las rebanadas de pan por el huevo batido y fríelas en aceite caliente hasta que se doren; escúrrelas.',
      'Mete las torrejas en la miel caliente y déjalas hervir 2 minutos para que se empapen.',
      'Sirve con más miel y canela en polvo.',
      'Son el postre de Cuaresma y Semana Santa, parientes de la capirotada pero sin queso ni cacahuate.'
    ]
  },
  {
    nombre: 'Nicuatole oaxaqueño', categoria: 'Postres', tiempo: '1 h + enfriado', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Nicuatole_de_Oaxaca.jpg',
    ingredientes: [
      '500 g de masa de maíz blanco (o maíz molido)',
      '1.5 litros de agua o leche',
      '250 g de azúcar o piloncillo',
      '1 raja de canela',
      '1/2 taza de coco rallado (opcional)',
      'Colorante rojo vegetal o grana cochinilla para decorar (el toque tradicional)'
    ],
    pasos: [
      'Disuelve la masa en el agua o la leche, colando para que no queden grumos.',
      'Cuece a fuego medio moviendo sin parar con cuchara de madera, con la canela.',
      'Cuando empiece a espesar, agrega el azúcar y sigue moviendo hasta que se vea el fondo de la olla y la mezcla esté muy espesa.',
      'Vierte en un molde o en hojas de plátano, alisa la superficie.',
      'Al enfriar se cuaja como una gelatina firme; decora con el colorante rojo o cochinilla, como se vende en los mercados de Oaxaca.'
    ]
  },
  {
    nombre: 'Conchas', categoria: 'Postres', tiempo: '2 h 30 min (con levado)', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Concha_%28pan%29.jpg',
    ingredientes: [
      'Para la masa: 500 g de harina, 100 g de azúcar, 10 g de levadura seca, 100 g de mantequilla, 3 huevos, 1/2 taza de leche tibia, 1 cucharadita de vainilla y 1 de sal',
      'Para la pasta: 100 g de harina, 100 g de azúcar glass, 100 g de manteca vegetal, y cocoa o colorante para las de chocolate y las rosas'
    ],
    pasos: [
      'Activa la levadura en la leche tibia y amasa con el resto de los ingredientes de la masa hasta que quede lisa; déjala levar 1 hora.',
      'Mezcla los ingredientes de la pasta hasta lograr una masita suave (divide y tiñe o agrega cocoa a una parte).',
      'Forma bolas de masa de 60 g, colócalas en charola engrasada y cúbrelas con una capa delgada de pasta extendida.',
      'Marca la pasta con un cortador de concha o con un cuchillo, dibujando las rayas de la concha de mar.',
      'Deja levar 45 minutos y hornea a 180 °C por 15 a 18 minutos.',
      'Recién hechas, con un chocolate caliente, no hay mejor merienda.'
    ]
  },
  {
    nombre: 'Chocoflan', categoria: 'Postres', tiempo: '1 h 30 min + enfriado', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Chocochocoflan.jpg',
    ingredientes: [
      'Para el caramelo: 1 taza de azúcar',
      'Para el flan: 1 lata de leche condensada, 1 lata de leche evaporada, 4 huevos, 1 cucharada de vainilla',
      'Para el pastel: 1 caja de harina preparada para pastel de chocolate (o tu pastel de chocolate casero) preparada según sus instrucciones'
    ],
    pasos: [
      'Haz el caramelo y cubre el fondo de un molde grande para rosca o redondo.',
      'Licúa los ingredientes del flan y reserva.',
      'Prepara la masa del pastel de chocolate.',
      'Vierte primero la masa del pastel en el molde caramelizado y encima, con cuidado y sobre una cuchara, la mezcla del flan.',
      'Hornea a baño maría a 180 °C por 1 hora, tapado con aluminio. En el horno las capas se invierten solas: por eso le dicen el imposible.',
      'Enfría, refrigera 4 horas y desmolda: el flan queda arriba y el pastel abajo.'
    ]
  },
  {
    nombre: 'Tamales de dulce', categoria: 'Postres', tiempo: '1 h 45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Agregados_a_la_gastronom%C3%ADa_mexicana%2C_sincretismo_02%2C_bolillos.jpg',
    ingredientes: [
      '1 kg de masa para tamales',
      '250 g de manteca batida',
      '1 taza de azúcar',
      '1 cucharadita de polvo para hornear',
      '1 taza de leche o agua de anís',
      'Colorante rosa vegetal (el color clásico)',
      '1/2 taza de pasas',
      'Hojas de maíz remojadas'
    ],
    pasos: [
      'Bate la manteca hasta que esponje; agrega la masa, el azúcar, el polvo para hornear y la leche poco a poco.',
      'Tiñe la masa de rosa con el colorante y mezcla las pasas.',
      'Unta la masa en las hojas de maíz y dobla los tamales (sin relleno, la masa ya es el dulce).',
      'Cuece al vapor 1 hora, hasta que se despeguen de la hoja.',
      'Son los tamales de las posadas y de la Candelaria, con su atole al lado.'
    ]
  },
  {
    nombre: 'Agua de jamaica', categoria: 'Bebidas', tiempo: '20 min + enfriado', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/55/A_glass_of_hibiscus_tea_01.jpg',
    ingredientes: [
      '1 taza de flor de jamaica seca',
      '2 litros de agua',
      '3/4 de taza de azúcar (al gusto)',
      'Hielo para servir'
    ],
    pasos: [
      'Enjuaga la jamaica rápidamente para quitarle el polvo.',
      'Hierve la jamaica en 1 litro de agua por 8 minutos; apaga y deja reposar 10 minutos.',
      'Cuela el concentrado y agrega el azúcar mientras está caliente, para que se disuelva.',
      'Completa con el resto del agua, ajusta el dulzor y refrigera.',
      'Sirve con mucho hielo. Es de las tres aguas de todas las fondas: jamaica, horchata y tamarindo.'
    ]
  },
  {
    nombre: 'Agua de tamarindo', categoria: 'Bebidas', tiempo: '30 min + enfriado', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Tamarindo2.jpg',
    ingredientes: [
      '250 g de tamarindo pelado',
      '2 litros de agua',
      '3/4 de taza de azúcar (al gusto)',
      'Hielo para servir'
    ],
    pasos: [
      'Hierve el tamarindo en 1 litro de agua por 10 minutos hasta que se ablande.',
      'Deja entibiar y aprieta la pulpa con las manos o una cuchara para separarla de las semillas y las fibras.',
      'Cuela el concentrado y endúlzalo.',
      'Agrega el resto del agua, mezcla y refrigera.',
      'Sirve con hielo. Acidita y dulce, la mejor para los tacos.'
    ]
  },
  {
    nombre: 'Agua de limón con chía', categoria: 'Bebidas', tiempo: '15 min + remojo', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/ManekiNeko_horchata_jar.jpg',
    ingredientes: [
      'El jugo de 8 limones (1 taza aprox.)',
      '2 litros de agua',
      '3/4 de taza de azúcar',
      '2 cucharadas de semillas de chía',
      'Hielo y hojas de menta (opcional)'
    ],
    pasos: [
      'Remoja la chía en una taza de agua por 20 minutos, hasta que se haga gelatinosa.',
      'Disuelve el azúcar en el agua.',
      'Agrega el jugo de limón y mezcla.',
      'Incorpora la chía remojada con su gel y refrigera.',
      'Sirve con hielo y menta si quieres. La chía es herencia prehispánica: da energía y cuerpo al agua.'
    ]
  },
  {
    nombre: 'Agua de pepino', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Mercado_Manizales_Pepino_de_agua_%28Solanum_muricatum%29.JPG',
    ingredientes: [
      '2 pepinos grandes',
      'El jugo de 3 limones',
      '1.5 litros de agua',
      '1/2 taza de azúcar (al gusto)',
      'Hojas de menta (opcional)',
      'Hielo para servir'
    ],
    pasos: [
      'Licúa los pepinos (con cáscara si es tierna, quitando los extremos) con una parte del agua.',
      'Cuela si quieres un agua más ligera, o déjala con la pulpa para más cuerpo.',
      'Agrega el resto del agua, el jugo de limón y el azúcar.',
      'Refrigera y sirve con hielo y menta.',
      'Es el agua más fresca que hay: la de los días de calor fuerte.'
    ]
  },
  {
    nombre: 'Agua de sandía', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Agua_fresca_de_sand%C3%ADa_%2814355283017%29.jpg',
    ingredientes: [
      '1/2 sandía madura sin semillas (unas 6 tazas de pulpa)',
      '1 litro de agua',
      'El jugo de 2 limones',
      'Azúcar al gusto (si la sandía está dulce, casi no lleva)',
      'Hielo y hojas de menta para servir'
    ],
    pasos: [
      'Licúa la pulpa de sandía con el agua.',
      'Cuela si quedó mucha fibra.',
      'Agrega el jugo de limón y ajusta el azúcar.',
      'Sirve de inmediato con hielo y menta: esta agua se oxida rápido, no la guardes mucho.',
      'Entre más roja y dulce la sandía, mejor el agua.'
    ]
  },
  {
    nombre: 'Agua de melón', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Agua_de_%22Casilda%22.jpg',
    ingredientes: [
      '1 melón cantalupo maduro',
      '1.5 litros de agua',
      '1/2 taza de azúcar (al gusto)',
      'El jugo de 1 limón (opcional)',
      'Hielo para servir'
    ],
    pasos: [
      'Licúa la pulpa del melón con una parte del agua (guarda también el jugo que suelta al partirlo).',
      'Mezcla con el resto del agua y el azúcar.',
      'Agrega el limón si quieres realzar el sabor.',
      'Refrigera y sirve con hielo.',
      'El melón debe estar bien maduro y oloroso: si no huele, no sabe.'
    ]
  },
  {
    nombre: 'Agua de piña', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Agua_de_pi%C3%B1a_con_chaya.jpg',
    ingredientes: [
      '1 piña madura pelada (o 4 tazas de pulpa)',
      '1.5 litros de agua',
      '1/2 taza de azúcar (al gusto)',
      'Hielo para servir',
      'Unas hojas de menta o hierbabuena (opcional)'
    ],
    pasos: [
      'Licúa la piña con una parte del agua (deja el corazón si está tierno, da fibra y sabor).',
      'Cuela si la quieres ligera.',
      'Mezcla con el resto del agua y el azúcar.',
      'Refrigera y sirve con hielo.',
      'Con la cáscara de la piña se hace el tepache: aquí no se desperdicia nada.'
    ]
  },
  {
    nombre: 'Agua de mango', categoria: 'Bebidas', tiempo: '15 min', foto: '',
    ingredientes: [
      '3 mangos maduros (manila o ataulfo)',
      '1.5 litros de agua',
      '1/3 de taza de azúcar (al gusto)',
      'Hielo para servir'
    ],
    pasos: [
      'Licúa la pulpa de los mangos con una parte del agua hasta que quede tersa.',
      'Mezcla con el resto del agua y ajusta el azúcar.',
      'Refrigera y sirve con hielo.',
      'En temporada de mango, de abril a julio, es el agua reina de los mercados.'
    ]
  },
  {
    nombre: 'Agua de guayaba', categoria: 'Bebidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Agua_de_guayaba.jpg',
    ingredientes: [
      '8 guayabas maduras',
      '1.5 litros de agua',
      '1/2 taza de azúcar',
      '1 raja de canela (opcional)',
      'Hielo para servir'
    ],
    pasos: [
      'Corta las guayabas y licúalas con una parte del agua.',
      'Cuela muy bien para quitar las semillas (son muchas y duras).',
      'Mezcla con el resto del agua, el azúcar y la canela si la usas.',
      'Refrigera y sirve con hielo.',
      'La guayaba tiene más vitamina C que la naranja, dicen las mamás, y es cierto.'
    ]
  },
  {
    nombre: 'Agua de avena', categoria: 'Bebidas', tiempo: '15 min + remojo', foto: '',
    ingredientes: [
      '1 taza de avena en hojuelas',
      '2 litros de agua',
      '1 raja de canela',
      '1/2 taza de azúcar o piloncillo rallado',
      '1 cucharadita de vainilla',
      '1 taza de leche (opcional)',
      'Hielo para servir'
    ],
    pasos: [
      'Remoja la avena con la canela en 2 tazas de agua por 1 hora.',
      'Licúa la avena remojada con todo y su agua hasta que quede fina.',
      'Cuela sobre una jarra y agrega el resto del agua, el azúcar, la vainilla y la leche si la usas.',
      'Refrigera y sirve con hielo, revolviendo antes de servir porque se asienta.',
      'Es el agua de los desayunos escolares y de los puestos de licuados.'
    ]
  },
  {
    nombre: 'Agua de tuna', categoria: 'Bebidas', tiempo: '20 min', foto: '',
    ingredientes: [
      '8 tunas maduras (verdes o rojas)',
      '1.5 litros de agua',
      'El jugo de 2 limones',
      '1/2 taza de azúcar (al gusto)',
      'Hielo para servir'
    ],
    pasos: [
      'Pela las tunas con cuidado de no espinarte (agarra la fruta con un trapo o tenedor).',
      'Licúa la pulpa con una parte del agua apenas unos segundos (si licúas mucho, rompes las semillas y amarga).',
      'Cuela muy bien para quitar todas las semillas.',
      'Agrega el resto del agua, el limón y el azúcar.',
      'Sirve con hielo. En temporada, agosto y septiembre, la tuna sobra en los mercados del centro del país.'
    ]
  },
  {
    nombre: 'Licuado de plátano', categoria: 'Bebidas', tiempo: '10 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/3/37/2011.09_smoothie2.JPG',
    ingredientes: [
      '2 plátanos maduros',
      '2 tazas de leche fría',
      '2 cucharadas de azúcar o miel',
      '1 cucharadita de vainilla',
      '1 pizca de canela',
      'Hielo al gusto',
      '1 cucharada de avena o granola (opcional, para que llene más)'
    ],
    pasos: [
      'Pon todos los ingredientes en la licuadora.',
      'Licúa hasta que quede espumoso y terso.',
      'Sirve de inmediato en vaso alto con canela encima.',
      'Es el licuado de los desayunos de prisa y de los niños antes de la escuela.'
    ]
  },
  {
    nombre: 'Licuado de mamey', categoria: 'Bebidas', tiempo: '10 min', foto: '',
    ingredientes: [
      '1 mamey maduro (la pulpa, unas 2 tazas)',
      '2 tazas de leche fría',
      '3 cucharadas de azúcar',
      '1 cucharadita de vainilla',
      'Hielo al gusto'
    ],
    pasos: [
      'Saca la pulpa del mamey cuidando de no raspar la cáscara (amarga).',
      'Licúa con la leche, el azúcar, la vainilla y el hielo.',
      'Debe quedar espeso y cremoso, casi como malteada.',
      'Sirve luego luego. El mamey tiene que estar bien maduro: se aprieta y cede como aguacate.'
    ]
  },
  {
    nombre: 'Licuado de fresa', categoria: 'Bebidas', tiempo: '10 min', foto: '',
    ingredientes: [
      '2 tazas de fresas limpias y desinfectadas',
      '2 tazas de leche fría',
      '3 cucharadas de azúcar',
      '1 cucharadita de vainilla',
      'Hielo al gusto'
    ],
    pasos: [
      'Quita los tallos de las fresas y lávalas muy bien.',
      'Licúa con la leche, el azúcar, la vainilla y el hielo.',
      'Sirve de inmediato.',
      'Con fresas de Irapuato, Guanajuato, la capital mundial de la fresa, queda mejor todavía.'
    ]
  },
  {
    nombre: 'Chocolate caliente mexicano', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Hot_chocolate%2C_Hammamet%2C_Tunesien_Januar_2015_390.JPG',
    ingredientes: [
      '1 litro de leche (o agua, el de antes era con agua)',
      '2 tablillas de chocolate de mesa (180 g aprox.)',
      '1 raja de canela',
      'Azúcar al gusto (el chocolate de mesa ya trae)',
      '1 pizca de sal'
    ],
    pasos: [
      'Calienta la leche con la canela hasta que esté a punto de hervir.',
      'Agrega el chocolate en trozos y la pizca de sal y mueve hasta que se disuelva.',
      'Bate con el molinillo entre las palmas de las manos hasta que haga espuma (ese es el ritual: chocolate sin espuma no es chocolate).',
      'Sirve en tazas de barro o jarros.',
      'Para acompañar pan dulce, tamales o churros. En Oaxaca se hace con agua y se bate igual.'
    ]
  },
  {
    nombre: 'Champurrado', categoria: 'Bebidas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Champurrado_thenewplace_sf.jpg',
    ingredientes: [
      '1.5 litros de agua o leche',
      '200 g de masa de maíz (o 1/2 taza de harina de maíz)',
      '2 tablillas de chocolate de mesa',
      '150 g de piloncillo',
      '1 raja de canela',
      '1 cucharadita de vainilla (opcional)'
    ],
    pasos: [
      'Hierve 1 litro del agua con el piloncillo y la canela hasta que se disuelva el piloncillo.',
      'Disuelve la masa en el resto del agua fría, cuélala y agrégala poco a poco a la olla, moviendo sin parar para que no se haga grumos.',
      'Cuece a fuego bajo 10 minutos, moviendo, hasta que espese como atole.',
      'Agrega el chocolate en trozos y sigue moviendo hasta que se disuelva.',
      'Bátelo con el molinillo para que espume y sirve bien caliente, con tamales: el combo de las posadas y la Candelaria.'
    ]
  },
  {
    nombre: 'Atole de guayaba', categoria: 'Bebidas', tiempo: '25 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Atole_de_guayaba.jpg',
    ingredientes: [
      '6 guayabas maduras',
      '1 litro de leche o agua',
      '150 g de masa de maíz o 4 cucharadas de fécula de maíz',
      '1/2 taza de azúcar o piloncillo rallado',
      '1 raja de canela'
    ],
    pasos: [
      'Licúa las guayabas con un poco de la leche y cuela para quitar las semillas.',
      'Disuelve la masa en el resto de la leche fría.',
      'Calienta la mezcla moviendo sin parar, con la canela y el azúcar.',
      'Cuando empiece a espesar, agrega el licuado de guayaba colado.',
      'Cuece 5 minutos más sin dejar de mover y sirve caliente. El atole es la bebida de maíz de México desde antes de la conquista.'
    ]
  },
  {
    nombre: 'Café de olla', categoria: 'Bebidas', tiempo: '20 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Caf%C3%A9_de_olla_.jpg',
    ingredientes: [
      '1 litro de agua',
      '100 g de piloncillo',
      '1 raja grande de canela',
      '2 clavos de olor (opcional)',
      '5 cucharadas de café molido grueso',
      'La cáscara de 1/4 de naranja (opcional, el toque de algunas regiones)'
    ],
    pasos: [
      'Pon el agua en una olla de barro (de ahí el nombre) con el piloncillo, la canela y los clavos.',
      'Cuando el piloncillo se disuelva y hierva, apaga el fuego.',
      'Agrega el café molido, tapa y deja reposar 5 minutos.',
      'Cuela y sirve en jarros de barro.',
      'Nació en las cocinas de la Revolución, para calentar a la tropa: café, piloncillo y canela.'
    ]
  },
  {
    nombre: 'Ponche de frutas navideño', categoria: 'Bebidas', tiempo: '45 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Southern_Bourbon_Punch.jpg',
    ingredientes: [
      '3 litros de agua',
      '300 g de piloncillo',
      '1 taza de flor de jamaica',
      '2 rajas de canela',
      '4 guayabas en cuartos',
      '3 manzanas en cubos',
      '1 taza de tejocotes partidos',
      '1 taza de caña pelada en bastones',
      '1/2 taza de ciruela pasa y 1/2 de pasas',
      '1 taza de nuez o cacahuate (opcional)',
      'El piquete: ron o brandy al gusto (solo para adultos)'
    ],
    pasos: [
      'Hierve el agua con el piloncillo, la jamaica y la canela 10 minutos; cuela si quieres quitar la jamaica.',
      'Agrega los tejocotes y la caña y cuece 10 minutos.',
      'Incorpora la manzana, la guayaba, las ciruelas y las pasas y cuece 15 minutos más, hasta que la fruta esté suave pero no deshecha.',
      'Sirve bien caliente en jarros, con fruta del fondo y un bastón de caña.',
      'El piquete se pone ya en la taza, solo para quien quiera. Es la bebida de las posadas y la Nochebuena.'
    ]
  },
  {
    nombre: 'Tepache', categoria: 'Bebidas', tiempo: '15 min + 2 o 3 días de fermento', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/14/TepacheStraw.JPG',
    ingredientes: [
      'La cáscara de 1 piña madura, bien lavada (con un poco de pulpa)',
      '2 litros de agua',
      '200 g de piloncillo',
      '1 raja de canela',
      '2 clavos de olor',
      'Hielo y chile en polvo o limón para servir (opcional)'
    ],
    pasos: [
      'Pon las cáscaras de piña en una olla de barro o un frasco de vidrio con el agua, el piloncillo, la canela y los clavos.',
      'Tapa con un trapo y deja fermentar a temperatura ambiente 2 o 3 días, hasta que haga burbujas y huela afrutado y ligeramente ácido.',
      'Cuela y refrigera: no lo dejes más días o se hace vinagre.',
      'Sirve con mucho hielo.',
      'El tepache es fermento suave (apenas tiene alcohol) y se vende en los mercados en bolsas o en barriles.'
    ]
  },
  {
    nombre: 'Tejuino jalisciense', categoria: 'Bebidas', tiempo: '30 min + fermento (versión rápida en los pasos)', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Tejuino.JPG',
    ingredientes: [
      '500 g de masa de maíz',
      '2 litros de agua',
      '250 g de piloncillo',
      'El jugo de 2 limones',
      'Sal al gusto',
      'Nieve de limón para servir (la corona clásica)',
      'Hielo'
    ],
    pasos: [
      'El tejuino tradicional fermenta la masa con piloncillo uno o dos días; esta es la forma de prepararlo ya fermentado o con masa agria de tortillería.',
      'Disuelve la masa en el agua y cuécela moviendo hasta que espese como atole ligero; deja enfriar.',
      'Disuelve el piloncillo en un poco de agua caliente y mézclalo; deja reposar tapado un día para que tome el punto agrio (o agrega el limón si lo quieres al momento).',
      'Sirve en vaso con hielo, una pizca de sal, jugo de limón y una bola de nieve de limón encima.',
      'Es la bebida de Guadalajara y Colima: agria, dulce y helada a la vez.'
    ]
  },
  {
    nombre: 'Tascalate chiapaneco', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Tascalate_en_j%C3%ADcara.jpg',
    ingredientes: [
      '1 taza de masa de maíz tostado molido o pinole',
      '2 cucharadas de cacao en polvo o chocolate de mesa rallado',
      '1 cucharadita de achiote en polvo (da el color naranja)',
      '1 cucharadita de canela molida',
      'Azúcar al gusto',
      '1 litro de agua o leche fría',
      'Hielo'
    ],
    pasos: [
      'Mezcla el pinole con el cacao, el achiote, la canela y el azúcar.',
      'Disuelve la mezcla en el agua o la leche fría, batiendo para que no queden grumos.',
      'Deja reposar 10 minutos y revuelve antes de servir (se asienta).',
      'Sirve con hielo en jícaras o vasos.',
      'Es la bebida refrescante de Chiapas, de origen prehispánico: maíz, cacao y achiote.'
    ]
  },
  {
    nombre: 'Pozol chiapaneco', categoria: 'Bebidas', tiempo: '15 min', foto: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Tabasco_Pozol.jpg',
    ingredientes: [
      '500 g de masa de maíz (blanca o con cacao)',
      '1.5 litros de agua fría',
      'Para el pozol con cacao: 2 cucharadas de cacao molido y azúcar al gusto',
      'Sal al gusto para el pozol blanco (se toma con sal y chile en el campo)',
      'Hielo'
    ],
    pasos: [
      'Disuelve la masa en el agua con las manos o con la licuadora, hasta que quede una bebida grumosa y fresca.',
      'Para el de cacao, mezcla el cacao y el azúcar con la masa antes de disolver.',
      'Sirve en jícara, revolviendo antes de cada trago porque la masa se asienta (por eso dicen que el pozol se come y se bebe).',
      'El blanco se acompaña con sal y chile, o con mango verde en temporada.',
      'Es la bebida del trabajo en el campo de Chiapas y Tabasco: alimenta de verdad.'
    ]
  },
  {
    nombre: 'Chilate guerrerense', categoria: 'Bebidas', tiempo: '20 min + remojo', foto: '',
    ingredientes: [
      '1 taza de arroz',
      '100 g de cacao en grano o en polvo',
      '1 raja de canela',
      '100 g de piloncillo o azúcar',
      '1.5 litros de agua fría',
      'Hielo'
    ],
    pasos: [
      'Remoja el arroz con la canela en agua por 2 horas.',
      'Licúa el arroz remojado con el cacao y parte del agua hasta que quede muy fino.',
      'Cuela con una manta de cielo sobre una jarra, exprimiendo bien.',
      'Endulza con el piloncillo disuelto y completa con el resto del agua.',
      'Sirve con hielo, batiendo para que haga espuma. Es la bebida de la Costa Chica de Guerrero, herencia afromexicana.'
    ]
  },
  {
    nombre: 'Tejate oaxaqueño', categoria: 'Bebidas', tiempo: '25 min + remojo', foto: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Tejate_en_j%C3%ADcara.jpg',
    ingredientes: [
      '250 g de masa de maíz cocido con ceniza (o masa común)',
      '50 g de cacao en grano tostado',
      '2 huesos de mamey (pixtle) tostados y molidos',
      '1 cucharada de flor de cacao (rosita de cacao) si la consigues',
      'Azúcar al gusto',
      '1.5 litros de agua fría',
      'Hielo'
    ],
    pasos: [
      'Muele el cacao con el pixtle y la flor de cacao hasta lograr una pasta (en la licuadora, con paciencia y poquita agua).',
      'Mezcla la pasta con la masa y ve agregando el agua fría poco a poco, amasando dentro del agua para disolver.',
      'Sigue agregando agua y batiendo con la mano hasta que suba la espuma característica (la flor de cacao ayuda a espumar).',
      'Endulza al gusto y sirve en jícaras con la espuma encima.',
      'Le dicen la bebida de los dioses: era de reyes zapotecos. En los mercados de Oaxaca lo venden las tejateras.'
    ]
  }
];

const hay = db.prepare('SELECT COUNT(*) AS n FROM recetas').get();
if (hay.n === 0) {
  const ins = db.prepare('INSERT INTO recetas (nombre, categoria, tiempo, ingredientes, pasos, foto) VALUES (?,?,?,?,?,?)');
  db.exec('BEGIN');
  for (const r of SEMILLAS) ins.run(r.nombre, r.categoria, r.tiempo, JSON.stringify(r.ingredientes), JSON.stringify(r.pasos), r.foto);
  db.exec('COMMIT');
  console.log('Semillas cargadas:', SEMILLAS.length);
}

// ---------- Utilidades ----------
function json(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}
function leerCuerpo(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 8 * 1024 * 1024) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
const TIPOS = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' };
function servirArchivo(res, ruta) {
  fs.readFile(ruta, (err, buf) => {
    if (err) { res.writeHead(404); res.end('No encontrado'); return; }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(ruta).toLowerCase()] || 'application/octet-stream' });
    res.end(buf);
  });
}
const filaAReceta = f => ({ id: f.id, nombre: f.nombre, categoria: f.categoria, tiempo: f.tiempo, foto: f.foto, ingredientes: JSON.parse(f.ingredientes || '[]'), pasos: JSON.parse(f.pasos || '[]') });

// ---------- Rutas ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  try {
    if (p === '/' ) return servirArchivo(res, path.join(ROOT, 'public', 'index.html'));

    if (p === '/api/recetas' && req.method === 'GET') {
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();
      const cat = url.searchParams.get('cat') || '';
      let filas = db.prepare('SELECT * FROM recetas ORDER BY id DESC').all();
      if (cat) filas = filas.filter(f => f.categoria === cat);
      if (q) filas = filas.filter(f => f.nombre.toLowerCase().includes(q) || (f.ingredientes || '').toLowerCase().includes(q));
      return json(res, 200, filas.map(f => ({ id: f.id, nombre: f.nombre, categoria: f.categoria, tiempo: f.tiempo, foto: f.foto })));
    }

    const m = p.match(/^\/api\/recetas\/(\d+)$/);
    if (m && req.method === 'GET') {
      const f = db.prepare('SELECT * FROM recetas WHERE id = ?').get(Number(m[1]));
      if (!f) return json(res, 404, { error: 'Receta no encontrada' });
      return json(res, 200, filaAReceta(f));
    }

    if (p === '/api/recetas' && req.method === 'POST') {
      const cuerpo = JSON.parse(await leerCuerpo(req) || '{}');
      const nombre = String(cuerpo.nombre || '').trim();
      const categoria = ['Desayunos', 'Comidas', 'Cenas', 'Postres', 'Bebidas'].includes(cuerpo.categoria) ? cuerpo.categoria : 'Comidas';
      const tiempo = String(cuerpo.tiempo || '').trim();
      const aLineas = v => Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean)
        : String(v || '').split('\n').map(x => x.trim()).filter(Boolean);
      const ingredientes = aLineas(cuerpo.ingredientes);
      const pasos = aLineas(cuerpo.pasos);
      if (!nombre || ingredientes.length === 0 || pasos.length === 0)
        return json(res, 400, { error: 'Faltan el nombre, los ingredientes o los pasos.' });
      let foto = '';
      if (cuerpo.foto && typeof cuerpo.foto === 'string') {
        const mm = cuerpo.foto.match(/^data:image\/(jpeg|jpg|png|webp|gif);base64,(.+)$/s);
        if (mm) {
          const ext = mm[1] === 'jpg' ? 'jpeg' : mm[1];
          foto = 'u' + Date.now() + '.' + ext;
          fs.writeFileSync(path.join(FOTOS, foto), Buffer.from(mm[2], 'base64'));
        }
      }
      const r = db.prepare('INSERT INTO recetas (nombre, categoria, tiempo, ingredientes, pasos, foto) VALUES (?,?,?,?,?,?)')
        .run(nombre, categoria, tiempo, JSON.stringify(ingredientes), JSON.stringify(pasos), foto);
      return json(res, 201, { id: Number(r.lastInsertRowid) });
    }

    if (p.startsWith('/fotos/')) {
      const nombre = path.basename(p);
      const enSubidas = path.join(FOTOS, nombre);
      if (fs.existsSync(enSubidas)) return servirArchivo(res, enSubidas);
      return servirArchivo(res, path.join(SEMILLA, nombre));
    }

    res.writeHead(404); res.end('No encontrado');
  } catch (e) {
    console.error(e);
    json(res, 500, { error: 'Error del servidor' });
  }
});

server.listen(PORT, () => console.log('Mundo de Recetas escuchando en http://localhost:' + PORT));
