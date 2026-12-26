import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Modelos de Documentos Jurídicos Gratuitos para Pequenas Empresas",
  description: "Gere documentos jurídicos essenciais para seu negócio — políticas de privacidade, termos de uso, NDAs e mais — de graça.",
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
        <h1 style={s.h1}>7 Modelos de Documentos Jur&iacute;dicos Gratuitos para Pequenas Empresas</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 7 min de leitura</p>

        <h2 style={s.h2}>Por que documentos legais s&atilde;o essenciais</h2>
        <p style={s.p}>Operar uma pequena empresa sem documentos legais adequados &eacute; como dirigir sem seguro &mdash; tudo funciona at&eacute; que n&atilde;o funciona. Com a LGPD em vigor no Brasil, empresas que coletam dados pessoais sem pol&iacute;tica de privacidade est&atilde;o sujeitas a multas significativas. Geradores de documentos legais gratuitos preenchem essa lacuna: produzem modelos profissionais e personaliz&aacute;veis em minutos.</p>
        <h2 style={s.h2}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Pol&iacute;tica de Privacidade</Link></h2>
        <p style={s.p}>Se seu site coleta qualquer dado pessoal &mdash; emails, informa&ccedil;&otilde;es de pagamento, cookies &mdash; voc&ecirc; precisa legalmente de uma pol&iacute;tica de privacidade. A LGPD no Brasil, o RGPD na Europa e a CCPA na Calif&oacute;rnia imp&otilde;em multas por n&atilde;o conformidade. O gerador cria uma pol&iacute;tica abrangente baseada nas suas pr&aacute;ticas de dados em menos de 2 minutos.</p>
        <h2 style={s.h2}>2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Termos de Servi&ccedil;o</Link></h2>
        <p style={s.p}>Termos de servi&ccedil;o estabelecem as regras entre sua empresa e seus usu&aacute;rios. Definem uso aceit&aacute;vel, limitam sua responsabilidade, explicam sua pol&iacute;tica de reembolso e protegem sua propriedade intelectual. Sem termos de servi&ccedil;o, disputas recaem sobre o C&oacute;digo de Defesa do Consumidor, que raramente favorece o empres&aacute;rio.</p>
        <h2 style={s.h2}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Acordo de Confidencialidade (NDA)</Link></h2>
        <p style={s.p}>Antes de compartilhar informa&ccedil;&otilde;es sens&iacute;veis com potenciais parceiros, prestadores de servi&ccedil;o ou investidores, um NDA protege seus dados propriet&aacute;rios. Especialmente importante para freelancers e ag&ecirc;ncias que discutem projetos de clientes com subcontratados.</p>
        <h2 style={s.h2}>4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Aviso Legal</Link></h2>
        <p style={s.p}>Avisos legais protegem voc&ecirc; de responsabilidade ao fornecer informa&ccedil;&otilde;es ou conte&uacute;do que algu&eacute;m possa usar como base para a&ccedil;&otilde;es. Blogueiros, consultores, coaches e afiliados precisam de avisos legais. O gerador cobre avisos gerais, de afiliados, m&eacute;dicos e financeiros conforme seu tipo de conte&uacute;do.</p>
        <h2 style={s.h2}>5-7. Mais documentos essenciais</h2>
        <p style={s.p}>O <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Gerador de Solicita&ccedil;&otilde;es LGPD/GDPR</Link> cria modelos de resposta para pedidos de acesso e exclus&atilde;o de dados. O <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Gerador de Contratos</Link> produz contratos de presta&ccedil;&atilde;o de servi&ccedil;o com escopo, pagamento e propriedade intelectual definidos. E o <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Gerador de Declara&ccedil;&atilde;o de Uso de IA</Link> cria termos de transpar&ecirc;ncia sobre uso de intelig&ecirc;ncia artificial.</p>
        <h2 style={s.h2}>Quando consultar um advogado</h2>
        <p style={s.p}>Geradores gratuitos s&atilde;o excelentes pontos de partida, mas n&atilde;o substituem assessoria jur&iacute;dica em todas as situa&ccedil;&otilde;es. Consulte um advogado para quest&otilde;es complexas de propriedade intelectual, disputas trabalhistas, contratos internacionais ou situa&ccedil;&otilde;es onde os valores envolvidos justificam revis&atilde;o profissional. Para os documentos fundamentais que todo neg&oacute;cio precisa, geradores gratuitos cobrem 90% das necessidades a custo zero.</p>
        <Link href="/tools/privacy-policy-generator" style={s.cta}>Gere sua Pol&iacute;tica de Privacidade Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
