const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let inventario = [
  { nombre: "Manzanas", precio: 0.5, cantidad: 20 },
  { nombre: "Bananas", precio: 0.3, cantidad: 0 },
  { nombre: "Leche", precio: 1.2, cantidad: 10 },
  { nombre: "Pan", precio: 0.8, cantidad: 15 },
  { nombre: "Huevos", precio: 0.1, cantidad: 100 }
];

function mostrarProductosDisponibles() {
  console.log("\n📦 Productos disponibles:");
  for (let producto of inventario) {
    if (producto.cantidad > 0) {
      console.log(`- ${producto.nombre}: $${producto.precio.toFixed(2)} (${producto.cantidad} unidades)`);
    }
  }
}

function calcularValorTotal() {
  let total = 0;
  for (let producto of inventario) {
    total += producto.precio * producto.cantidad;
  }
  console.log(`\n💰 Valor total del inventario: $${total.toFixed(2)}`);
}

function buscarProducto(nombreBuscado) {
  let encontrado = inventario.find(
    (p) => p.nombre.toLowerCase() === nombreBuscado.toLowerCase()
  );

  if (encontrado) {
    console.log(
      `\n🔍 Producto encontrado:\nNombre: ${encontrado.nombre}\nPrecio: $${encontrado.precio}\nCantidad: ${encontrado.cantidad}`
    );
  } else {
    console.log(`\n❌ Producto "${nombreBuscado}" no encontrado.`);
  }
}

mostrarProductosDisponibles();
calcularValorTotal();

rl.question("\nIngrese el nombre del producto que desea buscar: ", (nombre) => {
  buscarProducto(nombre);
  rl.close();
});