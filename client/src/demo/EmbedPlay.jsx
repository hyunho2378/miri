// 케이스 스터디 장 안 자동 재생. 주소에 ?play=장면 이 붙으면 그 장면 순서를 눌러 나가고, 끝나면 처음 화면을 다시 불러와 되풀이한다.
// 안내 글과 단추 없이 손 모양 표시만 움직인다. 저장소는 index.html에서 이 창 전용 임시 저장소로 바뀐다.
import { useEffect, useState } from 'react'
import { colors } from '../tokens.js'
import { useNavigate } from 'react-router-dom'
import { EMBED_SCENES } from './embedScenes.js'

const KEY = (() => { try { return new URLSearchParams(location.search).get('play') } catch { return null } })()
const START = typeof location !== 'undefined' ? location.pathname + location.search : '/'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' }
const label = (el) => `${el.getAttribute('aria-label') || ''} ${el.innerText || el.textContent || ''}`.replace(/\s+/g, ' ').trim()
function find(t) {
  if (t.sel) return [...document.querySelectorAll(t.sel)].find(visible) || null
  const pool = [...document.querySelectorAll(t.in || 'button, a, [role="option"], [role="radio"], [role="tab"], label, [role="button"]')].filter(visible)
  const hits = pool.filter((el) => (t.exact ? label(el) === t.text : label(el).includes(t.text)))
  hits.sort((a, b) => label(a).length - label(b).length)
  return hits[0] || null
}

// 이 창 안에서만 내린다(scrollIntoView는 바깥 덱 화면까지 함께 움직임)
function scrollInside(el) {
  for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    const st = getComputedStyle(n)
    if (!/(auto|scroll)/.test(st.overflowY) || n.scrollHeight <= n.clientHeight + 1) continue
    const r = el.getBoundingClientRect(); const b = n.getBoundingClientRect()
    if (r.top < b.top + 40 || r.bottom > b.bottom - 40) n.scrollTo({ top: n.scrollTop + (r.top + r.height / 2) - (b.top + b.height / 2) })
  }
  const r = el.getBoundingClientRect()
  if (r.top < 40 || r.bottom > window.innerHeight - 40) window.scrollTo({ top: window.scrollY + (r.top + r.height / 2) - window.innerHeight / 2 })
}

export default function EmbedPlay() {
  const nav = useNavigate()
  const [cur, setCur] = useState({ x: -60, y: -60, tap: 0, show: false })
  const sc = KEY ? EMBED_SCENES[KEY] : null

  useEffect(() => {
    if (!sc) return undefined
    let dead = false
    let started = false
    const onMsg = (e) => { if (e.data?.miriPlay === 'start') started = true }
    window.addEventListener('message', onMsg)
    const waitFor = async (t, max = 6000) => { let el = find(t); let n = 0; while (!el && n < max && !dead) { await sleep(100); n += 100; el = find(t) } return el }
    ;(async () => {
      if (sc.clearServer) {
        try {
          const r = await fetch('/api/dispatch?action=state', { credentials: 'same-origin' })
          const j = r.ok ? await r.json() : null
          if (j?.dispatchId) await fetch(`/api/dispatch?dispatchId=${encodeURIComponent(j.dispatchId)}`, { method: 'DELETE', credentials: 'same-origin' })
        } catch { /* 서버 없음 */ }
      }
      // 본문이 그려질 때까지 기다린 뒤 바깥 덱에 알린다(그 전까지 덱은 사진을 보인다)
      for (let n = 0; n < 100 && !dead; n += 1) { const m = document.querySelector('main'); if (m && m.innerText.trim().length > 30) break; await sleep(100) }
      await sleep(400)
      // 첫 화면 만들기(계정 고르기 등)는 덱에 보이기 전에 커서 없이 끝낸다
      for (const p of sc.pre || []) { const el = await waitFor(p.t, p.max ?? 6000); if (el) { try { el.click() } catch { /* 사라짐 */ } } await sleep(p.ms ?? 900) }
      try { window.parent.postMessage({ miriPlay: 'ready' }, '*') } catch { /* 바깥 없음 */ }
      // 덱 안에서는 그 장이 화면에 올라와 'start'를 보낼 때까지 첫 화면에 머문다. 덱 밖에서 열면 바로 시작
      if (window.parent !== window) { while (!started && !dead) await sleep(80) }
      // 첫 화면을 1초 보인 뒤 움직이기 시작
      await sleep(1000)
      for (const st of sc.steps) {
        if (dead) return
        if (st.go) { nav(st.go); await sleep(st.ms ?? 1500); continue }
        if (st.back) { nav(-1); await sleep(st.ms ?? 1200); continue }
        if (st.until) { let n = 0; while (!st.until() && n < (st.max ?? 8000) && !dead) { await sleep(100); n += 100 } await sleep(st.ms ?? 0); continue }
        const el = await waitFor(st.t, st.max)
        if (el && st.silent) { try { el.click() } catch { /* 사라짐 */ } }
        else if (el) {
          scrollInside(el)
          await sleep(350)
          const r = el.getBoundingClientRect()
          setCur((p) => ({ ...p, x: r.left + (r.width < 520 ? r.width / 2 : 60), y: r.top + r.height / 2, show: true }))
          await sleep(750)
          if (st.do === 'click') { setCur((p) => ({ ...p, tap: p.tap + 1 })); await sleep(120); try { el.click() } catch { /* 사라짐 */ } }
        }
        await sleep(st.ms ?? 1600)
      }
      if (dead) return
      await sleep(sc.hold ?? 2500)
      setCur((p) => ({ ...p, show: false }))
      await sleep(400)
      try { window.parent.postMessage({ miriPlay: 'reload' }, '*') } catch { /* 바깥 없음 */ }
      await sleep(350)
      if (!dead) window.location.replace(START)
    })()
    return () => { dead = true; window.removeEventListener('message', onMsg) }
  }, [sc, nav])

  if (!sc) return null
  const big = window.innerWidth >= 720 ? 1.6 : 1.15
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2147483000 }}>
      <svg width="28" height="28" viewBox="0 0 28 28" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '4px 3px', transform: `translate(${cur.x - 4}px, ${cur.y - 3}px) scale(${big})`, transition: 'transform .65s cubic-bezier(.3,.7,.2,1), opacity .3s', opacity: cur.show ? 1 : 0, filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.35))' }}>
        <path d="M4 3 L4 23 L9.5 18 L13 26 L16.5 24.5 L13 16.8 L20.5 16.8 Z" fill="#000" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {cur.tap > 0 && <span key={cur.tap} className="miri-embed-tap" style={{ position: 'absolute', left: cur.x - 26 * big, top: cur.y - 26 * big, width: 52 * big, height: 52 * big }} />}
      <style>{`.miri-embed-tap{border-radius:50%;border:4px solid ${colors.primary.DEFAULT};animation:miriEmbedTap .55s ease-out forwards}@keyframes miriEmbedTap{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}`}</style>
    </div>
  )
}
