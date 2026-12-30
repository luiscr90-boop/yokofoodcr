// Datos del sitio y del cotizador. Se edita con admin.html y se reemplaza con el archivo que ese panel descarga.
window.YOKO = {
  "negocio": {
    "nombre": "YokoFoodcr",
    "whatsapp": "50689697797",
    "telefono": "8969 7797",
    "correo": "giocondavargasgonzalez@gmail.com",
    "ubicacion": "Río Segundo, Alajuela, Costa Rica",
    "facebook": "https://www.facebook.com/profile.php?id=61551493220167",
    "titulo": "Se antoja desde que destapamos la bandeja",
    "intro": "Catering para bodas, cumpleaños, baby showers y eventos de empresa. Arme su menú, vea el precio al instante y envíelo por WhatsApp."
  },
  "reglas": {
    "preciosDeMuestra": true,
    "moneda": "₡",
    "minPersonas": 20,
    "maxPersonas": 500,
    "personasIniciales": 50,
    "ninosPct": 60,
    "impuestoPct": 13,
    "anticipoPct": 50,
    "validezDias": 15
  },
  "eventos": ["Boda", "Cumpleaños", "Quince años", "Baby shower", "Evento de empresa", "Otro"],
  "categorias": [
    { "id": "fuerte", "nombre": "Platos fuertes", "max": 3 },
    { "id": "guarnicion", "nombre": "Acompañamientos", "max": 4 },
    { "id": "bocadillo", "nombre": "Bocadillos", "max": 3 },
    { "id": "postre", "nombre": "Postres", "max": 3 },
    { "id": "bebida", "nombre": "Bebidas", "max": 2 }
  ],
  "platos": [
    { "id": "costillas", "nombre": "Costillas BBQ", "desc": "Glaseadas y doradas al fuego", "cat": "fuerte", "precio": 4500, "dibujo": "costillas", "foto": "", "activo": true },
    { "id": "pollo", "nombre": "Pollo a la plancha", "desc": "Filetes dorados con especias", "cat": "fuerte", "precio": 3200, "dibujo": "pollo", "foto": "", "activo": true },
    { "id": "lomo", "nombre": "Lomo en salsa de hongos", "desc": "Medallones en salsa cremosa", "cat": "fuerte", "precio": 3900, "dibujo": "carne", "foto": "", "activo": true },
    { "id": "arrozpollo", "nombre": "Arroz con pollo", "desc": "Con petit pois, zanahoria y chile dulce", "cat": "fuerte", "precio": 2400, "dibujo": "arrozpollo", "foto": "", "activo": true },
    { "id": "arroz", "nombre": "Arroz blanco", "desc": "Suelto y recién hecho", "cat": "guarnicion", "precio": 700, "dibujo": "arroz", "foto": "", "activo": true },
    { "id": "ensalada", "nombre": "Ensalada fresca", "desc": "Lechuga, tomate, pepino y cebolla morada", "cat": "guarnicion", "precio": 900, "dibujo": "ensalada", "foto": "", "activo": true },
    { "id": "vegetales", "nombre": "Vegetales salteados", "desc": "Brócoli, zanahoria y chile dulce", "cat": "guarnicion", "precio": 1000, "dibujo": "vegetales", "foto": "", "activo": true },
    { "id": "pure", "nombre": "Puré de papa", "desc": "Con mantequilla y cebollín", "cat": "guarnicion", "precio": 900, "dibujo": "pure", "foto": "", "activo": true },
    { "id": "pasta", "nombre": "Pasta en salsa roja", "desc": "Con albahaca y queso", "cat": "guarnicion", "precio": 1400, "dibujo": "pasta", "foto": "", "activo": true },
    { "id": "gallos", "nombre": "Tacos y gallitos", "desc": "Tortilla suave con carne y pico de gallo", "cat": "bocadillo", "precio": 1300, "dibujo": "tacos", "foto": "", "activo": true },
    { "id": "mini", "nombre": "Mini hamburguesas", "desc": "Con queso y lechuga", "cat": "bocadillo", "precio": 1500, "dibujo": "mini", "foto": "", "activo": true },
    { "id": "fruta", "nombre": "Fruta de temporada", "desc": "Sandía, piña y uvas", "cat": "bocadillo", "precio": 900, "dibujo": "fruta", "foto": "", "activo": true },
    { "id": "cheesecake", "nombre": "Mini cheesecake", "desc": "Con frutos rojos", "cat": "postre", "precio": 1200, "dibujo": "cheesecake", "foto": "", "activo": true },
    { "id": "tresleches", "nombre": "Tres leches", "desc": "Con crema y cereza", "cat": "postre", "precio": 1300, "dibujo": "tresleches", "foto": "", "activo": true },
    { "id": "paletas", "nombre": "Paletas de queque", "desc": "Decoradas con el tema de su fiesta", "cat": "postre", "precio": 1100, "dibujo": "paletas", "foto": "", "activo": true },
    { "id": "fresco", "nombre": "Fresco natural", "desc": "Con hielo y limón", "cat": "bebida", "precio": 600, "dibujo": "fresco", "foto": "", "activo": true },
    { "id": "cafe", "nombre": "Café", "desc": "Recién chorreado", "cat": "bebida", "precio": 500, "dibujo": "cafe", "foto": "", "activo": true }
  ],
  "paquetes": [
    { "id": "parrillero", "nombre": "Parrillero", "platos": ["costillas", "pollo", "arroz", "ensalada", "fresco"] },
    { "id": "tico", "nombre": "Fiesta tica", "platos": ["arrozpollo", "ensalada", "gallos", "tresleches", "fresco"] },
    { "id": "dulce", "nombre": "Mesa dulce", "platos": ["mini", "fruta", "cheesecake", "paletas", "cafe"] }
  ],
  "extras": [
    { "id": "vajilla", "nombre": "Vajilla y cubiertos", "precio": 800, "tipo": "persona", "cada": 1 },
    { "id": "manteleria", "nombre": "Mesas, sillas y manteles", "precio": 1200, "tipo": "persona", "cada": 1 },
    { "id": "saloneros", "nombre": "Saloneros", "precio": 20000, "tipo": "grupo", "cada": 25 },
    { "id": "deco", "nombre": "Decoración con globos", "precio": 60000, "tipo": "fijo", "cada": 1 }
  ],
  "zonas": [
    { "id": "alajuela", "nombre": "Alajuela", "precio": 10000, "convenir": false },
    { "id": "heredia", "nombre": "Heredia", "precio": 15000, "convenir": false },
    { "id": "sanjose", "nombre": "San José", "precio": 20000, "convenir": false },
    { "id": "cartago", "nombre": "Cartago", "precio": 30000, "convenir": false },
    { "id": "otra", "nombre": "Otra zona", "precio": 0, "convenir": true }
  ],
  "descuentos": [
    { "desde": 100, "pct": 5 },
    { "desde": 200, "pct": 8 }
  ]
};
