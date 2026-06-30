function exibirProduto(produto) {
  const preco = Number(produto.preco)

  console.log(`Produto: ${produto.nome}`)
  console.log(`Categoria: ${produto.categoria}`)
  console.log(`Preço: R$ ${Number.isInteger(preco) ? preco : preco.toFixed(2)}`)
  console.log()

  if (produto.estoque < 10) {
    console.log("Estoque baixo")
  } else {
    console.log("Estoque adequado")
  }

  console.log()
  console.log(JSON.stringify(Object.keys(produto)))
}


const produto1 = {
  nome: "Monitor",
  categoria: "Informática",
  preco: "899.90",
  estoque: 5
}

exibirProduto(produto1)

console.log("\n---\n")

const produto2 = {
  nome: "Cadeira",
  categoria: "Escritório",
  preco: "450",
  estoque: 30
}

exibirProduto(produto2)