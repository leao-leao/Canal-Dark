module.exports = ({ lista, titulo, cartao }) => [
  [cartao('SIMULAÇÃO', 'Pix recebido', '<p>Valor: <b>R$ 300,00</b></p><div class="alvo">"Mandei errado, devolve?"</div>'), ['Recebeu um Pix errado?', 'Cuidado na hora de devolver.']],
  [titulo('A', 'história') + '<p class="grande">"Errei a chave. Pode mandar de volta para esta outra?"</p>', ['A pessoa diz que errou a chave', 'e pede para você mandar o dinheiro de volta,', 'mas para uma chave diferente.']],
  [titulo('O', 'perigo') + lista(['Você paga a um terceiro', 'O primeiro Pix pode ser contestado', 'O prejuízo pode ficar com você']), ['Aí mora o perigo.', 'Você envia um dinheiro novo para um terceiro.', 'Se o primeiro Pix for contestado depois,', 'o prejuízo pode ficar com você.']],
  [titulo('Confira o', 'extrato') + '<p class="grande">Print de comprovante não é dinheiro na conta</p>', ['Primeiro, confira no seu extrato', 'se o dinheiro entrou mesmo.', 'Print de comprovante não basta.']],
  [titulo('Use', '"devolver"') + lista(['Abra o app do seu banco', 'Toque no Pix recebido', 'Escolha a opção de devolver']), ['Se entrou, use a opção devolver,', 'dentro do próprio Pix recebido.', 'Assim o valor volta', 'para a mesma conta que enviou.']],
  [titulo('Nunca', 'faça') + lista(['Pix novo para outra chave', 'Clicar em link enviado', 'Informar senha ou código']), ['Nunca faça um Pix novo para outra chave,', 'não clique em links', 'e não informe senha nem código.']],
  [titulo('Ficou em', 'dúvida?') + '<p class="grande">Fale com o seu banco pelo canal oficial</p>', ['Ficou em dúvida?', 'Fale com o seu banco pelo canal oficial', 'antes de fazer qualquer coisa.']],
  [titulo('Sinais de', 'alerta') + lista(['Pressa', 'Chave diferente', 'Insistência', 'História triste']), ['Desconfie se houver pressa,', 'uma chave diferente da original,', 'muita insistência', 'ou uma história triste para você agir sem pensar.', 'Quem errou de verdade', 'recebe de volta pela opção devolver.']],
  [titulo('Salve e', 'compartilhe') + '<p class="grande">Alguém da sua casa precisa saber</p>', ['Salve este vídeo', 'e mande para quem usa Pix todo dia.']],
];
