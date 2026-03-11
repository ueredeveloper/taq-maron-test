# Teste de Fonte para Taquigrafia Maron

Este projeto é um experimento para criar uma fonte programaticamente usando Node.js e `opentype.js`, com foco na criação de ligaturas complexas para simular a escrita cursiva da taquigrafia Maron.

## Funcionalidades

- **Geração Dinâmica de Fonte**: A fonte no formato `.ttf` é gerada sob demanda pelo backend.
- **Ligaturas Complexas**: Implementa regras para que o final de uma letra se conecte ao início da próxima, simulando a escrita à mão.
  - `d` + vogal (`da`, `de`, etc.) resulta no glifo `d`.
  - `t` + vogal (`ta`, `te`, etc.) resulta no glifo `t`.
  - `d` + `t` (`dt`, `data`, etc.) se unem em uma ligatura `d_t`.
  - `t` + `d` (`td`, `tada`, etc.) se unem em uma ligatura `t_d`.
- **Frontend de Teste**: Inclui uma interface web para visualizar a fonte e testar as ligaturas em tempo real.

## Como Executar

### Pré-requisitos

- Node.js (versão 18.x ou superior)

### Instalação e Inicialização

1.  Clone o repositório e navegue até a pasta raiz.
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor:
    ```bash
    npm start
    ```
4.  Abra seu navegador e acesse `http://localhost:3000`.

O servidor irá gerar a fonte na primeira requisição e a servirá para a página de teste.