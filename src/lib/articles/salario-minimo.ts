import type { Article } from "../types";

export const salarioMinimo: Article = {
  slug: "salario-minimo-2027-carne-13-salario",
  title: "Salário mínimo 2027: o que muda no benefício, no 13º e no mercado",
  description:
    "A regra vigente aponta salário mínimo de R$ 1.743 em 2027. Veja a conta do INPC e do PIB, o efeito no INSS, no 13º e no MEI, e o que ainda depende de confirmação oficial.",
  category: "salario-bolso",
  videoId: "I95E33S4ba8",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  sources: [
    {
      label: "Governo federal — gov.br",
      href: "https://www.gov.br/pt-br",
    },
    {
      label: "IBGE — inflação e contas nacionais",
      href: "https://www.ibge.gov.br/",
    },
    {
      label: "INSS",
      href: "https://www.gov.br/inss/",
    },
    {
      label: "Receita Federal",
      href: "https://www.gov.br/receitafederal/",
    },
    {
      label: "Calendário INSS 2027",
      href: "/artigos/calendario-inss-2027-pagamento-janeiro-fevereiro/",
    },
  ],
  blocks: [
    {
      type: "p",
      text: "O salário mínimo de 2027 não é um chute de campanha. Ele sai de uma fórmula: o piso do ano anterior, mais a inflação medida pelo INPC em doze meses até novembro, mais um ganho real limitado ao crescimento do PIB de dois anos antes, com teto de 2,5%. Com o piso de 2026 em R$ 1.621, o INPC até novembro de 2026 em 4,89% e o PIB de 2025 em 2,5%, a conta arredonda em R$ 1.743. Em dezembro de 2026, o Ministério do Planejamento e Orçamento tratou esse número como o valor previsto pelas regras vigentes a partir de 1º de janeiro de 2027. O decreto publicado no Diário Oficial é o papel que fecha o piso. Confira em gov.br antes de refazer o orçamento da casa.",
    },
    {
      type: "takeaways",
      items: [
        "A fórmula usa o INPC até novembro e o PIB de dois anos antes, com ganho real limitado a 2,5%.",
        "R$ 1.621 corrigido por 4,89% e depois por 2,5% chega a R$ 1.742,77, arredondado para R$ 1.743.",
        "Quem recebe o piso do INSS acompanha o mínimo. Quem recebe acima acompanha só o INPC do ano cheio, sem o ganho real.",
        "O percentual de quem está acima do piso só fecha quando sair o INPC de dezembro. Não use estimativa como valor depositado.",
        "O 13º de quem recebe o ano inteiro repete o benefício. Não há 14º aprovado em lei até a data deste guia.",
        "O primeiro depósito com o valor novo é a folha de janeiro, paga entre o fim de janeiro e o começo de fevereiro — não o dinheiro que cai na primeira semana de janeiro.",
      ],
    },
    {
      type: "h2",
      id: "a-formula",
      text: "A fórmula, passo a passo",
    },
    {
      type: "table",
      caption:
        "Conta divulgada a partir da regra de valorização e do INPC de novembro de 2026. O decreto oficial é a referência final do arredondamento.",
      headers: ["Etapa", "O que entra", "Resultado"],
      rows: [
        ["Piso de 2026", "Valor em vigor", "R$ 1.621"],
        ["Inflação", "INPC de 12 meses até novembro de 2026, 4,89%", "R$ 1.700,27"],
        ["Ganho real", "PIB de 2025, 2,5%, que é também o teto legal", "R$ 1.742,77"],
        ["Arredondamento", "Para o real inteiro", "R$ 1.743"],
      ],
    },
    {
      type: "p",
      text: "O ganho real existe por causa do PIB, não por causa da inflação. A inflação só repõe o que o preço comeu. O pedaço acima dela, neste ciclo, é de 2,5%, porque a economia de 2025 cresceu nesse patamar e a lei trava o acréscimo nesse teto. O PIB de 2026 não entra nesta conta: ele ainda não estava fechado quando o piso de 2027 foi calculado. A regra usa o PIB de dois anos antes justamente por isso.",
    },
    {
      type: "p",
      text: "A diferença mensal entre R$ 1.621 e R$ 1.743 é de R$ 122. Em doze meses, R$ 1.464. Com o 13º integral de quem recebe o piso o ano todo, a diferença no ano chega a R$ 1.586. Essa conta só se realiza se o decreto confirmar o piso e se o benefício for, de fato, de um salário mínimo durante o ano.",
    },
    {
      type: "h2",
      id: "inss",
      text: "Quem recebe o piso do INSS e quem recebe acima",
    },
    {
      type: "p",
      text: "Benefício de até um salário mínimo sobe junto com o piso. Levantamento divulgado em dezembro de 2026, a partir dos dados do INSS, falava em mais de 42 milhões de benefícios previdenciários e assistenciais, e cerca de 30,6 milhões no valor de até um salário mínimo. Essa é a maior parte da folha. Para esse grupo, o benefício de janeiro passa a R$ 1.743 se o piso ficar nesse valor.",
    },
    {
      type: "p",
      text: "Quem recebe acima do mínimo não leva o ganho real do PIB. Leva o INPC acumulado de janeiro a dezembro de 2026. Até novembro havia número parcial. O de dezembro, que fecha o índice, sai em janeiro. Projeção de mercado ou de ministério não é depósito. Espere o índice do IBGE e a portaria do governo. O guia do [reajuste e do calendário](/artigos/calendario-inss-2027-pagamento-janeiro-fevereiro/) separa a folha velha da folha nova.",
    },
    {
      type: "table",
      caption:
        "Quem acompanha o mínimo de R$ 1.743 e quem não acompanha. Datas de pagamento conforme o calendário do INSS divulgado em dezembro de 2026.",
      headers: ["Quem", "O que muda", "Quando o valor novo aparece"],
      rows: [
        [
          "Benefício de até 1 salário mínimo",
          "Sobe para o novo piso",
          "Folha de janeiro, paga de 25/01 a 05/02",
        ],
        [
          "Benefício acima do mínimo",
          "Só o INPC do ano de 2026, sem os 2,5% de ganho real",
          "Folha de janeiro, paga de 01/02 a 05/02",
        ],
        [
          "Trabalhador no mínimo",
          "Salário de janeiro de 2027",
          "Contracheque de janeiro",
        ],
        [
          "Quem ganha acima do mínimo no emprego",
          "Não sobe por esta lei",
          "Só com acordo, convenção ou decisão do empregador",
        ],
        [
          "MEI",
          "A parte do INSS no DAS é 5% do mínimo",
          "DAS do mês, conferido no PGMEI",
        ],
      ],
    },
    {
      type: "h2",
      id: "decimo-terceiro",
      text: "13º, abono anual e o 14º que não é salário",
    },
    {
      type: "p",
      text: "O 13º de quem recebe benefício do INSS se chama abono anual. Para quem teve o benefício o ano inteiro, ele repete a renda mensal de dezembro. Em 2027, no piso, isso significa um abono de R$ 1.743 se o mínimo estiver nesse valor. Quem começou no meio do ano recebe proporcional: cada mês com pelo menos 15 dias de benefício vale 1/12.",
    },
    {
      type: "table",
      caption:
        "Exemplos didáticos do abono anual. O valor de dezembro do seu benefício é a base, não o número desta tabela.",
      headers: ["Tempo com benefício em 2027", "13º"],
      rows: [
        ["Os 12 meses", "Um benefício mensal inteiro"],
        ["6 meses com 15 dias ou mais em cada um", "6/12, a metade"],
        ["Um mês com menos de 15 dias", "Esse mês fica de fora da conta"],
      ],
    },
    {
      type: "p",
      text: "O INSS costuma dividir o abono em duas parcelas. A primeira, de até metade, sai sem a retenção de Imposto de Renda. Na segunda, o imposto devido é descontado e a base é o 13º inteiro, não só a segunda metade. Em 2026 a faixa de isenção do IR foi ampliada. Quem está dentro da faixa vigente não tem retenção. Quem o reajuste empurra para fora da faixa pode passar a ter. A tabela é a da Receita Federal do ano do pagamento, não a de memória.",
    },
    {
      type: "p",
      text: "Até a data deste guia, o governo não tinha confirmado antecipação do 13º de 2027. Antecipar ou não é decisão de cada ano. Não conte com o dinheiro em maio só porque em algum ano anterior ele veio cedo.",
    },
    {
      type: "callout",
      title: "14º salário não é o 13º com outro nome",
      text: "Até 17 de dezembro de 2026 não havia lei aprovada criando um 14º salário do INSS. Existe projeto na Câmara, e projeto não deposita. Não há cadastro oficial para “liberar” esse valor. Mensagem que pede dado, foto de documento ou taxa para receber 14º é golpe. O que existe, e está na lei, é o abono anual — o 13º. O short do canal passa a limpo essa diferença.",
    },
    {
      type: "h2",
      id: "mei-e-emprego",
      text: "MEI, seguro e o salário de quem trabalha",
    },
    {
      type: "p",
      text: "O DAS do MEI leva 5% do salário mínimo para a Previdência, mais R$ 1 de ICMS e/ou R$ 5 de ISS, conforme a atividade. Se o piso de 2027 for R$ 1.743, a parte do INSS fica em R$ 87,15. O boleto que vale é o do PGMEI. A tabela abaixo só traduz a regra, para você não se assustar quando o valor subir junto com o mínimo.",
    },
    {
      type: "table",
      caption:
        "DAS do MEI se o salário mínimo vigente for R$ 1.743. Confirme atividade e boleto no PGMEI.",
      headers: ["Atividade", "Conta", "Valor mensal"],
      rows: [
        ["Comércio ou indústria", "R$ 87,15 + R$ 1 de ICMS", "R$ 88,15"],
        ["Serviços", "R$ 87,15 + R$ 5 de ISS", "R$ 92,15"],
        ["Comércio e serviços", "R$ 87,15 + R$ 1 + R$ 5", "R$ 93,15"],
      ],
    },
    {
      type: "p",
      text: "Quem trabalha com carteira no piso passa a receber o novo mínimo em janeiro de 2027. Quem já ganha mais não recebe aumento automático deste decreto. Piso de benefício assistencial, como o BPC, também acompanha o mínimo, porque o benefício é de um salário mínimo. Benefícios trabalhistas que usam o mínimo como referência, caso do seguro-desemprego na faixa de entrada, mudam quando a tabela oficial mudar. A tabela nova sai no canal do Ministério do Trabalho, não num print de rede social.",
    },
    {
      type: "h2",
      id: "quando-cai",
      text: "Quando o dinheiro novo cai na conta",
    },
    {
      type: "p",
      text: "O reajuste vale em 1º de janeiro. O INSS não paga todo mundo no dia 1º. A folha de dezembro de 2026 ainda ocupa o começo de janeiro para parte dos beneficiários, e esse depósito sai com o valor velho. A folha de janeiro, já com o piso novo para quem recebe o mínimo, começa em 25 de janeiro e vai até 5 de fevereiro. Quem recebe acima do piso vê a folha de janeiro entre 1º e 5 de fevereiro.",
    },
    {
      type: "p",
      text: "O dia exato depende do final do benefício, o número antes do traço, e de quanto você recebe. A tabela está no [calendário INSS 2027](/artigos/calendario-inss-2027-pagamento-janeiro-fevereiro/). Confira também no Meu INSS, em Extrato de Pagamento. Se o decreto do mínimo sair com valor diferente de R$ 1.743, vale o decreto, e esta conta deve ser refeita em cima dele.",
    },
    {
      type: "faq",
      items: [
        {
          question: "R$ 1.743 já é o salário mínimo decretado?",
          answer:
            "É o valor a que a fórmula chega com o INPC até novembro de 2026 e o PIB de 2025, e que o Ministério do Planejamento tratou em dezembro de 2026 como a previsão da regra vigente para 1º de janeiro de 2027. O número que manda no contracheque é o do decreto publicado. Confira em gov.br.",
        },
        {
          question: "Aposentadoria acima do mínimo sobe os mesmos 7,5%?",
          answer:
            "Não. A alta de cerca de 7,5% do piso junta inflação e ganho real. Benefício acima do mínimo leva só o INPC de janeiro a dezembro de 2026, sem o pedaço do PIB. O percentual definitivo sai depois do INPC de dezembro, em janeiro.",
        },
        {
          question: "O depósito de 4 a 8 de janeiro de 2027 já vem reajustado?",
          answer:
            "Não. Esses pagamentos são a folha de dezembro de 2026, no valor antigo. O primeiro depósito com o reajuste é a folha de janeiro, a partir de 25 de janeiro para quem recebe até um salário mínimo e a partir de 1º de fevereiro para quem recebe acima.",
        },
        {
          question: "O 13º de 2027 será antecipado? E o 14º?",
          answer:
            "Até este guia, o governo não tinha confirmado antecipação do abono anual de 2027. O 14º não tinha lei aprovada. Desconfie de cadastro, link e taxa para liberar pagamento extra. O 13º proporcional continua valendo: 1/12 por mês com pelo menos 15 dias de benefício.",
        },
      ],
    },
  ],
};
