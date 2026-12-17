import type { Article } from "../types";

export const calendarioInss: Article = {
  slug: "calendario-inss-2027-pagamento-janeiro-fevereiro",
  title: "Calendário INSS 2027: quando o pagamento de janeiro cai em fevereiro",
  description:
    "A folha de janeiro de 2027 do INSS pode cair em fevereiro. Veja o calendário oficial por final de benefício e não confunda com o pagamento de dezembro.",
  category: "inss-calendario",
  videoId: "e4okcAbKl6s",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  sources: [
    {
      label: "INSS — Calendário de pagamentos de 2027",
      href: "https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel",
    },
    {
      label: "Meu INSS — extrato de pagamento",
      href: "https://meu.inss.gov.br/",
    },
    {
      label: "Salário mínimo 2027 e o 13º",
      href: "/artigos/salario-minimo-2027-carne-13-salario/",
    },
  ],
  blocks: [
    {
      type: "p",
      text: "O pagamento de janeiro do INSS não cabe inteiro em janeiro. Para quem recebe até um salário mínimo, a folha começa em 25 de janeiro e só termina em 5 de fevereiro. Para quem recebe acima do piso, ela nem começa em janeiro: vai de 1º a 5 de fevereiro. O calendário foi divulgado pelo INSS em 8 de dezembro de 2026. A data do seu depósito depende de duas coisas, nessa ordem: se o benefício é de até um salário mínimo ou acima, e qual é o último número antes do traço.",
    },
    {
      type: "takeaways",
      items: [
        "O número que manda é o último antes do traço. O dígito depois do hífen não escolhe o dia.",
        "Folha de janeiro, até um salário mínimo: finais 1 a 5 em janeiro, finais 6 a 0 em fevereiro.",
        "Folha de janeiro, acima do piso: todo mundo entre 1º e 5 de fevereiro.",
        "Depósito de 4 a 8 de janeiro de 2027 ainda é a folha de dezembro de 2026, no valor antigo.",
        "O reajuste do piso entra na folha de janeiro, não nesse depósito do começo do mês.",
        "O extrato do Meu INSS e a Central 135 confirmam o seu dia se a portaria for corrigida.",
      ],
    },
    {
      type: "h2",
      id: "qual-numero",
      text: "Qual número olhar no cartão",
    },
    {
      type: "p",
      text: "O INSS pede o último algarismo do número do benefício antes do traço, sem o dígito verificador que vem depois do hífen. No exemplo oficial, o benefício 010.123.456-8 tem final 6. O 8 não serve para o calendário.",
    },
    {
      type: "p",
      text: "Outro exemplo, para tirar o costume de olhar o fim da linha: no benefício 123.456.789-0, o zero depois do traço é verificador. O final do calendário é 9.",
    },
    {
      type: "p",
      text: "Há duas tabelas. Misturá-las é o erro que faz a pessoa esperar o dinheiro uma semana antes. Primeiro veja o valor. Até um salário mínimo, incluindo benefício assistencial desse valor, como o BPC, usa a tabela longa, de final 1 a final 0, cada um no seu dia. Acima de um salário mínimo, os finais andam em dupla: 1 e 6 no mesmo dia, 2 e 7 no seguinte, e assim por diante.",
    },
    {
      type: "h2",
      id: "folha-de-janeiro",
      text: "A folha de janeiro de 2027",
    },
    {
      type: "p",
      text: "Estas datas são as publicadas pelo INSS para a competência de janeiro. Elas já consideram o calendário oficial. Não antecipe nem empurre por conta própria se cair perto de fim de semana: o instituto já montou a grade.",
    },
    {
      type: "table",
      caption:
        "Pagamento da folha de janeiro de 2027 para benefícios de até um salário mínimo. Fonte: calendário do INSS divulgado em 8 de dezembro de 2026.",
      headers: ["Final antes do traço", "Dia do depósito"],
      rows: [
        ["1", "25 de janeiro"],
        ["2", "26 de janeiro"],
        ["3", "27 de janeiro"],
        ["4", "28 de janeiro"],
        ["5", "29 de janeiro"],
        ["6", "1º de fevereiro"],
        ["7", "2 de fevereiro"],
        ["8", "3 de fevereiro"],
        ["9", "4 de fevereiro"],
        ["0", "5 de fevereiro"],
      ],
    },
    {
      type: "table",
      caption:
        "Pagamento da folha de janeiro de 2027 para benefícios acima de um salário mínimo.",
      headers: ["Finais antes do traço", "Dia do depósito"],
      rows: [
        ["1 e 6", "1º de fevereiro"],
        ["2 e 7", "2 de fevereiro"],
        ["3 e 8", "3 de fevereiro"],
        ["4 e 9", "4 de fevereiro"],
        ["5 e 0", "5 de fevereiro"],
      ],
    },
    {
      type: "p",
      text: "Repare no final 1. Se o benefício é de até um salário mínimo, janeiro cai em 25 de janeiro. Se passa do piso, janeiro cai em 1º de fevereiro, junto com o final 6. O mesmo algarismo, duas datas. Por isso a primeira pergunta é o valor, não o número.",
    },
    {
      type: "p",
      text: "O final 6 de quem recebe o mínimo e os finais 1 e 6 de quem recebe acima caem no mesmo 1º de fevereiro. Coincidência de calendário, não um pagamento dobrado. É uma folha só.",
    },
    {
      type: "h2",
      id: "comeco-de-janeiro",
      text: "O dinheiro do começo de janeiro ainda é dezembro",
    },
    {
      type: "p",
      text: "Entre 4 e 8 de janeiro de 2027 o INSS ainda está pagando a folha de dezembro de 2026. Esse depósito usa o valor velho, de antes do reajuste. Quem recebe até um salário mínimo e tem final 1 a 5 já recebeu dezembro em dezembro de 2026. Quem tem final 6 a 0, nessa faixa, recebe dezembro na primeira semana de janeiro. Quem recebe acima do piso recebe a folha de dezembro inteira nessa primeira semana.",
    },
    {
      type: "table",
      caption:
        "Folha de dezembro de 2026 que ainda cai em janeiro de 2027. Não é o pagamento reajustado.",
      headers: ["Quem", "Final", "Dia em janeiro de 2027"],
      rows: [
        ["Até 1 salário mínimo", "6", "4 de janeiro"],
        ["Até 1 salário mínimo", "7", "5 de janeiro"],
        ["Até 1 salário mínimo", "8", "6 de janeiro"],
        ["Até 1 salário mínimo", "9", "7 de janeiro"],
        ["Até 1 salário mínimo", "0", "8 de janeiro"],
        ["Acima de 1 salário mínimo", "1 e 6", "4 de janeiro"],
        ["Acima de 1 salário mínimo", "2 e 7", "5 de janeiro"],
        ["Acima de 1 salário mínimo", "3 e 8", "6 de janeiro"],
        ["Acima de 1 salário mínimo", "4 e 9", "7 de janeiro"],
        ["Acima de 1 salário mínimo", "5 e 0", "8 de janeiro"],
      ],
    },
    {
      type: "callout",
      title: "Não celebre o depósito errado",
      text: "Se o dinheiro caiu entre 4 e 8 de janeiro, é dezembro. O piso novo, para quem vive do salário mínimo do INSS, vem na folha seguinte: de 25 de janeiro a 5 de fevereiro, conforme o final. A conta de por que o piso vai a R$ 1.743, e por que quem ganha acima não leva o mesmo percentual, está no guia do salário mínimo.",
    },
    {
      type: "h2",
      id: "folha-de-fevereiro",
      text: "A folha de fevereiro, para não confundir com a sobra de janeiro",
    },
    {
      type: "p",
      text: "Fevereiro tem calendário próprio. Quem recebeu a folha de janeiro em fevereiro vai receber a folha de fevereiro ainda mais à frente, em geral no fim de fevereiro ou no começo de março. São duas competências. O extrato mostra o mês a que o depósito se refere. Olhe essa palavra antes de achar que o INSS pagou duas vezes ou que pulou um mês.",
    },
    {
      type: "table",
      caption:
        "Folha de fevereiro de 2027 para quem recebe até um salário mínimo, pelo calendário oficial.",
      headers: ["Final", "Dia"],
      rows: [
        ["1", "22 de fevereiro"],
        ["2", "23 de fevereiro"],
        ["3", "24 de fevereiro"],
        ["4", "25 de fevereiro"],
        ["5", "26 de fevereiro"],
        ["6", "1º de março"],
        ["7", "2 de março"],
        ["8", "3 de março"],
        ["9", "4 de março"],
        ["0", "5 de março"],
      ],
    },
    {
      type: "table",
      caption: "Folha de fevereiro de 2027 para quem recebe acima de um salário mínimo.",
      headers: ["Finais", "Dia"],
      rows: [
        ["1 e 6", "1º de março"],
        ["2 e 7", "2 de março"],
        ["3 e 8", "3 de março"],
        ["4 e 9", "4 de março"],
        ["5 e 0", "5 de março"],
      ],
    },
    {
      type: "h2",
      id: "como-confirmar",
      text: "Onde confirmar se uma data for corrigida",
    },
    {
      type: "p",
      text: "O INSS já publicou correção de tabela em outros anos, e o arquivo de 2027 circula com versão corrigida no próprio gov.br. Por isso a fonte é a página oficial do calendário, não um card recolhido em rede social. O extrato de pagamento, no site ou no aplicativo Meu INSS, mostra a data prevista do seu benefício, não a do vizinho.",
    },
    {
      type: "ul",
      items: [
        "Meu INSS: opção Extrato de Pagamento. O número do benefício também está ali.",
        "Central 135, de segunda a sábado, das 7h às 22h, conforme o próprio INSS informou ao divulgar o calendário.",
        "Página do calendário de 2027 no gov.br/inss, onde está o PDF da tabela do ano.",
      ],
    },
    {
      type: "p",
      text: "Os meses de março a dezembro seguem a mesma lógica de finais e estão na tabela oficial. Este guia recorta janeiro e fevereiro porque é aqui que a folha muda de mês e o reajuste aparece pela primeira vez. Para o resto do ano, abra o PDF do INSS em vez de reconstruir data de cabeça.",
    },
    {
      type: "faq",
      items: [
        {
          question: "Meu final é 6 e eu recebo um salário mínimo. Quando cai a folha de janeiro?",
          answer:
            "Em 1º de fevereiro de 2027. Os finais 1 a 5 dessa faixa recebem ainda em janeiro, de 25 a 29. Os finais 6, 7, 8, 9 e 0 recebem a folha de janeiro em fevereiro, até o dia 5.",
        },
        {
          question: "Recebo acima do mínimo. Tenho pagamento em janeiro?",
          answer:
            "A folha de janeiro de quem recebe acima do piso é paga de 1º a 5 de fevereiro, conforme a dupla do final. O que pode cair na primeira semana de janeiro é a folha de dezembro de 2026, ainda sem o reajuste novo.",
        },
        {
          question: "O reajuste vem no depósito de janeiro?",
          answer:
            "Vem na folha de janeiro, que para muita gente só é depositada em fevereiro. Não vem no depósito de 4 a 8 de janeiro, porque aquele crédito é a folha de dezembro. Quem recebe o piso acompanha o salário mínimo. Quem recebe acima acompanha o INPC do ano, percentual que fecha em janeiro.",
        },
        {
          question: "A tabela pode mudar depois de publicada?",
          answer:
            "Pode ser corrigida pelo INSS. A página oficial de 8 de dezembro de 2026 é a base deste guia, e o extrato do Meu INSS é a confirmação do seu número. Se o extrato divergir de um print antigo, vale o extrato e o gov.br.",
        },
      ],
    },
  ],
};
