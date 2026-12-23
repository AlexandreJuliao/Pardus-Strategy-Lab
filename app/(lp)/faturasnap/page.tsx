import type { Metadata } from "next";
import Image from "next/image";
import LpHeader from "@/components/lp/LpHeader";
import Reveal from "@/components/lp/Reveal";
import Footer from "@/components/layout/Footer";
import MobileContactFab from "@/components/layout/MobileContactFab";
import LeadForm from "@/components/sections/LeadForm";
import SectionHeader from "@/components/ui/SectionHeader";
import { ideiaDe } from "@/lib/faturasnap";

const TITULO = "Pardus Lab · A equipa que fez o FaturaSnap";
const DESCRICAO = "Sites, anúncios, automação e software à medida, feitos pela equipa do FaturaSnap.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: "https://www.pardus-lab.com/faturasnap" },
  // Só para quem vem da app: não compete com o site no Google.
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://www.pardus-lab.com/faturasnap",
    siteName: "Pardus Strategy Lab",
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
  },
};

// Os mesmos quatro do bloco «Feito pela Pardus Lab», no Perfil da app. Sem
// ligações: sair daqui perdia os utm, que se leem do endereço ao enviar.
const SERVICOS = [
  { nome: "Sites que trazem clientes", desc: "Site ou loja online, rápidos no telemóvel e ligados à ficha Google." },
  { nome: "Anúncios", desc: "No Google, no Instagram e no Facebook, com os contactos medidos." },
  { nome: "Automação", desc: "WhatsApp, marcações, encomendas e clientes a passar de um sistema para o outro." },
  { nome: "Software à medida", desc: "Uma app como o FaturaSnap, feita para o trabalho do teu negócio." },
];

export default function FaturaSnapPage({ searchParams }: { searchParams: { utm_content?: string | string[] } }) {
  const ideia = ideiaDe(searchParams.utm_content);

  return (
    <>
      <LpHeader name="Lab" cta="Marcar conversa" />
      <main>
        <section className="relative overflow-hidden bg-bg-2 pb-20 pt-32 md:pb-28 md:pt-48">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{ background: "radial-gradient(760px 460px at 50% 0%, rgba(46,84,132,0.2), transparent 65%)" }}
          />
          <div className="shell relative z-10 text-center">
            <h1 className="mx-auto max-w-5xl font-display font-semibold leading-[1.02] text-text-primary [font-size:clamp(38px,6.2vw,84px)] [letter-spacing:-0.03em] [text-wrap:balance]">
              {ideia.titulo} <span className="accent-serif text-gold">{ideia.acento}</span>
            </h1>
            <p className="hero-sub mx-auto mt-7 max-w-xl [text-wrap:balance]">{ideia.frase}</p>
          </div>

          {/* Quem faz o quê: a resposta à ideia, logo na primeira dobra. */}
          <ol className="shell relative z-10 mt-16 grid grid-cols-1 md:mt-24 md:grid-cols-3">
            {ideia.passos.map((p, i) => (
              <Reveal
                tag="li"
                key={p.quem}
                delay={i * 0.12}
                className="relative border-l border-gold/40 pb-9 pl-7 last:pb-0 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-10 md:pt-8"
              >
                <span
                  className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold md:-top-[5px] md:left-0"
                  aria-hidden
                />
                <h2 className="font-display text-[22px] font-semibold text-text-primary">{p.quem}</h2>
                <p className="mt-2 max-w-xs font-sans text-[16px] leading-relaxed text-text-secondary">{p.faz}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="section-petrol relative overflow-hidden">
          <div className="grain-section" />
          <div className="shell relative z-10 grid grid-cols-1 items-center gap-12 pt-20 md:grid-cols-[0.85fr_1fr] md:gap-20 md:pt-24">
            {/* A captura real da app (dados de demonstração), sem moldura a fingir um telemóvel. */}
            <Image
              src="/img/lp/faturasnap/faturas.webp"
              alt="Ecrã do FaturaSnap com quatro faturas lidas pelo código QR"
              width={880}
              height={1253}
              sizes="(max-width: 768px) 78vw, 400px"
              className="order-2 mx-auto w-[78%] max-w-[400px] rounded-t-[26px] shadow-[0_-10px_80px_-10px_rgba(5,7,14,0.7)] md:order-1"
            />
            <div className="order-1 md:order-2 md:pb-24">
              <h2 className="text-h2 [text-wrap:balance]">
                O FaturaSnap é trabalho <span className="accent-serif text-gold">nosso.</span>
              </h2>
              <p className="mt-6 max-w-md font-sans text-[17px] leading-relaxed text-[#d5deec]">
                Desenhámos e construímos a app: a fatura é fotografada, os dados são lidos e verificados, e chegam ao
                contabilista arrumados por cliente. O mesmo método serve para os pedidos, as marcações ou o stock de
                outro negócio.
              </p>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="shell">
            <SectionHeader
              title={
                <>
                  O que fazemos para o teu <span className="accent-serif text-gold">negócio</span>
                </>
              }
            />
            <ul className="mt-12 border-t border-line">
              {SERVICOS.map((s) => (
                <li
                  key={s.nome}
                  className="grid grid-cols-1 gap-2 border-b border-line py-7 md:grid-cols-[1fr_1fr] md:items-baseline md:gap-10 md:py-9"
                >
                  <h3 className="text-h3 text-text-primary">{s.nome}</h3>
                  <p className="max-w-lg font-sans text-[16px] leading-relaxed text-text-secondary">{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LeadForm
          origem="FaturaSnap"
          title={
            <>
              Conta-nos o que queres <span className="accent-serif text-gold">melhorar</span>
            </>
          }
          intro="Uma conversa sem custo. Olhamos para o teu negócio e dizemos-te o que faz sentido, e o que não faz."
          formTitle="Marcar conversa"
          promessa="conversa"
          cta="Marcar conversa"
          negocioPlaceholder="Ex.: Padaria Central, Oficina Moura…"
        />
      </main>
      <Footer />
      <MobileContactFab label="Marcar conversa" />
    </>
  );
}
