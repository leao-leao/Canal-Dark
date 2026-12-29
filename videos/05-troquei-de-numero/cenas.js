module.exports = ({ lista, titulo, cartao }) => [
  [cartao('SIMULAÇÃO', 'Número desconhecido', '<div class="alvo">"Oi mãe, salva meu número novo"</div>'), ['Oi mãe, salva meu número novo.', 'Cuidado com essa mensagem.']],
  [titulo('A foto', 'engana') + '<p class="grande">Foto e nome podem ser copiados de redes sociais</p>', ['Ela pode vir com a foto do seu filho', 'e com o nome dele.', 'Isso não prova nada,', 'porque foto e nome são fáceis de copiar.']],
  [titulo('Depois vem', 'o pedido') + lista(['"Meu celular quebrou"', '"Preciso pagar uma conta hoje"', '"Depois eu te devolvo"']), ['Depois de uma conversa normal,', 'vem o pedido.', 'O celular quebrou,', 'tem uma conta que vence hoje,', 'e ele promete devolver depois.']],
  [titulo('Repare no', 'destino') + '<p class="grande">A chave Pix costuma estar no nome de outra pessoa</p>', ['Repare no nome que aparece no Pix.', 'Muitas vezes', 'é de uma pessoa que você não conhece.']],
  [titulo('Antes de', 'transferir') + lista(['Ligue no número antigo', 'Peça uma chamada de vídeo', 'Pergunte a outro familiar']), ['Antes de transferir,', 'ligue no número antigo.', 'Peça uma chamada de vídeo', 'ou fale com outra pessoa da família.']],
  [titulo('Palavra', 'secreta') + '<p class="grande">Combinem em casa uma palavra que só vocês sabem</p>', ['Uma ideia simples:', 'combinem em casa uma palavra secreta.', 'Se o pedido for urgente,', 'quem pede precisa dizer a palavra.']],
  [titulo('Já', 'transferiu?') + lista(['Avise o banco na hora', 'Guarde as mensagens', 'Registre um boletim de ocorrência']), ['Se você já transferiu,', 'avise o banco na hora,', 'guarde as mensagens', 'e registre um boletim de ocorrência.']],
  [titulo('Sinais de', 'alerta') + lista(['Número novo', 'Pressa', 'Pedido de dinheiro', 'Desculpa para não atender']), ['Guarde os sinais:', 'número novo,', 'pressa,', 'pedido de dinheiro', 'e uma desculpa para não atender a ligação.', 'Juntou isso? Não transfira.']],
  [titulo('Envie para', 'seus pais') + '<p class="grande">Salve este vídeo</p>', ['Salve este vídeo', 'e envie para seus pais hoje.']],
];
