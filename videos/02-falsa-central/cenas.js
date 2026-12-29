module.exports = ({ lista, titulo, cartao }) => [
  [cartao('SIMULAÇÃO', 'Ligação recebida', '<p><b>Seu Banco?</b></p><div class="alvo">Identificação não confirmada</div>'), ['Seu banco ligou?', 'Talvez não seja ele.']],
  [titulo('A isca', 'é o susto') + '<p class="grande">"Detectamos uma compra suspeita no seu cartão"</p>', ['A pessoa fala com calma,', 'sabe seu nome', 'e diz que houve uma compra suspeita no seu cartão.', 'Você se assusta, e é isso que ela quer.']],
  [titulo('Eles', 'pedem') + lista(['Instalar um aplicativo', 'Informar um código', 'Transferir o dinheiro']), ['Para proteger sua conta,', 'ela pede que você instale um aplicativo,', 'informe um código', 'ou transfira o dinheiro para uma conta segura.']],
  [titulo('Conta segura', 'não existe'), ['Conta segura não existe.', 'Banco não pede para você transferir dinheiro', 'para se proteger.']],
  [titulo('O número', 'não prova nada') + '<p class="grande">O identificador de chamadas pode ser falsificado</p>', ['E o número na tela não prova nada,', 'porque golpistas conseguem falsificar', 'o identificador de chamadas.']],
  [titulo('Faça', 'assim') + lista(['Desligue', 'Espere ou use outro telefone', 'Ligue no número do verso do cartão']), ['Faça assim: desligue.', 'Espere alguns minutos ou use outro telefone.', 'Depois ligue você para o número', 'que está no verso do seu cartão.']],
  [titulo('Já', 'caiu?') + lista(['Avise o banco', 'Troque as senhas', 'Registre um boletim de ocorrência']), ['Se já passou dados ou fez uma transferência,', 'avise o banco imediatamente,', 'troque suas senhas', 'e registre um boletim de ocorrência.']],
  [titulo('Regra de', 'família') + '<p class="grande">Ligação com pressa? Desligar primeiro, conferir depois</p>', ['Combine uma regra em casa:', 'se a ligação tiver pressa e pedir dinheiro,', 'primeiro desliga,', 'e só depois confere com o banco.']],
  [titulo('Salve e', 'compartilhe') + '<p class="grande">Mande para seus pais</p>', ['Salve este vídeo e mande para seus pais.']],
];
