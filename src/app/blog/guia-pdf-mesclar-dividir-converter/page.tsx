import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guia PDF: Como Mesclar, Dividir, Converter e Comprimir PDFs Grátis",
  description: "Domine fluxos de trabalho com PDF usando ferramentas gratuitas. Mescle, divida, comprima e converta PDFs no navegador.",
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
        <h1 style={s.h1}>Guia PDF: Mesclar, Dividir, Converter e Comprimir</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 7 min de leitura</p>

        <h2 style={s.h2}>Por que PDFs s&atilde;o universais</h2>
        <p style={s.p}>PDFs s&atilde;o o formato universal de documentos &mdash; contratos, faturas, relat&oacute;rios, apresenta&ccedil;&otilde;es e formul&aacute;rios vivem como PDFs. Mas trabalhar com eles pode ser frustrante: n&atilde;o d&aacute; para editar facilmente, s&atilde;o frequentemente grandes demais para email, e combinar ou extrair p&aacute;ginas geralmente requer software caro. Este guia mostra como lidar com cada tarefa comum usando ferramentas gratuitas que processam tudo no navegador.</p>
        <h2 style={s.h2}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Mesclar</Link>: Combine m&uacute;ltiplos PDFs</h2>
        <p style={s.p}>A tarefa mais comum com PDFs. Seja combinando cap&iacute;tulos de um relat&oacute;rio, montando um portf&oacute;lio ou empacotando entregas para um cliente. Arraste e solte seus arquivos, reordene arrastando miniaturas, e baixe o PDF combinado. Tudo processado no navegador &mdash; seus documentos nunca saem do seu dispositivo, importante para arquivos sens&iacute;veis como contratos e dados financeiros.</p>
        <h2 style={s.h2}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Dividir</Link>: Extraia p&aacute;ginas</h2>
        <p style={s.p}>&Agrave;s vezes voc&ecirc; precisa apenas de algumas p&aacute;ginas de um documento grande. Selecione visualmente as p&aacute;ginas desejadas, divida e baixe. Sem mais imprimir e escanear para isolar p&aacute;ginas espec&iacute;ficas de manuais, contratos ou relat&oacute;rios.</p>
        <h2 style={s.h2}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Comprimir</Link>: Reduza o tamanho</h2>
        <p style={s.p}>PDFs grandes excedem limites de anexo de email e ocupam espa&ccedil;o de armazenamento. O compressor otimiza imagens incorporadas e remove recursos duplicados. Um documento escaneado de 20 MB pode encolher para 3 MB sem perda vis&iacute;vel de qualidade. Raz&otilde;es de compress&atilde;o de 70-80% s&atilde;o comuns para documentos escaneados.</p>
        <h2 style={s.h2}>Converter: PDF para Word e Word para PDF</h2>
        <p style={s.p}>Precisa editar um PDF? Converta para Word primeiro com o <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Conversor PDF para Word</Link> &mdash; preserva formata&ccedil;&atilde;o, tabelas e imagens. Na dire&ccedil;&atilde;o oposta, o <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Conversor Word para PDF</Link> cria PDFs universalmente leg&iacute;veis. Para imagens, o <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Conversor Imagem para PDF</Link> transforma fotos de documentos em PDFs adequados. E para usu&aacute;rios de Markdown, o <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Conversor Markdown para PDF</Link> renderiza documentos formatados.</p>
        <h2 style={s.h2}>Seguran&ccedil;a: por que processar no navegador importa</h2>
        <p style={s.p}>A maioria das ferramentas online envia seus arquivos para servidores remotos. Isso significa que seus contratos, demonstra&ccedil;&otilde;es financeiras e documentos pessoais trafegam pela internet e ficam em servidores de terceiros. Nossas ferramentas PDF processam tudo localmente usando bibliotecas JavaScript como pdf-lib. Seus arquivos nunca saem do dispositivo, tornando-as seguras para documentos empresariais e pessoais sens&iacute;veis &mdash; em total conformidade com a LGPD.</p>
        <Link href="/tools/pdf-merge" style={s.cta}>Mesclar seus PDFs Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
