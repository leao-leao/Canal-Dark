module.exports = ({ lista, titulo, cartao }) => [
  [titulo("QR Code", "trocado") + "<p class=\"grande\">Um adesivo pode cobrir o verdadeiro</p>", ["Colaram um QR Code", "em cima do verdadeiro."]],
  [titulo("Onde", "acontece") + lista(["Balcões e mesas", "Cartazes", "Contas impressas"]), ["Isso pode acontecer em balcões,", "em mesas,", "em cartazes", "e até em contas impressas."]],
  [titulo("Difícil de", "notar") + "<p class=\"grande\">Todo QR Code parece igual</p>", ["A olho nu,", "um código parece igual ao outro.", "Por isso o golpe funciona."]],
  [titulo("Antes de", "pagar") + lista(["Leia o nome do recebedor", "Confira o valor", "Só então confirme"]), ["Depois de ler o código,", "não confirme no automático.", "Leia o nome de quem vai receber", "e confira o valor."]],
  [titulo("Nome", "estranho?") + "<p class=\"grande\">Cancele e pergunte no caixa</p>", ["Se o nome não bate com o da loja,", "cancele", "e pergunte para um atendente."]],
  [titulo("Olhe o", "adesivo") + lista(["Borda sobreposta", "Papel diferente", "Colagem torta"]), ["Passe o olho no adesivo.", "Borda sobreposta,", "papel diferente", "ou colagem torta são sinais de alerta."]],
  [titulo("É", "comerciante?") + "<p class=\"grande\">Confira seu QR Code todos os dias</p>", ["Se você tem um comércio,", "confira o seu QR Code todos os dias,", "porque o prejuízo também pode ser seu."]],
  [titulo("Já", "pagou?") + lista(["Avise o seu banco", "Guarde o comprovante", "Registre um boletim de ocorrência"]), ["Se já pagou para a pessoa errada,", "avise o seu banco,", "guarde o comprovante", "e registre um boletim de ocorrência."]],
  [titulo('Em', 'resumo') + lista(["Leia o nome", "Confira o valor", "Na dúvida, cancele"]), ["Resumindo, são três passos simples.", "Ler o nome de quem recebe,", "conferir o valor da compra", "e, na dúvida, cancelar.", "Leva poucos segundos", "e pode evitar um prejuízo."]],
  [titulo("Salve e", "compartilhe") + "<p class=\"grande\">Leia o nome antes de confirmar</p>", ["Salve este vídeo", "e lembre: leia o nome antes de confirmar."]],
];
