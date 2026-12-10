import { useState } from "react";

const produtosDisponiveis = [
  { id: 1, nome: "Fone Bluetooth", preco: 89.9, emoji: "🎧" },
  { id: 2, nome: "Teclado Mecânico", preco: 159.9, emoji: "⌨️" },
  { id: 3, nome: "Mouse sem fio", preco: 69.9, emoji: "🖱️" },
  { id: 4, nome: "Suporte para notebook", preco: 49.9, emoji: "💻" }
];

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function App() {
  // PARTE 1 — Contador com useState
  const [contador, setContador] = useState(0);

  // PARTE 2 — Carrinho com estado gerenciado
  const [carrinho, setCarrinho] = useState([]);
  const [ultimoAdicionado, setUltimoAdicionado] = useState("");

  const adicionarAoCarrinho = (produto) => {
    setCarrinho((carrinhoAtual) => [...carrinhoAtual, produto]);
    setUltimoAdicionado(produto.nome);
    window.setTimeout(() => setUltimoAdicionado(""), 1800);
  };

  const removerDoCarrinho = (indiceRemover) => {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.filter((_, indice) => indice !== indiceRemover)
    );
  };

  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0);

  // PARTE 3 — Checkout com validação simples
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [erroNome, setErroNome] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const finalizarCompra = (evento) => {
    evento.preventDefault();
    setMensagemSucesso("");

    if (!nome.trim()) {
      setErroNome("Por favor, informe seu nome para continuar.");
      return;
    }

    setErroNome("");
    setMensagemSucesso(`Pedido confirmado! Obrigado, ${nome.trim()}.`);
    setCarrinho([]);
    setNome("");
    setEmail("");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 p-6 shadow-xl sm:p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Desenvolvimento de Interfaces Dinâmicas e Reativas
          </p>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Loja React <span className="text-indigo-400">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Atividade 3 — praticando useState, atualização imutável de listas e
            validação de formulário.
          </p>
        </header>

        <section className="mb-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Parte 1 — Contador</h2>
              <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">useState</span>
            </div>
            <p className="text-sm text-slate-400">
              Cada clique atualiza o estado e faz o componente ser renderizado novamente.
            </p>
            <div className="my-6 rounded-2xl bg-slate-950 px-4 py-7 text-center">
              <p className="text-sm text-slate-400">Valor atual</p>
              <p className="my-2 text-6xl font-black tabular-nums text-white">{contador}</p>
              <div className="mt-5 flex justify-center gap-3">
                <button onClick={() => setContador((valor) => valor - 1)} className="rounded-xl bg-slate-700 px-5 py-3 font-bold transition hover:bg-slate-600" aria-label="Diminuir contador">−</button>
                <button onClick={() => setContador(0)} className="rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800">Zerar</button>
                <button onClick={() => setContador((valor) => valor + 1)} className="rounded-xl bg-indigo-600 px-5 py-3 font-bold transition hover:bg-indigo-500" aria-label="Aumentar contador">+</button>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Parte 2 — Produtos</h2>
                <p className="mt-1 text-sm text-slate-400">Adicione produtos ao carrinho.</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">{carrinho.length} {carrinho.length === 1 ? "item" : "itens"}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {produtosDisponiveis.map((produto) => (
                <div key={produto.id} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <span className="text-3xl" aria-hidden="true">{produto.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold">{produto.nome}</h3>
                    <p className="text-sm text-indigo-300">{moeda(produto.preco)}</p>
                  </div>
                  <button onClick={() => adicionarAoCarrinho(produto)} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold transition hover:bg-indigo-500">Adicionar</button>
                </div>
              ))}
            </div>
            {ultimoAdicionado && (
              <p role="status" className="mt-3 rounded-lg border border-emerald-700/50 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                ✓ {ultimoAdicionado} adicionado ao carrinho!
              </p>
            )}
            <div className="mt-5 border-t border-slate-800 pt-4">
              <h3 className="mb-3 font-bold">Seu carrinho</h3>
              {carrinho.length === 0 ? (
                <p className="rounded-xl bg-slate-950 p-4 text-sm text-slate-500">Seu carrinho está vazio. Adicione um produto acima.</p>
              ) : (
                <ul className="space-y-2">
                  {carrinho.map((produto, indice) => (
                    <li key={`${produto.id}-${indice}`} className="flex items-center justify-between gap-3 rounded-lg bg-slate-950 px-3 py-2 text-sm">
                      <span>{produto.nome}</span>
                      <span className="flex items-center gap-3 whitespace-nowrap">
                        <strong>{moeda(produto.preco)}</strong>
                        <button onClick={() => removerDoCarrinho(indice)} className="text-rose-400 hover:text-rose-300" aria-label={`Remover ${produto.nome}`}>Remover</button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-emerald-300">{moeda(total)}</span>
              </div>
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-5">
            <span className="mb-2 inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">Parte 3 — Desafio</span>
            <h2 className="text-xl font-bold">Finalizar compra</h2>
            <p className="mt-1 text-sm text-slate-400">Preencha seu nome. O campo é obrigatório.</p>
          </div>
          <form onSubmit={finalizarCompra} noValidate className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nome" className="mb-2 block text-sm font-semibold">Nome completo</label>
              <input
                id="nome"
                value={nome}
                onChange={(evento) => {
                  setNome(evento.target.value);
                  if (evento.target.value.trim()) setErroNome("");
                }}
                className={`w-full rounded-xl border bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:ring-2 ${erroNome ? "border-rose-500 focus:ring-rose-500/30" : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/30"}`}
                placeholder="Digite seu nome"
                aria-invalid={Boolean(erroNome)}
                aria-describedby={erroNome ? "erro-nome" : undefined}
              />
              {erroNome && <p id="erro-nome" role="alert" className="mt-2 text-sm text-rose-400">{erroNome}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">E-mail (opcional)</label>
              <input id="email" type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30" placeholder="voce@email.com" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p className="text-sm text-slate-400">Total do pedido: <strong className="text-emerald-300">{moeda(total)}</strong></p>
              <button type="submit" className="rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900">Confirmar pedido</button>
            </div>
          </form>
          {mensagemSucesso && <p role="status" className="mt-4 rounded-xl border border-emerald-700 bg-emerald-500/10 p-4 font-semibold text-emerald-300">{mensagemSucesso}</p>}
        </section>

        <footer className="py-8 text-center text-xs text-slate-500">
          Atividade acadêmica — React + useState + Tailwind CSS
        </footer>
      </div>
    </main>
  );
}