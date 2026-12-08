'use client'
// Atribuição da origem para o WhatsApp: quando a visita chega de um anúncio do Google
// (gclid/gbraid/wbraid na URL, que o Google adiciona sozinho), guardamos isso na sessão
// e trocamos o texto pré-preenchido dos botões de WhatsApp para "vi o anúncio". Assim a
// 1ª mensagem já diz se veio de anúncio ou do site orgânico, e a IA do WhatsApp (sistema
// da clínica, lib/leads/registrar.ts) classifica o lead sem perguntar.
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const CHAVE = 'veio-de-anuncio'
// De onde a visita veio (guardado só nesta aba, sem cookie) e o aviso de clique para o sistema da
// clínica. Quando a pessoa apaga o texto pronto do WhatsApp, a 1ª mensagem chega sem pista; com o
// aviso (página + origem da visita, nada que identifique a pessoa) o sistema casa o clique com o
// contato novo pelo horário (clinica-app: lib/leads/clique-site.ts).
const CHAVE_ORIGEM = 'origem-visita'
const AVISO_CLIQUE = 'https://sistema.isabelaragao.com.br/api/site/clique-whatsapp'

function origemDaVisita(deAnuncio: boolean): string {
  if (deAnuncio) return 'anuncio'
  let host = ''
  try {
    host = document.referrer ? new URL(document.referrer).hostname : ''
  } catch {
    /* referrer inválido: trata como direto */
  }
  if (!host || host.endsWith('isabelaragao.com.br')) return 'direto'
  if (/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)) return 'busca'
  if (/instagram|linktr\.ee/.test(host)) return 'instagram'
  if (/facebook|fb\.com/.test(host)) return 'facebook'
  return 'outro'
}
const TEXTO_ANUNCIO = 'Olá, vi o anúncio da Dra. Isabel no Google e gostaria de saber mais sobre agendamento de consulta'

export default function AdsAttribution() {
  const pathname = usePathname()
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search)
      const deAnuncio = ['gclid', 'gbraid', 'wbraid'].some((k) => p.has(k)) || p.get('utm_medium') === 'cpc'
      if (deAnuncio) sessionStorage.setItem(CHAVE, '1')
      // a 1ª página da visita decide a origem; anúncio vence o que já estava guardado
      if (deAnuncio || !sessionStorage.getItem(CHAVE_ORIGEM)) sessionStorage.setItem(CHAVE_ORIGEM, origemDaVisita(deAnuncio))
      if (sessionStorage.getItem(CHAVE) !== '1') return
      document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach((a) => {
        const u = new URL(a.href)
        u.searchParams.set('text', TEXTO_ANUNCIO)
        a.href = u.toString()
      })
    } catch {
      /* sessionStorage bloqueado: fica o texto padrão */
    }
  }, [pathname])

  // Um ouvinte só, no documento: vale para todos os botões de WhatsApp, de qualquer página.
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]')
      if (!a) return
      try {
        const origem = sessionStorage.getItem(CHAVE_ORIGEM) || 'outro'
        navigator.sendBeacon(AVISO_CLIQUE, JSON.stringify({ pagina: window.location.pathname, origem }))
      } catch {
        /* sem sendBeacon ou sessionStorage: o clique segue normal, só não avisa */
      }
    }
    document.addEventListener('click', aoClicar, true)
    return () => document.removeEventListener('click', aoClicar, true)
  }, [])
  return null
}
