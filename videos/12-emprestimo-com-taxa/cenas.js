module.exports = ({ lista, titulo, cartao }) => [
  [titulo("Pagar para", "receber?") + "<p class=\"grande\">Pare antes de transferir</p>", ["Pagar para receber um empréstimo?", "Pare agora."]],
  [titulo("A", "promessa") + lista(["Sem consulta ao nome", "Aprovação na hora", "Juros muito baixos"]), ["A oferta promete dinheiro sem consulta,", "aprovação na hora", "e juros muito baixos."]],
  [titulo("A", "cobrança") + lista(["\"Taxa de cadastro\"", "\"Seguro\"", "\"Imposto para liberar\""]), ["Antes de liberar,", "pedem um pagamento.", "Chamam de taxa de cadastro,", "de seguro", "ou de imposto."]],
  [titulo("Depois", "somem") + "<p class=\"grande\">Ou inventam outra cobrança</p>", ["Você paga,", "e o empréstimo não chega.", "Então inventam outra cobrança", "ou simplesmente somem."]],
  [titulo("Depósito", "antecipado?") + "<p class=\"grande\">Instituição autorizada não exige</p>", ["Instituição autorizada", "não deve exigir depósito antecipado", "para liberar crédito."]],
  [titulo("Antes de", "aceitar") + lista(["Consulte no site do Banco Central", "Use canais oficiais", "Desconfie de conta de pessoa física"]), ["Confira no site do Banco Central", "se a empresa é autorizada.", "Golpistas usam nomes de empresas verdadeiras,", "então fale pelos canais oficiais dela."]],
  [titulo("Já", "pagou?") + lista(["Avise o banco", "Guarde as conversas", "Registre um boletim de ocorrência"]), ["Se já pagou,", "avise o seu banco,", "guarde as conversas", "e registre um boletim de ocorrência."]],
  [titulo('Em', 'resumo') + lista(["Pedido de depósito", "Pressa para pagar", "Contato só por mensagem"]), ["Resumindo os sinais de alerta:", "pedido de depósito adiantado,", "pressa para você pagar", "e atendimento só por mensagem.", "Viu um desses sinais?", "Não envie dinheiro", "nem cópia dos seus documentos."]],
  [titulo("Salve e", "compartilhe") + "<p class=\"grande\">Pode evitar um prejuízo</p>", ["Salve este vídeo", "e mande para quem está precisando de crédito."]],
];
