// Página /faturasnap: para quem vem da app FaturaSnap (link «Pardus Lab» e
// cartão da semana). O código da ideia em que a pessoa tocou chega em
// `utm_content` e escolhe o texto, para a página continuar a conversa da app.
//
// Os códigos são definidos na app (src/lib/pardus/cartao-da-semana.ts):
// `<setor>_situacao`, `<setor>_solucao`, `tempo_<tarefa>`, `geral_…`, `prova_…`.
// Um código que não exista aqui mostra o texto geral.

export interface Ideia {
  /** O título: a última palavra vai em itálico dourado. */
  titulo: string;
  acento: string;
  frase: string;
  /** Quem faz o quê, pela ordem em que acontece. */
  passos: readonly { quem: string; faz: string }[];
}

const passos = (...p: [string, string][]) => p.map(([quem, faz]) => ({ quem, faz }));

export const GERAL: Ideia = {
  titulo: "A equipa do FaturaSnap, a trabalhar para o teu",
  acento: "negócio.",
  frase: "Sites, anúncios, automação e software à medida, feitos por quem fez a app que já conheces.",
  passos: passos(
    ["O cliente", "Escreve pelo WhatsApp ou pelo site, a qualquer hora."],
    ["O sistema", "Responde às perguntas frequentes e regista o pedido."],
    ["Tu", "Vês todos os pedidos num só sítio, com o que falta responder."],
  ),
};

export const POR_SETOR: Record<string, Ideia> = {
  agricultura: {
    titulo: "A produção registada no próprio",
    acento: "dia.",
    frase: "Colheitas, rações ou capturas registadas no telemóvel, no campo ou no barco.",
    passos: passos(
      ["No terreno", "Regista-se a colheita, a ração ou a captura no telemóvel."],
      ["O sistema", "Soma por dia e por parcela ou embarcação, e guarda o histórico."],
      ["Tu", "Vês a produção da semana sem passar cadernos para o Excel."],
    ),
  },
  industria: {
    titulo: "Encomendas, stock e produção no mesmo",
    acento: "sistema.",
    frase: "Feito à medida da tua fábrica, para saber em que fase está cada encomenda.",
    passos: passos(
      ["O comercial", "Regista a encomenda uma única vez."],
      ["O sistema", "Reserva o stock e passa o trabalho à produção."],
      ["Tu", "Abres o ecrã e vês em que fase está cada uma."],
    ),
  },
  construcao: {
    titulo: "Todos os pedidos de orçamento num só",
    acento: "sítio.",
    frase: "Site, email e WhatsApp passam a entrar pela mesma porta, com resposta ao cliente no momento.",
    passos: passos(
      ["O cliente", "Pede orçamento pelo site, por email ou pelo WhatsApp."],
      ["O sistema", "Confirma a receção e pede o que falta: zona, medidas e fotografias."],
      ["Tu", "Tens a lista dos pedidos, com os respondidos e os que faltam."],
    ),
  },
  comercio: {
    titulo: "A tua loja no Google e",
    acento: "online.",
    frase: "A ficha Google com o horário e as fotografias certas, e uma loja online ligada ao stock da loja física.",
    passos: passos(
      ["O cliente", "Procura no Google e encontra a tua loja."],
      ["A loja online", "Mostra o que há em stock e recebe a encomenda."],
      ["Tu", "Vendes ao balcão e online com o mesmo stock."],
    ),
  },
  restauracao: {
    titulo: "Reservas tratadas durante o",
    acento: "serviço.",
    frase: "Quem quer reservar escreve pelo WhatsApp ou pelo site e recebe a confirmação.",
    passos: passos(
      ["O cliente", "Reserva pelo WhatsApp ou pelo site, a qualquer hora."],
      ["O sistema", "Confirma a mesa e envia um lembrete na véspera."],
      ["Tu", "Começas o dia com a lista de reservas feita."],
    ),
  },
  alojamento_turismo: {
    titulo: "Reservas diretas no teu próprio",
    acento: "site.",
    frase: "Um site onde se reserva sem intermediários, com respostas automáticas aos hóspedes.",
    passos: passos(
      ["O hóspede", "Vê as datas livres e reserva no teu site."],
      ["O sistema", "Confirma a reserva e envia as indicações de chegada."],
      ["Tu", "Recebes a reserva sem a comissão das plataformas."],
    ),
  },
  transportes: {
    titulo: "O cliente sabe onde está a",
    acento: "entrega.",
    frase: "Avisos automáticos por SMS ou WhatsApp em cada etapa.",
    passos: passos(
      ["O motorista", "Marca a recolha e a entrega no telemóvel."],
      ["O sistema", "Avisa o cliente em cada etapa."],
      ["Tu", "Vês as entregas do dia e as que estão atrasadas."],
    ),
  },
  tecnologia: {
    titulo: "Processos internos fora das folhas de",
    acento: "cálculo.",
    frase: "Construímos ferramentas internas e ligamos os sistemas que a tua equipa já usa.",
    passos: passos(
      ["A equipa", "Trabalha num ecrã simples, com os campos certos."],
      ["O sistema", "Valida os dados e passa-os às ferramentas que já usam."],
      ["Tu", "Vês o estado de cada processo num só painel."],
    ),
  },
  imobiliario: {
    titulo: "Cada contacto com resposta no",
    acento: "momento.",
    frase: "Os contactos dos portais e do site entram num só sítio e recebem logo a primeira resposta.",
    passos: passos(
      ["O interessado", "Pede informação num portal ou no teu site."],
      ["O sistema", "Responde, pergunta o que procura e propõe uma visita."],
      ["Tu", "Vês cada contacto, de onde veio e em que ponto está."],
    ),
  },
  servicos_profissionais: {
    titulo: "Um portal para os teus",
    acento: "clientes.",
    frase: "Onde marcam, enviam documentos e acompanham o processo.",
    passos: passos(
      ["O cliente", "Entra no portal, marca e envia o que pediste."],
      ["O sistema", "Arruma os documentos por processo e avisa do que falta."],
      ["Tu", "Encontras tudo no processo, em vez de procurar anexos."],
    ),
  },
  saude: {
    titulo: "Consultas marcadas",
    acento: "online.",
    frase: "Marcações ligadas à agenda da clínica, com lembrete automático.",
    passos: passos(
      ["O utente", "Escolhe o dia e a hora no site ou pelo WhatsApp."],
      ["O sistema", "Marca na agenda e envia o lembrete."],
      ["A receção", "Fica com o telefone livre para quem precisa de falar."],
    ),
  },
  educacao: {
    titulo: "Inscrições e pagamentos tratados",
    acento: "online.",
    frase: "As famílias inscrevem, pagam e recebem os avisos no telemóvel.",
    passos: passos(
      ["A família", "Faz a inscrição e paga online."],
      ["O sistema", "Confirma e lembra os pagamentos em falta."],
      ["Tu", "Vês as turmas e os pagamentos do mês num só ecrã."],
    ),
  },
  beleza_bem_estar: {
    titulo: "Marcações abertas depois do",
    acento: "fecho.",
    frase: "O cliente marca pelo site ou pelo WhatsApp e a agenda fica atualizada.",
    passos: passos(
      ["O cliente", "Escolhe o serviço, o dia e a hora."],
      ["O sistema", "Marca na agenda e envia o lembrete na véspera."],
      ["Tu", "Abres o espaço com o dia organizado."],
    ),
  },
  cultura_desporto: {
    titulo: "Sócios, quotas e inscrições num só",
    acento: "sistema.",
    frase: "O que está no caderno e no Excel passa para um só sítio, que também abre no telemóvel.",
    passos: passos(
      ["O sócio", "Inscreve-se e paga a quota online."],
      ["O sistema", "Atualiza a ficha e avisa quando a quota vence."],
      ["A direção", "Vê quem tem as quotas em dia, sem cruzar folhas."],
    ),
  },
};

export const POR_TEMPO: Record<string, Ideia> = {
  responder_clientes: {
    titulo: "Respostas automáticas no",
    acento: "WhatsApp.",
    frase: "Horários, preços, moradas e disponibilidade: as perguntas que se repetem todos os dias.",
    passos: passos(
      ["O cliente", "Pergunta pelo WhatsApp, a qualquer hora."],
      ["O sistema", "Responde com a informação do teu negócio e passa-te a conversa quando é preciso."],
      ["Tu", "Ficas com as conversas que precisam de ti."],
    ),
  },
  marcacoes: {
    titulo: "Marcações online, com lembrete na",
    acento: "véspera.",
    frase: "O cliente escolhe entre as horas que tens livres e a agenda fica atualizada.",
    passos: passos(
      ["O cliente", "Escolhe o dia e a hora, no site ou pelo WhatsApp."],
      ["O sistema", "Marca na agenda e envia o lembrete."],
      ["Tu", "Vês o dia completo antes de começar."],
    ),
  },
  orcamentos: {
    titulo: "Todos os pedidos de orçamento numa só",
    acento: "lista.",
    frase: "Os pedidos do site, do email e do WhatsApp juntos, com resposta ao cliente no momento.",
    passos: passos(
      ["O cliente", "Pede orçamento pelo canal que preferir."],
      ["O sistema", "Confirma a receção e pede os dados que faltam."],
      ["Tu", "Vês os pedidos por responder e respondes a partir daí."],
    ),
  },
  encomendas_stock: {
    titulo: "Encomendas e stock no mesmo",
    acento: "sistema.",
    frase: "Cada venda desconta no stock e recebes um aviso quando um produto está a acabar.",
    passos: passos(
      ["O cliente", "Encomenda na loja, no site ou por mensagem."],
      ["O sistema", "Regista, desconta no stock e avisa quando está a acabar."],
      ["Tu", "Sabes o que repor sem contar prateleiras."],
    ),
  },
  papelada: {
    titulo: "Documentos, tarefas e prazos num só",
    acento: "sítio.",
    frase: "O que o FaturaSnap faz às faturas, feito ao resto dos papéis do teu negócio.",
    passos: passos(
      ["A equipa", "Fotografa ou envia o documento."],
      ["O sistema", "Lê os dados, arruma e regista o prazo."],
      ["Tu", "Recebes o aviso antes de o prazo acabar."],
    ),
  },
};

/** A ideia do código em `utm_content`; o texto geral quando não há ou não se conhece. */
export function ideiaDe(codigo: unknown): Ideia {
  if (typeof codigo !== "string") return GERAL;
  const tempo = codigo.match(/^tempo_([a-z_]+)$/)?.[1];
  if (tempo) return Object.hasOwn(POR_TEMPO, tempo) ? POR_TEMPO[tempo] : GERAL;
  const setor = codigo.match(/^([a-z_]+)_(?:situacao|solucao)$/)?.[1];
  return setor && Object.hasOwn(POR_SETOR, setor) ? POR_SETOR[setor] : GERAL;
}
