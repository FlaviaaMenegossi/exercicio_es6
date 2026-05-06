const alunos = [
  { nome: 'João', nota: 7 },
  { nome: 'Maria', nota: 5 },
  { nome: 'Pedro', nota: 8 },
  { nome: 'Ana', nota: 4 },
  { nome: 'Lucas', nota: 6 }
];

const alunosAprovados = (listaAlunos) => {
  return listaAlunos.filter(aluno => aluno.nota >= 6);
};

console.log(alunosAprovados(alunos));
