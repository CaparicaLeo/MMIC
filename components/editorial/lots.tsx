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
          partir de {brl(currentLot.prices[0])} + taxas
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

/** Tabela de lotes: o lote aberto em vermelho, o encerrado riscado. */
export function LotTable({ lots }: { lots: LotWithStatus[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="overflow-x-auto border border-white/10">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">Lotes de inscrição: vagas, inscrito em que fecha e valores</caption>
          <thead>
            <tr className="border-b border-white/10 text-text-gray">
              <th scope="col" className="label-condensed px-5 py-4 text-[0.66rem] font-medium">Lote</th>
              <th scope="col" className="label-condensed px-5 py-4 text-[0.66rem] font-medium">Vagas</th>
              <th scope="col" className="label-condensed px-5 py-4 text-[0.66rem] font-medium">Fecha no inscrito</th>
              <th scope="col" className="label-condensed px-5 py-4 text-[0.66rem] font-medium">Valores</th>
              <th scope="col" className="label-condensed px-5 py-4 text-[0.66rem] font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {lots.map((lot) => (
              <LotRow key={lot.id} lot={lot} />
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed text-text-gray">{lotes.priceNote}</p>
    </div>
  );
}

function LotRow({ lot }: { lot: LotWithStatus }) {
  const isOpen = lot.status === "aberto";
  const isClosed = lot.status === "encerrado";

  return (
    <tr
      className={cn(
        "border-b border-white/10 last:border-b-0",
        isOpen && "bg-accent-red text-text-white",
        isClosed && "text-text-gray/70 line-through decoration-white/40",
      )}
    >
      <th scope="row" className="px-5 py-5 font-semibold whitespace-nowrap">{lot.name}</th>
      <td className="px-5 py-5 whitespace-nowrap tabular-nums">{lot.spots.toLocaleString("pt-BR")}</td>
      <td className="px-5 py-5 whitespace-nowrap tabular-nums">{lot.closesAt.toLocaleString("pt-BR")}</td>
      <td className={cn("px-5 py-5 whitespace-nowrap", isOpen && "headline text-xl")}>
        {brl(lot.prices[0])} e {brl(lot.prices[1])}
      </td>
      <td className="label-condensed px-5 py-5 text-[0.66rem] leading-tight">
        {lot.status ? lotes.statusLabel[lot.status] : null}
      </td>
    </tr>
  );
}
