import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Como Construir sua Marca Pessoal Online com Ferramentas Gratuitas (2026)",
  description: "Construa sua marca pessoal com ferramentas grátis — logos, QR Codes, assinaturas de email, currículos e conteúdo.",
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
        <h1 style={s.h1}>Como Construir sua Marca Pessoal com Ferramentas Gratuitas (2026)</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 8 min de leitura</p>

        <h2 style={s.h2}>Por que marca pessoal importa em 2026</h2>
        <p style={s.p}>Sua marca pessoal &eacute; o que as pessoas encontram quando pesquisam seu nome. Em 2026, isso importa mais do que nunca &mdash; recrutadores, clientes e colaboradores todos pesquisam voc&ecirc; no Google antes de entrar em contato. No Brasil, com o mercado de trabalho cada vez mais competitivo e o crescimento do trabalho remoto, uma presen&ccedil;a online profissional &eacute; seu diferencial. E voc&ecirc; n&atilde;o precisa de designer ou or&ccedil;amento de marketing para construir uma.</p>
        <h2 style={s.h2}>Assinatura de email profissional</h2>
        <p style={s.p}>Cada email que voc&ecirc; envia &eacute; uma oportunidade de branding. O <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Gerador de Assinatura de Email</Link> cria assinaturas HTML que funcionam no Gmail, Outlook e todos os clientes de email principais. Inclua seu nome, cargo, telefone, site e redes sociais &mdash; formatados consistentemente. Leva 2 minutos e eleva instantaneamente cada mensagem.</p>
        <h2 style={s.h2}>Favicon e identidade visual</h2>
        <p style={s.p}>O favicon &mdash; aquele &iacute;cone pequeno nas abas do navegador &mdash; &eacute; o elemento de branding mais subestimado na web. O <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Gerador de Favicon</Link> cria todos os tamanhos necess&aacute;rios a partir de uma &uacute;nica imagem. Use o <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Gerador de Paleta de Cores</Link> para estabelecer suas cores de marca &mdash; escolha 2-3 cores e use-as consistentemente em tudo.</p>
        <h2 style={s.h2}>Otimize suas fotos de perfil</h2>
        <p style={s.p}>Sua foto de perfil aparece em toda plataforma. Use o <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionador</Link> para criar tamanhos espec&iacute;ficos (400&times;400 para LinkedIn, 500&times;500 para Twitter). O <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Removedor de Fundo</Link> d&aacute; ao seu retrato um fundo limpo e transparente. E o <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compressor</Link> garante que suas fotos carreguem instantaneamente.</p>
        <h2 style={s.h2}>Curr&iacute;culo, QR Codes e conte&uacute;do</h2>
        <p style={s.p}>O <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Criador de Curr&iacute;culo</Link> produz curr&iacute;culos profissionais compat&iacute;veis com sistemas ATS. Um <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code</Link> no cart&atilde;o de visita conecta ao seu portf&oacute;lio ou LinkedIn. O <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Gerador de Hashtags</Link> encontra hashtags relevantes para seu nicho. E o <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Gerador de Assinatura Digital</Link> cria assinaturas para contratos e documentos oficiais.</p>
        <h2 style={s.h2}>Consist&ecirc;ncia &eacute; a estrat&eacute;gia</h2>
        <p style={s.p}>O fio condutor de todos esses passos &eacute; consist&ecirc;ncia. Mesmas cores, mesma foto, mesmo formato de nome, mesmo tom profissional &mdash; em cada plataforma, documento e intera&ccedil;&atilde;o. Marca pessoal n&atilde;o &eacute; sobre ser chamativo; &eacute; sobre ser reconhec&iacute;vel e confi&aacute;vel. Essas ferramentas gratuitas tornam essa consist&ecirc;ncia alcan&ccedil;&aacute;vel sem gastar com designers ou ag&ecirc;ncias de branding. Comece pelo passo que tiver mais impacto imediato na sua situa&ccedil;&atilde;o.</p>
        <Link href="/tools/email-signature-generator" style={s.cta}>Crie sua Assinatura de Email Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
