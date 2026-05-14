# Busca Binária em JavaScript

Este projeto mostra como funciona o algoritmo de **Busca Binária** usando JavaScript.
A busca binária é uma forma rápida de encontrar um valor dentro de uma lista ordenada.

---

## Como funciona?

O algoritmo divide a lista ao meio várias vezes até encontrar o número desejado.

Passos:
1. Define o início e o fim da lista.
2. Calcula o elemento do meio.
3. Compara o valor do meio com o valor procurado.
4. Decide se continua buscando na metade esquerda ou direita.
5. Repete até encontrar o valor.

---

## Exemplo

const numeros = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

console.log(buscaBinaria(numeros, 23));

## Saída

5

---

## Exemplo 2

const lista = [];

for (let i = 1; i <= 1000; i++) {
    lista.push(i);
}

console.log(lista);

## Saída

1,  2,  3,   4,  5,  6,  7,  8,  9, 10, 11, 12,
13, 14, 15,  16, 17, 18, 19, 20, 21, 22, 23, 24,
25, 26, 27,  28, 29, 30, 31, 32, 33, 34, 35, 36,
37, 38, 39,  40, 41, 42, 43, 44, 45, 46, 47, 48,
49, 50, 51,  52, 53, 54, 55, 56, 57, 58, 59, 60,
61, 62, 63,  64, 65, 66, 67, 68, 69, 70, 71, 72,
73, 74, 75,  76, 77, 78, 79, 80, 81, 82, 83, 84,
85, 86, 87,  88, 89, 90, 91, 92, 93, 94, 95, 96,
97, 98, 99, 100... 900 more items
