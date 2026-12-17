import type { Article } from "../types";

export const chequeRotativo: Article = {
  slug: "cheque-especial-e-rotativo-como-sair",
  title: "Cheque especial e rotativo do cartão: quanto custa de verdade e como sair",
  description:
    "Cheque especial e rotativo são créditos caros de jeitos diferentes. Compare os dois, entenda o teto do cartão e veja um caminho para sair sem trocar de armadilha.",
  category: "dividas-juros",
  videoId: "HYXzGyAC5T8",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  sources: [
    {
      label: "Banco Central do Brasil — taxas de juros e Registrato",
      href: "https://www.bcb.gov.br/",
    },
    {
      label: "Lei nº 14.690, de 3 de outubro de 2023",
      href: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14690.htm",
    },
    {
      label: "Meu INSS",
      href: "https://meu.inss.gov.br/",
    },
  ],
  blocks: [
    {
      type: "p",
      text: "Cheque especial e rotativo do cartão resolvem o mesmo sufoco: o mês acabou antes do dinheiro. Os dois cobram caro, mas não são o mesmo produto, não têm o mesmo teto e não saem da vida da mesma forma. Quem compara só a parcela do mês escolhe mal. A conta que importa é o custo efetivo total, o CET, e a soma de tudo o que volta para o banco.",
    },
    {
      type: "takeaways",
      items: [
        "Rotativo é o saldo da fatura que você não pagou. Dura cerca de um ciclo e depois deve ir para parcelamento.",
        "Desde 3 de janeiro de 2024, juros e encargos do rotativo e do parcelamento da fatura não passam de 100% do valor original.",
        "Cheque especial não tem esse teto. A taxa está no contrato e no ranking do Banco Central, e costuma ser das mais altas.",
        "Consignado do INSS pode ter parcela que cabe e total que quase dobra. Some todas as parcelas antes de assinar.",
        "Sair começa por parar de usar a linha, anotar o saldo e negociar uma parcela que o mês realmente comporta.",
        "Ninguém precisa pagar intermediário para “limpar o nome”. O credor é o banco.",
      ],
    },
    {
      type: "h2",
      id: "dois-produtos",
      text: "Dois produtos que parecem salário e não são",
    },
    {
      type: "p",
      text: "O rotativo nasce na fatura. Você comprou, a fatura fechou, e no vencimento pagou menos do que o total. A diferença vira crédito. A Resolução nº 4.549/2017 impede que esse saldo fique no rotativo por tempo indefinido: depois de um ciclo, o emissor tem de oferecer uma linha de parcelamento, em geral em condições melhores do que deixar o rotativo correr.",
    },
    {
      type: "p",
      text: "O cheque especial nasce na conta corrente. O banco libera um limite. Quando o saldo zera, o débito continua e o limite cobre. Não há “fatura” no mesmo desenho do cartão. Os juros incidem sobre o que foi usado, em geral dia a dia, além de IOF de operação de crédito. Tem contrato que ainda cobra tarifa para manter o limite à disposição. Leia as duas linhas: juros e tarifa.",
    },
    {
      type: "p",
      text: "Nenhum dos dois é renda. Os dois são empréstimo já contratado, que entra em silêncio. Por isso a sensação de que “só usei o que era meu”. Não era.",
    },
    {
      type: "h2",
      id: "comparar",
      text: "Comparar pelo que cada um faz, não pelo nome",
    },
    {
      type: "table",
      caption:
        "Comparação de regras gerais. A taxa do mês muda: confirme no contrato, na fatura e no ranking de juros do Banco Central. Não use número de anúncio como se fosse o seu.",
      headers: ["Critério", "Rotativo", "Parcelamento da fatura", "Cheque especial", "Consignado do INSS"],
      rows: [
        [
          "O que é",
          "Saldo da fatura não pago",
          "Esse saldo dividido em parcelas",
          "Limite que cobre a conta",
          "Empréstimo descontado do benefício",
        ],
        [
          "Até quando fica",
          "Cerca de um ciclo; depois deve ser oferecido o parcelamento",
          "O prazo que você aceitar",
          "Enquanto o uso não for coberto",
          "Os meses assinados no contrato",
        ],
        [
          "Teto de juros e encargos",
          "100% do valor original, desde 3/1/2024",
          "O mesmo teto de 100%",
          "Não tem o teto do cartão",
          "Teto próprio, definido pelo Conselho Nacional de Previdência Social",
        ],
        [
          "Efeito colateral",
          "Três meses em seis podem reduzir o limite em 2027",
          "Fora do gatilho se não passou pelo rotativo",
          "A conta fica no vermelho e novas despesas caem na mesma linha",
          "A parcela ocupa margem do benefício",
        ],
        [
          "Onde ver o preço",
          "Fatura",
          "CET do parcelamento, antes de aceitar",
          "Contrato, extrato e Banco Central",
          "Contrato e Meu INSS, antes de assinar",
        ],
      ],
    },
    {
      type: "p",
      text: "O detalhe do teto de 100% está no [guia da lei](/artigos/teto-100-por-cento-juros-cartao-de-credito-lei/). O detalhe das três faturas está no [guia do mínimo](/artigos/pagamento-minimo-cartao-regra-3-faturas-2027/). Os dois mudam o cartão. Nenhum dos dois barateia o cheque especial.",
    },
    {
      type: "h2",
      id: "custo-de-verdade",
      text: "Quanto custa de verdade",
    },
    {
      type: "p",
      text: "Desconfie de quem cita uma taxa “média do Brasil” sem dizer o mês. O Banco Central publica as taxas e elas mudam. O que dá para afirmar sem inventar a sua: rotativo e cheque especial seguem entre as modalidades mais caras do crédito à pessoa física. O teto do cartão não é uma taxa de 100% ao ano. É um limite de encargos igual ao valor original daquela operação. A taxa do mês pode ser alta e, ainda assim, esbarrar no dobro e parar.",
    },
    {
      type: "p",
      text: "No cheque especial não existe esse esbarrão. Uma dívida pequena, deixada no vermelho, recompõe juros sobre juros enquanto o salário não cobre o buraco e as contas do mês seguinte. O extrato mostra o uso. O contrato mostra a taxa mensal. O CET junta taxa, tarifa e imposto. Compare CET com CET.",
    },
    {
      type: "callout",
      title: "O exemplo do consignado que o canal faz no short",
      text: "No short do Suor e Juros, a conta é direta: R$ 5.000 tomados no consignado do INSS que voltam como R$ 9.890 no fim do contrato. A parcela cabe na margem. O total quase dobra. Não é tabela oficial para todo contrato — cada taxa e cada prazo mudam a soma. É o lembrete: peça a soma de todas as parcelas, não só a prestação que “cabe”. Confira a taxa no Meu INSS antes de autorizar o desconto.",
    },
    {
      type: "h2",
      id: "como-sair",
      text: "Um caminho para sair sem abrir outra cova",
    },
    {
      type: "ol",
      items: [
        "Liste cada dívida: credor, saldo de hoje, taxa, CET, parcela e dia do vencimento. Fotografe fatura e extrato.",
        "Pare de alimentar a linha. Passe comida, transporte e remédio para débito ou dinheiro enquanto o saldo existe. Cartão e cheque especial, nesse mês, ficam guardados.",
        "Pague mais do que o juro do período. Se o depósito só cobre o encargo, o principal não anda.",
        "No cartão, peça o parcelamento e compare com o rotativo usando o teto de 100%. Não confirme no telefone sem o CET e a soma.",
        "Negocie uma parcela que sobre depois do aluguel, da comida e do remédio. Parcela boa no papel e ruim no dia 20 devolve você ao cheque especial.",
        "Se for olhar o consignado, trate a margem como teto de risco, não como dinheiro livre. Margem estourada aperta o benefício o mês inteiro.",
        "Portabilidade de crédito existe no regramento do Conselho Monetário Nacional. Leve o saldo a outro banco só se o CET final for menor e o prazo não esticar a dívida para além do que você consegue ver.",
        "Se a proposta do banco não fecha, procure o Procon, o consumidor.gov.br ou a Defensoria Pública. Não pague empresa que prometa limpar o nome. Quem dá quitação é o credor.",
      ],
    },
    {
      type: "h2",
      id: "aposentado",
      text: "Aposentado: o desconto no benefício é silencioso",
    },
    {
      type: "p",
      text: "O consignado desconta antes de o dinheiro cair. Por isso parece mais “fácil” do que o rotativo. A facilidade é do banco, que tem a folha do INSS como garantia. Para quem vive do benefício, a pergunta certa é quanto sobra depois da parcela, por quantos meses, e o que acontece se vier remédio extra ou conta de luz fora do padrão.",
    },
    {
      type: "p",
      text: "A margem consignável é um percentual do benefício definido em lei e já foi alterada mais de uma vez. Não use percentual de memória. O Meu INSS mostra a margem disponível daquele benefício. Usar tudo o que aparece na tela é a forma mais comum de transformar um alívio de um mês numa aposentadoria curta por anos.",
    },
    {
      type: "p",
      text: "Se já existe desconto e a parcela come o essencial, dá para buscar portabilidade ou renegociação dentro do teto vigente do consignado. O teto dessa modalidade é fixado pelo Conselho Nacional de Previdência Social e muda. A taxa do contrato que você assinou é a que vale até uma renegociação. Leia as duas: a do papel antigo e a oferecida agora.",
    },
    {
      type: "faq",
      items: [
        {
          question: "Cheque especial ou rotativo: qual é o mais caro?",
          answer:
            "Os dois estão entre os créditos mais caros da praça, e a taxa do seu contrato pode inverter a ordem. O rotativo e o parcelamento da fatura têm teto de encargos de 100% do valor original desde 2024. O cheque especial não tem esse teto. Compare o CET dos dois saldos, no mesmo dia, em vez de confiar numa média antiga.",
        },
        {
          question: "O banco é obrigado a parcelar o rotativo?",
          answer:
            "Pela Resolução nº 4.549/2017, o saldo não deve permanecer no rotativo além de um ciclo. O emissor precisa oferecer financiamento do saldo em condições de parcelamento. Você não é obrigado a aceitar a primeira oferta. Peça o CET e a soma das parcelas e compare com o que ainda cabe no teto de 100%.",
        },
        {
          question: "Vale a pena quitar o cartão com consignado do INSS?",
          answer:
            "Só se a soma de tudo o que você vai devolver for menor do que o custo de ficar no cartão, e se a parcela deixar o benefício suficiente para viver. Uma parcela menor por muitos meses pode devolver quase o dobro do que foi tomado. Some as parcelas. Confira a taxa no Meu INSS. Não assine só porque a prestação cabe.",
        },
        {
          question: "Posso levar essa dívida para outro banco?",
          answer:
            "A portabilidade de crédito está prevista nas regras do Conselho Monetário Nacional. Outro banco pode quitar a operação e abrir uma nova, no nome dele, se a proposta for melhor. Compare CET, prazo e valor total. Portabilidade não é um direito de manter o mesmo limite do cartão nem de apagar restrição sem pagar.",
        },
      ],
    },
  ],
};
