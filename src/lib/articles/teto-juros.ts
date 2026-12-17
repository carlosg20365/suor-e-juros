import type { Article } from "../types";

export const tetoJuros: Article = {
  slug: "teto-100-por-cento-juros-cartao-de-credito-lei",
  title: "Dívida do cartão não pode passar do dobro: o teto de 100% dos juros",
  description:
    "Desde 2024, juros e encargos do rotativo e do parcelamento da fatura não podem passar de 100% do valor original da dívida. Veja a conta e o que o teto não apaga.",
  category: "dividas-juros",
  videoId: "wQTRcN71bLM",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  sources: [
    {
      label: "Lei nº 14.690, de 3 de outubro de 2023",
      href: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14690.htm",
    },
    {
      label: "Banco Central do Brasil — Resolução CMN nº 5.112/2023",
      href: "https://www.bcb.gov.br/",
    },
    {
      label: "Regra das 3 faturas em 2027",
      href: "/artigos/pagamento-minimo-cartao-regra-3-faturas-2027/",
    },
  ],
  blocks: [
    {
      type: "p",
      text: "A dívida do cartão que entra no rotativo, ou no parcelamento da fatura, não pode mais que dobrar por causa de juros e encargos. Se o valor original financiado é R$ 1.000, juros, multa, mora, tarifa e comissão dessa operação param quando chegam a R$ 1.000. A conta pode ir a R$ 2.000. Não pode seguir daí para R$ 4.000 e R$ 8.000, como acontecia quando o rotativo corria solto por um ano. O teto vem da Lei nº 14.690, de 3 de outubro de 2023, e foi detalhado pela Resolução CMN nº 5.112, de 21 de dezembro de 2023.",
    },
    {
      type: "takeaways",
      items: [
        "O teto é de 100% do valor original da dívida financiada, não um desconto na compra.",
        "Vale para o rotativo e para o parcelamento da fatura, por operação, desde as contratações de 3 de janeiro de 2024.",
        "Entram juros remuneratórios, multa, juros de mora, tarifas e comissões daquela operação.",
        "A taxa do mês pode continuar alta. O que tem limite é o quanto ela acumula.",
        "Cheque especial, empréstimo pessoal e consignado não usam este teto do cartão.",
        "O teto não impede a redução de limite de quem repetir o rotativo em 2027.",
      ],
    },
    {
      type: "h2",
      id: "de-onde-veio",
      text: "De onde veio o teto",
    },
    {
      type: "p",
      text: "A Lei nº 14.690/2023, a lei do Desenrola, deu um prazo para o mercado apresentar uma autorregulação do rotativo e do parcelamento da fatura. O prazo, na prática, esbarrou no feriado de 1º de janeiro de 2024. Sem acordo que substituísse a regra legal, o Banco Central informou que o teto passava a valer em 3 de janeiro de 2024: o total de juros e encargos não pode exceder o valor original da dívida.",
    },
    {
      type: "p",
      text: "A Resolução CMN nº 5.112/2023 escreveu o modo de calcular. Ela alterou a Resolução nº 4.549/2017, aquela que já limitava o tempo do rotativo e empurrava o saldo, depois de um ciclo, para um parcelamento. O teto não revogou essa lógica dos 30 dias. Ele colocou um tampão em cima do preço das duas linhas: rotativo e parcelamento.",
    },
    {
      type: "h2",
      id: "a-conta",
      text: "A conta na ponta do lápis",
    },
    {
      type: "p",
      text: "O “valor original da dívida” não é o salário, nem o limite do cartão, nem a soma de tudo o que você já comprou na vida. É o saldo da operação de rotativo ou de parcelamento feita para financiar o que ficou da fatura. Cada nova operação tem o seu original. A resolução manda apurar esse valor toda vez que uma operação nova é concedida.",
    },
    {
      type: "table",
      caption:
        "Exemplo do teto por operação. Os números ilustram a regra de 100%; a sua fatura mostra o saldo real.",
      headers: ["Valor original financiado", "Teto de juros e encargos", "A dívida dessa operação não passa de"],
      rows: [
        ["R$ 100", "R$ 100", "R$ 200"],
        ["R$ 1.000", "R$ 1.000", "R$ 2.000"],
        ["R$ 3.000", "R$ 3.000", "R$ 6.000"],
      ],
    },
    {
      type: "p",
      text: "Quando o rotativo migra para o parcelamento da fatura, o valor original continua sendo o montante inicial daquele rotativo, e a contagem de juros e encargos começa na data em que o rotativo começou. Não se abre um segundo teto, do zero, só porque o banco trocou o nome da linha.",
    },
    {
      type: "p",
      text: "Na renegociação, o total de juros e encargos da nova avença não pode passar do valor original da operação inicial, já descontando juros e encargos que você tenha pago. Pagar no caminho reduz o espaço que ainda pode ser cobrado. Peça esse desconto por escrito se a proposta de acordo ignorar o que já saiu da sua conta.",
    },
    {
      type: "h2",
      id: "o-que-entra",
      text: "O que entra nos 100%",
    },
    {
      type: "ul",
      items: [
        "Juros remuneratórios, os juros do crédito em si.",
        "Multa e juros de mora pelo atraso.",
        "Tarifas e comissões ligadas àquela operação de financiamento.",
      ],
    },
    {
      type: "p",
      text: "A resolução manda detalhar, na fatura e no demonstrativo, o valor original da dívida e o total cobrado de juros e encargos de cada operação. Se a sua fatura não separa isso, peça à ouvidoria do emissor. Não aceite um “saldo único” sem memória de cálculo quando o teto está em jogo.",
    },
    {
      type: "h2",
      id: "o-que-nao-faz",
      text: "O que o teto não faz",
    },
    {
      type: "p",
      text: "Ele não transforma o cartão num crédito barato. A taxa anunciada no mês pode continuar entre as mais altas do mercado. O freio é no acumulado da operação, não na tabela de juros da vitrine.",
    },
    {
      type: "p",
      text: "Ele não alcança o cheque especial, o empréstimo pessoal nem o consignado do INSS. Cada um tem o seu regime. Trocar a dívida do cartão por outra linha só vale a pena se o custo efetivo total, o CET, e a soma de todas as parcelas ficarem menores de verdade. O passo a passo dessa comparação está no guia de [cheque especial e rotativo](/artigos/cheque-especial-e-rotativo-como-sair/).",
    },
    {
      type: "p",
      text: "Ele também não mexe sozinho no limite. Quem repetir o rotativo em três meses distintos dentro de seis meses, a partir de 2027, pode ter o limite reduzido pela [regra das 3 faturas](/artigos/pagamento-minimo-cartao-regra-3-faturas-2027/). São duas réguas. Uma trava o preço da dívida. A outra trava o crédito novo.",
    },
    {
      type: "callout",
      title: "Compra parcelada na loja não é parcelamento da fatura",
      text: "Parcelar a geladeira em 10 vezes sem juros, na maquininha, é o preço da compra dividido. Você deve esse preço na fatura. O teto de 100% aparece quando a fatura não é paga e o banco financia o saldo no rotativo ou no parcelamento com juros. São operações diferentes, às vezes na mesma folha de papel.",
    },
    {
      type: "h2",
      id: "divida-antiga",
      text: "Dívida de antes de 2024 e dívida de agora",
    },
    {
      type: "p",
      text: "A Resolução CMN nº 5.112 diz que os artigos do teto se aplicam às operações realizadas depois do prazo de 90 dias previsto na lei, independentemente da data em que você assinou o contrato do cartão. Operação antiga, contratada antes do teto, seguia a sistemática anterior. Uma renegociação ou um financiamento novo, feito já na vigência, entra na regra nova.",
    },
    {
      type: "p",
      text: "Por isso a data que importa é a da operação que está cobrando juros hoje, não o ano em que o plástico chegou pelo correio. Se o banco estiver lançando encargos acima do dobro numa operação posterior a 3 de janeiro de 2024, guarde a fatura e questione com o número da lei e da resolução.",
    },
    {
      type: "h2",
      id: "como-ler-a-fatura",
      text: "Como ler a próxima fatura",
    },
    {
      type: "ol",
      items: [
        "Ache o pagamento total e o pagamento mínimo. Os dois números não são a mesma coisa.",
        "Se for pagar menos que o total, circule o saldo que vai para o rotativo. Esse é o valor original da operação nova.",
        "Procure a linha de juros, multa, mora e tarifa. Some. Compare com o original. Se passar do original, o teto foi furado.",
        "Se aceitar parcelamento, peça o CET, o número de parcelas e a soma final antes de confirmar. A soma dos encargos não pode passar do original, com o desconto do que já foi pago.",
        "Guarde PDF ou print. Discussão de teto sem fatura vira palavra contra palavra.",
      ],
    },
    {
      type: "faq",
      items: [
        {
          question: "Uma dívida de R$ 1.000 pode chegar a quanto?",
          answer:
            "No rotativo ou no parcelamento da fatura alcançados pelo teto, juros e encargos não passam de R$ 1.000. O total da operação não passa de R$ 2.000. Isso não inclui uma compra nova, que é outra dívida, nem outra linha de crédito fora do cartão.",
        },
        {
          question: "O teto vale para o cheque especial?",
          answer:
            "Não. O teto da Lei nº 14.690/2023 e da Resolução CMN nº 5.112 vale para o crédito rotativo e para o parcelamento da fatura do cartão e de outros instrumentos de pagamento pós-pagos. Cheque especial tem taxa própria, sem esse tampão de 100%, e costuma estar entre as mais caras do Banco Central.",
        },
        {
          question: "Dívida antiga, de antes de janeiro de 2024, foi cortada pela metade?",
          answer:
            "Não automaticamente. O teto incide sobre as operações feitas depois do prazo legal, na prática a partir de 3 de janeiro de 2024. Saldo antigo segue a regra da época, salvo quando vira uma operação nova ou uma renegociação já na vigência do teto. Peça ao banco a data da operação que está gerando o juro.",
        },
        {
          question: "O teto impede o banco de baixar o meu limite?",
          answer:
            "Não. O teto limita encargos da dívida financiada. A Resolução BCB nº 610, de 2026, trata de outra coisa: a partir de julho de 2027, quem financiar três ou mais faturas no rotativo, em meses distintos, dentro de seis meses, pode ter o limite reduzido aos poucos. As duas regras convivem.",
        },
      ],
    },
  ],
};
