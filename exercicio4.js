function calcularTotal(valores) {
  let total = 0

  for (const valor of valores) {
    const numero = Number(valor)

    if (Number.isNaN(numero)) {
      continue
    }

    total += numero
  }

  return total
}

const gastos1 = ["500", "350.50", "1000"]
const total1 = calcularTotal(gastos1)

console.log(`Total: R$ ${Number.isInteger(total1) ? total1 : total1.toFixed(2)}`)
console.log()

if (total1 > 2000) {
  console.log("Limite ultrapassado")
} else {
  console.log("Gastos dentro do limite")
}

console.log("\n---\n")

const gastos2 = ["800", "900", "700"]
const total2 = calcularTotal(gastos2)

console.log(`Total: R$ ${Number.isInteger(total2) ? total2 : total2.toFixed(2)}`)
console.log()

if (total2 > 2000) {
  console.log("Limite ultrapassado")
} else {
  console.log("Gastos dentro do limite")
}