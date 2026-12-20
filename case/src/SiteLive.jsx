// 12. 21. 사진 대신 실제 서비스 사이트(miri-indol.vercel.app)를 띄우고, 그 장이 보이는 동안 화면이 단계별로 저절로 움직이게 한다.
// 사이트 주소에 ?play=장면 을 붙이면 사이트 안에서 그 장면 순서를 눌러 나가고 끝나면 되풀이한다(서비스 코드 client/src/demo/EmbedPlay.jsx).
// 바로 앞 형제 사진(img) 자리에 정확히 겹쳐 띄운다. 사이트가 뜨기 전과 인터넷이 끊겼을 때는 아래 사진이 그대로 보인다.
// 장을 벗어나면 화면을 내려 다음에 올 때 처음부터 다시 보인다. 화면은 누를 수 없게 막아 화살표와 스페이스가 덱 넘김으로만 쓰이게 한다.
import { useEffect, useRef, useState } from 'react';

export const SITE = (typeof location !== 'undefined' && new URLSearchParams(location.search).get('site')) || 'https://miri-indol.vercel.app';

export function SiteLive({ path, play, kind = 'desktop', crop, title = '미리 실제 화면' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [g, setG] = useState(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const me = ref.current;
    const img = me?.previousElementSibling;
    if (!img) return undefined;
    const measure = () => setG({ l: img.offsetLeft + img.clientLeft, t: img.offsetTop + img.clientTop, w: img.clientWidth, h: img.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(img);
    img.addEventListener('load', measure);
    const io = new IntersectionObserver(([e]) => setOn(e.intersectionRatio >= 0.55), { threshold: [0, 0.3, 0.55, 0.8, 1] });
    io.observe(img);
    return () => { ro.disconnect(); io.disconnect(); img.removeEventListener('load', measure); };
  }, []);
  useEffect(() => { if (!on) setShown(false); }, [on]);
  // 사이트가 첫 화면을 다 그리면 'ready', 처음부터 다시 불러오기 직전에 'reload'를 보낸다. 다시 불러오는 동안은 사진을 보인다
  const fr = useRef(null);
  const fallback = useRef(0);
  useEffect(() => {
    const onMsg = (e) => {
      if (!fr.current || e.source !== fr.current.contentWindow) return;
      if (e.data?.miriPlay === 'ready') { clearTimeout(fallback.current); setShown(true); }
      if (e.data?.miriPlay === 'reload') setShown(false);
    };
    window.addEventListener('message', onMsg);
    return () => { window.removeEventListener('message', onMsg); clearTimeout(fallback.current); };
  }, []);

  const sep = path.includes('?') ? '&' : '?';
  const src = `${SITE}${path}${sep}play=${play}${kind === 'phone' ? '&platform=ios' : ''}`;
  let frame = null;
  if (g && g.w) {
    const baseW = crop ? crop.w : kind === 'phone' ? 390 : 1440;
    const s = g.w / baseW;
    const fw = crop ? 1440 : baseW;
    // 자른 화면은 사이트 창 높이를 자른 영역 아래 끝까지로 줄여, 아래쪽 내용은 사이트가 스스로 내려 보이게 한다
    const fh = crop ? Math.round(crop.y + g.h / s) : Math.round(g.h / s);
    frame = { width: fw, height: fh, transform: crop ? `scale(${s}) translate(${-crop.x}px, ${-crop.y}px)` : `scale(${s})` };
  }
  return (
    <span ref={ref} className={`slv k-${kind}`} style={g ? { left: g.l, top: g.t, width: g.w, height: g.h } : { display: 'none' }}>
      {on && frame ? (
        <iframe className={`slv-f${shown ? ' on' : ''}`} src={src} title={title} tabIndex={-1} style={frame} ref={fr} onLoad={() => { clearTimeout(fallback.current); fallback.current = setTimeout(() => setShown(true), 9000); }} />
      ) : null}
    </span>
  );
}
