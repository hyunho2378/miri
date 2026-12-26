// 12. 21. 서비스 화면 자리에 실제 사이트(miri-indol.vercel.app)를 띄운다. 사진은 쓰지 않는다.
// 앞뒤 장 근처에 오면 미리 불러 첫 화면에 세워 두고, 그 장이 화면에 올라오면 'start'를 보낸다.
// 사이트는 첫 화면을 1초 보인 뒤 단계별로 저절로 움직이고, 끝나면 처음 화면을 다시 불러 되풀이한다(서비스 코드 client/src/demo/EmbedPlay.jsx).
// 장을 벗어나면 다시 불러 첫 화면으로 돌려 둔다. 화면은 누를 수 없게 막아 화살표와 스페이스가 덱 넘김으로만 쓰이게 한다.
// 바로 앞 형제 img는 자리 크기만 잡고 보이지 않는다.
import { useEffect, useRef, useState } from 'react';

export const SITE = (typeof location !== 'undefined' && new URLSearchParams(location.search).get('site')) || 'https://miri-indol.vercel.app';

export function SiteLive({ path, play, kind = 'desktop', crop, title = '미리 실제 화면', delay = 0 }) {
  const ref = useRef(null);
  const fr = useRef(null);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  const [g, setG] = useState(null);
  const [nonce, setNonce] = useState(0);
  const st = useRef({ ready: false, started: false, on: false });

  useEffect(() => {
    const img = ref.current?.previousElementSibling;
    if (!img) return undefined;
    const measure = () => setG({ l: img.offsetLeft + img.clientLeft, t: img.offsetTop + img.clientTop, w: img.clientWidth, h: img.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(img);
    img.addEventListener('load', measure);
    const ioNear = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '130% 0px 130% 0px' });
    ioNear.observe(img);
    const ioOn = new IntersectionObserver(([e]) => setOn(e.intersectionRatio >= 0.55), { threshold: [0, 0.3, 0.55, 0.8, 1] });
    ioOn.observe(img);
    return () => { ro.disconnect(); ioNear.disconnect(); ioOn.disconnect(); img.removeEventListener('load', measure); };
  }, []);

  // delay: 같은 장 안 여러 화면이 한꺼번에 움직이지 않게 시작을 늦춘다
  const tm = useRef(0);
  const start = () => {
    st.current.started = true;
    clearTimeout(tm.current);
    tm.current = setTimeout(() => { if (st.current.on) { try { fr.current?.contentWindow?.postMessage({ miriPlay: 'start' }, '*'); } catch { /* 없음 */ } } }, delay);
  };
  useEffect(() => {
    const s = st.current;
    s.on = on;
    if (on && s.ready && !s.started) start();
    // 장을 벗어나면 첫 화면으로 다시 불러 둔다
    if (!on && s.started) { s.ready = false; s.started = false; setNonce((n) => n + 1); }
  }, [on]);
  useEffect(() => {
    const onMsg = (e) => {
      if (!fr.current || e.source !== fr.current.contentWindow) return;
      const s = st.current;
      if (e.data?.miriPlay === 'ready') { s.ready = true; s.started = false; if (s.on) start(); }
      if (e.data?.miriPlay === 'reload') { s.ready = false; s.started = false; }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    const back = () => setTimeout(() => {
      const a = document.activeElement;
      if (a && a.tagName === 'IFRAME' && a.classList.contains('slv-f')) { a.blur(); window.focus(); }
    }, 0);
    window.addEventListener('blur', back);
    const iv = setInterval(back, 500);
    return () => { window.removeEventListener('blur', back); clearInterval(iv); };
  }, []);
  useEffect(() => { if (!near) { st.current.ready = false; st.current.started = false; } }, [near]);

  const sep = path.includes('?') ? '&' : '?';
  const src = `${SITE}${path}${sep}play=${play}${kind === 'phone' ? '&platform=ios' : ''}`;
  let frame = null;
  if (g && g.w) {
    const baseW = crop ? crop.w : kind === 'phone' ? 390 : 1440;
    const s = g.w / baseW;
    const fw = crop ? 1440 : baseW;
    // 자른 화면도 사이트 창 높이를 900 아래로 줄이지 않는다. 더 낮추면 안쪽 칸이 잘려 아래가 하얗게 빈다
    const fh = crop ? Math.max(900, Math.round(crop.y + g.h / s)) : Math.round(g.h / s);
    frame = { width: fw, height: fh, transform: crop ? `scale(${s}) translate(${-crop.x}px, ${-crop.y}px)` : `scale(${s})` };
  }
  return (
    <span ref={ref} className={`slv k-${kind}`} style={g ? { left: g.l, top: g.t, width: g.w, height: g.h } : { display: 'none' }}>
      {near && frame ? <iframe key={nonce} ref={fr} className="slv-f on" src={src} title={title} tabIndex={-1} style={frame} /> : null}
    </span>
  );
}
