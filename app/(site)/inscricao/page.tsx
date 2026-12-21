import type { Metadata } from "next";

import { LotCounter, LotTable, TicketButton } from "@/components/editorial/lots";
import { Block, InfoCard, PageHero, SectionTitle } from "@/components/editorial/primitives";
import { inscricao } from "@/content/paginas/paginas";
import { lotes } from "@/content/paginas/lotes";
import { getInscricoes } from "@/lib/inscricoes";

export const metadata: Metadata = {
  title: "Inscrições",
  description:
    "Inscrições da Meia Maratona Internacional de Curitiba 2027: 5 km, 10 km e 21 km. Lotes, valores por distância e regulamento.",
  alternates: { canonical: "/inscricao" },
};

/**
 * O contador e os lotes se refazem no máximo a cada 10 minutos (ISR). Precisa
 * ser literal — o Next lê este valor na compilação. Mantenha igual a
 * `lotes.revalidateSeconds`.
 */
export const revalidate = 600;

/** Página de venda: contador, lote atual, tabela de lotes e regulamento. */
export default async function InscricaoPage() {
  const { hero } = inscricao;
  const inscricoes = await getInscricoes();
  const { currentLot } = inscricoes;
  return (
    <>
      <PageHero
        kicker={hero.kicker}
        title={hero.title}
        slashWord={hero.slashWord}
        description={hero.description}
        media={hero.media}
        actions={
          <TicketButton
            href={inscricao.ticketSportsUrl}
            label="Garantir minha vaga"
            pendingLabel={inscricao.ticketPendingLabel}
          />
        }
      />

      <Block id="lotes" tone="darker">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
          <LotCounter inscricoes={inscricoes} />
          <div className="flex min-w-0 flex-col gap-8">
            <SectionTitle
              title={`${currentLot.name} até ${lotes.endsLabel(currentLot)}.`}
              description="Vagas de cada lote e valores por kit e distância. O que já encerrou fica riscado na tabela."
            />
            <LotTable lots={inscricoes.lots} />
          </div>
        </div>
      </Block>

      <Block>
        <div className="grid gap-px bg-white/10 md:grid-cols-3">
          {inscricao.cards.map((card, index) => (
            <InfoCard
              key={card.title}
              kicker={card.kicker}
              title={card.title}
              text={card.text}
              href={"href" in card ? card.href : undefined}
              accent={index === 0}
              className="bg-bg-dark"
            />
          ))}
        </div>
      </Block>

    </>
  );
}
