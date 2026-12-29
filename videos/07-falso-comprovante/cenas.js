module.exports = ({ lista, titulo, cartao }) => [
  [cartao('COMPROVANTE FICTÍCIO', 'Pix enviado', '<p>Valor: <b>R$ 450,00</b></p><div class="alvo">Não é prova de pagamento</div>'), ['Ele mostrou o comprovante.', 'Mas o dinheiro não caiu.']],
  [titulo('Imagem se', 'edita') + lista(['Valor', 'Nome', 'Data e hora']), ['Uma imagem pode ser editada.', 'Valor, nome, data e hora', 'podem ser trocados em poucos minutos.']],
  [titulo('Ou é só', 'agendamento') + '<p class="grande">Um Pix agendado pode ser cancelado antes da data</p>', ['Às vezes é um agendamento,', 'que ainda não saiu da conta', 'e pode ser cancelado depois.']],
  [titulo('Quem cai', 'mais') + lista(['Vendedor autônomo', 'Loja movimentada', 'Venda pela internet']), ['Quem vende é o alvo.', 'Acontece com autônomos,', 'em lojas movimentadas', 'e em vendas pela internet.']],
  [titulo('A', 'pressão') + '<p class="grande">"Já paguei, estou com pressa"</p>', ['O golpista costuma dizer que está com pressa.', 'Ele quer que você entregue o produto', 'sem olhar a conta.']],
  [titulo('Faça', 'assim') + lista(['Abra o app do seu banco', 'Confira o extrato', 'Só então entregue']), ['Faça assim:', 'abra o aplicativo do seu banco,', 'confira o extrato', 'e só então entregue o produto.']],
  [titulo('Já', 'entregou?') + lista(['Guarde o comprovante e as conversas', 'Registre um boletim de ocorrência', 'Avise o seu banco']), ['Se já entregou,', 'guarde o comprovante e as conversas,', 'avise o seu banco', 'e registre um boletim de ocorrência.']],
  [titulo('Regra da', 'loja') + lista(['Avise a equipe', 'Cobrança sempre conferida no app', 'Sem exceção para quem tem pressa']), ['Se você tem uma loja,', 'transforme isso em regra para toda a equipe.', 'Pagamento só vale', 'depois de aparecer no extrato ou no aplicativo.', 'Sem exceção, mesmo com fila', 'e mesmo com cliente apressado.']],
  [titulo('Mande para', 'quem vende') + '<p class="grande">Salve este vídeo</p>', ['Mande este vídeo', 'para alguém que vende e recebe por Pix.']],
];
