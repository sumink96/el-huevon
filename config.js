// ============================================================
//  CONFIGURACIÓN DE TU TIENDA — edita solo este archivo
// ============================================================
window.TIENDA = {
  nombre: "El Huevón",
  eslogan: "Huevos frescos, directo a tu puerta",

  // Tu número de WhatsApp CON código de país, sin "+", espacios ni guiones.
  // Ejemplo Perú: "51987654321" · México: "5215512345678" · Colombia: "573001234567"
  whatsapp: "573212233084",

  // URL de tu backend en Google Sheets (termina en /exec). Déjalo "" para no guardar pedidos.
  // Cómo obtenerla: ver LEEME.md → "Registro de pedidos".
  registroURL: "https://script.google.com/macros/s/AKfycbzlTMgQLk9sR3io-hQGdtdYPpL-zYoUp36Uq79yM2ecpQsbKA-x8O3d698H-tNVRcDf/exec",

  moneda: "$",          // símbolo que se muestra antes del precio (ej. "S/", "$", "Bs")
  decimales: 0,         // 0 si tus precios no llevan decimales
  separadorMiles: ".",  // "." → $17.500 · "," → $17,500

  costoDelivery: 0,     // 0 = delivery gratis
  pedidoMinimo: 0,      // monto mínimo para pedir (0 = sin mínimo)
  minimoHuevos: 30,     // huevos mínimos por pedido (30 = 1 cubeta o 2 medias · 0 = sin mínimo)
  zona: "Delivery gratis en el barrio desde 1 cubeta",
  // Conjuntos donde entregas: aparecen como sugerencia al escribir (el cliente igual puede escribir otro).
  conjuntos: [],
  ciudad: "Bogotá, Colombia", // se usa para abrir las direcciones en el mapa (panel admin)

  // Franjas de entrega. El cliente elige el día en un calendario y luego la franja.
  horarios: ["En la mañana (8:00–12:00)", "En la tarde (12:00–18:00)", "En la noche (18:00–21:00)"],
  entregaDesde: 1,      // primer día que se puede elegir: 0 = hoy, 1 = mañana
  entregaHasta: 30,     // hasta cuántos días adelante se puede agendar
  pagos: ["Efectivo", "Transferencia", "Pago con app (QR)"],

  // Programa de referidos: quien llega con el enlace de un vecino recibe un descuento en su
  // primer pedido; quien invitó gana un crédito cuando ese pedido se marca "Entregado" en la hoja.
  // Los montos deben ser iguales a los de backend/Codigo.gs.
  referidos: { activo: true, descuentoInvitado: 1000, premioReferidor: 1000 },

  huevosCubeta: 30,     // huevos por cubeta (la media cubeta trae la mitad)

  // Tus productos. Pon disponible: false para mostrarlo como "Agotado".
  // precio: cubeta completa · precioMedia: media cubeta (pon 0 si no vendes media)
  // huevo: "blanco" | "rojo" | "campo" (color del dibujo en el diseño A)
  // Costos de referencia (lunes 14 dic 2026): Jumbo 15.500 · Extra 14.800 · AA 14.400 · A 14.000
  // etiqueta: texto opcional que aparece como sticker (ej. "El favorito")
  productos: [
    { id: "extra", nombre: "Huevo Extra", detalle: "Grandes y rendidores",     precio: 17500, precioMedia: 9000, huevo: "rojo", etiqueta: "El favorito", disponible: true },
    { id: "aa",    nombre: "Huevo AA",    detalle: "El tamaño de siempre",     precio: 16800, precioMedia: 8800, huevo: "rojo", etiqueta: "Clásico",     disponible: true },
    { id: "jumbo", nombre: "Huevo Jumbo", detalle: "El más grande de todos",   precio: 18500, precioMedia: 9800, huevo: "rojo", etiqueta: "Gigante",     disponible: true },
    { id: "a",     nombre: "Huevo A",     detalle: "Buen precio, mismo sabor", precio: 16000, precioMedia: 8300, huevo: "rojo", etiqueta: "Económico",   disponible: true }
  ]
};
