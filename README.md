# CRUD em React

Projeto desenvolvido como atividade acadêmica do curso de Ciência da Computação do IFMG, com o objetivo de praticar o desenvolvimento de interfaces utilizando React e o gerenciamento de estados.

## Sobre o projeto

O sistema permite realizar operações básicas de CRUD (Create, Read, Update e Delete) em uma lista de itens, por meio de uma interface web desenvolvida com React.

Os dados são armazenados em um array durante a execução da aplicação, utilizando o hook `useState` para controlar e atualizar as informações.

## Funcionalidades

- **Adicionar (Create):** permite inserir novos itens na lista.
- **Mostrar (Read):** exibe todos os itens cadastrados.
- **Atualizar (Update):** permite editar um item existente.
- **Remover (Delete):** permite excluir um item da lista.
- **Validação:** impede o cadastro de itens vazios.
- **Contador:** exibe a quantidade de itens cadastrados.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite

## Conceitos praticados

- Componentes React.
- Hook `useState`.
- Eventos e funções em React.
- Renderização de listas com `map()`.
- Remoção de elementos com `filter()`.
- Manipulação de arrays.
- Operador spread (`...`).
- Atualização de estados.

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no terminal.
3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal pelo navegador.

## Organização dos arquivos

```text
crud-react/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── .gitignore
```

## Observação

Os dados cadastrados são armazenados somente em memória, utilizando o estado do React. Portanto, ao atualizar ou fechar a página, a lista é reiniciada.

Link de acesso no netlify: https://crud-react1.netlify.app/

---

Desenvolvido como atividade acadêmica do curso de Ciência da Computação - IFMG.
