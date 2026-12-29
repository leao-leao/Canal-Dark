module.exports = ({ lista, titulo, cartao }) => [
  [titulo("Pagar o", "mínimo") + "<p class=\"grande\">Pode sair muito caro</p>", ["Pagar só o mínimo da fatura", "pode sair muito caro."]],
  [titulo("O que é o", "rotativo") + "<p class=\"grande\">O que sobra da fatura vira dívida com juros</p>", ["Quando você não paga o total,", "o que sobra pode entrar no rotativo,", "que é um crédito com juros muito altos."]],
  [titulo("Há um", "limite") + lista(["Juros e encargos até 100% da dívida", "Exemplo: R$ 100 podem chegar a R$ 200"]), ["Desde 2024, juros e encargos", "são limitados a cem por cento da dívida.", "Ou seja,", "cem reais ainda podem virar duzentos."]],
  [titulo("Compare", "opções") + lista(["Pagar o total", "Parcelar a fatura", "Crédito mais barato"]), ["Se não der para pagar tudo,", "compare as opções.", "Parcelar a fatura", "ou buscar um crédito mais barato", "pode custar menos."]],
  [titulo("Olhe o", "CET") + "<p class=\"grande\">Custo Efetivo Total: tudo que você vai pagar</p>", ["Antes de aceitar,", "peça o Custo Efetivo Total.", "Ele mostra juros, taxas e impostos."]],
  [titulo("Pare a", "bola de neve") + lista(["Evite novas compras", "Anote os gastos", "Negocie cedo"]), ["Enquanto paga,", "evite novas compras no cartão,", "anote seus gastos", "e negocie o quanto antes."]],
  [titulo("Cuidado com", "golpe") + "<p class=\"grande\">Renegociação só em canal oficial</p>", ["E cuidado:", "renegocie só nos canais oficiais do seu banco.", "Boleto de acordo por mensagem pode ser falso."]],
  [titulo('Em', 'resumo') + lista(["Saiba quanto deve", "Escolha a opção mais barata", "Não faça dívida nova"]), ["Resumindo, faça três coisas.", "Descubra quanto você deve de verdade,", "escolha a opção com menor custo total", "e evite criar dívida nova enquanto paga.", "Se estiver difícil,", "procure o Procon da sua cidade para orientação."]],
  [titulo("Salve", "este vídeo") + "<p class=\"grande\">Antes da próxima fatura</p>", ["Salve este vídeo", "para lembrar antes da próxima fatura."]],
];
