// Catálogo de destinos. Cambia "foto" por tu propia URL o por images/archivo.jpg
const foto = (kw, n) => `https://loremflickr.com/800/600/${kw}?lock=${n}`;
const DESTINOS = [
  {id:1, nombre:"Rovaniemi",      pais:"Finlandia",       dias:7, precio:1890, foto:foto("rovaniemi,snow",11),         desc:"Aldea de Papá Noel, auroras boreales y safari en trineo con renos."},
  {id:2, nombre:"Nueva York",     pais:"Estados Unidos",  dias:6, precio:1450, foto:foto("newyork,christmas",12),      desc:"Patinaje en Rockefeller Center, vitrinas de la Quinta Avenida y Central Park."},
  {id:3, nombre:"Praga",          pais:"República Checa", dias:5, precio:1320, foto:foto("prague,christmas",13),       desc:"Mercados de la Ciudad Vieja, vino caliente y el Puente de Carlos."},
  {id:4, nombre:"Salar de Uyuni", pais:"Bolivia",         dias:4, precio:420,  foto:foto("uyuni,salt",14),             desc:"Una Navidad blanca sin nieve: el espejo de sal más grande del planeta."},
  {id:5, nombre:"Quebec",         pais:"Canadá",          dias:6, precio:1580, foto:foto("quebec,winter",15),          desc:"Ciudad amurallada, calles empedradas bajo la nieve y el Hotel de Glace."},
  {id:6, nombre:"Viena",          pais:"Austria",         dias:5, precio:1390, foto:foto("vienna,christmas,market",16),desc:"Conciertos de villancicos, cafés históricos y mercados frente al Ayuntamiento."}
];
