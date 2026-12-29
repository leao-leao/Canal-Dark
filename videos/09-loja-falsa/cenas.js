module.exports = ({ lista, titulo, cartao }) => [
  [titulo("70% de", "desconto?") + "<p class=\"grande\">E a loja pode nem existir</p>", ["Setenta por cento de desconto,", "e a loja nem existe."]],
  [titulo("A", "isca") + lista(["Preço muito baixo", "Contagem regressiva", "Últimas unidades"]), ["O anúncio aparece na sua rede social,", "com preço muito baixo,", "um relógio correndo", "e o aviso de últimas unidades."]],
  [titulo("Parece", "de verdade") + "<p class=\"grande\">Fotos e logo podem ser copiados</p>", ["O site pode ter fotos bonitas", "e até o logo de uma marca famosa.", "Tudo isso pode ser copiado."]],
  [titulo("Confira o", "endereço") + lista(["Letras trocadas", "Palavras a mais", "Final estranho"]), ["Olhe o endereço do site com calma.", "Desconfie de letras trocadas,", "palavras a mais", "ou um final estranho."]],
  [titulo("Pesquise", "a empresa") + lista(["CNPJ no site da Receita", "Reclamações de clientes", "Idade do site"]), ["Procure o CNPJ", "e consulte no site da Receita Federal.", "Depois pesquise o nome da loja", "junto com a palavra reclamação."]],
  [titulo("No", "pagamento") + "<p class=\"grande\">Só Pix para pessoa física é um alerta</p>", ["Se a loja só aceita Pix", "para uma pessoa física,", "pare.", "Confira sempre o nome de quem vai receber."]],
  [titulo("Já", "comprou?") + lista(["Avise o banco ou o cartão", "Guarde prints e comprovantes", "Registre um boletim de ocorrência"]), ["Se você já pagou,", "avise o banco ou a operadora do cartão,", "guarde os comprovantes", "e registre um boletim de ocorrência."]],
  [titulo('Em', 'resumo') + lista(["Preço fora do normal", "Endereço estranho", "Só aceita Pix para pessoa"]), ["Resumindo, são três sinais.", "Preço muito fora do normal,", "endereço estranho no navegador", "e pagamento só por Pix para uma pessoa.", "Se aparecer um deles, pesquise.", "Se aparecerem dois, não compre."]],
  [titulo("Salve antes", "de comprar") + "<p class=\"grande\">Mande para quem adora promoção</p>", ["Salve este vídeo", "e mande para quem não resiste a uma promoção."]],
];
