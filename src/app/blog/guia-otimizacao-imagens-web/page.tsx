import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guia Completo de Otimização de Imagens para a Web (2026)",
  description: "Aprenda a otimizar imagens para sites mais rápidos. Comprima, redimensione, converta formatos e melhore Core Web Vitals.",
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
        <h1 style={s.h1}>Guia Completo de Otimiza&ccedil;&atilde;o de Imagens para a Web (2026)</h1>
        <p style={s.meta}>Dezembro 2026 &middot; 7 min de leitura</p>

        <h2 style={s.h2}>Por que otimizar imagens importa</h2>
        <p style={s.p}>Imagens representam mais de 50% do peso total de uma p&aacute;gina web m&eacute;dia. Imagens n&atilde;o otimizadas s&atilde;o o motivo n&uacute;mero um para sites lentos, rankings baixos no Google e visitantes que abandonam a p&aacute;gina. O Google usa Core Web Vitals como fator de ranking, e o Largest Contentful Paint (LCP) &mdash; o tempo que o maior elemento vis&iacute;vel leva para carregar &mdash; impacta diretamente sua posi&ccedil;&atilde;o nos resultados de busca.</p>
        <p style={s.p}>Cada segundo de carregamento custa dinheiro. Pesquisas mostram que 1 segundo de atraso reduz convers&otilde;es em 7%. Para um e-commerce brasileiro faturando R$500.000 por m&ecirc;s, isso representa R$35.000 em receita perdida por imagens lentas.</p>
        <h2 style={s.h2}>Passo 1: Comprima com o <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compressor de Imagens</Link></h2>
        <p style={s.p}>Compress&atilde;o reduz o tamanho do arquivo sem mudar visivelmente a qualidade. A maioria das fotografias pode ser comprimida em 60-80% sem perda percept&iacute;vel. O processamento em lote permite comprimir pastas inteiras de uma vez &mdash; arraste, solte e baixe as vers&otilde;es otimizadas. Tudo processado localmente no seu navegador.</p>
        <h2 style={s.h2}>Passo 2: Redimensione com o <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionador</Link></h2>
        <p style={s.p}>Enviar uma foto de 4000&times;3000 pixels para uma &aacute;rea de 800&times;600 desperdi&ccedil;a largura de banda em pixels que o usu&aacute;rio nunca v&ecirc;. Para imagens de blog, 1200px de largura &eacute; um m&aacute;ximo ideal. Para miniaturas, 400&times;400px cobre a maioria dos casos. Para capas de redes sociais, verifique as dimens&otilde;es recomendadas de cada plataforma.</p>
        <h2 style={s.h2}>Passo 3: Escolha o formato certo</h2>
        <p style={s.p}>JPEG &eacute; melhor para fotografias. PNG &eacute; melhor para gr&aacute;ficos com transpar&ecirc;ncia. WebP oferece arquivos 25-30% menores que JPEG e PNG com qualidade similar, e &eacute; suportado por todos os navegadores modernos. Use o <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Conversor de Formatos</Link> para trocar entre formatos sem perda de qualidade. Para conte&uacute;do web em 2026, WebP &eacute; o padr&atilde;o ideal.</p>
        <h2 style={s.h2}>Passo 4: Casos especiais</h2>
        <p style={s.p}>Fotos de iPhone em formato HEIC precisam de convers&atilde;o antes do uso na web &mdash; o <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>Conversor HEIC para JPG</Link> resolve em um clique. Arquivos SVG para &iacute;cones devem ser convertidos para PNG com o <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>Conversor SVG para PNG</Link> com escala 2x ou 4x para telas retina. Para imagens com fundos distrativos, o <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Removedor de Fundo</Link> cria imagens limpas e profissionais.</p>
        <h2 style={s.h2}>Checklist de otimiza&ccedil;&atilde;o</h2>
        <p style={s.p}>Antes de publicar qualquer imagem no seu site, verifique: est&aacute; comprimida? Est&aacute; dimensionada para o tamanho real de exibi&ccedil;&atilde;o? Est&aacute; no formato ideal? Tem um nome descritivo (n&atilde;o IMG_4523.jpg, mas sapatos-corrida-azul.webp)? Tem texto alternativo para acessibilidade e SEO? Se respondeu sim a todas, a imagem est&aacute; pronta para publicar.</p>
        <p style={s.p}>Para sites grandes, use o workflow em lote: colete todas as imagens, comprima com o <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compressor</Link>, redimensione com o <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionador</Link>, converta para WebP, renomeie e publique. 50 imagens em menos de 10 minutos.</p>
        <Link href="/tools/image-compressor" style={s.cta}>Comprima suas Imagens Gr&aacute;tis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
