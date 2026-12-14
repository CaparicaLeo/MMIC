import { currentLotFor, lotes, lotsFor, type LotWithStatus } from "@/content/paginas/lotes";

/** Contagem do Ticket Sports para o evento. */
type TicketSportsCount = {
  /** Inscritos do evento. */
  total: number;
  /** Inscritos do dia, se a fonte informar. */
  today: number | null;
};

export type Inscricoes = {
  total: number;
  today: number | null;
  /** Texto de origem ao lado do contador. */
  source: string;
  /** `true` quando o número veio do Ticket Sports (passou do piso). */
  live: boolean;
  lots: LotWithStatus[];
  currentLot: LotWithStatus;
};

const hora = new Intl.DateTimeFormat("pt-BR", {
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

/**
 * Contagem de inscritos no Ticket Sports. `null` enquanto a integração não
 * estiver configurada ou quando a API não responder: aí o site fica no piso.
 *
 * TODO(ticketsports): a API (api.ticketsports.com.br/v1.0) exige 2FA por
 * e-mail no login (`POST /Access`) e renova o acesso por
 * `POST /Access/Refresh` com `{ "RefreshToken": … }`. Faltam o campo que
 * conclui o 2FA e a URL de `Orders > List` para implementar esta função.
 */
async function fetchTicketSportsCount(): Promise<TicketSportsCount | null> {
  return null;
}

/**
 * Contador público: o piso de `lotes.registrationsFloor` até a contagem do
 * Ticket Sports passar dele; a partir daí, a contagem do Ticket Sports. Os
 * lotes abrem e fecham conforme o número exibido.
 */
export async function getInscricoes(): Promise<Inscricoes> {
  const floor = lotes.registrationsFloor;
  let live: TicketSportsCount | null = null;
  try {
    live = await fetchTicketSportsCount();
  } catch {
    live = null;
  }

  const usesLive = live !== null && live.total > floor.total;
  const total = usesLive ? live!.total : floor.total;

  return {
    total,
    today: usesLive ? live!.today : floor.today,
    source: usesLive
      ? `atualizado às ${hora.format(new Date())} · fonte Ticket Sports`
      : floor.source,
    live: usesLive,
    lots: lotsFor(total),
    currentLot: currentLotFor(total),
  };
}
