// 발표용 자동 시연. /demo로 들어오면 저장된 상태를 비우고 첫 화면을 연 뒤, 스페이스를 누르면 정해 둔 순서대로 화면을 눌러 나간다.
// 발표자는 옆에서 설명만 한다. 스페이스: 시작과 일시정지, 오른쪽 화살표: 다음 동작, 숫자 1~8: 그 장면으로 이동, Esc: 끝내기. 다 끝나면 손을 떼고 평소처럼 직접 조작한다.
import { useEffect, useRef, useState } from 'react'
import { colors } from '../tokens.js'
import { useNavigate } from 'react-router-dom'
import { DEMO_SCENES } from './demoSteps.js'

const FLAG = 'miri:autodemo'
const FIRST = DEMO_SCENES[0].go

// /demo 입구: 탭 저장소를 비우고 처음 화면을 새로 불러온다(앞선 조작이 남지 않게)
export function DemoStart() {
  useEffect(() => {
    // 앞선 시연에서 서버에 남은 발령 상태를 먼저 지운다(그대로 두면 발령 장면이 진행 중 화면에서 시작된다). 8초 안에 끝나지 않으면 그대로 진행
    const clearServer = (async () => {
      try {
        const r = await fetch('/api/dispatch?action=state', { credentials: 'same-origin' })
        const j = r.ok ? await r.json() : null
        if (j?.dispatchId) await fetch(`/api/dispatch?dispatchId=${encodeURIComponent(j.dispatchId)}`, { method: 'DELETE', credentials: 'same-origin' })
      } catch { /* 서버가 없으면 이 브라우저 안에서만 진행 */ }
    })()
    Promise.race([clearServer, new Promise((ok) => setTimeout(ok, 8000))]).then(start)
  }, [])
  return <div className="min-h-screen bg-canvas" aria-busy="true" />
}

function start() {
  try {
      sessionStorage.clear()
      for (const k of Object.keys(localStorage)) if (k.startsWith('miri') && !/region|mobile\.device/.test(k)) localStorage.removeItem(k)
      sessionStorage.setItem(FLAG, new URLSearchParams(location.search).get('auto') === '1' ? 'auto' : 'wait')
  } catch { /* 저장소를 못 쓰면 그대로 진행 */ }
  window.location.replace(FIRST)
}

// 화면 안(같은 출처 iframe 포함)에서 글자나 선택자로 대상을 찾는다
const docs = () => {
  const out = [document]
  for (const f of document.querySelectorAll('iframe')) { try { if (f.contentDocument) out.push(f.contentDocument) } catch { /* 다른 출처 */ } }
  return out
}
const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' }
const label = (el) => `${el.getAttribute('aria-label') || ''} ${el.innerText || el.textContent || ''}`.replace(/\s+/g, ' ').trim()
function find(t) {
  if (!t) return null
  for (const d of docs()) {
    if (t.sel) { const el = [...d.querySelectorAll(t.sel)].find(visible); if (el) return el; continue }
    const pool = [...d.querySelectorAll(t.in || 'button, a, [role="option"], [role="radio"], [role="tab"], label, [role="button"]')].filter(visible)
    const hit = pool.find((el) => (t.exact ? label(el) === t.text : label(el).includes(t.text)))
    if (hit) return hit
  }
  return null
}
// iframe 안 대상은 바깥 화면 좌표로 바꾼다
function rectOf(el) {
  const r = el.getBoundingClientRect()
  const win = el.ownerDocument.defaultView
  if (win === window) return r
  const fr = [...document.querySelectorAll('iframe')].find((f) => f.contentWindow === win)
  if (!fr) return r
  const fb = fr.getBoundingClientRect()
  const sx = fb.width / (fr.clientWidth || fb.width) || 1
  return { left: fb.left + r.left * sx, top: fb.top + r.top * sx, width: r.width * sx, height: r.height * sx }
}

export default function AutoDemo() {
  const nav = useNavigate()
  const [mode, setMode] = useState(null) // null: 없음, wait: 시작 대기, run, pause, done
  const [scene, setScene] = useState(0)
  const [cur, setCur] = useState({ x: -40, y: -40, tap: 0, show: false })
  const ctl = useRef({ paused: false, skip: false, jump: null, stop: false })

  useEffect(() => {
    const f = sessionStorage.getItem(FLAG)
    if (!f) return
    sessionStorage.removeItem(FLAG)
    setMode(f === 'auto' ? 'run' : 'wait')
  }, [])

  // 키보드
  useEffect(() => {
    if (!mode || mode === 'done') return
    const onKey = (e) => {
      if (e.target?.closest?.('input, textarea, [contenteditable="true"]') && e.key !== 'Escape') return
      const c = ctl.current
      if (e.key === ' ') {
        e.preventDefault()
        if (mode === 'wait') setMode('run')
        else if (mode === 'run' || mode === 'pause') { c.paused = !c.paused; setMode(c.paused ? 'pause' : 'run') }
      } else if (e.key === 'ArrowRight') { e.preventDefault(); c.skip = true }
      else if (/^[1-9]$/.test(e.key) && DEMO_SCENES[+e.key - 1]) { e.preventDefault(); c.jump = +e.key - 1; c.skip = true; if (mode === 'wait') setMode('run') }
      else if (e.key === 'Escape') { c.stop = true; c.skip = true; setMode('done') }
    }
    window.addEventListener('keydown', onKey, true)
    for (const d of docs().slice(1)) d.addEventListener('keydown', onKey, true)
    return () => { window.removeEventListener('keydown', onKey, true); for (const d of docs().slice(1)) d.removeEventListener('keydown', onKey, true) }
  }, [mode])

  // 진행
  useEffect(() => {
    if (mode !== 'run' || ctl.current.running) return
    ctl.current.running = true
    const c = ctl.current
    const holdWhilePaused = async () => { while (c.paused && !c.stop) await new Promise((r) => setTimeout(r, 80)) }
    const pausable = async (ms) => { // 일시정지 동안은 시간이 흐르지 않게
      let left = ms
      while (left > 0 && !c.skip && !c.stop) {
        await new Promise((r) => setTimeout(r, 50))
        if (!c.paused) left -= 50
      }
    }
    const waitFor = async (t, max = 6000) => {
      let el = find(t); let n = 0
      while (!el && n < max && !c.skip && !c.stop) { await new Promise((r) => setTimeout(r, 100)); n += 100; el = find(t) }
      return el
    }
    const moveTo = async (el) => {
      el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' })
      await pausable(350)
      const r = rectOf(el)
      setCur((p) => ({ ...p, x: r.left + Math.min(r.width / 2, 60), y: r.top + r.height / 2, show: true }))
      await pausable(700)
    }
    ;(async () => {
      let si = c.jump ?? 0
      c.jump = null
      while (si < DEMO_SCENES.length && !c.stop) {
        const sc = DEMO_SCENES[si]
        setScene(si)
        c.skip = false
        if (sc.go && location.pathname !== sc.go) {
          // 메뉴가 보이면 메뉴를 눌러 넘어가고, 없으면 주소로 연다
          const link = sc.link ? find({ text: sc.link, in: 'nav a, aside a' }) : null
          if (link) { await moveTo(link); setCur((p) => ({ ...p, tap: p.tap + 1 })); await pausable(120); link.click(); await pausable(300) }
          if (location.pathname !== sc.go) nav(sc.go)
        }
        if (sc.go) await pausable(sc.settle ?? 1200)
        for (const st of sc.steps) {
          if (c.stop || c.jump != null) break
          c.skip = false
          await holdWhilePaused()
          if (st.go) { nav(st.go); await pausable(st.ms ?? 1500); continue }
          if (st.until) { let n = 0; while (!st.until() && n < (st.max ?? 8000) && !c.skip && !c.stop) { await new Promise((r) => setTimeout(r, 100)); n += 100 } await pausable(st.ms ?? 0); continue }
          const el = st.t ? await waitFor(st.t, st.max) : null
          if (el) {
            await moveTo(el)
            if (st.do === 'click') {
              setCur((p) => ({ ...p, tap: p.tap + 1 }))
              await pausable(120)
              try { el.click() } catch { /* 사라진 대상 */ }
            }
          }
          await pausable(st.ms ?? 1600)
        }
        if (c.jump != null) { si = c.jump; c.jump = null; continue }
        si += 1
      }
      setCur((p) => ({ ...p, show: false }))
      c.running = false
      setMode('done')
    })()
  }, [mode, nav])

  if (!mode || mode === 'done') return null
  const total = DEMO_SCENES.length
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2147483000 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, height: 3, width: `${((scene + (mode === 'wait' ? 0 : 1)) / total) * 100}%`, background: colors.primary.DEFAULT, transition: 'width .4s' }} />
      <svg width="28" height="28" viewBox="0 0 28 28" style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${cur.x - 4}px, ${cur.y - 3}px)`, transition: 'transform .65s cubic-bezier(.3,.7,.2,1), opacity .3s', opacity: cur.show ? 1 : 0, filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.35))' }}>
        <path d="M4 3 L4 23 L9.5 18 L13 26 L16.5 24.5 L13 16.8 L20.5 16.8 Z" fill="#000" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {cur.tap > 0 && <span key={cur.tap} className="miri-demo-tap" style={{ position: 'absolute', left: cur.x - 22, top: cur.y - 22 }} />}
      {(mode === 'wait' || mode === 'pause') && (
        <span style={{ position: 'absolute', right: 16, bottom: 16, padding: '6px 10px', borderRadius: 8, background: 'rgba(0,0,0,.72)', color: '#fff', fontSize: 13 }}>
          {mode === 'wait' ? '스페이스로 시작' : '일시정지'}
        </span>
      )}
      <style>{`.miri-demo-tap{width:44px;height:44px;border-radius:50%;border:3px solid ${colors.primary.DEFAULT};animation:miriTap .55s ease-out forwards}@keyframes miriTap{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}`}</style>
    </div>
  )
}
