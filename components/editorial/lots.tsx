import { CTAButton } from "@/components/ui/CTAButton";
import { lotes, type LotWithStatus } from "@/content/paginas/lotes";
import type { Inscricoes } from "@/lib/inscricoes";
import { cn } from "@/lib/cn";

const brl = (value: number) => lotes.format(value);

/**
 * Contador público + barra das vagas da edição. Os números vêm de
 * lib/inscricoes.ts; a barra mostra quanto das 10.000 vagas (regulamento,
 * item 6.1) já foi.
 */
export function LotCounter({ inscricoes }: { inscricoes: Inscricoes }) {
  const { total, today, source, currentLot } = inscricoes;
  const percent = Math.min(100, Math.round((total / lotes.totalSpots) * 100));

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div>
        <p className="label-condensed text-[0.68rem] text-text-gray">Inscritos até agora</p>
        <div className="mt-2 flex flex-wrap items-end gap-x-5 gap-y-2">
          <p
            data-count={total}
            className="headline text-[clamp(4.5rem,13vw,8.5rem)] leading-none text-accent-red tabular-nums"
          >
            {total.toLocaleString("pt-BR")}
          </p>
          <div className="pb-3 text-sm text-text-gray">
            {today !== null ? <p className="font-semibold text-text-white">+{today.toLocaleString("pt-BR")} hoje</p> : null}
            <p className="text-xs">{source}</p>
          </div>
        </div>
      </div>

      <div>
        <div
          role="progressbar"
          aria-label={`${percent}% das ${lotes.totalSpots.toLocaleString("pt-BR")} vagas preenchidas`}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full bg-white/10"
        >
          <div data-bar className="h-full bg-accent-red" style={{ width: `${percent}%` }} />
        </div>
        <p className="label-condensed mt-3 text-[0.7rem] text-text-white">
          {lotes.totalSpots.toLocaleString("pt-BR")} vagas · {currentLot.name} até {lotes.endsLabel(currentLot)} · a
          partir de {brl(currentLot.prices.basico.short)} + taxas
        </p>
      </div>
    </div>
  );
}

/** Botão de compra: só aponta para o Ticket Sports quando o link existe. */
export function TicketButton({
  href,
  label,
  pendingLabel,
}: {
  href: string | null;
  label: string;
  pendingLabel: string;
}) {
  if (href) {
    return (
      <CTAButton href={href} size="md">
        {label}
      </CTAButton>
    );
  }

  return (
    <span
      aria-disabled="true"
      className="label-condensed inline-flex w-fit items-center gap-3 border border-white/20 px-6 py-3.5 text-xs text-text-gray"
    >
      {pendingLabel}
    </span>
  );
}

/**
 * Tabela de lotes: uma faixa por lote e, abaixo dela, o valor de cada kit por
 * distância. São só três colunas para caber no celular sem rolagem lateral. O
 * lote aberto aparece em vermelho, o encerrado riscado.
 */
export function LotTable({ lots }: { lots: LotWithStatus[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="border border-white/10">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Lotes de inscrição: vagas, inscrito em que cada lote fecha e valores por kit e distância
          </caption>
          <thead>
            <tr className="border-b border-white/10 text-text-gray">
              <th scope="col" className="label-condensed px-4 py-4 text-[0.66rem] font-medium sm:px-5">Kit</th>
              {lotes.distances.map((distance) => (
                <th
                  key={distance.id}
                  scope="col"
                  className="label-condensed px-4 py-4 text-right text-[0.66rem] font-medium whitespace-nowrap sm:px-5"
                >
                  {distance.label}
                </th>
              ))}
            </tr>
          </thead>
          {lots.map((lot) => (
            <LotGroup key={lot.id} lot={lot} />
          ))}
        </table>
      </div>
      <p className="text-xs leading-relaxed text-text-gray">{lotes.priceNote}</p>
    </div>
  );
}

function LotGroup({ lot }: { lot: LotWithStatus }) {
  const isOpen = lot.status === "aberto";
  const isClosed = lot.status === "encerrado";
  const strike = isClosed && "line-through decoration-white/40";

  return (
    <tbody
      className={cn(
        "border-b border-white/10 last:border-b-0",
        isOpen && "bg-accent-red text-text-white",
        isClosed && "text-text-gray/70",
      )}
    >
      <tr>
        <th scope="rowgroup" colSpan={lotes.distances.length + 1} className="px-4 pt-5 pb-2 font-normal sm:px-5">
          <span className="flex items-baseline justify-between gap-4">
            <span className={cn("headline text-xl", strike)}>{lot.name}</span>
            {lot.status ? (
              <span className="label-condensed text-[0.66rem]">{lotes.statusLabel[lot.status]}</span>
            ) : null}
          </span>
          <span className={cn("mt-1 block text-xs tabular-nums", !isOpen && "text-text-gray")}>
            {lot.spots.toLocaleString("pt-BR")} vagas · fecha no inscrito {lot.closesAt.toLocaleString("pt-BR")}
          </span>
        </th>
      </tr>
      {lotes.kits.map((kit) => (
        <tr key={kit.id} className="last:[&>*]:pb-5">
          <th scope="row" className={cn("px-4 py-2 font-semibold sm:px-5", strike)}>
            {kit.name.replace("Kit ", "")}
          </th>
          {lotes.distances.map((distance) => (
            <td
              key={distance.id}
              className={cn(
                "px-4 py-2 text-right whitespace-nowrap tabular-nums sm:px-5",
                isOpen && "text-base font-semibold",
                strike,
              )}
            >
              {brl(lot.prices[kit.id][distance.id])}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}
