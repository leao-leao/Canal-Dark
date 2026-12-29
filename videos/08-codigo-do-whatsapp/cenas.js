module.exports = ({ lista, titulo, cartao }) => [
  [cartao('SIMULAÇÃO', 'SMS recebido', '<p>Seu código: <b>000-000</b></p><div class="alvo">Não envie a ninguém</div>'), ['Esses seis números', 'entregam a sua conta do WhatsApp.']],
  [titulo('A', 'desculpa') + lista(['"É para confirmar seu cadastro"', '"Você ganhou um brinde"', '"Mandei um código por engano"']), ['Alguém liga ou manda mensagem', 'com uma desculpa.', 'Confirmar um cadastro,', 'liberar um brinde', 'ou um código enviado por engano.']],
  [titulo('O que é o', 'código') + '<p class="grande">É a chave para ativar o seu número em outro celular</p>', ['Esse código serve para ativar o seu número', 'em outro aparelho.', 'Quem recebe o código toma a sua conta.']],
  [titulo('Depois', 'do golpe') + '<p class="grande">Pedem dinheiro aos seus contatos em seu nome</p>', ['Depois o golpista se passa por você', 'e pede dinheiro aos seus contatos.']],
  [titulo('Proteja', 'agora') + lista(['Abra Configurações', 'Toque em Conta', 'Ative a confirmação em duas etapas']), ['Proteja sua conta agora.', 'Abra as configurações do WhatsApp,', 'toque em conta', 'e ative a confirmação em duas etapas.']],
  [titulo('Regra', 'de ouro') + '<p class="grande">Código recebido não se repassa a ninguém</p>', ['E guarde esta regra:', 'código recebido não se repassa a ninguém,', 'nem para quem parece conhecido.']],
  [titulo('Perdeu a', 'conta?') + lista(['Avise seus contatos', 'Registre o seu número de novo', 'Procure o suporte do WhatsApp']), ['Se perdeu a conta,', 'avise seus contatos,', 'tente registrar seu número de novo', 'e procure o suporte do WhatsApp.']],
  [titulo('Senha de', 'seis dígitos') + lista(['Escolha um número que não seja óbvio', 'Não use data de nascimento', 'Cadastre um e-mail de recuperação']), ['Na confirmação em duas etapas,', 'escolha uma senha que não seja óbvia.', 'Evite data de nascimento', 'e sequências fáceis.', 'Cadastre também um e-mail de recuperação,', 'para não perder o acesso.']],
  [titulo('Salve e', 'compartilhe') + '<p class="grande">Faça a ativação junto com seus pais</p>', ['Salve este vídeo', 'e ative essa proteção junto com seus pais.']],
];
