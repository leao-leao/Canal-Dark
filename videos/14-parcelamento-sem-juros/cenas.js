module.exports = ({ lista, titulo, cartao }) => [
  [titulo("\"Sem", "juros\"") + "<p class=\"grande\">Pergunte o preço à vista</p>", ["Parcelado sem juros?", "Pergunte o preço à vista."]],
  [titulo("A", "conta") + lista(["Parcelado: 10x de R$ 100", "À vista: R$ 900", "Diferença: R$ 100"]), ["Um exemplo:", "dez parcelas de cem reais", "ou novecentos à vista.", "Nesse caso,", "parcelar custa cem reais a mais."]],
  [titulo("Juro", "escondido") + "<p class=\"grande\">O desconto perdido é um custo</p>", ["O desconto que você deixa de ganhar", "também é um custo,", "mesmo com a placa dizendo sem juros."]],
  [titulo("Parcelas", "somam") + lista(["Celular", "Roupa", "Mercado"]), ["Outro risco é somar parcelas pequenas.", "Celular, roupa e mercado,", "quando juntos,", "apertam o orçamento por meses."]],
  [titulo("Antes de", "parcelar") + lista(["Tem desconto à vista?", "Cabe no orçamento?", "Precisa agora?"]), ["Antes de parcelar,", "faça três perguntas.", "Tem desconto à vista?", "A parcela cabe no orçamento?", "Eu preciso disso agora?"]],
  [titulo("Quando pode", "valer") + "<p class=\"grande\">Mesmo preço e dinheiro reservado</p>", ["Parcelar pode fazer sentido", "quando o preço é o mesmo", "e você já se organizou para pagar."]],
  [titulo("Anote", "tudo") + "<p class=\"grande\">Some as parcelas dos próximos meses</p>", ["Anote todas as parcelas", "e veja quanto da sua renda", "já está comprometido nos próximos meses."]],
  [titulo('Em', 'resumo') + lista(["Peça desconto à vista", "Some as parcelas", "Decida sem pressa"]), ["Resumindo, faça três coisas.", "Peça sempre o desconto à vista,", "some as parcelas que já existem", "e decida sem pressa.", "Se a oferta só vale agora,", "pense duas vezes antes de aceitar."]],
  [titulo("Salve e", "compartilhe") + "<p class=\"grande\">Antes da próxima compra</p>", ["Salve este vídeo", "para lembrar na próxima compra."]],
];
