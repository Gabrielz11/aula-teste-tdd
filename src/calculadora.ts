export class Calculadora {
  soma(a: number, b: number): number {
    return a + b;
  }

  subtrair(a: number, b: number): number {
    return a - b;
  }

  multiplicar(a: number, b: number): number {
    return a * b;
  }

  dividir(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Divisão por zero não é permitida");
    }
    return a / b;
  }

  raizQuadrada(a: number): number {
    if (a < 0) {
      throw new Error("Não é possível calcular a raiz quadrada de um número negativo");
    }
    //utilizando função de raiz quadrada
    return Math.sqrt(a);
  }

  media(conjunto: number[]): number {
    if (conjunto.length === 0) {
      throw new Error("Lista vazia");
    }
    let soma = 0;
    //somando todos os valores do conjunto
    for (const n of conjunto) {
      soma += n;
    }

    return soma / conjunto.length;
  }
}
