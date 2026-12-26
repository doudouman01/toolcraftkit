import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Como Criar uma Fatura Profissional em 5 Minutos (Gr&aacute;tis)",
  description: "Guia passo a passo para criar faturas profissionais de graça. Sem software — adicione seu logo, liste serviços e exporte como PDF.",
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
        <h1 style={s.h1}>Como Criar uma Fatura Profissional em 5 Minutos (Gr&aacute;tis)</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 6 min de leitura</p>

        <h2 style={s.h2}>Por que uma fatura profissional importa</h2>
        <p style={s.p}>Uma fatura profissional faz mais do que solicitar pagamento &mdash; ela comunica que voc&ecirc; leva seu neg&oacute;cio a s&eacute;rio. Clientes que recebem faturas bem formatadas pagam mais r&aacute;pido, confiam mais em voc&ecirc; e t&ecirc;m mais probabilidade de contrat&aacute;-lo novamente. No Brasil, onde o PIX revolucionou os pagamentos, incluir seu QR Code PIX na fatura acelera o recebimento significativamente.</p>
        <p style={s.p}>O problema &eacute; que a maioria dos softwares de faturamento cobra mensalidades por funcionalidades que a maioria das pessoas nunca usa. Veja como criar uma fatura profissional em menos de 5 minutos, completamente de gra&ccedil;a.</p>
        <h2 style={s.h2}>O que toda fatura precisa ter</h2>
        <p style={s.p}>Antes de come&ccedil;ar, certifique-se de que sua fatura inclui estes elementos essenciais: nome e dados de contato da sua empresa, nome e endere&ccedil;o do cliente, n&uacute;mero &uacute;nico da fatura, data de emiss&atilde;o e data de vencimento, lista detalhada de servi&ccedil;os com quantidades e valores, valor total incluindo impostos, e m&eacute;todos de pagamento aceitos. Esquecer qualquer um desses cria confus&atilde;o e atrasa o pagamento.</p>
        <h2 style={s.h2}>Passo 1: Abra o <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Gerador de Faturas</Link></h2>
        <p style={s.p}>Sem conta necess&aacute;ria, sem software para instalar. A ferramenta abre no seu navegador e processa tudo localmente no seu dispositivo. Seus dados financeiros nunca saem do seu computador &mdash; garantindo total privacidade e conformidade com a LGPD.</p>
        <h2 style={s.h2}>Passo 2: Adicione os dados da sua empresa</h2>
        <p style={s.p}>Insira o nome da empresa, CNPJ ou CPF, endere&ccedil;o, email e telefone. Se voc&ecirc; tem um logo, fa&ccedil;a upload &mdash; essa &eacute; a maior diferen&ccedil;a entre uma fatura amadora e uma profissional. Um logo estabelece credibilidade e reconhecimento de marca instantaneamente.</p>
        <h2 style={s.h2}>Passo 3: Detalhe seus servi&ccedil;os</h2>
        <p style={s.p}>Liste cada servi&ccedil;o como um item separado com descri&ccedil;&atilde;o, quantidade e valor unit&aacute;rio. Seja espec&iacute;fico &mdash; &quot;Design de Website&quot; &eacute; menos claro que &quot;Design da P&aacute;gina Inicial (desktop + mobile responsivo)&quot;. Itens espec&iacute;ficos reduzem perguntas e demonstram o valor entregue. A ferramenta calcula subtotais automaticamente.</p>
        <h2 style={s.h2}>Passo 4: Defina condi&ccedil;&otilde;es e exporte</h2>
        <p style={s.p}>Escolha a data de vencimento &mdash; 15 ou 30 dias s&atilde;o os mais comuns para freelancers e pequenas empresas no Brasil. Adicione seus m&eacute;todos de pagamento preferidos: PIX, transfer&ecirc;ncia banc&aacute;ria, boleto. Clique em exportar e baixe sua fatura como PDF profissional. Pronta para enviar por email, WhatsApp ou imprimir.</p>
        <h2 style={s.h2}>Dicas para receber mais r&aacute;pido</h2>
        <p style={s.p}>Envie faturas imediatamente ap&oacute;s entregar o trabalho &mdash; quanto mais voc&ecirc; espera, menor a prioridade. Inclua uma nota breve de agradecimento. Fa&ccedil;a follow-up educadamente na data de vencimento, n&atilde;o depois. Para clientes recorrentes, estabele&ccedil;a um ciclo consistente de cobran&ccedil;a.</p>
        <p style={s.p}>Complemente suas faturas com um <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Gerador de Contratos</Link> para formalizar acordos antes do trabalho. Use o <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Mesclar PDF</Link> para combinar fatura com resumo do projeto. E gere um <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code</Link> com seu link de pagamento PIX para faturas impressas.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Crie sua Fatura Gr&aacute;tis Agora &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
