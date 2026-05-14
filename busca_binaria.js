function buscaBinaria(array, alvo) {
    let inicio = 0;
    let fim = array.length - 1;

    while (inicio <= fim) {
        // calcula o ponto médio
        let meio = Math.floor((inicio + fim) / 2);

        if (array[meio] === alvo) {
            return meio; // alvo encontrado
        } else if (array[meio] < alvo) {
            inicio = meio + 1; // busca na metade direita
        } else {
            fim = meio - 1; // busca na metade esquerda
        }
    }

    return -1; // alvo não encontrado
}

    // exemplo de uso:
    const numeros = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
    console.log(buscaBinaria(numeros, 23)); // saída: 5
    
    const lista = [];

for (let i = 1; i <= 1000; i++) {
    lista.push(i);
}

console.log(lista);