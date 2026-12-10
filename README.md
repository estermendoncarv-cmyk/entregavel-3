# Entregável 3 — Desenvolvimento de Interfaces Dinâmicas e Reativas

Projeto desenvolvido com **React**, **Vite** e **Tailwind CSS**, praticando gerenciamento de estado com `useState`, atualização imutável de listas e validação de formulário.

## Como executar

1. Instale o [Node.js](https://nodejs.org/) caso ainda não esteja instalado.
2. Abra a pasta do projeto no terminal.
3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
```

## O que foi desenvolvido

### Parte 1 — Manipulação e validação de dados

Foi criado um contador com `useState`, contendo botões para aumentar, diminuir e zerar o valor. Cada alteração atualiza a interface automaticamente.

### Parte 2 — Mini projeto: carrinho de compras

A aplicação apresenta produtos que podem ser adicionados e removidos do carrinho. A lista é atualizada com o spread operator (`...`) e o método `filter`, e o valor total é calculado com `reduce`. Ao adicionar um produto, uma mensagem de confirmação aparece na tela.

### Parte 3 — Tarefa de casa: checkout

Foi implementado um formulário de checkout. Se o campo de nome estiver vazio, ele recebe uma borda vermelha e uma mensagem de erro. Quando o nome é informado, o pedido pode ser confirmado e uma mensagem de sucesso é exibida.

## Parte 4 — Reflexão

### Por que não devemos mutar o estado diretamente (ex.: `carrinho.push(item)`)?

Não devemos alterar o estado diretamente porque o React precisa identificar as mudanças para atualizar a interface. Métodos como `push` modificam o mesmo array existente, sem criar uma nova referência. Isso pode impedir que o React perceba a alteração e provoque a renderização esperada. Por isso, devemos usar a função atualizadora do estado e criar um novo array, preservando o estado anterior.

### Qual é a importância do spread operator (`[...carrinho, item]`) no React?

O spread operator permite copiar os elementos do array atual para um novo array e acrescentar o novo item. Assim, a atualização é feita de forma imutável: o array anterior não é modificado e o React recebe uma nova referência, conseguindo identificar a mudança e atualizar a interface.

## Tecnologias utilizadas

- React 18
- JavaScript
- Vite
- Tailwind CSS
