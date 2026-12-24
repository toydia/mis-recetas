// Mis Recetas — servidor sin dependencias (Node http + node:sqlite)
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
  }
];

const hay = db.prepare('SELECT COUNT(*) AS n FROM recetas').get();
if (hay.n === 0) {
  const ins = db.prepare('INSERT INTO recetas (nombre, categoria, tiempo, ingredientes, pasos, foto) VALUES (?,?,?,?,?,?)');
  for (const r of SEMILLAS) ins.run(r.nombre, r.categoria, r.tiempo, JSON.stringify(r.ingredientes), JSON.stringify(r.pasos), r.foto);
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

server.listen(PORT, () => console.log('Mis Recetas escuchando en http://localhost:' + PORT));
