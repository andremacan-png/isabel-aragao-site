import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { capaDoPost, AVATAR } from '@/lib/blog/imagens'
import Simulador from '@/components/Simulador'
import { POSTS, getPost, getRelatedPosts } from '@/lib/blog/posts'
import { publicadoEm, atualizadoEm } from '@/lib/blog/lastmod'
import { TEMAS, temaDoPost, postsDoTema } from '@/lib/blog/temas'
import { CLINICA, MEDICA, SITE } from '@/lib/entidade'
import { chamadaDoPost } from '@/lib/blog/chamadas'
import { CSS_GRAFICOS } from '@/lib/blog/graficos'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} | Dra. Isabel Aragão`,
    description: post.metaDesc,
    alternates: { canonical: `https://isabelaragao.com.br/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDesc,
      type: 'article',
      locale: 'pt_BR',
    },
  }
}

const WA_BASE = 'https://wa.me/5548991593468'
const WA_NAV = `${WA_BASE}?text=Ol%C3%A1!%20Vi%20o%20blog%20e%20gostaria%20de%20agendar%20uma%20consulta.`
const WA_SIDEBAR = `${WA_BASE}?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20emagrecimento.`

const STYLES = `
.bp-content table{width:100%;border-collapse:collapse;font-size:14px;margin:12px 0 18px;display:block;overflow-x:auto;}
.bp-content th,.bp-content td{border:1px solid rgba(30,17,69,.12);padding:8px 10px;text-align:left;vertical-align:top;}
.bp-content th{background:var(--cream2,#EDE6DC);font-weight:800;}
.bp-capa{position:relative;width:100%;aspect-ratio:4/3;border-radius:16px;overflow:hidden;margin:0 0 24px;background:#EDE6DC;}
@media(min-width:768px){.bp-capa{aspect-ratio:16/9;}}
.bp-av,.bp-author-av{object-fit:cover;}
.bp-tema-link{margin-top:14px;font-size:13px;font-weight:800;}
.bp-tema-link a{color:var(--ambar,#E8823A);text-decoration:none;}

  :root{--roxo:#1E1145;--roxo-mid:#3B2574;--ambar:#E8823A;--ambar-l:#F5A623;
    --cream:#F7F3EF;--cream2:#EDE6DC;--text:#2C1A5C;--text-body:#3D3450;
    --muted:#7C6DA8;--surface:#FFFFFF;--border:rgba(30,17,69,.10);}
  @media(prefers-color-scheme:dark){
    :root{--cream:#14102A;--cream2:#1C1640;--surface:#1E1A38;--text:#EDE6DC;--text-body:#CCC3E8;--muted:#9B8FCC;--border:rgba(255,255,255,.10);}
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  .bp{background:var(--cream);color:var(--text-body);font-family:system-ui,-apple-system,sans-serif;line-height:1.7;}
  /* NAV */
  .bp-nav{background:var(--roxo);display:flex;align-items:center;justify-content:space-between;padding:0 28px;height:60px;position:sticky;top:0;z-index:100;}
  .bp-brand{display:flex;align-items:center;gap:10px;text-decoration:none;}
  .bp-logo{width:32px;height:32px;background:var(--ambar);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;}
  .bp-name{color:#fff;font-weight:800;font-size:15px;}
  .bp-nav-links{display:flex;gap:20px;}
  .bp-nav-links a{color:rgba(255,255,255,.7);font-size:13px;font-weight:600;text-decoration:none;}
  .bp-nav-cta{background:var(--ambar);color:#fff;font-weight:800;font-size:13px;padding:8px 16px;border-radius:8px;text-decoration:none;white-space:nowrap;}
  @media(max-width:600px){.bp-nav-links{display:none;}}
  /* BREADCRUMB */
  .bp-crumb{background:var(--cream2);padding:10px 28px;font-size:12px;color:var(--muted);}
  .bp-crumb a{color:var(--muted);text-decoration:none;}
  .bp-crumb a:hover{color:var(--ambar);}
  /* LAYOUT */
  .bp-page{max-width:1100px;margin:0 auto;padding:36px 20px 80px;display:grid;grid-template-columns:1fr 300px;gap:48px;}
  @media(max-width:760px){.bp-page{grid-template-columns:1fr;gap:0;}}
  /* ARTICLE HEADER */
  .bp-tag{display:inline-block;background:rgba(232,130,58,.12);color:var(--ambar);font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;padding:4px 10px;border-radius:6px;margin-bottom:14px;}
  .bp-title{font-size:30px;font-weight:800;color:var(--text);line-height:1.2;letter-spacing:-.02em;margin-bottom:14px;}
  @media(max-width:600px){.bp-title{font-size:22px;}}
  .bp-intro{font-size:17px;color:var(--muted);line-height:1.6;margin-bottom:20px;font-weight:500;}
  .bp-meta{display:flex;align-items:center;gap:14px;font-size:12px;color:var(--muted);padding:14px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);flex-wrap:wrap;margin-bottom:28px;}
  .bp-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#3B2574,#1E1145);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:13px;flex-shrink:0;}
  .bp-av-name{font-weight:700;color:var(--text);}
  .bp-meta-r{margin-left:auto;display:flex;gap:14px;}
  /* CONTENT */
  .bp-content h2{font-size:20px;font-weight:800;color:var(--text);margin:32px 0 12px;letter-spacing:-.01em;}
  .bp-content h3{font-size:16px;font-weight:700;color:var(--text);margin:22px 0 8px;}
  .bp-content p{margin-bottom:16px;font-size:16px;line-height:1.72;}
  .bp-content ul{margin:12px 0 20px;padding:0;list-style:none;}
  .bp-content ul li{padding:6px 0 6px 24px;position:relative;font-size:16px;line-height:1.6;}
  .bp-content ul li::before{content:'→';position:absolute;left:0;color:var(--ambar);font-weight:700;}
  .bp-content strong{color:var(--text);font-weight:700;}
  .bp-content em{font-style:italic;}
  /* CTA INLINE */
  .bp-cta-box{background:linear-gradient(135deg,#1E1145 0%,#3B2574 100%);border-radius:14px;padding:28px;margin:36px 0;text-align:center;}
  .bp-cta-ey{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#F5A623;margin-bottom:8px;}
  .bp-cta-box h3{color:#fff;font-size:20px;font-weight:800;margin-bottom:8px;}
  .bp-cta-box p{color:rgba(255,255,255,.75);font-size:14px;margin-bottom:20px;line-height:1.5;}
  .bp-cta-btn{display:inline-flex;align-items:center;gap:10px;background:var(--ambar);color:#fff;font-weight:800;font-size:15px;padding:14px 28px;border-radius:10px;text-decoration:none;}
  /* CTA FINAL */
  .bp-cta-final{background:var(--cream2);border:2px solid var(--border);border-radius:14px;padding:24px 28px;margin-top:40px;display:flex;gap:20px;align-items:center;flex-wrap:wrap;}
  .bp-cta-final h3{color:var(--text);font-size:17px;font-weight:800;margin-bottom:4px;}
  .bp-cta-final p{color:var(--muted);font-size:14px;margin:0;flex:1;min-width:180px;}
  .bp-wa-btn{display:inline-flex;align-items:center;gap:10px;background:var(--ambar);color:#fff;font-weight:800;font-size:14px;padding:13px 22px;border-radius:10px;text-decoration:none;white-space:nowrap;}
  /* AUTHOR */
  .bp-author{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px;margin-top:32px;display:flex;gap:16px;}
  @media(max-width:500px){.bp-author{flex-direction:column;}}
  .bp-author-av{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#3B2574,#1E1145);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:22px;flex-shrink:0;}
  .bp-author-lbl{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:var(--ambar);margin-bottom:4px;}
  .bp-author-name{font-size:16px;font-weight:800;color:var(--text);margin-bottom:2px;}
  .bp-author-crm{font-size:12px;color:var(--muted);font-weight:600;margin-bottom:8px;}
  .bp-author-bio{font-size:13px;color:var(--muted);line-height:1.5;}
  /* RELATED */
  .bp-related{margin-top:40px;}
  .bp-related-title{font-size:13px;font-weight:800;color:var(--text);margin-bottom:14px;text-transform:uppercase;letter-spacing:.08em;}
  /* Resposta rápida (disputa o snippet) */
  .bp-content .resposta{background:var(--cream2);border-left:4px solid var(--ambar);border-radius:0 12px 12px 0;padding:14px 18px;margin:0 0 24px;font-size:15.5px;line-height:1.6;}
  .bp-content .resposta strong{color:var(--text);}
  .bp-content .pratica{background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--roxo-mid);border-radius:0 12px 12px 0;padding:14px 18px;margin:20px 0 24px;font-size:15.5px;line-height:1.6;}
  .bp-content .pratica strong{color:var(--text);}
  .bp-content h2{scroll-margin-top:76px;}
  .bp-content .indice{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px 18px;margin:0 0 24px;font-size:14.5px;}
  .bp-content .indice strong{display:block;font-size:11.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:6px;}
  .bp-content .indice ol{margin:0;padding-left:20px;}
  .bp-content .indice li{padding:3px 0;line-height:1.45;}
  .bp-content .indice a{color:var(--text);text-decoration:none;font-weight:600;}
  .bp-content .indice a:hover{color:var(--ambar);}
  .bp-insta{display:inline-block;margin-top:10px;font-size:13px;font-weight:800;color:var(--ambar);text-decoration:none;}
  .bp-insta:hover{text-decoration:underline;}
  /* FAQ */
  .bp-faq{margin-top:40px;}
  .bp-faq-title{font-size:13px;font-weight:800;color:var(--text);margin-bottom:14px;text-transform:uppercase;letter-spacing:.08em;}
  .bp-faq details{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:0 18px;margin-bottom:10px;}
  .bp-faq summary{cursor:pointer;font-weight:700;color:var(--text);padding:14px 0;list-style:none;display:flex;justify-content:space-between;gap:12px;font-size:15px;}
  .bp-faq summary::-webkit-details-marker{display:none;}
  .bp-faq summary::after{content:'+';color:var(--ambar);font-weight:800;flex-shrink:0;}
  .bp-faq details[open] summary::after{content:'×';}
  .bp-faq details p{padding:0 0 16px;color:var(--text-body);font-size:15px;}
  /* Hub de links (sidebar) */
  .bp-sb-hub{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px 18px;margin-top:14px;}
  .bp-sb-hub-title{font-size:11.5px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px;}
  .bp-sb-hub a{display:block;color:var(--text);text-decoration:none;font-size:14px;font-weight:600;padding:8px 0;border-top:1px solid var(--border);}
  .bp-sb-hub a:first-of-type{border-top:0;}
  .bp-sb-hub a:hover{color:var(--ambar);}
  .bp-sb-hub-cities{display:flex;flex-wrap:wrap;gap:6px 10px;padding-top:10px;border-top:1px solid var(--border);margin-top:4px;}
  .bp-sb-hub-cities span{font-size:12px;color:var(--muted);width:100%;}
  .bp-sb-hub-cities a{display:inline;border:0;padding:0;font-size:13px;font-weight:600;}
  .bp-rel-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;}
  @media(max-width:500px){.bp-rel-grid{grid-template-columns:1fr;}}
  .bp-rel-card{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:16px;text-decoration:none;display:block;}
  .bp-rel-card:hover{border-color:rgba(232,130,58,.4);}
  .bp-rel-cat{font-size:10px;font-weight:800;color:var(--ambar);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px;}
  .bp-rel-name{font-size:14px;font-weight:700;color:var(--text);line-height:1.35;}
  /* SIDEBAR */
  .bp-sidebar{}
  @media(max-width:760px){.bp-sidebar{display:none;}}
  .bp-sb-box{background:var(--roxo);border-radius:14px;padding:24px;text-align:center;position:sticky;top:76px;}
  .bp-sb-ey{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#F5A623;margin-bottom:10px;}
  .bp-sb-title{color:#fff;font-size:18px;font-weight:800;line-height:1.25;margin-bottom:10px;}
  .bp-sb-sub{color:rgba(255,255,255,.65);font-size:13px;margin-bottom:20px;line-height:1.5;}
  .bp-sb-btn{display:flex;align-items:center;justify-content:center;gap:10px;background:var(--ambar);color:#fff;font-weight:800;font-size:14px;padding:14px;border-radius:10px;text-decoration:none;margin-bottom:12px;}
  .bp-sb-link{display:flex;align-items:center;justify-content:center;gap:6px;color:rgba(255,255,255,.55);font-size:12px;text-decoration:none;}
  .bp-sb-link:hover{color:#fff;}
  .bp-sb-hr{border:none;border-top:1px solid rgba(255,255,255,.12);margin:18px 0;}
  .bp-sb-bullet{display:flex;gap:8px;align-items:flex-start;font-size:12px;color:rgba(255,255,255,.70);padding:5px 0;text-align:left;}
  .bp-sb-bullet::before{content:'✓';color:var(--ambar);font-weight:800;flex-shrink:0;}
  /* MOBILE STICKY */
  .bp-mob{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--roxo);padding:12px 20px;z-index:200;gap:12px;align-items:center;}
  @media(max-width:760px){.bp-mob{display:flex;}}
  .bp-mob-txt{color:#fff;font-size:13px;font-weight:700;flex:1;line-height:1.3;}
  .bp-mob-txt small{color:rgba(255,255,255,.6);font-size:11px;display:block;font-weight:500;}
  .bp-mob-btn{background:var(--ambar);color:#fff;font-weight:800;font-size:13px;padding:10px 18px;border-radius:8px;text-decoration:none;white-space:nowrap;}
  @media(max-width:760px){.bp{padding-bottom:72px;}}
`

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = getRelatedPosts(post)
  const tema = temaDoPost(post.slug)
  const capa = capaDoPost(post.slug)
  const irmaos = tema ? postsDoTema(tema).filter((p) => p.slug !== post.slug).slice(0, 6) : []
  // chamada por tipo de leitor (quem já usa, quem está decidindo, local, lipedema, bioimpedância)
  const chamada = chamadaDoPost(post, tema?.slug)
  const waMid = `${WA_BASE}?text=${encodeURIComponent(chamada.mensagem)}`

  // Split content at <!--CTA--> marker; <!--SIMULADOR--> (opcional) coloca o simulador compacto no ponto do texto
  // Índice clicável: dá id a cada h2 e monta a lista "Neste artigo" logo depois da resposta rápida
  const usados = new Set<string>()
  const indice: { id: string; texto: string }[] = []
  let conteudo = post.content.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const texto = inner.replace(/<[^>]+>/g, '').trim()
    let id = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
    while (usados.has(id)) id += '-2'
    usados.add(id)
    indice.push({ id, texto })
    return `<h2 id="${id}">${inner}</h2>`
  })
  if (indice.length >= 4) {
    const lista = `<nav class="indice" aria-label="Neste artigo"><strong>Neste artigo</strong><ol>${indice.map((i) => `<li><a href="#${i.id}">${i.texto}</a></li>`).join('')}</ol></nav>`
    const fimResposta = conteudo.indexOf('</div>')
    conteudo = conteudo.includes('class="resposta"') && fimResposta > -1
      ? conteudo.slice(0, fimResposta + 6) + lista + conteudo.slice(fimResposta + 6)
      : lista + conteudo
  }
  const [before, after] = conteudo.split('<!--CTA-->')
  const temSimulador = post.content.includes('<!--SIMULADOR-->')
  const [beforeA, beforeB] = (before ?? '').split('<!--SIMULADOR-->')
  const [afterA, afterB] = (after ?? '').split('<!--SIMULADOR-->')

  // JSON-LD: Article + FAQPage (quando o post tem faq) — ajuda snippet/rich results
  const url = `https://isabelaragao.com.br/blog/${post.slug}`
  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDesc,
      mainEntityOfPage: url,
      image: `${SITE}${capa.src}`,
      inLanguage: 'pt-BR',
      datePublished: publicadoEm(post),
      dateModified: atualizadoEm(post),
      // autora e editora apontam para as entidades do layout (mesmo @id), com CRM: a IA liga o texto à pessoa certa
      author: { '@type': 'Person', '@id': MEDICA.id, name: MEDICA.nome, jobTitle: MEDICA.cargo, identifier: MEDICA.crm, url: SITE },
      publisher: { '@type': 'Organization', '@id': CLINICA.id, name: CLINICA.nome, url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/icon.png` } },
    },
  ]
  jsonLd.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      ...(tema ? [{ '@type': 'ListItem', position: 3, name: tema.nome, item: `${SITE}/blog/tema/${tema.slug}` }] : []),
      { '@type': 'ListItem', position: tema ? 4 : 3, name: post.shortTitle, item: url },
    ],
  })
  if (post.faq && post.faq.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  return (
    <>
      <style>{STYLES + CSS_GRAFICOS}</style>
      <div className="bp">
        {/* NAV */}
        <nav className="bp-nav">
          <Link href="/" className="bp-brand">
            <div className="bp-logo"><img src="/marca/simbolo-branco.png" alt="" width={13} height={22} /></div>
            <span className="bp-name">Dra. Isabel Aragão</span>
          </Link>
          <div className="bp-nav-links">
            <Link href="/">Início</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <a href={WA_NAV} className="bp-nav-cta">Agendar Consulta</a>
        </nav>

        {/* BREADCRUMB */}
        <div className="bp-crumb">
          <Link href="/">Início</Link> › <Link href="/blog">Blog</Link>{tema && <> › <Link href={`/blog/tema/${tema.slug}`}>{tema.nome}</Link></>} › {post.shortTitle}
        </div>

        <div className="bp-page">
          <main>
            <article>
              <div className="bp-tag">{post.category}</div>
              <h1 className="bp-title">{post.title}</h1>
              <p className="bp-intro">{post.intro}</p>
              <div className="bp-meta">
                <Image className="bp-av" src={AVATAR.src} alt={AVATAR.alt} width={34} height={34} />
                <div>
                  <div className="bp-av-name">Dra. Isabel Aragão · CRM-SC 26139</div>
                  <div>Médica especialista em emagrecimento · São José/SC</div>
                </div>
                <div className="bp-meta-r">
                  <span>📅 {post.date}</span>
                  <span>⏱ {post.readTime}</span>
                </div>
              </div>

              {/* CAPA: foto da autora (padrão 2.0) */}
              <div className="bp-capa">
                <Image src={capa.src} alt={capa.alt} fill sizes="(max-width: 768px) 100vw, 680px" style={{ objectFit: 'cover', objectPosition: capa.posicao }} fetchPriority="high" />
              </div>

              {/* CONTENT BEFORE CTA */}
              <div
                className="bp-content"
                dangerouslySetInnerHTML={{ __html: beforeA ?? '' }}
              />
              {temSimulador && beforeB !== undefined && (
                <>
                  <Simulador compacto />
                  <div className="bp-content" dangerouslySetInnerHTML={{ __html: beforeB }} />
                </>
              )}

              {/* MID-ARTICLE CTA */}
              <div className="bp-cta-box">
                <div className="bp-cta-ey">{chamada.olho}</div>
                <h3>{chamada.titulo}</h3>
                <p>{chamada.texto}</p>
                <a href={waMid} className="bp-cta-btn" data-chamada={chamada.tipo}>{chamada.botao}</a>
              </div>

              {/* CONTENT AFTER CTA */}
              {after && (
                <>
                  <div
                    className="bp-content"
                    dangerouslySetInnerHTML={{ __html: afterA }}
                  />
                  {temSimulador && afterB !== undefined && (
                    <>
                      <Simulador compacto />
                      <div className="bp-content" dangerouslySetInnerHTML={{ __html: afterB }} />
                    </>
                  )}
                </>
              )}

              {/* CTA FINAL */}
              <div className="bp-cta-final">
                <div>
                  <h3>{chamada.fimTitulo}</h3>
                  <p>{chamada.fimTexto}</p>
                </div>
                <a href={waMid} className="bp-wa-btn" data-chamada={chamada.tipo}>💬 Falar no WhatsApp</a>
              </div>

              {/* AUTHOR */}
              <div className="bp-author">
                <Image className="bp-author-av" src={AVATAR.src} alt={AVATAR.alt} width={64} height={64} />
                <div>
                  <div className="bp-author-lbl">Sobre a autora</div>
                  <div className="bp-author-name">Dra. Isabel Aragão</div>
                  <div className="bp-author-crm">CRM-SC 26139 · Médica especialista em emagrecimento e obesidade</div>
                  <p className="bp-author-bio">Atende em São José/SC com foco em tratamento individualizado de obesidade e emagrecimento. Abordagem baseada em evidências: avaliação completa, bioimpedância e acompanhamento de perto.</p>
                  <a className="bp-insta" href={CLINICA.instagram} target="_blank" rel="noopener">Siga a Dra. Isabel no Instagram: @dra.isabelaragao →</a>
                </div>
              </div>

              {/* TEMA: hub + irmãos em ordem de leitura */}
              {tema && (
                <div className="bp-related">
                  <div className="bp-related-title">Mais sobre o tema: {tema.nome}</div>
                  <div className="bp-rel-grid">
                    {irmaos.map((r) => (
                      <Link key={r.slug} href={`/blog/${r.slug}`} className="bp-rel-card">
                        <div className="bp-rel-cat">{r.category}</div>
                        <div className="bp-rel-name">{r.shortTitle}</div>
                      </Link>
                    ))}
                  </div>
                  <p className="bp-tema-link"><Link href={`/blog/tema/${tema.slug}`}>Ver o guia completo: {tema.nome} →</Link></p>
                </div>
              )}

              {/* RELATED */}
              {related.length > 0 && (
                <div className="bp-related">
                  <div className="bp-related-title">Continue lendo</div>
                  <div className="bp-rel-grid">
                    {related.map((r) => (
                      <Link key={r.slug} href={`/blog/${r.slug}`} className="bp-rel-card">
                        <div className="bp-rel-cat">{r.category}</div>
                        <div className="bp-rel-name">{r.shortTitle}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ (renderiza só quando o post tem faq) */}
              {post.faq && post.faq.length > 0 && (
                <div className="bp-faq">
                  <div className="bp-faq-title">Perguntas frequentes</div>
                  {post.faq.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              )}

              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            </article>
          </main>

          {/* SIDEBAR */}
          <aside className="bp-sidebar">
            <div className="bp-sb-box">
              <div className="bp-sb-ey">Dra. Isabel Aragão · São José/SC</div>
              <div className="bp-sb-title">Avaliação completa de emagrecimento</div>
              <div className="bp-sb-sub">Bioimpedância + exames + plano individualizado. Presencial em São José/SC.</div>
              <a href={WA_SIDEBAR} className="bp-sb-btn">💬 Agendar pelo WhatsApp</a>
              <Link href="/" className="bp-sb-link">→ Ver a página da clínica</Link>
              <hr className="bp-sb-hr" />
              <div>
                <div className="bp-sb-bullet">Avaliação por bioimpedância</div>
                <div className="bp-sb-bullet">Plano individualizado</div>
                <div className="bp-sb-bullet">Acompanhamento de perto</div>
                <div className="bp-sb-bullet">Sem compromisso inicial</div>
              </div>
            </div>

            {/* Hub de links internos: distribui autoridade pras páginas-dinheiro e pras novas */}
            <div className="bp-sb-hub">
              <div className="bp-sb-hub-title">Temas do blog</div>
              {TEMAS.map((t) => (
                <Link key={t.slug} href={`/blog/tema/${t.slug}`}>{t.nome}</Link>
              ))}
            </div>

            <div className="bp-sb-hub">
              <div className="bp-sb-hub-title">Ferramentas e guias</div>
              <Link href="/simulador-perda-de-peso">Simulador de perda de peso</Link>
              <Link href="/calculadora-imc">Calculadora de IMC</Link>
              <Link href="/blog/quanto-emagrece-com-injetavel">Quanto dá pra emagrecer com injetável</Link>
              <Link href="/blog/como-ler-resultado-bioimpedancia">Como ler a bioimpedância</Link>
              <Link href="/blog/clinica-emagrecimento-sao-jose-sc">Clínica de emagrecimento em São José</Link>
              <div className="bp-sb-hub-cities">
                <span>Aplicação de tirzepatida:</span>
                <Link href="/blog/aplicacao-tirzepatida-sao-jose">São José</Link>
                <Link href="/blog/aplicacao-tirzepatida-florianopolis">Florianópolis</Link>
                <Link href="/blog/aplicacao-tirzepatida-palhoca">Palhoça</Link>
                <Link href="/blog/aplicacao-tirzepatida-biguacu">Biguaçu</Link>
              </div>
            </div>
          </aside>
        </div>

        {/* MOBILE STICKY */}
        <div className="bp-mob">
          <div className="bp-mob-txt">
            {chamada.barraTitulo}
            <small>{chamada.barraSub}</small>
          </div>
          <a href={waMid} className="bp-mob-btn" data-chamada={chamada.tipo}>💬 WhatsApp</a>
        </div>
      </div>
    </>
  )
}
