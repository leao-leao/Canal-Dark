module.exports = ({ lista, titulo, cartao }) => [
  [cartao('SIMULAÇÃO', 'Mensagem', '<div class="alvo">"Me confirma sua senha"</div>'), ['Uma frase entrega o golpista:', 'me confirma sua senha.']],
  [titulo('Outras', 'versões') + lista(['"Digite a senha para cancelar"', '"Passe o código do SMS"', '"Fale os números do cartão"']), ['Pode vir com outras palavras.', 'Digite a senha para cancelar a compra.', 'Me passe o código que chegou por SMS.', 'Fale os números do cartão para validar.']],
  [titulo('Parece', 'profissional') + lista(['Música de espera', 'Número de protocolo', 'Voz calma e educada']), ['A conversa parece profissional.', 'Às vezes tem música de espera', 'e número de protocolo.', 'Nada disso prova que é o banco.']],
  [titulo('Só', 'seus') + lista(['Senha', 'Código de SMS', 'Token']), ['Senha, código de SMS e token são só seus.', 'Quem tem esses dados', 'pode entrar na sua conta.']],
  [titulo('Pediram?', 'Encerre') + '<p class="grande">Procure o banco pelo app ou pelo número oficial</p>', ['Se alguém pedir, encerre a conversa.', 'Não precisa explicar,', 'nem ser educado por obrigação.', 'Depois procure o banco pelo aplicativo', 'ou pelo número oficial.']],
  [titulo('Já', 'entregou?') + lista(['Troque a senha agora', 'Peça o bloqueio', 'Confira o extrato']), ['Já entregou algum desses dados?', 'Troque a senha agora,', 'peça o bloqueio do cartão ou do acesso', 'e confira o extrato.']],
  [titulo('Vale para', 'mensagens') + lista(['SMS', 'WhatsApp', 'E-mail', 'Links']), ['Isso vale também para SMS,', 'WhatsApp e e-mail.', 'Não digite senha em link recebido.', 'Abra você mesmo o aplicativo oficial.']],
  [titulo('E', 'você?') + '<p class="grande">Já recebeu uma ligação assim? Comente</p>', ['Você já recebeu uma ligação assim?', 'Conte nos comentários,', 'e salve este vídeo para lembrar.']],
];
