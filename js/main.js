const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

const cantidad = 2;
const total = tarifaElectricaMedioDia * cantidad;

console.log("Rueda Libre JS v0.1 cargado");
console.log(`Cotización: ${cantidad} bicicletas eléctricas por medio día = $${total.toLocaleString("es-CO")}.`);

console.table([
    { bicicleta: "Urbana", plan: "1 hora", tarifa: tarifaUrbanaHora },
    { bicicleta: "Urbana", plan: "Medio día", tarifa: tarifaUrbanaMedioDia },
    { bicicleta: "Urbana", plan: "Día completo", tarifa: tarifaUrbanaDiaCompleto },
    { bicicleta: "Montaña", plan: "1 hora", tarifa: tarifaMontanaHora },
    { bicicleta: "Montaña", plan: "Medio día", tarifa: tarifaMontanaMedioDia },
    { bicicleta: "Montaña", plan: "Día completo", tarifa: tarifaMontanaDiaCompleto },
    { bicicleta: "Eléctrica", plan: "1 hora", tarifa: tarifaElectricaHora },
    { bicicleta: "Eléctrica", plan: "Medio día", tarifa: tarifaElectricaMedioDia },
    { bicicleta: "Eléctrica", plan: "Día completo", tarifa: tarifaElectricaDiaCompleto },
]);
