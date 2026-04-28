
let livros = [
  { nome: "JavaScript para Todos", preco: 45 },
  { nome: "Node.js para Iniciantes", preco: 35 },
  { nome: "React: Domine a Biblioteca", preco: 55 },
  { nome: "Aprenda JavaScript do Zero", preco: 40 },
  { nome: "Desenvolvimento Web com JavaScript", preco: 60 },
  { nome: "JavaScript Moderno", preco: 50 },
];


function mergeSort(array) {
  if (array.length < 2) return array;

  const meio = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, meio));
  const right = mergeSort(array.slice(meio));

  return merge(left, right);
}


function merge(left, right) {
  let result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i].preco < right[j].preco) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}


let livrosOrdenados = mergeSort(livros);


console.log("Livros ordenados por preço:");
livrosOrdenados.forEach(livro => {
  console.log(`${livro.nome} - R$ ${livro.preco}`);
});