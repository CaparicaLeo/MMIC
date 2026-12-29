/**
 * Lotes de inscrição. Fonte única: a home (bloco de lotes) e /inscricao leem
 * daqui, para o preço não existir em dois lugares.
 *
 * Cada lote tem um número de vagas e fecha quando o total de inscritos chega
 * ao seu limite (`closesAt`); aí o seguinte entra com o novo valor. Não há
 * data de encerramento por lote. Os valores mudam por kit e por distância
 * (regulamento, item 6.8).
 *
 * O status de cada lote não é escrito à mão: sai da contagem de inscritos
 * (`lotsFor`). A contagem vem de lib/inscricoes.ts, que usa o piso abaixo
 * enquanto o Ticket Sports não passar dele.
 */

export type LotStatus = "encerrado" | "aberto" | "proximo" | "ultimo" | null;

export type KitId = "basico" | "plus" | "camarote";

/** Valor de um kit: 5 km e 10 km custam o mesmo, 21 km tem valor próprio. */
export type KitPrices = { short: number; half: number };

export type Lot = {
  id: string;
  name: string;
  /** Vagas do lote. */
  spots: number;
  /** Total de inscritos em que o lote fecha. */
  closesAt: number;
  /** Valores de cada kit, sem as taxas. */
  prices: Record<KitId, KitPrices>;
};

export type LotWithStatus = Lot & { status: LotStatus };

export const lotes = {
  /**
   * Piso do contador. Soma as reservas feitas fora do Ticket Sports, que ainda
   * não subiram para lá: o site mostra este número até a contagem do Ticket
   * Sports passar dele, e a partir daí mostra a do Ticket Sports.
   */
  registrationsFloor: {
    total: 2021,
    /** "+N hoje" enquanto o piso vale: sem fonte ao vivo, não mostra. */
    today: null as number | null,
    /** Origem ao lado do contador enquanto o piso vale: sem fonte ao vivo, vazio. */
    source: "",
  },
  /** O piso é fixo, então aparece arredondado para baixo: 2.021 vira "+2.000". */
  floorLabel: (total: number) => `+${(Math.floor(total / 1000) * 1000).toLocaleString("pt-BR")}`,
  /** De quanto em quanto tempo o contador é refeito, em segundos (ISR). */
  revalidateSeconds: 600,
  /** Vagas totais da edição (regulamento, item 6.1). */
  totalSpots: 10000,
  /** Fim das inscrições (regulamento, item 6.1). */
  closesLabel: "11 de junho de 2027",

  /** Os três kits (regulamento, item 4). */
  kits: [
    {
      id: "basico",
      name: "Kit Básico",
      items: "Número de peito, chip eletrônico e 2 ingressos para o show.",
    },
    {
      id: "plus",
      name: "Kit Plus",
      items: "Número de peito, chip eletrônico, camiseta oficial e 2 ingressos para o show.",
    },
    {
      id: "camarote",
      name: "Kit Camarote",
      items:
        "Número de peito, chip eletrônico, camiseta oficial, camarote, 2 ingressos para o camarote, ALOHA Recovery, retirada de kit, guarda-volume, banheiro e lounge bar exclusivos. Limitado a 100 vagas.",
    },
  ] satisfies { id: KitId; name: string; items: string }[],

  /** Cartões do lote aberto na home, na ordem em que aparecem. */
  showcase: [
    {
      id: "plus",
      text: "Camiseta oficial da sua distância, 2 ingressos para o show, número de peito e chip.",
      cta: "Quero o Kit Plus",
      highlight: true,
    },
    {
      id: "basico",
      text: "2 ingressos para o show, número de peito e chip.",
      cta: "Quero o Kit Básico",
      highlight: false,
    },
    {
      id: "camarote",
      text: "Tudo do Plus, com 2 ingressos para o camarote, recovery, lounge bar, guarda-volume e banheiro exclusivos. São 100 vagas.",
      cta: "Quero o Camarote",
      highlight: false,
    },
  ] satisfies { id: KitId; text: string; cta: string; highlight: boolean }[],

  /** Colunas de valor da tabela, na ordem de `KitPrices`. */
  distances: [
    { id: "short", label: "5 e 10 km" },
    { id: "half", label: "21 km" },
  ] satisfies { id: keyof KitPrices; label: string }[],

  /** Os cinco lotes, em ordem (regulamento, item 6.8). */
  table: [
    {
      id: "lote-1",
      name: "Lote 1",
      spots: 1_500,
      closesAt: 2_000,
      prices: {
        basico: { short: 139.9, half: 179.9 },
        plus: { short: 179.9, half: 199.9 },
        camarote: { short: 319.9, half: 349.9 },
      },
    },
    {
      id: "lote-2",
      name: "Lote 2",
      spots: 2_000,
      closesAt: 4_000,
      prices: {
        basico: { short: 179.9, half: 199.9 },
        plus: { short: 199.9, half: 219.9 },
        camarote: { short: 349.9, half: 369.9 },
      },
    },
    {
      id: "lote-3",
      name: "Lote 3",
      spots: 2_000,
      closesAt: 6_000,
      prices: {
        basico: { short: 199.9, half: 219.9 },
        plus: { short: 239.9, half: 249.9 },
        camarote: { short: 389.9, half: 399.9 },
      },
    },
    {
      id: "lote-4",
      name: "Lote 4",
      spots: 2_000,
      closesAt: 8_000,
      prices: {
        basico: { short: 219.9, half: 239.9 },
        plus: { short: 259.9, half: 269.9 },
        camarote: { short: 409.9, half: 419.9 },
      },
    },
    {
      id: "lote-5",
      name: "Lote 5",
      spots: 2_000,
      closesAt: 10_000,
      prices: {
        basico: { short: 239.9, half: 259.9 },
        plus: { short: 279.9, half: 289.9 },
        camarote: { short: 429.9, half: 439.9 },
      },
    },
  ] satisfies Lot[],

  /** Rótulo de cada status, na faixa do lote na tabela. */
  statusLabel: {
    encerrado: "Encerrado",
    aberto: "Aberto",
    proximo: "Próximo",
    ultimo: "Último",
  } satisfies Record<Exclude<LotStatus, null>, string>,

  /** Rodapé da tabela. */
  priceNote:
    "Valores mais taxas. 60+ pagam 50% (item 6.7); assessorias com 10 ou mais inscritos pagam sempre o Lote 1 (item 15).",

  /** Inscrito em que o lote fecha, para o texto "até …". */
  endsLabel: (lot: Lot) => `o inscrito ${lot.closesAt.toLocaleString("pt-BR")}`,

  /** Preço em reais, no formato da tabela. */
  format: (value: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value),

  /** Os três cartões da seção de lotes da home. */
  notes: [
    {
      kicker: "Regra do lote",
      title: "Fecha quando as vagas acabam",
      text: "Cada lote tem um número de vagas. Quando elas acabam, o lote fecha e o seguinte entra automaticamente, com o novo valor.",
    },
    {
      kicker: "Kits",
      title: "Básico, Plus ou Camarote",
      text: "Básico: número de peito, chip eletrônico e 2 ingressos para o show. Plus: soma a camiseta oficial. Camarote: soma camarote, 2 ingressos para o camarote, ALOHA Recovery, retirada, guarda-volume, banheiro e lounge bar exclusivos (100 vagas).",
    },
    {
      kicker: "Depois da compra",
      title: "Transferência de inscrição",
      text: "Transferência de titularidade até 20/05/2027, com taxa de R$ 50,00 via Pix.",
    },
  ],
};

/**
 * Status de cada lote para uma contagem de inscritos: fecha o que já chegou
 * ao seu limite, abre o primeiro que não chegou, marca o seguinte como
 * próximo e o último como último.
 */
export function lotsFor(registrations: number): LotWithStatus[] {
  const open = lotes.table.findIndex((lot) => registrations < lot.closesAt);
  const last = lotes.table.length - 1;
  return lotes.table.map((lot, index): LotWithStatus => {
    let status: LotStatus = null;
    if (open === -1 || index < open) status = "encerrado";
    else if (index === open) status = "aberto";
    else if (index === last) status = "ultimo";
    else if (index === open + 1) status = "proximo";
    return { ...lot, status };
  });
}

/** O lote aberto (ou o último, se todos fecharam): o que aparece no topo. */
export function currentLotFor(registrations: number): LotWithStatus {
  const lots = lotsFor(registrations);
  return lots.find((lot) => lot.status === "aberto") ?? lots[lots.length - 1];
}
