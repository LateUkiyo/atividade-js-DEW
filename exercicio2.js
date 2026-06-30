function processarDisciplinas(disciplinas) {
  for (let i = 0; i < disciplinas.length; i++) {
    if (disciplinas[i] === "") {
      continue
    }

    if (disciplinas[i] === "TCC") {
      console.log("TCC")
      console.log()
      console.log("Laço interrompido")
      return
    }

    console.log(disciplinas[i])
  }
}

function exibirMatricula(disciplinas) {
  disciplinas.forEach((disciplina) => {
    if (disciplina !== "") {
      console.log(disciplina)
    }
  })

  console.log()
  console.log(`Total: ${disciplinas.filter((disciplina) => disciplina !== "").length}`)
  console.log()

  if (disciplinas.includes("JavaScript")) {
    console.log("Aluno cursa JavaScript")
  }
}

const disciplinas1 = ["HTML", "CSS", "JavaScript"]
exibirMatricula(disciplinas1)

console.log("\n---\n")

const disciplinas2 = ["Banco de Dados", "", "TCC", "Redes"]
processarDisciplinas(disciplinas2)