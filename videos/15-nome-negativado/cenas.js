module.exports = ({ lista, titulo, cartao }) => [
  [titulo("Nome", "negativado") + "<p class=\"grande\">O registro não fica para sempre</p>", ["Sua dívida não fica", "no cadastro de negativados para sempre."]],
  [titulo("O", "prazo") + "<p class=\"grande\">Até 5 anos, contados do vencimento</p>", ["O Código de Defesa do Consumidor", "limita o registro a cinco anos,", "contados a partir do vencimento da dívida."]],
  [titulo("Atenção", "aqui") + "<p class=\"grande\">Sair do cadastro não é quitar</p>", ["Mas atenção:", "sair do cadastro", "não significa que a dívida foi paga."]],
  [titulo("Não", "recomeça") + lista(["Vender a dívida não zera o prazo", "Registrar de novo não zera o prazo"]), ["Passar a dívida para outra empresa", "não deveria reiniciar essa contagem", "dos cinco anos."]],
  [titulo("Você pode", "conferir") + lista(["Serasa", "SPC", "Registrato do Banco Central"]), ["Confira seu nome nos canais oficiais", "do Serasa e do SPC.", "No Registrato, do Banco Central,", "você vê dívidas com instituições financeiras."]],
  [titulo("Cuidado", "com golpe") + lista(["\"Limpo seu nome em 24 horas\"", "Boleto de acordo por mensagem"]), ["Desconfie de quem promete", "limpar seu nome em um dia", "cobrando adiantado.", "Negocie direto com o credor."]],
  [titulo("Ficou com", "dúvida?") + "<p class=\"grande\">Procure o Procon ou a Defensoria</p>", ["Se o registro passou do prazo", "ou a cobrança parece errada,", "procure o Procon ou a Defensoria Pública."]],
  [titulo('Em', 'resumo') + lista(["Confira o vencimento", "Guarde comprovantes", "Negocie em canal oficial"]), ["Resumindo, faça três coisas.", "Confira a data de vencimento da dívida,", "guarde todos os comprovantes", "e negocie somente em canais oficiais.", "Depois de pagar um acordo,", "acompanhe se o registro foi retirado."]],
  [titulo("Salve e", "compartilhe") + "<p class=\"grande\">Informação evita prejuízo</p>", ["Salve este vídeo", "e mande para quem precisa dessa informação."]],
];
