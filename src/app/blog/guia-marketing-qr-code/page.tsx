import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing com QR Code: Guia Estratégico Completo para 2026",
  description: "Aprenda a usar QR Codes para marketing. Cardápios, cartões de visita, embalagens, eventos e imóveis com gerador grátis.",
};

export default function Page() {
  const s = {
    page: { maxWidth: 720, margin: "0 auto", padding: "32px 20px 60px" } as const,
    h1: { fontSize: 26, fontWeight: 700, color: "#1C1917", marginBottom: 8, lineHeight: 1.3 } as const,
    meta: { fontSize: 13, color: "#A8A29E", marginBottom: 28 } as const,
    h2: { fontSize: 19, fontWeight: 600, color: "#1C1917", marginTop: 32, marginBottom: 10 } as const,
    p: { fontSize: 15, color: "#44403C", lineHeight: 1.8, marginBottom: 14 } as const,
    cta: { display: "inline-block", background: "#0D9488", color: "#fff", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 600, textDecoration: "none", marginTop: 8, marginBottom: 8 } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Voltar ao Blog</Link>
        <h1 style={s.h1}>Marketing com QR Code: Guia Estrat&eacute;gico para 2026</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 8 min de leitura</p>

        <h2 style={s.h2}>Por que QR Codes funcionam em 2026</h2>
        <p style={s.p}>A barreira de ado&ccedil;&atilde;o acabou. Todo brasileiro sabe escanear um QR Code &mdash; o PIX popularizou isso como nenhum outro pa&iacute;s. Aponte a c&acirc;mera e toque. Essa ubiquidade significa que QR Codes agora convertem de forma confi&aacute;vel em todas as demografias. Um QR Code na mesa do restaurante, na embalagem do produto ou no cart&atilde;o de visita cria um caminho sem atrito do mundo f&iacute;sico para sua presen&ccedil;a digital.</p>
        <h2 style={s.h2}>Restaurantes e bares</h2>
        <p style={s.p}>Card&aacute;pios digitais via QR Code reduzem custos de impress&atilde;o, permitem atualiza&ccedil;&otilde;es instant&acirc;neas e habilitam acesso multil&iacute;ngue para turistas. Coloque um QR Code em cada mesa linkando para seu card&aacute;pio, sistema de pedidos ou p&aacute;gina de avalia&ccedil;&otilde;es no Google. Ap&oacute;s a refei&ccedil;&atilde;o, um segundo QR Code no recibo pode linkar para programa de fidelidade. Crie o seu com o <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Gerador de QR Code</Link> em 10 segundos.</p>
        <h2 style={s.h2}>Cart&otilde;es de visita e networking</h2>
        <p style={s.p}>Um QR Code no cart&atilde;o elimina a digita&ccedil;&atilde;o manual de contatos. Linke para seu vCard digital, portf&oacute;lio, LinkedIn ou p&aacute;gina de agendamento. A pessoa que escaneia vai de conhec&ecirc;-lo a agendar um follow-up em um toque &mdash; antes de perder seu cart&atilde;o numa pilha.</p>
        <h2 style={s.h2}>Embalagens e produtos</h2>
        <p style={s.p}>Marcas de e-commerce usam QR Codes nas embalagens para entregar valor p&oacute;s-compra: instru&ccedil;&otilde;es de montagem, v&iacute;deos tutoriais, registro de garantia, links de recompra ou informa&ccedil;&otilde;es de reciclagem. Cada escaneamento &eacute; um ponto de contato que aprofunda o relacionamento com o cliente.</p>
        <h2 style={s.h2}>Eventos, im&oacute;veis e boas pr&aacute;ticas</h2>
        <p style={s.p}>Organizadores de eventos usam QR Codes para check-in, feedback e networking. Corretores colocam QR Codes em placas de &quot;Vende-se&quot; linkando para tours virtuais e fichas t&eacute;cnicas. Para qualquer uso, o QR Code deve ter pelo menos 2&times;2 cm, incluir um CTA claro (&quot;Escaneie para ver o card&aacute;pio&quot;), e sempre linkar para uma p&aacute;gina mobile-friendly.</p>
        <p style={s.p}>O <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Gerador de QR Code</Link> cria c&oacute;digos de alta resolu&ccedil;&atilde;o em segundos. Baixe como PNG para uso digital ou SVG para impress&atilde;o. Sem conta, sem marca d&apos;&aacute;gua, sem limites. Combine com o <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Gerador de C&oacute;digos de Barras</Link> para invent&aacute;rio de produtos.</p>
        <Link href="/tools/qr-code-generator" style={s.cta}>Gere QR Codes Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
