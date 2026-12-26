// 최종 발표(2026. 12. 14., QA 포함 15분)용 추가 장. 케이스 스터디 화면 틀(Txt, dg-sec, 검은 장)을 그대로 쓰고
// 교수님 공지 양식(타이틀, 주제 소개, DD 단계별 과업, 시연)과 강의계획서 8칸 중 스크롤형에 없던 칸만 채운다.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { LINKS } from './caseCopy3.js';
import './deck.css';
import { findSlide } from './Present.jsx';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const TEAM = { no: '5', name: '오아시스', people: ['주현호', '허준희', '김서환', '김채린'] };

const Txt = ({ badge, title, sub, light = false }) => (
  <div className={`txt-wrap${light ? ' on-dark' : ''}`}>
    <span className="badge">{badge}</span>
    <p className="txt-title">{title.map((t, i) => <span key={i} className="tt-ph">{t}{i < title.length - 1 ? ' ' : ''}</span>)}</p>
    {sub?.map((s, i) => <p key={i} className="sub">{s}</p>)}
  </div>
);
const Word = ({ w }) => <p className="bigword" aria-hidden="true"><span data-slide>{w}</span></p>;

// 칸마다 선이 있는 표. 줄이 화면에 들어오면 위에서부터 차례로 떠오른다
function Table({ head, rows, widths, sm = false }) {
  return (
    <table className={`dk-tb${sm ? ' sm' : ''}`}>
      {widths ? <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup> : null}
      {head ? <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead> : null}
      <tbody>{rows.map((r, i) => <tr key={i} className="dk-row">{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
    </table>
  );
}

// 표 줄과 만다라트 칸, 막대가 들어올 때 움직이는 연출(케이스 스터디 item-wrap 값과 같게 0.1초 간격)
export function useDeckMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.dk-tb').forEach((tb) => {
        const rows = tb.querySelectorAll('.dk-row');
        gsap.set(rows, { autoAlpha: 0, y: 24 });
        ScrollTrigger.create({ trigger: tb, start: 'top 85%', once: true, onEnter: () => gsap.to(rows, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 }) });
      });
      gsap.utils.toArray('.dk-embed .p-table').forEach((tb) => {
        const rows = tb.querySelectorAll('tbody tr');
        gsap.set(rows, { autoAlpha: 0, y: 24 });
        ScrollTrigger.create({ trigger: tb.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(rows, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1, delay: 0.2 }) });
      });
      gsap.utils.toArray('.dk-embed .p-head').forEach((h) => {
        gsap.set(h, { autoAlpha: 0, y: 40 });
        ScrollTrigger.create({ trigger: h.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(h, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }) });
      });
      gsap.utils.toArray('.dk-embed .p-item, .dk-embed .p-steps > div, .dk-embed .p-whys > *, .dk-embed .p-hmw > *').forEach((el, i, all) => {
        gsap.set(el, { autoAlpha: 0, y: 30 });
        ScrollTrigger.create({ trigger: el.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', delay: 0.25 + (Array.from(el.parentElement.children).indexOf(el)) * 0.1 }) });
      });
      gsap.utils.toArray('.dk-embed .p-score i b').forEach((b, i) => {
        gsap.set(b, { scaleX: 0, transformOrigin: 'left center' });
        ScrollTrigger.create({ trigger: b.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(b, { scaleX: 1, duration: 0.8, ease: 'power2.out', delay: 0.3 + i * 0.06 }) });
      });
      gsap.utils.toArray('.dk-embed .p-manda-grid span:not(.c)').forEach((c, i) => {
        gsap.set(c, { autoAlpha: 0, scale: 0.86 });
        ScrollTrigger.create({ trigger: c.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(c, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', delay: 0.2 + (i % 8) * 0.05 + Math.floor(i / 8) * 0.15 }) });
      });
      gsap.utils.toArray('.dk-embed .p-nums > div').forEach((d) => {
        gsap.set(d, { autoAlpha: 0, y: 30 });
        ScrollTrigger.create({ trigger: d.closest('section'), start: 'top 60%', once: true, onEnter: () => gsap.to(d, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.2 + Array.from(d.parentElement.children).indexOf(d) * 0.12 }) });
      });
      gsap.utils.toArray('.dk-manda-grid').forEach((g, gi) => {
        const cells = g.querySelectorAll('span:not(.c)');
        gsap.set(cells, { autoAlpha: 0, scale: 0.86 });
        ScrollTrigger.create({ trigger: g, start: 'top 85%', once: true, onEnter: () => gsap.to(cells, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', stagger: 0.05, delay: gi * 0.15 }) });
      });
      gsap.utils.toArray('.dk-flow li').forEach((li, i) => {
        gsap.set(li, { autoAlpha: 0, y: 30 });
        ScrollTrigger.create({ trigger: li.parentElement, start: 'top 85%', once: true, onEnter: () => gsap.to(li, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', delay: i * 0.12 }) });
      });
      const bars = gsap.utils.toArray('.dk-score i b');
      if (bars.length) {
        gsap.set(bars, { scaleX: 0 });
        ScrollTrigger.create({ trigger: '.dk-score', start: 'top 85%', once: true, onEnter: () => gsap.to(bars, { scaleX: 1, duration: 0.8, ease: 'power2.out', stagger: 0.06 }) });
      }
      gsap.utils.toArray('.dk-num b[data-n]').forEach((el) => {
        const end = Number(el.dataset.n); const dec = (el.dataset.n.split('.')[1] || '').length; const suf = el.dataset.u || ''; const o = { v: 0 };
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.1, ease: 'power2.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) + suf; } }) });
      });
      gsap.utils.toArray('.dk-award-ph img').forEach((img, i) => {
        gsap.set(img, { autoAlpha: 0, y: 60 });
        ScrollTrigger.create({ trigger: img, start: 'top 95%', once: true, onEnter: () => gsap.to(img, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.12 }) });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);
}

// ───── 화살표 넘김: 스크롤 연출은 그대로 두고, 한 번 누르면 다음 멈춤 자리까지 부드럽게 내려간다 ─────
const STEP_KEYS_NEXT = ['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'Enter'];
const STEP_KEYS_PREV = ['ArrowUp', 'ArrowLeft', 'PageUp'];
function stops() {
  // 장 머리 자리를 먼저 잡고, 한 화면을 넘는 장만 중간과 끝 자리를 더한다. 장 머리와 80px 안쪽으로 가까운 중간 자리는 뺀다
  const vh = window.innerHeight; const max = document.documentElement.scrollHeight - vh;
  const heads = []; const extra = [];
  document.querySelectorAll('.portfolio > section').forEach((s) => {
    const top = Math.round(s.getBoundingClientRect().top + window.scrollY); const h = s.offsetHeight;
    heads.push(top);
    if (h > vh * 1.04) { for (let y = top + vh * 0.8; y < top + h - vh - 40; y += vh * 0.8) extra.push(Math.round(y)); extra.push(top + h - vh); }
  });
  const hs = heads.map((y) => Math.min(max, y));
  const ex = extra.map((y) => Math.min(max, y)).filter((y) => hs.every((t) => Math.abs(t - y) > 80));
  return [...new Set([0, ...hs, ...ex])].sort((x, y) => x - y);
}
// ───── 장 등장 연출: 장에 닿으면 머리말이 먼저 올라오고 본문 요소가 차례로 올라온다(power3.out) ─────
let lastRevealed = null;
function revealAt(y, delay = 0) {
  let sec = null;
  document.querySelectorAll('.portfolio > section').forEach((s) => { const t = s.getBoundingClientRect().top + window.scrollY; if (Math.abs(t - y) < 12) sec = s; });
  if (!sec || sec === lastRevealed) return;
  lastRevealed = sec;
  // 장 안 요소 등장 효과도 끈다
  if (sec) return;
  if (sec.hasAttribute('data-static')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const head = sec.querySelectorAll('.c-head');
  const items = [];
  sec.querySelectorAll('.c-canvas .b-in:not(.c-head)').forEach((b) => {
    if (b.hasAttribute('data-noanim') || sec.hasAttribute('data-steps')) { items.push(b); return; }
    const kids = [...b.children].filter((k) => k.tagName !== 'STYLE');
    if (kids.length > 1 && kids.length <= 40) items.push(...kids); else items.push(b);
  });
  gsap.killTweensOf([...head, ...items]);
  const tl = gsap.timeline({ delay });
  tl.fromTo(head, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' });
  tl.fromTo(items, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: Math.min(0.14, 1.4 / Math.max(1, items.length)), clearProps: 'transform,opacity' }, 0.18);
}
// 한국어 고아 방지: 2줄 이상인 글의 마지막 줄이 1어절이면 마지막 두 어절 사이를 붙임표 없는 공백(NBSP)으로 묶는다
function fixWidows() {
  const sel = 'html.deck .portfolio p, html.deck .portfolio li, html.deck .portfolio dd, html.deck .portfolio dt, html.deck .portfolio cite, html.deck .portfolio figcaption, html.deck .portfolio h2, html.deck .portfolio h3, html.deck .portfolio b, html.deck .portfolio span, html.deck .portfolio em';
  document.querySelectorAll(sel).forEach((el) => {
    if ([...el.children].some((c) => !['BR', 'SPAN', 'B', 'EM', 'STRONG', 'I'].includes(c.tagName))) return;
    const words = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const re = /\S+/g; let m; while ((m = re.exec(n.data))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const r = rg.getClientRects()[0]; if (r && r.width) words.push({ n, i: m.index, top: r.top }); } }
    if (words.length < 3) return;
    const lastTop = words[words.length - 1].top; const firstTop = words[0].top;
    if (Math.abs(lastTop - firstTop) < 6) return;
    const onLast = words.filter((x) => Math.abs(x.top - lastTop) < 6);
    if (onLast.length !== 1) return;
    const lw = onLast[0]; const d = lw.n.data; const sp = d.lastIndexOf(' ', lw.i - 1);
    if (sp >= 0 && sp === lw.i - 1) lw.n.data = d.slice(0, sp) + '\u00A0' + d.slice(sp + 1);
  });
}

export function useDeckNav() {
  useEffect(() => {
    let t = 0; const run = () => { clearTimeout(t); t = setTimeout(() => { if (document.documentElement.classList.contains('deck')) { fixWidows(); fixWidows(); } }, 600); };
    (document.fonts?.ready || Promise.resolve()).then(run);
    window.addEventListener('resize', run);
    return () => window.removeEventListener('resize', run);
  }, []);
  const [pos, setPos] = useState([1, 1]);
  const busy = useRef(false);
  useEffect(() => {
    document.documentElement.classList.add('deck');
    const cur = (list) => { let k = 0; list.forEach((y, i) => { if (y <= window.scrollY + 8) k = i; }); return k; };
    const update = () => { const l = stops(); setPos([cur(l) + 1, l.length]); };
    const goTo = (k) => {
      const l = stops(); const i = Math.max(0, Math.min(l.length - 1, k)); const d = Math.abs(l[i] - window.scrollY);
      // 장 넘김 효과 없이 바로 바꾼다(발표 속도 우선)
      void d; gsap.killTweensOf(window); busy.current = false;
      window.scrollTo(0, l[i]); setPos([i + 1, l.length]);
    };
    // 장 안 단계: data-steps가 있는 장은 화살표를 먼저 장 안 단계에 쓰고, 끝난 뒤 다음 장으로 간다
    const inner = (dir) => {
      const y = window.scrollY + 8; let sec = null;
      document.querySelectorAll('.portfolio > section[data-steps]').forEach((s) => { const t = s.getBoundingClientRect().top + window.scrollY; if (Math.abs(t - window.scrollY) < 12) sec = s; });
      if (!sec || y < 0) return false;
      const n = +sec.dataset.steps; const k = +(sec.dataset.step || 0); const to = k + dir;
      if (to < 0 || to >= n) return false;
      sec.dataset.step = String(to); sec.dispatchEvent(new CustomEvent('deckstep', { detail: to })); return true;
    };
    const step = (dir) => { if (busy.current) return; if (inner(dir)) return; const l = stops(); goTo(cur(l) + dir); };
    window.__deckGo = (n) => { gsap.killTweensOf(window); busy.current = false; const l = stops(); window.scrollTo(0, l[Math.max(0, Math.min(l.length - 1, n - 1))]); update(); lastRevealed = null; revealAt(window.scrollY); };
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('.dk-pages')) return;
      if (STEP_KEYS_NEXT.includes(e.key)) { e.preventDefault(); step(1); }
      else if (STEP_KEYS_PREV.includes(e.key)) { e.preventDefault(); step(-1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(1e4); }
      else if (e.code === 'KeyF' || e.key === 'f' || e.key === 'F' || e.key === 'ㄹ') {
        e.preventDefault();
        const l = stops(); const at = cur(l);
        const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
        // 전체 화면이 켜지고 꺼진 뒤 화면 높이가 바뀌므로 보던 장으로 다시 맞춘다
        Promise.resolve(p).catch(() => {}).finally(() => setTimeout(() => window.__deckGo(at + 1), 350));
      }
    };
    let lock = 0;
    // 휴대폰에서는 장을 작게 줄여 아래로 이어 보므로 한 장씩 넘기지 않는다
    const small = () => window.innerWidth < 900;
    const onWheel = (e) => { if (small() || e.target.closest?.('.layer-scroll')) return; e.preventDefault(); const now = Date.now(); if (now - lock < 250 || Math.abs(e.deltaY) < 12) return; lock = now; step(e.deltaY > 0 ? 1 : -1); };
    let ty = null;
    const onTs = (e) => { ty = e.touches[0].clientY; };
    const onTe = (e) => { if (ty == null || small()) return; const d = ty - e.changedTouches[0].clientY; if (Math.abs(d) > 40) step(d > 0 ? 1 : -1); ty = null; };
    const onTm = (e) => { if (!small() && !e.target.closest?.('input') && !e.target.closest?.('.layer-scroll')) e.preventDefault(); };
    window.addEventListener('keydown', onKey, true);
    // 시연 화면(같은 출처 iframe)에 초점이 들어가도 화살표가 먹도록 안쪽 창에도 같은 키를 건다
    const hook = (f) => { try { const w = f.contentWindow; if (w && !w.__deckHooked) { w.__deckHooked = true; w.addEventListener('keydown', onKey, true); } } catch (err) { /* 다른 출처 */ } };
    const onLoad = (e) => { if (e.target?.tagName === 'IFRAME') hook(e.target); };
    document.addEventListener('load', onLoad, true);
    const iv = setInterval(() => { document.querySelectorAll('iframe').forEach(hook); }, 800);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTs, { passive: true });
    window.addEventListener('touchend', onTe);
    window.addEventListener('touchmove', onTm, { passive: false });
    window.addEventListener('resize', update);
    const t = setTimeout(update, 900);
    return () => {
      document.documentElement.classList.remove('deck');
      window.removeEventListener('keydown', onKey, true); window.removeEventListener('resize', update);
      document.removeEventListener('load', onLoad, true); clearInterval(iv);
      window.removeEventListener('wheel', onWheel); window.removeEventListener('touchstart', onTs); window.removeEventListener('touchend', onTe); window.removeEventListener('touchmove', onTm);
      clearTimeout(t);
    };
  }, []);
  return pos;
}
const pageName = (sec, i) => {
  const eye = sec.querySelector('.c-eye')?.textContent?.trim();
  const t = sec.querySelector('.c-title')?.textContent?.trim();
  if (t) return [eye || '', t];
  if (sec.classList.contains('t-photo')) return ['Chapter', (sec.textContent || '').replace(/\s+/g, ' ').replace(/(\d)([A-Za-z])/, '$1 $2').trim() || sec.id];
  if (sec.id === 'credits') return ['Credits', '팀과 수업 정보'];
  const h = sec.querySelector('h1, h2, h3')?.textContent?.trim();
  return [i === 0 ? 'Cover' : '', h || sec.id];
};
export function DeckCounter({ pos }) {
  const [open, setOpen] = useState(false);
  const [list, setList] = useState([]);
  const box = useRef(null);
  const toggle = () => {
    if (!open) setList([...document.querySelectorAll('.portfolio > section')].map(pageName));
    setOpen(!open);
  };
  useEffect(() => {
    if (!open) return undefined;
    box.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
    const onDown = (e) => { if (!e.target.closest?.('.dk-nav')) setOpen(false); };
    const onEsc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown, true); window.addEventListener('keydown', onEsc, true);
    return () => { document.removeEventListener('pointerdown', onDown, true); window.removeEventListener('keydown', onEsc, true); };
  }, [open]);
  const go = (i) => { setOpen(false); window.__deckGo?.(i + 1); };
  return (
    <div className="dk-nav">
      {open ? (
        <ol className="dk-pages layer-scroll" ref={box} aria-label="장 목록">
          {list.map(([eye, t], i) => (
            <li key={i}><button type="button" aria-current={i + 1 === pos[0] ? 'page' : undefined} onClick={() => go(i)}><em>{i + 1}</em><span>{eye ? <small>{eye}</small> : null}{t}</span></button></li>
          ))}
        </ol>
      ) : null}
      <button type="button" className="dk-count" aria-live="polite" aria-expanded={open} aria-label="장 목록 열기" onClick={toggle}><b>{pos[0]}</b> / {pos[1]}</button>
    </div>
  );
}

// ───── Title: 팀 번호와 팀명, 팀원 전체 ─────
export const HeroTeam = () => (
  <p className="dk-team"><b>Team {TEAM.no} {TEAM.name}</b>{TEAM.people.map((n) => <span key={n}>{n}</span>)}</p>
);

// ───── 주제 소개: 발표에 자주 나오는 말 ─────
export function Terms() {
  return (
    <section className="dg-sec dk-sec" id="terms">
      <Txt badge="Topic  먼저 알아 둘 말" title={['발표에 자주 나오는 말을', '먼저 짚고 가겠습니다.']} />
      <Table sm widths={['24%', '76%']} head={['말', '뜻']} rows={[
        ['거동 불편 주민', '산불이 나도 혼자 걸어서 대피하기 어려운 어르신과 장애인'],
        ['동 재난 담당자', '행정복지센터에서 재난을 맡아 대피 명령 때 주민을 옮기는 공무원, 미리의 주 사용자'],
        ['도우미', '통장과 반장, 자율방재단처럼 거동 불편 주민을 차까지 돕도록 지정된 사람'],
        ['발령', '시가 대피 명령을 내리는 일, 미리에서는 훈련으로 미리 해 볼 수 있음'],
        ['부족분', '불이 마을에 닿기 전까지 지금 차와 도우미로 옮기지 못하는 사람 수'],
        ['이송 등급', '도보와 부축, 휠체어, 침상의 4단계로 나눈 이동 방법, 등급마다 필요한 차가 다름'],
      ]} />
    </section>
  );
}

// ───── DD 단계별 과업: 다이아몬드 그림 아래 단계 문구(교수님 공지 "DD 단계별 과업 수행") ─────
export const DIAMOND_DECK = {
  badge: 'Double Diamond  단계별 과업',
  title: ['수업에서 배운 방법을 단계마다 적용하고', '산출물로 남겼습니다.'],
  stages: [
    { id: 'discover', en: 'Discover', ko: '발견', did: ['산불 기록과 위성 영상 조사', '동해 현장 2곳 면담', '시청 안전과 서면 답변', '이해관계자 지도'] },
    { id: 'define', en: 'Define', ko: '정의', did: ['말과 행동 비교', '5 Whys', '진짜 문제 정의', 'POV와 HMW 3개'] },
    { id: 'develop', en: 'Develop', ko: '전개', did: ['What If와 만다라트 24개', '3가지 기준으로 수렴', '약속 4가지와 서비스 청사진', '공동창의와 AI 검증'] },
    { id: 'deliver', en: 'Deliver', ko: '전달', did: ['사용성 평가 과제 4개', '만족도 10문항', '결과 분석과 화면 수정', '공개 주소로 배포'] },
  ],
};

// ───── Develop 발산과 수렴(강의계획서 Ideate) ─────
export function Ideate() {
  const flow = [
    ['HMW', '정의 단계의 질문 3개'],
    ['What If', '산불 당일 장면 8개 가정'],
    ['만다라트', 'HMW마다 8칸, 아이디어 24개'],
    ['수렴', '바람직성과 실현 가능성, 지속 가능성'],
    ['통합', '평소에 맺는 약속 4가지'],
    ['청사진', '단계별 앞무대와 뒷무대'],
    ['공동창의', '같은 사람에게 다시 확인'],
  ];
  return (
    <section className="bg-bk dg-sec dk-sec dk-word" id="develop">
      <Word w="DEVELOP" />
      <Txt badge="03 Develop  기법과 통합 과정" title={['진짜 문제에서 나온 HMW를 펼치고', '기준으로 골라 약속으로 묶었습니다.']} light />
      <ol className="dk-flow">{flow.map(([k, v], i) => <li key={k}><em>{String(i + 1).padStart(2, '0')}</em><b>{k}</b><span>{v}</span></li>)}</ol>
    </section>
  );
}
export function Mandala() {
  const data = [
    ['못 옮길 사람 수 미리 알기', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과 비교', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
    ['안 오면 다음 사람 바로 찾기', ['수락과 불가 응답', '10분 무응답 교체', '교체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
    ['사람과 기관의 사전 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
  ];
  return (
    <section className="dg-sec dk-sec" id="mandala">
      <Txt badge="Develop  발산: 만다라트" title={['HMW마다 8칸씩', '기능 아이디어를 채웠습니다.']} />
      <div className="dk-manda">
        {data.map(([c, cells], i) => {
          const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
          return (
            <div key={c}>
              <p className="dk-manda-h">HMW {String(i + 1).padStart(2, '0')}</p>
              <div className="dk-manda-grid">{g.map((t, j) => <span key={t} className={j === 4 ? 'c' : ''}>{t}</span>)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Converge() {
  return (
    <section className="dg-sec dk-sec" id="converge">
      <Txt badge="Develop  수렴: 바꾼 아이디어" title={['바람직성과 실현 가능성, 지속 가능성에 맞지 않는 아이디어는', '다른 방법으로 바꿨습니다.']} />
      <Table sm widths={['22%', '14%', '36%', '28%']} head={['아이디어', '맞지 않은 기준', '이유', '바꾼 방법']} rows={[
        ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례로 보기 어렵다는 안내를 받았습니다.', '본인 동의서로 정보를 받습니다.'],
        ['공공데이터로 취약계층 명부 받기', '실현 가능성', '명부는 공개 제공이 어렵다는 답을 받았습니다.', '시 내부 명부는 시 안에서만 계산합니다.'],
        ['요청해야 오는 택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 그날 요청해야 오는 차라 올지 알 수 없습니다.', '미확정 차량으로 따로 셉니다.'],
        ['개인 차량 등록', '실현 가능성', '멘토링에서 계산에서 빼기로 정했습니다.', '협약 승용차로 계산합니다.'],
        ['AI가 배정까지 결정', '바람직성', '배정은 담당자가 원문과 맞춰 보고 확정해야 합니다.', 'AI는 서류 읽기를 맡고 배정은 규칙으로 합니다.'],
      ]} />
    </section>
  );
}

// ───── 독창성: 기존 방식과 다른 점 ─────
export function Different() {
  return (
    <section className="dg-sec dk-sec" id="different">
      <Txt badge="Develop  기존 방식과 다른 점" title={['이송 계산과 도우미, 차량, 몸 상태, 소방 인계가', '모두 불이 나기 전의 일이 됐습니다.']} />
      <Table widths={['20%', '40%', '40%']} head={['구분', '기존 방식', '미리']} rows={[
        ['이송 계산', '1대1 지정만 있고 부족 인원은 모름', '평소에 마을별 부족분을 계산'],
        ['도우미', '불이 난 뒤 전화로 확인', '평소 동의와 그날 수락, 10분 무응답 교체'],
        ['차량', '재난 때 교통 부서가 산불이 난 뒤에 요청', '택시 운송조합과 승용차 사전 협약'],
        ['몸 상태', '명부까지 닿는 길이 없음', '돌봄 인력 현장 소식과 AI 서류 판독'],
        ['소방', '발령 뒤에 못 옮긴 사람을 파악', '불이 닿기 전에 위치와 함께 인계'],
      ]} />
    </section>
  );
}

// ───── 공동창의: 같은 사람과 여러 번 오간 흐름 ─────
export function CoCreate() {
  return (
    <section className="dg-sec dk-sec" id="cocreate">
      <Txt badge="Develop  공동창의" title={['같은 담당자와 전문가에게 화면을 보이고', '고친 뒤 다시 확인받았습니다.']} />
      <Table sm widths={['12%', '29.3%', '29.3%', '29.3%']} head={['단계', '한림대학교 응급의학 교수', 'SafetyNevi 개발자', '망상동 재난 담당']} rows={[
        ['첫 연락', '10. 20. AI 판독 결과를 어디까지 믿어야 하는지 메일로 여쭸습니다.', '10. 20. 위치가 모호한 재난문자를 위험구역으로 바꾸는 방법을 여쭸습니다.', '10. 26. “만약에 연락이 안되면 더 이상 할 방도가 없죠”라고 답했습니다.'],
        ['직접 사용', '10. 22. 상황판과 서류 읽기 화면을 직접 써 보고 정답지와 반복 시험을 조언했습니다.', '10. 21. 오전 휴대폰과 PC에서 도우미 화면과 발령 운영을 써 보고 6가지를 짚었습니다.', '계산과 발령 화면을 보며 발령 판단 순서를 설명했습니다.'],
        ['반영', '판정 기준표 6차원과 5회 반복 판독, 담당자용 AI 정보 창을 만들었습니다.', '발령 상태 서버 저장과 도우미별 서명 링크, 소방 지원 요청을 넣었습니다.', '무응답 때 고르는 다음 행동과 10분 무응답 교체를 넣었습니다.'],
        ['다시 확인', '고친 화면으로 본선 사용성 평가에 참여했습니다.', '10. 21. 오후 “짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”라고 답했습니다.', '고친 화면으로 본선 사용성 평가에서 과제 4개를 마쳤습니다.'],
      ]} />
    </section>
  );
}

// ───── Deliver: 사용성 평가(강의계획서 Evaluate) ─────
const SCORES = [['업무에 쓸모 있음', 4.6], ['이동 불가 인원과 부족 차량 파악', 4.2], ['다음에 누를 곳 찾기', 3.6], ['글과 용어 이해', 4.6], ['현장 업무 순서와 맞음', 4.2], ['휴대폰 화면이 간단함', 4.4], ['AI 결과를 원문과 대조', 4.8], ['인원 수와 배정을 판단 자료로 씀', 4.6], ['다시 쓰고 싶음', 4.6], ['동료에게 소개할 생각', 4.6]];
export function EvalPlan() {
  return (
    <section className="dg-sec dk-sec" id="eval-plan">
      <Txt badge="Deliver  사용성 평가 계획" title={['처음 보는 사람이 혼자서', '핵심 과제 4개를 끝낼 수 있는지 봤습니다.']} />
      <Table sm widths={['12%', '34%', '54%']} head={['과제', '할 일', '성공 기준']} rows={[
        ['1', '서류 확인으로 이송 등급 확정', '등급을 확정하고 명부에서 같은 대상자를 찾음'],
        ['2', '부족한 차량 확인과 훈련 발령', '가장 많이 남는 마을과 승용차 1대 효과를 말하고 발령'],
        ['3', '도우미 휴대폰으로 현장 보고', '배정을 수락하고 탑승 보고를 1번 이상 보냄'],
        ['4', '소방 인계 문서 열기', '인수 기관 칸과 미이송 대상자 칸을 찾음'],
      ]} />
      <Table sm widths={['20%', '80%']} rows={[
        ['진행 규칙', '진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다. 한 과제가 4분을 넘기면 시간 초과로 기록합니다.'],
        ['만족도 설문', '유용성과 이해 쉬움, 현장 적용 가능성을 묻습니다. 신뢰와 재사용 의향까지 5점 척도 10문항입니다.'],
      ]} />
    </section>
  );
}
export function EvalResult() {
  return (
    <section className="dg-sec dk-sec" id="eval-result">
      <Txt badge="Deliver  수행과 결과" title={['한림대 교수와 동해시 공무원 5명이', '과제 4개를 모두 끝냈습니다.']} />
      <div className="dk-ev">
        <div className="dk-num">
          <div><b data-n="100" data-u="%">100%</b><span>과제 성공률</span></div>
          <div><b>0건</b><span>4분을 넘긴 과제</span></div>
          <div><b data-n="4.4" data-u="점">4.4점</b><span>만족도 10문항 평균(5점 만점)</span></div>
        </div>
        <div className="dk-score">
          {SCORES.map(([k, v], i) => (
            <div key={k} className={v === 4.8 ? 'hi' : v === 3.6 ? 'lo' : ''}>
              <span>C{i + 1} {k}</span><i><b style={{ width: `${(v / 5) * 100}%` }} /></i><em>{v.toFixed(1)}</em>
            </div>
          ))}
        </div>
      </div>
      <p className="src">참여: 한림대학교 교수와 동해시 망상동 행정복지센터 재난 담당, 동해시청 안전과</p>
    </section>
  );
}
export function EvalAnalysis() {
  return (
    <section className="dg-sec dk-sec" id="eval-analysis">
      <Txt badge="Deliver  결과 분석" title={['AI 결과를 원문과 맞춰 보는 화면을 가장 믿었고', '처음 보는 화면에서 다음 단추를 찾기 어려워했습니다.']} />
      <Table widths={['18%', '36%', '46%']} head={['문항', '내용', '해석과 다음 행동']} rows={[
        [<>가장 높음<br /><strong className="dk-blue">4.8점</strong></>, 'AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다.', 'AI가 초안을 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조를 믿었습니다.'],
        [<>가장 낮음<br /><strong>3.6점</strong></>, '처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다.', '점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.'],
      ]} />
    </section>
  );
}

// ───── 시연: 최종 결과물 ─────
export function DemoChapter() {
  return (
    <section className="bg-bk ch-mini dk-chapter" id="demo">
      <Word w="DEMO" />
      <Txt badge="05 Demo  최종 결과물 시연" title={['평가에서 쓴 흐름 그대로', '담당자 웹과 도우미 휴대폰을 보여 드립니다.']} light />
      <div className="dk-links">
        <a href={LINKS.service} target="_blank" rel="noreferrer"><b>담당자 웹</b><span>현황판부터 소방 인계까지 14개 화면</span></a>
        <a href={LINKS.mobile} target="_blank" rel="noreferrer"><b>도우미 휴대폰</b><span>참여 동의부터 인계 보고까지</span></a>
        <a href={LINKS.video} target="_blank" rel="noreferrer"><b>시연 영상</b><span>훈련 발령부터 소방 인계까지</span></a>
      </div>
    </section>
  );
}

// ───── Lessons Learned ─────
export function Lessons() {
  return (
    <section className="bg-bk dg-sec dk-sec dk-word" id="lessons">
      <Word w="LESSONS" />
      <Txt badge="06 Lessons Learned  발견점" title={['현장 기록과 같은 사람과의 반복 확인이', '문제와 화면을 바꿨습니다.']} light />
      <Table widths={['26%', '74%']} rows={[
        ['말보다 기록 먼저', '“구조를 만들어 놨다”는 답변과 옥계 산불 당시 기록이 달랐습니다. 그 차이에서 진짜 문제를 찾았습니다.'],
        ['부족보다 약속 설계', '사람과 차는 이미 정해져 있었습니다. 실제로 올지 확인하는 약속 4가지가 서비스의 뼈대가 됐습니다.'],
        ['AI 판단 근거 공개', 'AI 결과를 원문과 대조하는 문항이 4.8점으로 가장 높았습니다. 근거 문구를 보여 줄 때 담당자가 결과를 믿고 씁니다.'],
        ['같은 사람과 다시 확인', '고친 화면을 같은 개발자와 교수와 담당자에게 다시 보였습니다. 발령 저장과 AI 정보 창, 무응답 교체가 이렇게 완성됐습니다.'],
      ]} />
    </section>
  );
}
export function Award() {
  return (
    <section className="dg-sec dk-sec" id="award">
      <div className="dk-award">
        <div>
          <Txt badge="Award" title={['서비스 개발 부문 특별상', '한국클라우드컴퓨팅연구조합 이사장상']} />
          <Table sm widths={['28%', '72%']} rows={[
            ['대회', '2026 AI 디지털 기반 사회문제 해결 챌린지'],
            ['본선 발표', '2026. 12. 2.'],
            ['시상', '2026. 12. 15. 민관협력 위기대응 프로젝트 성과공유회'],
          ]} />
        </div>
        <div className="dk-award-ph">
          <img src="/v3/award/award-give.jpg" alt="시상 장면" />
          <img src="/v3/award/award-stand.jpg" alt="수상 기념 촬영" />
          <img src="/v3/award/award-solo.jpg" alt="성과공유회 무대에서 상장을 든 모습" />
        </div>
      </div>
    </section>
  );
}

// ───── Develop AI: 적용 이유와 처리 순서, 검증(케이스 스터디 AI 장을 발표 한 화면 단위로 나눔) ─────
export function AIUse() {
  return (
    <section className="dg-sec dk-sec" id="ai-use">
      <Txt badge="Develop  AI 적용" title={['AI가 서류를 읽어야', '명부가 해마다 최신으로 남습니다.']} />
      <Table widths={['22%', '78%']} rows={[
        ['AI가 없을 때', '대피계획서와 가족 편지, 생활지원사 수첩처럼 서식이 제각각인 서류를 담당자가 한 장씩 옮겨 적습니다. 그래서 명단은 1년에 한 번 고치고 몸이 나빠진 어르신이 예전 “보행 가능”으로 남습니다.'],
        ['AI 역할', '네이버 클라우드 CLOVA OCR과 HyperCLOVA X가 서류와 현장 소식을 읽어 이송 등급 초안과 근거 문구를 만듭니다.'],
        ['사람과 규칙', '담당자가 원문과 맞춰 보고 확정합니다. 부족분과 배정은 같은 입력에 같은 결과를 내는 규칙으로 계산합니다.'],
      ]} />
    </section>
  );
}
export function AIFlow() {
  const flow = [
    ['글자 인식', '서류 사진을 CLOVA OCR에만 보냅니다.'],
    ['개인정보 가림', '이름과 연락처, 주소를 가립니다.'],
    ['잔존 검사', '개인정보가 남으면 AI 호출을 멈춥니다.'],
    ['대상자 나누기', '빠진 대상자는 확인 필요로 채웁니다.'],
    ['등급 초안', 'HyperCLOVA X가 등급과 근거 문구를 냅니다.'],
    ['원문 대조', '근거가 원문에 없으면 등급을 비웁니다.'],
    ['담당자 확정', '원문과 대조한 뒤 명부에 반영합니다.'],
  ];
  return (
    <section className="dg-sec dk-sec" id="ai-flow">
      <Txt badge="Develop  AI 처리 순서" title={['서류 속 이름과 연락처는', '가린 뒤에 AI가 읽습니다.']} />
      <ol className="dk-flow light">{flow.map(([k, v], i) => <li key={k} className={i === 1 || i === 2 ? 'on' : ''}><em>{String(i + 1).padStart(2, '0')}</em><b>{k}</b><span>{v}</span></li>)}</ol>
    </section>
  );
}
export function AICheck() {
  return (
    <section className="dg-sec dk-sec" id="ai-check">
      <Txt badge="Develop  AI 검증" title={['같은 서류를 5번씩 읽혀', '실제보다 가볍게 판정한 사람이 없음을 확인했습니다.']} />
      <div className="dk-num four">
        <div><b data-n="60" data-u="명">60명</b><span>라벨링 지침으로 만든 정답지</span><em>시험 서류 40명과 경계 사례 20명</em></div>
        <div><b>31/35명</b><span>시험 서류 등급 일치</span><em>찾은 35명 기준</em></div>
        <div><b>18/20명</b><span>봉인 평가 서류 등급 일치</span><em>만든 뒤 열어 보지 않고 따로 둔 서류</em></div>
        <div><b data-n="0" data-u="명">0명</b><span>실제보다 가볍게 판정한 사람</span><em>두 시험 모두</em></div>
      </div>
      <Table sm widths={['22%', '78%']} rows={[
        ['개인정보', '판독한 서류 26장에서 언어 모델로 넘어간 개인정보 문자열은 0건입니다.'],
        ['처리 시간', '서류 1장을 평균 5.4초에 읽습니다.'],
        ['채점 모델', '다른 AI 모델(HCX-007)이 판정 기준표로 결과를 채점해 25명 중 20명이 정답과 같았습니다.'],
      ]} />
    </section>
  );
}

// ───── 표 위주 장: 슬라이드형(1920x1080) 장을 케이스 스터디 흐름 안에 그대로 끼운다 ─────
function useFit() {
  const [k, setK] = useState(1);
  useEffect(() => { const f = () => setK(Math.min(window.innerWidth / 1920, window.innerHeight / 1080)); f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  return k;
}
export function PSlide({ tag, id, dark = false }) {
  const k = useFit(); const s = findSlide(tag);
  if (!s) return null;
  return (
    <section className={`dk-ps${dark ? ' bg-bk' : ''}`} id={id}>
      <div className={`p-slide dk-embed${dark ? ' dark' : ''}`} style={{ transform: `translate(-50%, -50%) scale(${k})` }}>
        <div className="p-body">{s.render()}</div>
      </div>
    </section>
  );
}
