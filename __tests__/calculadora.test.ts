import { Calculadora } from '../src/calculadora';

describe('Calculadora', () => {
   let calculadora: Calculadora;

   beforeEach(() => {
      calculadora = new Calculadora();
   });
   //separar todas a estrutura em um só describe, como demonstrado em aula, ex: soma. 
   describe('soma', () => {
      test('dois positivos', () => {
         expect(calculadora.soma(2, 3)).toBe(5);
      });

      test('positivo e negativo', () => {
         expect(calculadora.soma(2, -3)).toBe(-1);
      });

      test('dois negativos', () => {
         expect(calculadora.soma(-2, -3)).toBe(-5);
      });

      test('zeros', () => {
         expect(calculadora.soma(0, 0)).toBe(0);
      });
   });

   describe('subtrair', () => {
      test('positivo menos positivo', () => {
         expect(calculadora.subtrair(2, 3)).toBe(-1);
      });

      test('positivo menos negativo', () => {
         expect(calculadora.subtrair(2, -3)).toBe(5);
      });

      test('negativo menos positivo', () => {
         expect(calculadora.subtrair(-2, 3)).toBe(-5);
      });

      test('número menos ele mesmo resulta em zero', () => {
         expect(calculadora.subtrair(7, 7)).toBe(0);
      });
   });

   describe('multiplicar', () => {
      test('dois positivos', () => {
         expect(calculadora.multiplicar(2, 3)).toBe(6);
      });

      test('por zero', () => {
         expect(calculadora.multiplicar(5, 0)).toBe(0);
      });

      test('dois negativos resulta em positivo', () => {
         expect(calculadora.multiplicar(-2, -3)).toBe(6);
      });

      test('positivo por negativo', () => {
         expect(calculadora.multiplicar(4, -3)).toBe(-12);
      });
   });

   describe('dividir', () => {
      test('divisão exata', () => {
         expect(calculadora.dividir(9, 3)).toBe(3);
      });

      test('resultado decimal', () => {
         expect(calculadora.dividir(1, 4)).toBeCloseTo(0.25);
      });

      test('número negativo', () => {
         expect(calculadora.dividir(-9, 3)).toBe(-3);
      });

      test('lança erro ao dividir por zero', () => {
         expect(() => calculadora.dividir(5, 0)).toThrow('Divisão por zero não é permitida');
      });
   });

   describe('raizQuadrada', () => {
      test('número perfeito', () => {
         expect(calculadora.raizQuadrada(9)).toBe(3);
      });

      test('zero', () => {
         expect(calculadora.raizQuadrada(0)).toBe(0);
      });

      test('número não perfeito', () => {
         expect(calculadora.raizQuadrada(2)).toBeCloseTo(1.414, 3);
      });

      test('lança erro para número negativo', () => {
         expect(() => calculadora.raizQuadrada(-1)).toThrow('Não é possível calcular a raiz quadrada de um número negativo');
      });
   });

   describe('media', () => {
      test('lista simples', () => {
         expect(calculadora.media([2, 4, 6])).toBe(4);
      });

      test('lista com um único elemento', () => {
         expect(calculadora.media([7])).toBe(7);
      });

      test('lista com números negativos', () => {
         expect(calculadora.media([-2, -4, -6])).toBe(-4);
      });

      test('lista com decimais', () => {
         expect(calculadora.media([1.5, 2.5, 3.0])).toBeCloseTo(2.333, 3);
      });

      test('lista vazia lança erro', () => {
         expect(() => calculadora.media([])).toThrow('Lista vazia');
      });
   });
});
