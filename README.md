# Calculadora TDD

Atividade prática para a aula de Teste de Software, desenvolvida com a metodologia TDD (Test-Driven Development).

## Sobre o projeto

Implementação de uma calculadora em TypeScript com os seguintes métodos:

- `soma(a, b)` — soma dois números
- `subtrair(a, b)` — subtrai dois números
- `multiplicar(a, b)` — multiplica dois números
- `dividir(a, b)` — divide dois números (lança erro ao dividir por zero)
- `raizQuadrada(a)` — calcula a raiz quadrada (lança erro para números negativos)
- `media(conjunto)` — calcula a média de uma lista (lança erro para lista vazia)

## Tecnologias

- [TypeScript](https://www.typescriptlang.org/)
- [Jest](https://jestjs.io/)
- [ts-jest](https://kulshekhar.github.io/ts-jest/)

## Como rodar os testes

Instale as dependências:

```bash
npm install
```

Execute os testes:

```bash
npm test
```

Para ver a cobertura de testes:

```bash
npm run test:coverage
```
