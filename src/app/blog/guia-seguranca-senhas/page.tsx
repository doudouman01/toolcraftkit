import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guia de Segurança de Senhas: Como Proteger suas Contas em 2026",
  description: "Aprenda a criar senhas fortes e proteger suas contas contra violações. Gerador de senhas grátis e melhores práticas.",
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
        <h1 style={s.h1}>Guia de Seguran&ccedil;a de Senhas: Proteja suas Contas em 2026</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 7 min de leitura</p>

        <h2 style={s.h2}>O cen&aacute;rio de seguran&ccedil;a em 2026</h2>
        <p style={s.p}>Em 2026, a pessoa m&eacute;dia gerencia mais de 100 contas online. Email, banco, redes sociais, compras, streaming, ferramentas de trabalho &mdash; cada uma &eacute; um ponto de entrada potencial para hackers. Viola&ccedil;&otilde;es de dados expuseram mais de 6 bilh&otilde;es de registros no &uacute;ltimo ano, e o vetor de ataque mais comum continua sendo o mais simples: senhas fracas ou reutilizadas. No Brasil, golpes de phishing via WhatsApp e SMS tornaram a seguran&ccedil;a digital ainda mais cr&iacute;tica.</p>
        <h2 style={s.h2}>O que torna uma senha forte</h2>
        <p style={s.p}>Uma senha forte tem tr&ecirc;s propriedades: comprimento (pelo menos 16 caracteres), aleatoriedade (sem palavras do dicion&aacute;rio, nomes ou padr&otilde;es) e unicidade (nunca reutilizada entre contas). Uma senha aleat&oacute;ria de 16 caracteres com mai&uacute;sculas, min&uacute;sculas, n&uacute;meros e s&iacute;mbolos levaria bilh&otilde;es de anos para ser quebrada por for&ccedil;a bruta. O <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Gerador de Senhas</Link> cria senhas com essas caracter&iacute;sticas instantaneamente.</p>
        <h2 style={s.h2}>Gerenciadores de senhas</h2>
        <p style={s.p}>Ningu&eacute;m consegue memorizar 100 senhas &uacute;nicas de 16 caracteres. Ferramentas como Bitwarden (gratuito), 1Password ou os gerenciadores nativos do Chrome, Safari e Firefox armazenam suas senhas em um cofre criptografado, preenchem automaticamente nas p&aacute;ginas de login e sincronizam entre dispositivos. Voc&ecirc; memoriza uma senha mestre forte e o gerenciador cuida do resto.</p>
        <h2 style={s.h2}>Autentica&ccedil;&atilde;o de dois fatores (2FA)</h2>
        <p style={s.p}>Mesmo a senha mais forte pode ser comprometida se o servi&ccedil;o for violado. 2FA adiciona uma segunda camada: ap&oacute;s inserir a senha, confirme sua identidade com um c&oacute;digo de um app autenticador (Google Authenticator, Authy), chave de hardware (YubiKey) ou mensagem de texto. Ative 2FA em todas as contas que suportam &mdash; especialmente email, banco e redes sociais.</p>
        <h2 style={s.h2}>O que fazer ap&oacute;s uma viola&ccedil;&atilde;o</h2>
        <p style={s.p}>Se um servi&ccedil;o que voc&ecirc; usa anunciar uma viola&ccedil;&atilde;o de dados, aja imediatamente: mude sua senha usando o <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Gerador de Senhas</Link>. Se usou a mesma senha em outros sites, mude l&aacute; tamb&eacute;m. Ative 2FA. Verifique haveibeenpwned.com para ver se seu email aparece em viola&ccedil;&otilde;es conhecidas. Monitore suas contas para atividade incomum.</p>
        <h2 style={s.h2}>Seu kit de seguran&ccedil;a</h2>
        <p style={s.p}>Criptografe textos sens&iacute;veis antes de compartilhar com o <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Criptografia de Texto</Link> &mdash; usa criptografia AES-256-GCM diretamente no navegador. Gere senhas fortes com o <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Gerador de Senhas</Link>. E proteja os dados dos visitantes do seu site implementando uma <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Pol&iacute;tica de Privacidade</Link> adequada em conformidade com a LGPD.</p>
        <Link href="/tools/password-generator" style={s.cta}>Gere uma Senha Forte Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
