module.exports = ({ lista, titulo, cartao }) => [
  [titulo("R$ 300", "por dia?") + "<p class=\"grande\">Só curtindo vídeos?</p>", ["Trezentos reais por dia", "só curtindo vídeos?", "Desconfie."]],
  [titulo("O", "convite") + lista(["Mensagem de desconhecido", "Vaga sem entrevista", "Ganho muito alto"]), ["O convite chega por mensagem,", "de um número desconhecido,", "sem entrevista", "e com um ganho muito alto."]],
  [titulo("A", "confiança") + "<p class=\"grande\">No começo, eles pagam um pouco</p>", ["No começo,", "você faz tarefas simples", "e pode até receber um valor pequeno.", "É para ganhar a sua confiança."]],
  [titulo("A", "virada") + lista(["Grupo com muitos ganhos", "Tarefa especial", "Depósito para liberar"]), ["Depois aparece uma tarefa especial,", "que exige um depósito", "para liberar ganhos maiores."]],
  [titulo("Nunca sai", "o dinheiro") + "<p class=\"grande\">Sempre surge uma nova taxa</p>", ["Quando você tenta sacar,", "surge uma nova taxa,", "depois outra,", "e o dinheiro não volta."]],
  [titulo("Regra", "simples") + "<p class=\"grande\">Trabalho de verdade não cobra para pagar</p>", ["Guarde a regra:", "trabalho de verdade", "não pede dinheiro para pagar você."]],
  [titulo("Já", "depositou?") + lista(["Pare de enviar", "Avise o banco", "Registre um boletim de ocorrência"]), ["Se já depositou,", "não envie mais nada.", "Avise o seu banco,", "guarde as conversas", "e registre um boletim de ocorrência."]],
  [titulo('Em', 'resumo') + lista(["Ganho fácil demais", "Desconhecido oferecendo vaga", "Pedido de depósito"]), ["Resumindo os sinais de alerta:", "ganho fácil demais,", "um desconhecido oferecendo vaga", "e, principalmente, pedido de depósito.", "Se pedirem dinheiro, encerre a conversa,", "bloqueie o número", "e denuncie no próprio aplicativo."]],
  [titulo("Proteja", "alguém") + "<p class=\"grande\">Mande para quem procura renda extra</p>", ["Mande este vídeo", "para alguém que está procurando renda extra.", "Pode evitar um prejuízo."]],
];
