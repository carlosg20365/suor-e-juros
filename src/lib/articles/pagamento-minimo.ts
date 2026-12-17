import type { Article } from "../types";

export const pagamentoMinimo: Article = {
  slug: "pagamento-minimo-cartao-regra-3-faturas-2027",
  title: "Pagou só o mínimo do cartão? Entenda a regra das 3 faturas em 2027",
  description:
    "Pagar só o mínimo financia o resto da fatura no rotativo. Veja quando a Resolução BCB 610 reduz o limite, o que conta a partir de 2027 e como sair da restrição.",
  category: "dividas-juros",
  videoId: "qC4Jgk4rltY",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  sources: [
    {
      label: "Resolução BCB nº 610, de 25 de novembro de 2026",
      href: "https://www.bcb.gov.br/",
    },
    {
      label: "Banco Central do Brasil",
      href: "https://www.bcb.gov.br/",
    },
    {
      label: "Guia do teto de 100% dos juros do cartão",
      href: "/artigos/teto-100-por-cento-juros-cartao-de-credito-lei/",
    },
  ],
  blocks: [
    {
      type: "p",
      text: "Pagar só o mínimo da fatura não quita o cartão. Quita uma fração, definida no contrato, e empurra o resto para o crédito rotativo. A partir de 2027 isso deixa de ser apenas juros altos: quem repetir o rotativo em três faturas, de meses diferentes, dentro de seis meses, pode ter o limite congelado e reduzido aos poucos. A regra está na Resolução BCB nº 610, de 25 de novembro de 2026, que alterou a Resolução BCB nº 96/2021.",
    },
    {
      type: "takeaways",
      items: [
        "Mínimo não é pagamento da compra. É a porta de entrada do rotativo.",
        "O gatilho são três ou mais faturas com saldo no rotativo, em meses distintos, numa janela de seis meses.",
        "Cartões de bancos diferentes entram na mesma conta. O Banco Central manda olhar o sistema inteiro.",
        "A observação começa em janeiro de 2027. A redução do limite começa em 1º de julho de 2027.",
        "Uso de rotativo em 2026 não entra nessa primeira janela.",
        "A restrição cai se você pagar seis faturas inteiras seguidas ou quitar todo o saldo que nasceu no rotativo. O limite antigo não volta por obrigação.",
      ],
    },
    {
      type: "h2",
      id: "o-que-e-o-minimo",
      text: "O que o mínimo faz com a sua fatura",
    },
    {
      type: "p",
      text: "Não existe um percentual único de mínimo para todos os cartões do Brasil. O valor está no contrato e vem impresso na fatura. O que é igual para todo mundo é o efeito: o que você não paga até o vencimento, e o banco financia, vira saldo de rotativo.",
    },
    {
      type: "p",
      text: "Uma fatura de R$ 2.000 em que você paga R$ 500 deixa R$ 1.500 financiados. Uma fatura de R$ 2.000 em que você paga R$ 1.900 também deixa saldo no rotativo — R$ 100. A Resolução BCB 610 não cria um valor mínimo para a contagem. Saldo financiado é saldo financiado, mesmo pequeno.",
    },
    {
      type: "p",
      text: "Em cima desse saldo correm juros do rotativo, e a operação continua sujeita ao teto de 100%: juros e encargos daquela dívida não podem passar do valor original. O teto impede que a conta mais que dobre. Não apaga a dívida nem impede a queda do limite. Os dois assuntos estão no guia do [teto de 100% dos juros](/artigos/teto-100-por-cento-juros-cartao-de-credito-lei/).",
    },
    {
      type: "h2",
      id: "regra-das-tres-faturas",
      text: "A regra das 3 faturas, em linguagem direta",
    },
    {
      type: "p",
      text: "O artigo 6º-B, incluído pela Resolução BCB 610, manda o emissor do cartão adotar duas medidas com o titular, pessoa física ou empresa, que tiver financiado no rotativo o saldo de três ou mais faturas com vencimento nos últimos seis meses, em meses distintos: não aumentar o limite e reduzi-lo de forma gradual.",
    },
    {
      type: "p",
      text: "Três detalhes mudam a leitura de quem só olhou a manchete.",
    },
    {
      type: "ul",
      items: [
        "Não precisa ser três meses seguidos. Fevereiro, abril e junho contam.",
        "Não é “atrasar três faturas”. É financiar o saldo no rotativo. Quem paga a fatura inteira, mesmo tendo compra parcelada dentro dela, não aciona esse gatilho.",
        "A norma não fixa o percentual do corte. Exige redução gradual, critério escrito no contrato e aviso prévio ao titular.",
      ],
    },
    {
      type: "p",
      text: "O artigo 6º-C completa: para aplicar a regra, as instituições consideram as contas de pagamento pós-pago e as operações de crédito, inclusive o rotativo, contratadas em todo o Sistema de Pagamentos Brasileiro e no Sistema Financeiro Nacional, a partir da data-base de janeiro de 2027. Na prática, revezar banco não zera o placar. A norma manda usar os dados mais recentes do SCR, o Sistema de Informações de Crédito, e do Open Finance.",
    },
    {
      type: "table",
      caption:
        "Leitura didática da janela de janeiro a junho de 2027. Não é tabela anexa da resolução: o contrato do emissor detalha o procedimento.",
      headers: ["O que aconteceu", "Meses distintos no rotativo", "Aciona o gatilho?"],
      rows: [
        ["Fatura paga por inteiro em todos os meses", "0", "Não"],
        ["Rotativo só em fevereiro e março", "2", "Não"],
        ["Rotativo em fevereiro, abril e junho, no mesmo cartão", "3", "Sim"],
        [
          "Rotativo em janeiro num banco, março em outro e maio num terceiro",
          "3, somados no sistema",
          "Sim",
        ],
        ["Dois cartões, os dois apenas em janeiro", "1", "Não"],
      ],
    },
    {
      type: "h2",
      id: "quando-comeca",
      text: "Janeiro observa. Julho pode cortar",
    },
    {
      type: "p",
      text: "A própria resolução separa as datas. O artigo 6º-C, que manda começar a olhar as operações, entra em vigor em 1º de janeiro de 2027. As medidas de não aumentar e de reduzir o limite entram em vigor em 1º de julho de 2027.",
    },
    {
      type: "p",
      text: "A primeira janela, portanto, é a das faturas com vencimento de janeiro a junho de 2027. Quem só usou rotativo em 2026 não entra por causa desse passado. Quem usar três vezes no primeiro semestre de 2027 pode ser alcançado a partir de julho.",
    },
    {
      type: "callout",
      title: "O que a norma não faz",
      text: "Ela não perdoa dívida, não baixa a taxa do mês e não publica uma tabela única de corte. Também não alcança, pelo texto, o parcelamento da fatura que não tenha passado pelo rotativo. Se o saldo ficou um dia no rotativo e só depois foi parcelado, aquela fatura já foi financiada no rotativo. Olhe na fatura a linha que diz rotativo, não o nome bonito do parcelamento.",
    },
    {
      type: "h2",
      id: "como-sair",
      text: "Como a restrição termina — e o que não volta sozinho",
    },
    {
      type: "p",
      text: "As medidas ficam de pé até uma de duas saídas, previstas no parágrafo 1º do artigo 6º-B: o titular paga integralmente seis faturas consecutivas, ou liquida todo o saldo devedor financiado que tenha se originado no rotativo.",
    },
    {
      type: "p",
      text: "Quitar a dívida pode ser mais rápido do que esperar seis faturas. As duas saídas encerram a obrigação do banco de manter o corte e o congelamento. Nenhuma das duas obriga o emissor a devolver o limite que você tinha antes. Limite é concessão de crédito. A resolução tira o aumento e manda reduzir; não cria direito ao teto antigo.",
    },
    {
      type: "ol",
      items: [
        "A partir da fatura de janeiro de 2027, pague o total, não o mínimo, se o dinheiro existir.",
        "Se não existir, pare de lançar compra nova nesse cartão. Dívida nova em cima de rotativo atrapalha as duas saídas.",
        "Peça no aplicativo, por escrito, a lista das faturas que o banco está contando e o critério de redução que está no contrato.",
        "Confira no Registrato, no site do Banco Central, o que aparece no SCR em seu nome. A norma usa esse tipo de informação.",
        "Se a dívida do rotativo já está cara, compare o parcelamento com o teto de 100% antes de aceitar. O caminho de saída do cheque especial e do rotativo está no [guia de como sair](/artigos/cheque-especial-e-rotativo-como-sair/).",
      ],
    },
    {
      type: "p",
      text: "Há uma exceção estreita na norma: não entram nessa limitação de limite contratações previstas em plano de recuperação judicial ou extrajudicial homologado, ou autorizadas nesse processo, nos termos da Lei nº 11.101/2005. Não é o caso de quem só atrasou a fatura da casa.",
    },
    {
      type: "h2",
      id: "aviso-e-contrato",
      text: "O banco tem de avisar, e o contrato tem de prever",
    },
    {
      type: "p",
      text: "O parágrafo 2º manda o contrato do cartão prever a adoção dessas medidas, com os critérios e os procedimentos da redução. O parágrafo 3º manda comunicar o titular antes de aplicar. Se o corte aparecer sem aviso e sem cláusula, registre protocolo na ouvidoria do emissor e, se precisar, no Banco Central. Leve print da fatura, da mensagem e da tela de limite.",
    },
    {
      type: "p",
      text: "Nada disso substitui a leitura da resolução no site do Banco Central nem do contrato do seu cartão. Este guia fecha em 17 de dezembro de 2026. Uma resolução nova pode ajustar o detalhe. A conta do mês, porém, não espera: mínimo repetido é rotativo repetido.",
    },
    {
      type: "faq",
      items: [
        {
          question: "Pagar o mínimo uma vez já reduz o limite em 2027?",
          answer:
            "Não pela regra das três faturas. Uma fatura com saldo no rotativo é um mês. O gatilho pede três ou mais, em meses distintos, dentro de seis meses. Uma vez já custa juros e entra no histórico, mas não basta sozinha para a redução prevista na Resolução BCB 610.",
        },
        {
          question: "O rotativo que eu usei em 2026 entra na conta?",
          answer:
            "Não entra na primeira avaliação. A resolução manda considerar as operações a partir da data-base de janeiro de 2027. A redução de limite prevista nessa norma começa em 1º de julho de 2027.",
        },
        {
          question: "Parcelar a fatura conta como uma das três?",
          answer:
            "A resolução fala em crédito rotativo, não em parcelamento. Pelo texto, parcelar sem ter passado pelo rotativo não está no gatilho. Se a fatura ficou no rotativo e só depois virou parcela, aquele mês já conta. Confira o nome da linha na fatura e a cláusula do contrato.",
        },
        {
          question: "Se eu quitar tudo, o banco devolve o limite antigo?",
          answer:
            "A quitação do saldo originado no rotativo, ou o pagamento integral de seis faturas seguidas, encerra a restrição da norma. O emissor deixa de ser obrigado a manter o corte e o congelamento. Ele não é obrigado a repor o mesmo limite de antes.",
        },
      ],
    },
  ],
};
