# Rueda Libre

## Evidencia del cotizador

![Cotización y tarifas en consola](img/capturas/rl-js-evidencia.png)

MiniReto 13 - JavaScript, tarifas y cotizador

Se creó js/main.js y se agregó una etiqueta script src="../js/main.js"
defer en las páginas paginas/tarifas.html y paginas/reservas.html. En
index.html se agregó script src="js/main.js" defer porque está en la raíz del
sitio.

El archivo declara nueve tarifas reales con const: tres precios urbanos,
tres de montaña y tres eléctricas para 1 hora, medio día y día completo.
Para la cotización fija se definió cantidad = 2 y se multiplicó por la tarifa
de bicicleta eléctrica de medio día, tarifaElectricaMedioDia = 70000.
El resultado calculado fue 140000, mostrado en consola como $140.000 con un
template literal.

La consola carga el mensaje "Rueda Libre JS v0.1 cargado" y muestra una tabla
con las nueve tarifas mediante console.table. No se utilizó var.

Prueba realizada:
- node --check js/main.js confirmó la sintaxis de JavaScript.
- node js/main.js confirmó el mensaje, la cotización de $140.000 y las nueve
  filas de tarifas.
- Se sirvió la carpeta con python3 -m http.server y se comprobaron las rutas
  /index.html, /paginas/tarifas.html, /paginas/reservas.html y /js/main.js.
  Las cuatro respuestas fueron HTTP 200.
- La página Inicio también se abrió con Live Server en un navegador y cargó el
  script sin errores visibles en la consola.
- Captura de la página probada:
 
