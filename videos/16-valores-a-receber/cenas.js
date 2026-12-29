module.exports = ({ lista, titulo, cartao }) => [
  [titulo("Dinheiro", "esquecido") + "<p class=\"grande\">Pode haver algum no seu nome</p>", ["Você pode ter dinheiro esquecido", "em um banco."]],
  [titulo("O que", "é") + lista(["Contas encerradas", "Tarifas cobradas a mais", "Cotas de consórcio"]), ["Pode ser saldo de conta encerrada,", "tarifa cobrada a mais", "ou valor de consórcio."]],
  [titulo("Site", "oficial") + "<p class=\"grande\">valoresareceber.bcb.gov.br</p>", ["A consulta é no sistema do Banco Central,", "o Valores a Receber.", "O endereço está na tela."]],
  [titulo("Como", "consultar") + lista(["Informe CPF e data de nascimento", "Entre com a conta gov.br", "Veja os detalhes"]), ["Para consultar,", "informe o CPF e a data de nascimento.", "Para ver os detalhes e pedir,", "entre com a sua conta gov ponto B R."]],
  [titulo("É", "de graça") + "<p class=\"grande\">Ninguém cobra taxa para liberar</p>", ["A consulta e o pedido são gratuitos.", "Ninguém precisa pagar taxa", "para liberar esse dinheiro."]],
  [titulo("Alerta", "de golpe") + lista(["Link por mensagem", "Cobrança de taxa", "Pedido de senha"]), ["O Banco Central não manda link,", "não cobra taxa", "e não pede a sua senha.", "Digite o endereço você mesmo."]],
  [titulo("Pode não", "ter nada") + "<p class=\"grande\">E o valor pode ser pequeno</p>", ["Pode ser que não apareça nada,", "ou que o valor seja pequeno.", "Mesmo assim, vale conferir."]],
  [titulo('Em', 'resumo') + lista(["Digite o endereço", "Não pague taxa", "Não passe senha"]), ["Resumindo, para consultar com segurança,", "digite o endereço no navegador,", "não pague nenhuma taxa", "e não passe sua senha para ninguém.", "Se alguém oferecer ajuda em troca de dinheiro,", "recuse e faça você mesmo."]],
  [titulo("Salve e", "compartilhe") + "<p class=\"grande\">Mande para a família</p>", ["Salve este vídeo", "e mande para a sua família.", "Vale a consulta."]],
];
