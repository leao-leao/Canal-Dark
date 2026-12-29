module.exports = ({ lista, titulo, cartao }) => [
  [cartao('CARTÃO FICTÍCIO', 'Banco Exemplo', '<p><b>•••• •••• •••• 0000</b></p><div class="alvo">Não entregue</div>'), ['Nunca entregue seu cartão,', 'nem cortado.']],
  [titulo('Como', 'começa') + lista(['Ligação: "cartão clonado"', 'Pedem a senha no telefone', 'Mandam cortar ao meio']), ['Começa com uma ligação', 'dizendo que seu cartão foi clonado.', 'A falsa atendente pede que você digite a senha', 'no telefone e corte o cartão ao meio.']],
  [titulo('Depois vem', 'o motoboy'), ['Depois ela avisa que um motoboy', 'vai buscar o cartão para análise.', 'Parece cuidado, mas é o golpe.']],
  [titulo('O chip', 'continua vivo') + '<p class="grande">Cartão cortado com chip inteiro ainda pode ser usado</p>', ['Se o chip ficar inteiro,', 'o cartão cortado ainda pode ser usado.', 'E a senha eles já pegaram.']],
  [titulo('Banco não', 'busca cartão') + lista(['Desligue', 'Ligue você no número oficial']), ['Banco não manda ninguém', 'buscar seu cartão na sua casa.', 'Desligue e ligue você para o número oficial.']],
  [titulo('Já', 'entregou?') + lista(['Peça o bloqueio', 'Conteste as compras', 'Registre um boletim de ocorrência']), ['Se você já entregou,', 'peça o bloqueio imediatamente,', 'conteste as compras com o banco', 'e registre um boletim de ocorrência.']],
  [titulo('Sinais de', 'alerta') + lista(['Pressa e susto', 'Pedido de senha', 'Alguém vai buscar o cartão']), ['Guarde os três sinais:', 'pressa e susto,', 'pedido de senha,', 'e alguém querendo buscar o seu cartão.', 'Apareceu um deles? Pare a conversa.']],
  [titulo('Avise a', 'família') + '<p class="grande">Explique o golpe antes que o telefone toque</p>', ['E explique esse golpe em casa,', 'principalmente para quem atende o telefone', 'com mais confiança.', 'Saber antes é o que protege.']],
  [titulo('Envie para', 'quem precisa') + '<p class="grande">Alguém que mora sozinho ou confia em quem liga</p>', ['Envie este vídeo para alguém que mora sozinho', 'ou que confia muito em quem liga.']],
];
