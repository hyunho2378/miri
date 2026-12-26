// 최종 발표 넘김 화면 3판. 비핸스 「AI를 활용한 B2B SaaS 서비스 디자인 시스템 구축 포트폴리오」 방식:
// 파랑 영문 머리말, 검정 굵은 두 줄 제목, 회색 부제. 말로 설명하지 않고 화면과 말풍선, 그래프, 표, 카드로 보여 준다.
// 밝은 회색 판(#F5F7FA) 안에 흰 카드를 놓고, 강조는 파랑 한 가지, 가장 나쁜 값과 멈춤 조건만 빨강.
import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LINKS, PARTNERS, RESEARCH as VOICES, DELIVER as USED_BY } from './caseCopy3.js';
import { WHYS, REAL, REDESIGN, AI2 } from './caseCopy4.js';
import './deck24.css';
import './deck25.css';

gsap.registerPlugin(ScrollTrigger);
const nn = (i) => String(i + 1).padStart(2, '0');
export const Ic = ({ n, c = '' }) => <img className={`c-ic ${c}`} src={`/v3/ic/${n}.png`} alt="" aria-hidden="true" />;
export const TEAM23 = { no: '5', name: '오아시스', people: ['주현호', '허준희', '김서환', '김채린'] };

function useFit() {
  const [f, setF] = useState({ k: 1, w: 1920, h: 1080 });
  useEffect(() => {
    const run = () => { const W = window.innerWidth; const H = window.innerHeight; const k = W < 900 ? W / 1920 : Math.min(W / 1920, H / 1080); setF({ k, w: W < 900 ? 1920 : Math.min(2400, W / k), h: W < 900 ? 1080 : Math.min(1200, H / k) }); };
    run(); window.addEventListener('resize', run); return () => window.removeEventListener('resize', run);
  }, []);
  return f;
}
export const StageCtx = createContext('');
export function V({ id, tone = 'light', bg, steps, children }) {
  const { k, w, h } = useFit();
  const stage = useContext(StageCtx);
  return (
    <section className={`b-sec c-sec t-${tone}`} id={id} data-steps={steps || undefined} data-static={stage === 'Prototype' || id === 'v-mandala' ? '' : undefined}>
      {bg ? <div className="b-bg" style={{ backgroundImage: `url(${bg})` }} aria-hidden="true" /> : null}
      <div className="b-canvas c-canvas" style={{ width: w, height: h, transform: `translate(-50%, -50%) scale(${k})` }}>
        {children}
      </div>
    </section>
  );
}
// 헤드라인 핵심어: 제목 안의 이 구절을 프라이머리 파랑으로 칠한다(코레일 최종 발표 장표 방식)
const HL = ['스스로 나갈 수 없는 고령자', '옮길 차는 부족한', '이송 자원이 모자란 도시', '4시간 만에', '차와 사람이 모자라', '현장 이해관계자', '도우미가 오지 않을 때의 대책', '올 수 있는지는 미확인', '5 Whys', '동 재난 담당자', '24개 중 22개', '대체 방법', '약속 4가지', '소방 인계', '서비스 청사진', '평소 준비', 'AI 판독과 즉시 재계산', '음성 보고', '손글씨 서류의 이송 등급', '이름과 주소를 지운 글만', '무거운 등급', '외부로 나가지 않는', '공공데이터 9종', '0명', '실제 화면', '핵심 과제 4개', '5명 모두', '다음에 고칠 곳', '10곳의 의견', '계산 규칙과 화면', '산불 전에 채웁니다', '강원 18개 시군', '얻은 4가지', '53곳', '특별상'];
const hl = (c) => {
  if (typeof c !== 'string') return c;
  const k = HL.find((h) => c.includes(h)); if (!k) return c;
  const i = c.indexOf(k);
  return <>{c.slice(0, i)}<em className="c-hl">{k}</em>{c.slice(i + k.length)}</>;
};
export const Title = ({ eye, children, sub, right }) => {
  const stage = useContext(StageCtx);
  return (
  <header className="c-head b-in">
    <div>
      {eye ? <p className="c-eye">{eye}</p> : null}
      <h2 className="c-title">{hl(children)}</h2>
      {sub ? <p className="c-sub">{sub}</p> : null}
    </div>
    {right || null}
  </header>
  );
};
export const VHead = ({ eye, title, sub }) => <Title eye={eye} sub={sub}>{title}</Title>;
const avatarOf = (who) => (/교수/.test(who) ? 'av-prof' : /사회복지|돌봄|요양/.test(who) ? 'av-social' : /소방/.test(who) ? 'av-fire' : /개발|SafetyNevi/.test(who) ? 'av-dev' : /기자|시민|협회/.test(who) ? 'av-elder' : 'av-official');
export const Bubble = ({ who, children, av, c = '' }) => (
  <div className={`c-bub ${c}`}>
    <Ic n={av || avatarOf(who)} c="c-av" />
    <div className="c-bub-b"><p>{children}</p>{who ? <cite>{who}</cite> : null}</div>
  </div>
);
const Badge = ({ k = 'blue', children }) => <span className={`c-badge ${k}`}>{children}</span>;

export function useV23Motion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.b-sec').forEach((sec) => {
        // 아래에서 올라오는 등장 효과는 간지(장 구분) 장에만 쓴다
        if (!['empathize', 'define', 'ideate', 'prototype', 'evaluate', 'lessons-ch'].includes(sec.id)) return;
        if (sec.hasAttribute('data-static')) return;
        const ins = sec.querySelectorAll('.b-in, .v-in');
        const bars = sec.querySelectorAll('.b-bar i, .c-hbar i');
        const words = sec.querySelectorAll('.b-ch-word');
        const lines = sec.querySelectorAll('.c-draw');
        gsap.set(ins, { autoAlpha: 0, y: 32 });
        gsap.set(bars, { scaleX: 0, transformOrigin: '0 50%' });
        gsap.set(words, { yPercent: 18, autoAlpha: 0 });
        lines.forEach((l) => { const L = l.getTotalLength ? l.getTotalLength() : 0; gsap.set(l, { strokeDasharray: L, strokeDashoffset: L }); });
        ScrollTrigger.create({
          trigger: sec, start: 'top 55%', once: true,
          onEnter: () => {
            gsap.to(ins, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07 });
            gsap.to(words, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out' });
            gsap.to(bars, { scaleX: 1, duration: 1, ease: 'power2.out', stagger: 0.05, delay: 0.3 });
            gsap.to(lines, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', delay: 0.3 });
          },
        });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);
}

// ───── Title ─────
export const Cover = () => (
  <V id="v-cover">
    <div className="c-cv">
      <div className="c-cv-l">
        <p className="c-eye b-in">2026-2 SERVICE DESIGN</p>
        <div className="c-cv-mid b-in">
          <img className="c-cv-tile" src="/logo-mark.svg" alt="" />
          <h1 className="c-cv-name">미리</h1>
          <p className="c-cv-t">동해시 재난취약자<br />사전 이송 배정 서비스 디자인</p>
        </div>
        <p className="c-cv-team b-in">Team {TEAM23.no} {TEAM23.name}<span>{TEAM23.people.join(' ')}</span></p>
      </div>
      <div className="c-cv-mock b-in">
        <div className="dk"><img src="/v3/live/d1.jpg" alt="시 담당자 컴퓨터 현황판" /></div>
        <div className="iphone ph"><div className="ip-scr"><img src="/v3/phone-home2.jpg" alt="동 담당자 휴대폰 오늘 할 일" /></div><img className="ip-bz" src="/v3/ip18pro_black.webp" alt="" width="900" height="1840" /></div>
      </div>
    </div>
  </V>
);

// ───── 주제 소개 ─────
export const Topic = () => (
  <V id="v-overview" foot="주제 소개">
    <Title eye="서비스 개요">미리는 이송 4단계를 한 서비스에서 처리합니다.</Title>
    <div className="c-panel c-strip b-in">
      {[
        ['/v3/scr-02.webp', '평소 계산', '명부와 차량으로 마을별 부족분을 계산합니다.', 'safe'],
        ['/v3/scr-07.webp', '훈련 발령', '확산 조건을 고르면 추천 배정이 나갑니다.', 'fire'],
        ['/v3/phone-assign.webp', '도우미 수락', '휴대폰으로 수락하고 10분 무응답이면 교체합니다.', 'helper'],
        ['/v3/scr-08.webp', '소방 인계', '옮기지 못할 분을 급한 순서로 넘깁니다.', 'firetruck'],
      ].map(([img, k, v, ic], i) => (
        <figure key={k}>
          <div className={`c-shot${img.includes('phone') ? ' ph' : ''}`}><img src={img} alt="" /></div>
          <figcaption><Ic n={ic} c="s44" /><div><em>{i + 1}단계</em><b>{k}</b><span>{v}</span></div></figcaption>
        </figure>
      ))}
    </div>
  </V>
);
export const DD = () => (
  <V id="v-process" foot="더블 다이아몬드 단계별 과업">
    <Title eye="디자인 과정" sub="수업에서 배운 더블 다이아몬드 4단계와 단계별 방법을 그대로 따랐습니다.">넓게 조사하고 좁혀 정의한 뒤, 다시 넓혀 발상하고 좁혀 전달했습니다.</Title>
    <div className="c-dd b-in">
      <svg className="c-dd-svg" viewBox="0 0 1108 348" aria-hidden="true">
        <path d="M4 174 L279 4 L554 174 L279 344 Z" /><path d="M554 174 L829 4 L1104 174 L829 344 Z" />
        <line x1="279" y1="4" x2="279" y2="344" /><line x1="829" y1="4" x2="829" y2="344" />
        {[['D1', '확산', 160], ['D2', '수렴', 398], ['D3', '확산', 710], ['D4', '수렴', 948]].map(([d, w, x]) => (
          <g key={d}><text className="d" x={x} y="182">{d}</text><text className="w" x={x} y="222">{w}</text></g>
        ))}
      </svg>
      <div className="c-dd-cols">
        {[
          ['D1', '발견', [['배경 조사: 산불 기록과 위성 영상', '04강'], ['데스크 리서치: 대피 체계 문헌', '04강'], ['이해관계자 규명과 지도', '05강'], ['현장 관찰과 인터뷰', '04강']]],
          ['D2', '정의', [['들은 문제와 진짜 문제 비교', '06강'], ['Five Whys 원인 분석', '06강'], ['진짜 문제 규정', '04강'], ['POV와 HMW 질문', '06강']]],
          ['D3', '발전', [['What If 아이디어 발산', '09강'], ['만다라트 아이디어 발산', '09강'], ['기준에 맞춘 아이디어 수렴', '09강'], ['공동창의와 서비스 프로토타이핑', '09강']]],
          ['D4', '전달', [['실제 작동하는 서비스 구현', '04강'], ['서비스 청사진: 운영 가이드', '09강'], ['UX 평가: 사용성 평가', '09강'], ['평가 결과 반영과 패키징', '09강']]],
        ].map(([d, ko, did]) => (
          <div key={d}><em>{d}</em><b>{ko}</b><ul>{did.map(([t, l]) => <li key={t}>{t}<span>{l}</span></li>)}</ul></div>
        ))}
      </div>
    </div>
    <p className="c-src b-in">출처: 한림대학교 서비스 디자인, 강의자료 04강과 05강, 06강, 09강(2026. 2학기)</p>
  </V>
);

export const Chapter = ({ id, n, en, ko, lead, photo }) => (
  <V id={id} tone="photo" bg={photo}>
    <div className="b-ch">
      <p className="b-ch-n b-in">{n}</p>
      <p className="b-ch-word">{en}</p>
      <div className="b-ch-row b-in"><b>{ko}</b><p>{lead}</p></div>
    </div>
  </V>
);

// ───── Discover ─────
export const Fire = () => {
  const pts = [['01:08', '강릉 옥계면 남양리에서 발화', 0], ['02:40', '망상동 만우마을에 대피 문자', 0.375], ['05:10', '망상동 마을까지 불이 덮침', 1]];
  return (
    <V id="v-context" foot="01 Discover  산불 기록">
      <Title eye="배경" sub="2022. 3. 5. 강릉 옥계에서 난 불이 동해 망상동 마을까지 번졌고, 그날 주민 228명이 대피했습니다.">강릉 산불은 4시간 2분 만에 동해 망상동을 덮쳤습니다.</Title>
      <div className="c-fire b-in">
        <figure className="c-card c-photo"><img src="/v3/real/nasa.webp" alt="2022. 3. 5. 동해안 산불 위성 영상" /></figure>
        <div className="c-panel c-tl">
          <p className="c-panel-t">불이 마을에 닿기까지 걸린 시간</p>
          <div className="c-tl-axis">
            <i className="c-tl-line" /><i className="c-tl-fill" />
            {pts.map(([t, k, x], i) => (
              <div key={t} className={`c-tl-pt${i === 2 ? ' red' : i === 1 ? ' blue' : ''}`} style={{ left: `${x * 100}%` }}>
                <span className="dot" /><b>{t}</b><p>{k}</p>
              </div>
            ))}
            <div className="c-tl-gap" style={{ left: '37.5%', width: '62.5%' }}><span>문자를 받고 불이 닿기까지 2시간 30분</span></div>
          </div>
          <div className="c-tl-foot"><Badge k="red">Pain Point</Badge><p>문자는 닿았지만 혼자 걷지 못하는 주민을 <b>누가 어떤 차로</b> 옮길지는 정해지지 않았습니다.</p></div>
        </div>
      </div>
      <p className="c-src b-in">출처: NASA 위성 영상과 뉴스핌, 연합뉴스(2022. 3. 5.)</p>
    </V>
  );
};
export const Fire26 = () => (
  <V id="v-fire26" foot="01 Discover  최근 산불">
    <Title eye="최근 산불" sub="2026. 12. 1. 새벽 3시 9분 강릉 성산면 금산리에서 난 불로 주민과 학생 512명이 대피했습니다.">올해 12월 강릉 산불에서도 이웃이 전화로 어르신을 깨웠습니다.</Title>
    <div className="c-now b-in">
      <div className="c-panel c-now-t">
        <p className="c-panel-t">2026. 12. 1. 강릉 성산면 산불</p>
        {[['03:09', '금산리 야산에서 발화', ''], ['04:01', '강릉시 대피 긴급재난문자', '발화 52분 뒤'], ['10:05', '주불 진화', '발화 6시간 56분 뒤'], ['512명', '주민과 학생 대피', '요양원 입소자 8명 포함']].map(([t, k, v], i) => (
          <div key={t} className={`c-now-r${i === 1 ? ' on' : ''}`}><b>{t}</b><div><p>{k}</p>{v && <span>{v}</span>}</div></div>
        ))}
      </div>
      <div className="c-panel c-now-q">
        <div className="c-card"><p>“방송 시설이 없는 집도 있고, 혼자 사시는 어르신들도 있어 전화로 깨워 대피시켰다.”</p><cite>금산리 주민, 연합뉴스 인터뷰</cite></div>
        <div className="c-tl-foot"><Badge k="blue">기회</Badge><p>걷기 어려운 주민을 깨우고 옮기는 일은 이번에도 <b>이웃의 전화</b>에 맡겨졌습니다. 미리는 이 짝과 차를 불이 나기 전에 정해 둡니다.</p></div>
      </div>
    </div>
    <p className="c-src b-in">출처: 연합뉴스, 새벽 강릉 덮친 산불에 575명 대피와 강릉 산불 7시간 만에 주불 진화 완료(2026. 12. 1.)</p>
  </V>
);
export const NowSystem = () => (
  <V id="v-situation" foot="01 Discover  현행 대피 체계">
    <Title eye="현행 대피 체계" sub="행정안전부는 재난취약자를 불길이 덮치기 8시간 전에 대피시키도록 했습니다.">동해시에는 기한 안에 옮길 수 있는지 계산하는 단계가 없습니다.</Title>
    <div className="c-panel c-flow b-in">
      <p className="c-panel-t">지금의 대피 지원 흐름</p>
      <div className="c-flow-row">
        <div className="c-card"><Ic n="pulse" c="s64" /><Badge k="gray">있음</Badge><b>재난문자</b><p>대피 명령은 휴대폰으로 바로 전해집니다. 하지만 혼자 걷지 못하는 주민은 문자를 받아도 움직이지 못합니다.</p></div>
        <span className="c-arrow" />
        <div className="c-card"><Ic n="tong" c="s64" /><Badge k="gray">있음</Badge><b>1대1 대피 도우미</b><p>거동불편자마다 통반장이나 자율방재단원을 지정하고 결과를 서류에 기록합니다.</p></div>
        <span className="c-arrow" />
        <div className="c-card c-missing"><Ic n="car" c="s64 dim" /><Badge k="red">없음</Badge><b>이송 계산</b><p>그날 차량과 도우미로 기한 안에 다 옮길 수 있는지 계산하는 단계가 없습니다.</p></div>
      </div>
    </div>
    <p className="c-src b-in">출처: 행정안전부, 초고속 산불 대비 주민대피 체계 개선방안(2025. 4. 16.)</p>
  </V>
);
export const Research = () => (
  <V id="v-research" foot="01 Discover  사용자 조사">
    <Title eye="사용자 조사" sub="2026. 10. 26. 망상동 행정복지센터와 동해시노인종합복지관을 찾아갔습니다.">동해 재난 담당과 돌봄 현장, 소방과 전문가에게 직접 물었습니다.</Title>
    <div className="c-research b-in">
      <div className="c-photos">
        {[['/v3/photo-mangsang.webp', '망상동 행정복지센터, 10. 26.'], ['/v3/photo-welfare.webp', '동해시노인종합복지관, 10. 26.'], ['/v3/photo-yoo.webp', '유재용 교수 면담, 10. 22.'], ['/v3/photo-bang.webp', '방기석 교수 멘토링, 10. 21.']].map(([src, cap]) => (
          <figure key={src} className="c-card"><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
      <div className="c-panel c-methods">
        {[
          ['av-official', '현장 면담', '망상동 배종수 주무관, 복지관 사회복지사', '연락이 끊길 때의 대책과 와상 환자 좌석 조건'],
          ['av-fire', '소방관 인터뷰', '경기 파주소방서 현직 소방관', '인계 목록에 들어갈 기준 시각과 위치'],
          ['av-prof', '교수 자문', '한림대 사회복지학부, 간호대학, 데이터사이언스학부', '몸 상태 판정 기준과 AI 판독 검증 방법'],
          ['safe', '서면 답변과 회신', '동해시청 안전과, 공공기관과 대학, 현장 기관', '대피 계획 주기와 1대1 지정 운영 방식'],
        ].map(([av, k, who, got]) => (
          <div key={k} className="c-method"><Ic n={av} c="s56" /><div><em>{k}</em><b>{who}</b><p>{got}</p></div></div>
        ))}
      </div>
    </div>
  </V>
);
export const Voices = () => (
  <V id="v-voices" foot="01 Discover  현장 면담">
    <Title eye="현장 면담" sub="담당자와 돌봄 현장이 공통으로 짚은 곳은 지정된 사람이 그날 오는지였습니다.">체계는 있지만, 지정된 사람이 오지 않을 때의 대책이 없었습니다.</Title>
    <div className="c-panel c-voices b-in">
      <p className="c-panel-t band">현장에서 들은 말</p>
      <div className="c-voices-in">
        <figure className="c-card c-doc"><img src="/v3/doc-card.webp" alt="대피 지원 카드" /><figcaption>동마다 서식이 다른 대피 지원 카드</figcaption></figure>
        <svg className="c-links" viewBox="0 0 120 420" preserveAspectRatio="none" aria-hidden="true">
          <path className="c-draw" d="M0 120 C60 120 60 70 120 70" /><path className="c-draw" d="M0 210 L120 210" /><path className="c-draw" d="M0 300 C60 300 60 350 120 350" />
        </svg>
        <div className="c-bubs">
          <Bubble who="망상동 행정복지센터 배종수 주무관" av="av-official" c="hot">“만약에 연락이 안되면 더 이상 할 방도가 없죠”</Bubble>
          <Bubble who="동해시노인종합복지관 주간보호센터 사회복지사" av="av-social">“누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.”</Bubble>
          <Bubble who="망상동 행정복지센터 배종수 주무관" av="av-official">“체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.”</Bubble>
        </div>
      </div>
    </div>
  </V>
);
export const Partners = () => {
  const g = PARTNERS.groups;
  const total = g.reduce((n, x) => n + x.items.length, 0);
  const ic = { pub: 'safe', uni: 'av-prof', civ: 'tong' };
  return (
    <V id="v-partners" foot="01 Discover  자문과 검토">
      <Title eye="자문 기관" sub="서면 자문과 면담, 전화, 공개 화면 직접 사용으로 받은 의견을 계산 규칙과 화면에 옮겼습니다.">공공기관과 대학, 민간과 시민사회 <span className="c-hl">{total}곳</span>이 의견을 보냈습니다.</Title>
      <div className="c-partners b-in">
        {g.map((grp) => (
          <div key={grp.id} className={`c-panel c-pg g-${grp.id}`}>
            <div className="c-pg-h"><Ic n={ic[grp.id] || 'safe'} c="s56" /><b>{grp.name}</b><span>{grp.items.length}곳</span></div>
            <ul>{grp.items.map((it) => <li key={it.n} title={it.r}>{it.n}</li>)}</ul>
          </div>
        ))}
      </div>
    </V>
  );
};
export const VoiceToDesign = () => (
  <V id="v-voice-design" foot="01 Discover  의견 반영">
    <Title eye="의견 반영">전문가와 기관이 짚은 문제를 계산 규칙과 화면으로 바꿨습니다.</Title>
    <div className="c-vd b-in">
      {VOICES.cards.map((c) => (
        <div key={c.who} className="c-vd-i">
          <Bubble who={c.who}>“{c.q}”</Bubble>
          <div className="c-vd-to"><Badge>반영</Badge><p>{c.c}</p></div>
        </div>
      ))}
    </div>
  </V>
);
export const SayDo = () => (
  <V id="v-saydo" foot="01 Discover  인사이트">
    <Title eye="말과 행동 비교" sub="담당 기관이 한 말과 실제 기록을 나란히 놓고 차이를 찾았습니다.">도와줄 사람을 지정해 두었지만, 그날 움직일지는 확인하지 않았습니다.</Title>
    <div className="c-panel c-saydo b-in">
      <p className="c-sd-h"><Badge k="gray">담당 기관의 말</Badge></p><span /><p className="c-sd-h"><Badge k="red">실제 행동과 기록</Badge></p>
      {[
        ['지정을 해서 그분들 대피하게끔 지금 구조를 만들어 놨어요', '망상동 배종수 주무관', '막 발로 뛰면서 대피 먼저 시켰으니까 주민분들도 혼란이 오고 저도 어려웠어요', '2022년 옥계 산불 당시 상황'],
        ['통반장, 자율방재단, 사회단체 인력과 거동불편자 1대1 매칭', '동해시청 안전과 서면 답변', '실제 사례는 없으나, 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨.', '동해시청 안전과 서면 답변'],
        ['명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까', '망상동 배종수 주무관', '이사 간 사람이 명단에 남고, 상태가 나빠진 어르신이 예전 “보행 가능”으로 남아 있습니다.', '소방관 인터뷰'],
      ].map(([a, aw, b, bw]) => [
        <Bubble key={a} who={aw}>“{a}”</Bubble>,
        <span key={a + 'x'} className="c-vs">≠</span>,
        <div key={b} className="c-card c-rec"><Ic n="doc" c="s44" /><div><p>{b}</p><cite>{bw}</cite></div></div>,
      ])}
    </div>
  </V>
);

// ───── Define ─────
export const Whys = () => (
  <V id="v-whys" foot="02 Define  5 Whys">
    <Title eye="원인 분석" sub="겉으로 보이는 문제에서 시작해 약속이 없는 구조까지 내려갔습니다.">거동이 불편한 어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <ol className="c-panel c-whys b-in">
      {WHYS.items.map((w, i) => (
        <li key={w.q} className={`c-card${i === 4 ? ' root' : ''}`} style={{ '--d': i }}>
          <em>Why {nn(i)}</em><b>{w.q.replace('산불 발생 당일', '그날')}</b><p>{w.a}</p>
        </li>
      ))}
    </ol>
  </V>
);
export const Real = () => (
  <V id="v-problem" foot="02 Define  진짜 문제">
    <Title eye="문제 재정의">처음 생각한 문제는 현장에서 다른 문제로 바뀌었습니다.</Title>
    <div className="c-real b-in">
      <div className="c-card c-real-a"><Badge k="gray">처음 생각한 문제</Badge><p>차와 사람이 모자라서 거동이 불편한 주민을 대피 기한 안에 옮기지 못합니다.</p></div>
      <span className="c-arrow" />
      <div className="c-card c-real-b"><Badge k="gray">현장에서 본 사실</Badge><p>도와줄 사람과 차는 이미 정해져 있었습니다.</p></div>
      <span className="c-arrow" />
      <div className="c-card c-real-c"><Badge>진짜 문제</Badge><p>동 담당자는 주민을 옮겨 줄 사람과 차가 <b>그날 올지</b> 불이 난 뒤에야 알게 됩니다.</p></div>
    </div>
  </V>
);
export const Hmw = () => (
  <V id="v-hmw" foot="02 Define  POV와 HMW">
    <Title eye="문제 정의와 질문">문제를 사용자 1명의 관점으로 쓰고, 질문 3개로 바꿨습니다.</Title>
    <div className="c-hmw b-in">
      <div className="c-panel c-pov">
        <p className="c-panel-t">POV</p>
        <Bubble av="av-official" c="big"><b>동 재난 담당자</b>는 불이 나기 전에 도와줄 사람과 차가 그날 올 수 있는지 확인해야 합니다. 사람도 차도 미리 약속하지 않고 그날 부탁해 봐야 알기 때문입니다.</Bubble>
      </div>
      <ol className="c-hmw-l">
        {REAL.hmw.map((h, i) => <li key={h} className="c-card"><Badge>HMW {nn(i)}</Badge><p>{h}</p></li>)}
      </ol>
    </div>
  </V>
);

// ───── Develop ─────
export const Method = () => (
  <V id="v-method" foot="03 Develop  기법과 통합 과정">
    <Title eye="발상 과정" sub="발산과 수렴을 거쳐 사람과 기관이 평소에 맺는 약속으로 묶었습니다.">HMW를 펼치고 기준으로 고른 뒤 현장과 여러 번 맞춰 봤습니다.</Title>
    <ol className="c-panel c-steps b-in">
      {[['HMW', '질문 3개에서 출발', 'diverge'], ['What If', '산불 당일 장면 8개 가정', 'diverge'], ['만다라트', 'HMW마다 8칸, 아이디어 24개', 'diverge'], ['수렴', '바람직성, 실현 가능성, 지속 가능성', 'converge'], ['통합', '평소에 맺는 약속 4가지', 'converge'], ['청사진', '단계별 앞무대와 뒷무대', 'converge'], ['공동창의', '같은 사람에게 다시 확인', 'converge']].map(([k, v, ph], i) => (
        <li key={k} className={`c-card ${ph}${i === 4 ? ' on' : ''}`}><em>{nn(i)}</em><b>{k}</b><p>{v}</p></li>
      ))}
    </ol>
    <div className="c-phase b-in"><span>발산</span><span>수렴</span></div>
  </V>
);
export const Manda = () => (
  <V id="v-mandala" foot="03 Develop  발산: 만다라트">
    <Title eye="만다라트">HMW마다 8칸씩 기능 아이디어를 채웠습니다.</Title>
    <div className="c-manda b-in">
      {[
        ['옮기지 못할 사람 수 미리 알기', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과 비교', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
        ['안 오면 다음 사람 바로 찾기', ['수락과 불가 응답', '10분 무응답 교체', '교체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
        ['사람과 기관의 사전 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
      ].map(([c, cells], i) => {
        const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
        return (
          <div key={c} className="c-panel"><Badge>HMW {nn(i)}</Badge><div className="c-manda-g">{g.map((t, j) => <span key={t} className={j === 4 ? 'c' : ''}>{t}</span>)}</div></div>
        );
      })}
    </div>
  </V>
);
export const Converge = () => (
  <V id="v-converge" foot="03 Develop  수렴">
    <Title eye="아이디어 수렴" sub="바람직성과 실현 가능성, 지속 가능성 3가지 기준으로 걸렀습니다.">기준에 맞지 않는 아이디어는 다른 방법으로 바꿨습니다.</Title>
    <div className="c-panel c-conv b-in">
      {[
        ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례로 보기 어렵다는 안내를 받았습니다.', '본인 동의서로 정보를 받습니다.'],
        ['요청해야 오는 택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 그날 요청해야 오는 차라 올지 알 수 없습니다.', '미확정 차량으로 따로 셉니다.'],
        ['개인 차량 등록', '실현 가능성', '멘토링에서 계산에서 빼기로 정했습니다.', '협약 승용차로 계산합니다.'],
        ['AI가 배정까지 결정', '바람직성', '배정은 담당자가 원문과 맞춰 보고 확정해야 합니다.', 'AI는 서류 읽기, 배정은 규칙이 맡습니다.'],
      ].map(([idea, c, why, to]) => (
        <div key={idea} className="c-conv-r">
          <div className="c-card c-conv-a"><Badge k="red">{c} 미달</Badge><s>{idea}</s><p>{why}</p></div>
          <span className="c-arrow" />
          <div className="c-card c-conv-b"><Badge>바꾼 방법</Badge><b>{to}</b></div>
        </div>
      ))}
    </div>
  </V>
);
export const Promise4 = () => (
  <V id="v-promise" foot="03 Develop  통합: 약속 4가지">
    <Title eye="해결 방안" sub="이해관계자 지도에서 찾은 끊긴 연결 3곳이 약속의 출발점입니다.">끊긴 연결마다 평소 약속을 만들어 두고, 그래도 남는 분은 소방에 미리 넘깁니다.</Title>
    <div className="c-panel c-promise b-in">
      {[
        ['도우미', '서류에 지정된 도우미가 그날 올 수 있는지 불이 난 뒤에야 확인됩니다.', '도우미 동의와 그날 수락', 'helper'],
        ['차량', '택시와 버스는 재난 때 교통 부서가 산불이 난 뒤에 요청해 몇 대가 올지 알 수 없습니다.', '택시 운송조합 승용차 협약', 'taxi'],
        ['몸 상태', '요양보호사와 생활지원사가 아는 변화가 명부까지 닿지 않습니다.', '돌봄 인력 현장 소식과 동 담당 승인', 'pulse'],
        ['소방', '그래도 옮기지 못할 분은 발령 뒤에야 소방에 알려집니다.', '불이 닿기 전 위치와 함께 소방 인계', 'firetruck'],
      ].map(([k, v, p, ic], i) => (
        <div key={k} className="c-card"><Ic n={ic} c="s96" /><em>약속 {nn(i)}  {k}</em><b>{p}</b><div className="c-before"><Badge k="red">지금</Badge><p>{v}</p></div></div>
      ))}
    </div>
  </V>
);
export const Blueprint = () => {
  const stages = ['평시 명부 확인', '부족분 계산', '발령', '배정', '이송', '재배정', '소방 인계'];
  const rows = [
    ['고객 행동', ['돌봄 인력이 몸 상태 변화를 알림', '주민 접점 없음', '재난문자를 받고 대기', '도우미가 문자 링크로 수락', '탑승해 대피소로 이동', '늦으면 다른 차를 기다림', '옮기지 못한 분은 소방 구조 대기']],
    ['앞무대', ['명부와 서류 읽기, 현장 소식', '부족분 계산과 현황판', '마을별 발령 기한', '배정 알림과 배정 검토', '도우미 단계 버튼과 진행 현황', '실패 건 위로 올림과 교체 후보', '소방 인계 목록과 이송 기록'], [1, 1, 0, 0, 1, 0, 1]],
    ['뒷무대', ['AI 판독 초안과 개인정보 가림', '차량과 정원으로 규칙 계산', '마을별 도달 시각 계산', '추천 배정과 서명 링크 발급', '도착 지연 경고와 보고 저장', '10분 무응답 도우미 제외', '종료 집계와 링크 거부']],
    ['지원 프로세스', ['CLOVA OCR과 HyperCLOVA X', '대피시설과 길찾기 경로', '산불위험예보와 기상특보', '협약 차량과 도우미 명단', '대피소 운영 기관', '추가 차량 요청 경로', '소방 구급 자료 3종']],
  ];
  return (
    <V id="v-blueprint" foot="03 Develop  서비스 청사진 To-Be">
      <Title eye="서비스 청사진" sub="파랑 글씨는 미리가 새로 앞무대로 올린 정보입니다.">미리는 계산과 약속, 인계를 불이 나기 전으로 옮깁니다.</Title>
      <div className="c-table c-bp b-in">
        <div className="c-tr c-th"><span>단계</span>{stages.map((st, i) => <span key={st}><em>{nn(i)}</em>{st}</span>)}</div>
        {rows.map(([k, cells, up], r) => (
          <div key={k} className={`c-tr r${r}${r === 1 ? ' vis' : ''}`}>
            <span className="k">{k}</span>
            {cells.map((c, j) => <span key={k + j} className={up?.[j] ? 'up' : ''}>{c}</span>)}
          </div>
        ))}
      </div>
    </V>
  );
};
export const Different = () => (
  <V id="v-different" foot="03 Develop  기존 방식과 다른 점">
    <Title eye="기존 방식과 다른 점" sub="불이 난 뒤에 하던 확인을 평소로 옮긴 점이 미리의 새로운 관점입니다.">이송 계산부터 소방 인계까지 모두 불이 나기 전의 일이 됐습니다.</Title>
    <div className="c-table c-cmp b-in">
      <div className="c-tr c-th"><span>항목</span><span>기존 방식</span><span>미리</span></div>
      {[['이송 계산', '1대1 지정만 있고 부족 인원은 모름', '평소에 마을별 부족분을 계산', 'safe'], ['도우미', '불이 난 뒤 전화로 확인', '평소 동의와 그날 수락, 10분 무응답 교체', 'helper'], ['차량', '재난 때 교통 부서가 산불이 난 뒤에 요청', '택시 운송조합과 승용차 사전 협약', 'taxi'], ['몸 상태', '명부까지 닿는 길이 없음', '돌봄 인력 현장 소식과 AI 서류 판독', 'pulse'], ['소방', '발령 뒤에 옮기지 못한 사람을 파악', '불이 닿기 전에 위치와 함께 인계', 'firetruck']].map(([k, a, b, ic]) => (
        <div key={k} className="c-tr"><span className="k"><Ic n={ic} c="s40" />{k}</span><span className="a">{a}</span><span className="m">{b}</span></div>
      ))}
    </div>
  </V>
);
export const CoCreate = () => (
  <V id="v-cocreate" foot="03 Develop  공동창의">
    <Title eye="공동창의" sub="1번 듣고 끝내지 않고, 같은 사람과 첫 연락부터 다시 확인까지 여러 번 오갔습니다.">같은 담당자와 전문가에게 화면을 보이고 고친 뒤 다시 확인받았습니다.</Title>
    <div className="c-co b-in">
      {[
        ['av-prof', '한림대학교 응급의학', '유재용 교수', [['10. 20.', 'AI 판독 결과를 어디까지 믿어야 하는지 메일로 여쭘'], ['10. 22.', '상황판과 서류 읽기를 써 보고 정답지와 반복 시험을 조언'], ['반영', '판정 기준표 6차원과 5회 반복 판독, AI 정보 창'], ['다시 확인', '고친 화면으로 본선 사용성 평가에 참여']]],
        ['av-dev', 'SafetyNevi', '이상혁 개발자', [['10. 20.', '위치가 모호한 재난문자를 위험구역으로 바꾸는 방법을 여쭘'], ['10. 21. 오전', '도우미 화면과 발령 운영을 써 보고 6가지 지적'], ['반영', '발령 상태 서버 저장과 서명 링크, 소방 지원 요청'], ['10. 21. 오후', '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”']]],
        ['av-official', '망상동 행정복지센터', '배종수 주무관', [['10. 26.', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”'], ['직접 사용', '계산과 발령 화면을 보며 발령 판단 순서를 설명'], ['반영', '무응답 때 고르는 다음 행동과 10분 무응답 교체'], ['다시 확인', '고친 화면으로 본선 사용성 평가 과제 4개 완료']]],
      ].map(([av, org, who, steps]) => (
        <div key={who} className="c-panel">
          <div className="c-co-h"><Ic n={av} c="s72" /><div><span>{org}</span><b>{who}</b></div></div>
          <ol>{steps.map(([d, t], i) => <li key={d + t} className={`c-card${i === 2 ? ' on' : ''}`}><em>{d}</em><p>{t}</p></li>)}</ol>
        </div>
      ))}
    </div>
  </V>
);

// ───── AI 적용 ─────
const BA = {
  before: [
    '요양보호사가 상태 변화를 담당자에게 전화로 알립니다.',
    '담당자가 서류와 통화 내용을 1건씩 읽고 명부에 옮겨 적습니다.',
    '명단 보충은 1년에 1번 문서가 내려올 때 합니다.',
  ],
  after: [
    '요양보호사와 생활지원사가 글이나 음성으로 소식을 보냅니다.',
    'AI가 소식을 받아 적고 바뀐 이송 등급과 근거 문구를 찾습니다.',
    '담당자는 원문과 대조한 뒤 반영 단추만 누릅니다.',
  ],
};
export const AIBefore = () => (
  <V id="v-ai-ba" foot="03 Develop  AI 적용: 전과 후">
    <Title eye="Before & After">몸 상태가 바뀌어도 명부는 1년에 1번만 고쳐졌습니다.</Title>
    <div className="c-ba b-in">
      <div className="c-panel c-ba-col">
        <p className="c-ba-h"><Badge k="gray">Before</Badge><b>AI 없이 손으로 옮겨 적던 방식</b></p>
        <ol>{BA.before.map((t, i) => <li key={t} className="c-card"><em>{nn(i)}</em><p>{t}</p></li>)}</ol>
        <div className="c-card c-ba-r bad"><p>상태가 나빠진 분이 예전처럼 “보행 가능”으로 남아 <b>부족한 차를 미리 알 수 없었습니다.</b></p><cite>파주소방서 소방관 인터뷰</cite></div>
      </div>
      <div className="c-panel c-ba-col">
        <p className="c-ba-h"><Badge>After</Badge><b>미리: 소식이 올 때마다 AI가 읽는 방식</b></p>
        <ol>{BA.after.map((t, i) => <li key={t} className={`c-card${i === 1 ? ' on' : ''}`}><em>{nn(i)}</em><p>{t}</p></li>)}</ol>
        <div className="c-card c-ba-r good"><p>반영을 누르면 <b>마을별 부족분을 그 자리에서 다시 계산합니다.</b></p><cite>사용한 AI: CLOVA Speech와 HyperCLOVA X</cite></div>
      </div>
    </div>
  </V>
);
export const AINotes = () => (
  <V id="v-ai-notes" foot="03 Develop  AI 적용: 현장 소식">
    <Title eye="AI Feature" sub="AI는 바뀐 등급과 근거 문구만 냅니다. 명부는 담당자가 반영을 누른 뒤에 바뀝니다.">요양보호사가 보낸 소식으로 명부의 이송 등급이 바뀝니다.</Title>
    <div className="c-notes b-in">
      <div className="c-panel c-notes-scr"><div className="c-shot"><img src="/v3/scr-notes.jpg" alt="미리 현장 소식 화면, 요양보호사 소식과 AI 변경 후보" /></div></div>
      <ol className="c-notes-steps">
        <li className="c-card"><em>01 받은 소식</em><p>“지난주 화장실에서 넘어지신 뒤로는 혼자 서지 못하세요. 이제 휠체어를 타고 이동하시고”</p><cite>요양보호사</cite></li>
        <li className="c-card on"><em>02 AI 변경 후보</em><p>부축에서 휠체어로 등급을 올리고 근거 문구가 소식 원문에 있는지 확인합니다.</p></li>
        <li className="c-card"><em>03 담당자 반영</em><p>등급을 낮추는 소식은 일치도를 1단계 내려 담당자가 반드시 직접 확인합니다.</p></li>
      </ol>
    </div>
  </V>
);
export const AIWhy = () => (
  <V id="v-ai-why" foot="03 Develop  AI 적용: 왜 AI인가">
    <Title eye="AI Role" sub="부족분 계산은 명부의 이송 등급에서 시작합니다. 그 등급을 최신으로 유지하는 일만 AI(CLOVA OCR과 CLOVA Speech와 HyperCLOVA X)가 맡습니다.">AI는 서류와 소식을 읽고 계산과 결정은 규칙과 담당자가 맡습니다.</Title>
    <div className="c-aiwhy b-in">
      <div className="c-stage">
        <div className="c-docs3"><img className="d1" src="/v3/docs/doc-e.webp" alt="재난취약자 명부 출력물" /><img className="d2" src="/v3/docs/doc-a.webp" alt="대피 지원 카드" /><img className="d3" src="/v3/docs/doc-d.webp" alt="통장 메모" /></div>
        <div className="c-card c-float g1"><Ic n="sparkle" c="s48" /><div><small>AI 등급 초안</small><b>이송 등급과 근거 문구</b><span>원문에 표시해 함께 보여 줌</span></div></div>
        <div className="c-card c-float g2"><Ic n="approve" c="s48" /><div><small>담당자</small><b>원문 대조 후 확정</b></div></div>
      </div>
      <div className="c-roles">
        {[['AI', 'sparkle', '서류와 현장 소식 읽기', '서식이 제각각인 서류와 음성 소식을 사람이 매번 옮겨 적기엔 반복이 너무 많습니다.'], ['규칙', 'shield', '부족분 계산과 배정', '같은 입력에 같은 결과가 나와야 하므로 AI에 맡기지 않습니다.'], ['사람', 'approve', '등급 확정과 발령', '책임을 지고 결정하는 일은 담당자가 합니다.']].map(([t, ic, k, v], i) => (
          <div key={t} className={`c-card${i === 0 ? ' on' : ''}`}><Ic n={ic} c="s56" /><div><em>{t}</em><b>{k}</b><p>{v}</p></div></div>
        ))}
      </div>
    </div>
  </V>
);
export const AI = () => {
  const zone = { img: '서류 이미지', srv: '서버 규칙', llm: '언어 모델', hum: '담당자' };
  return (
    <V id="v-ai" foot="03 Develop  AI 적용: 처리 순서">
      <Title eye="AI Pipeline" sub="AI 단계 사이마다 서버 규칙이 끼어 개인정보와 지어낸 문구를 걸러 냅니다.">서류 사진은 글자 인식에만 보내고 언어 모델에는 이름과 주소를 지운 글만 보냅니다.</Title>
      <ol className="c-panel c-pipe b-in">
        {AI2.steps.map((st, i) => (
          <li key={st.t} className={`c-card z-${st.zone}`}>
            <Ic n={['scan', 'mask', 'shield', 'split', 'sparkle', 'search', 'approve'][i]} c="s72" />
            <span className={`c-zone z-${st.zone}`}>{zone[st.zone]}</span>
            <b>{nn(i)} {st.t}</b>
            <p>{st.v}</p>
            {st.f ? <small><i>멈춤 조건</i>{st.f}</small> : null}
          </li>
        ))}
      </ol>
      <div className="c-ai-facts b-in">
        <div className="c-card"><Badge>개인정보 전송</Badge><p>판독한 서류 26장에서 언어 모델로 넘어간 개인정보 문자열 <b className="c-hl">0건</b></p></div>
        <div className="c-card"><Badge>원문 대조</Badge><p>AI가 낸 근거 문구가 원문에 그대로 없으면 <b>등급을 비우고 담당자 확인</b>으로 넘깁니다.</p></div>
      </div>
    </V>
  );
};
export const AIRule = () => (
  <V id="v-ai-rule" foot="03 Develop  AI 적용: 판정 기준과 안전 규칙">
    <Title eye="Rubric & Guardrails" sub="가볍게 잘못 읽으면 차가 모자라도 모릅니다. 그래서 틀리더라도 무거운 쪽으로 틀리게 만들었습니다.">AI는 6가지 기준의 점수와 근거만 내고 애매하면 무거운 등급으로 계산합니다.</Title>
    <div className="c-airule b-in">
      <div className="c-prompts">
        <div className="c-card c-prompt"><em>작업 목적</em><p><u>대피 지원 서류에서 이동 능력 6가지 점수와 근거 문구를 뽑아</u> 주세요. 등급은 정하지 않습니다.</p></div>
        <div className="c-card c-prompt"><em>생성 규칙</em><p><u>근거 문구는 원문에서 그대로 옮기고</u> 원문에 없으면 빈칸으로 둡니다.</p></div>
        <div className="c-card c-prompt"><em>판정 기준 6차원</em><div className="c-rub">{AI2.rubric.map((r) => <span key={r.k}><b>{r.k}</b>{r.t}</span>)}</div></div>
      </div>
      <div className="c-panel c-rules">
        <p className="c-panel-t">확인 필요 규칙</p>
        {AI2.rules.map((r) => (
          <div key={r.k} className="c-card c-rule"><div><b>{r.k}</b><small>{r.s}</small></div><Badge k="blue">{r.g}</Badge></div>
        ))}
      </div>
    </div>
  </V>
);
export const AIModel = () => (
  <V id="v-ai-model" foot="03 Develop  AI 적용: 모델 비교">
    <Title eye="Model Comparison" sub="정답 일치는 글로 등급을 정할 수 있는 32명 기준이고 반복 일치는 3번 읽은 40명 기준입니다.">같은 서류를 3가지 방식으로 읽혀 보고 HyperCLOVA X를 골랐습니다.</Title>
    <div className="c-panel c-chart b-in">
      {[['정답 일치', 'a'], ['3번 읽어 같은 결과', 'b']].map(([lab, key]) => (
        <div key={key} className="c-chart-g">
          <p className="c-panel-t">{lab}</p>
          {AI2.models.map((x) => (
            <div key={x.k} className={`c-hrow${x.pick ? ' on' : ''}`}>
              <span>{x.k}</span><i className="c-hbar"><i style={{ width: `${x[key]}%` }} /></i><b>{x[key].toFixed(1)}%</b>
            </div>
          ))}
        </div>
      ))}
    </div>
  </V>
);
export const AICheck = () => {
  const t = AI2.test;
  return (
    <V id="v-ai-check" foot="03 Develop  AI 적용: 검증">
      <Title eye="AI Validation" sub="판독 모델은 HyperCLOVA X HCX-005입니다. 교수 자문 라벨링 지침으로 정답지 60명을 만들고 내용을 보지 않고 봉인한 서류로 1번 더 시험했습니다.">실제보다 가볍게 판정한 사람은 두 시험 모두 0명이었습니다.</Title>
      <div className="c-check b-in">
        <div className="c-table c-tt">
          <div className="c-tr c-th"><span>항목</span><span>시험 서류 40명</span><span>봉인 서류 24명</span></div>
          {t.rows.map((r, i) => <div key={r.k} className={`c-tr${i === 3 ? ' on' : ''}`}><span className="k">{r.k}</span><span>{r.a}</span><span>{r.b}</span></div>)}
          <div className="c-tr"><span className="k">서류 1장 처리</span><span>평균 5.4초</span><span /></div>
        </div>
        <div className="c-card c-zero"><Ic n="shield" c="s96" /><em className="c-model">HyperCLOVA X HCX-005</em><small>가볍게 판정</small><b>0명</b><p>틀린 판정은 모두 무거운 쪽이라 차가 남는 방향입니다.</p></div>
      </div>
    </V>
  );
};

// ───── Deliver ─────
export const EvalPlan = () => (
  <V id="v-eval-plan" foot="04 Deliver  사용성 평가 계획">
    <Title eye="Usability Test" sub="진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다. 한 과제가 4분을 넘기면 시간 초과로 기록합니다.">처음 보는 사람이 혼자서 핵심 과제 4개를 끝낼 수 있는지 봤습니다.</Title>
    <ol className="c-panel c-tasks b-in">
      {[['서류 확인', 'AI가 읽은 서류를 원문과 비교해 등급 확정', '확정 뒤 명부에서 대상자 찾기', 'doc'], ['차량 배정', '부족한 마을 확인과 승용차 1대 추가 효과 확인', '훈련 발령 뒤 차량별 배정 찾기', 'car'], ['현장 보고', '도우미 휴대폰으로 배정 수락', '탑승 또는 이송 보고 1회 이상', 'helper'], ['소방 인계', '기한 안에 옮기지 못한 분의 인계 문서 열기', '인수 기관과 대상자 칸 찾기', 'firetruck']].map(([k, v, ok, ic], i) => (
        <li key={k} className="c-card"><Ic n={ic} c="s72" /><em>과제 {i + 1}</em><b>{k}</b><p>{v}</p><small><Badge k="gray">성공 기준</Badge>{ok}</small></li>
      ))}
    </ol>
  </V>
);
export const SCORES = [['업무에 쓸모 있음', 4.6], ['이동 불가 인원과 부족 차량 파악', 4.2], ['다음에 누를 곳 찾기', 3.6], ['글과 용어 이해', 4.6], ['현장 업무 순서와 맞음', 4.2], ['휴대폰 화면이 간단함', 4.4], ['AI 결과를 원문과 대조', 4.8], ['인원 수와 배정을 판단 자료로 씀', 4.6], ['다시 쓰고 싶음', 4.6], ['동료에게 소개할 생각', 4.6]];
export const EvalResult = () => (
  <V id="v-eval-result" foot="04 Deliver  수행과 결과">
    <Title eye="Results" sub="한림대학교 교수와 동해시 공무원 5명이 참여했고 시간 안에 끝내지 못한 과제는 없었습니다.">5명 모두 과제 4개를 <span className="c-hl">끝까지 마쳤습니다.</span></Title>
    <div className="c-evr b-in">
      <div className="c-evr-l">
        <div className="c-panel c-kpi"><Ic n="approve" c="s64" /><p>과제 성공률</p><b className="c-hl">100%</b><span>5명 x 4과제 시간 초과 0건</span></div>
        <div className="c-panel c-kpi"><Ic n="sparkle" c="s64" /><p>만족도 5점 만점</p><b className="c-hl">4.4점</b><span>10문항 평균</span></div>
      </div>
      <div className="c-panel c-bars">
        <p className="c-panel-t">문항별 점수</p>
        {SCORES.map(([k, v]) => <div key={k} className={`c-hrow${v === 4.8 ? ' on' : v === 3.6 ? ' lo' : ''}`}><span>{k}</span><i className="c-hbar"><i style={{ width: `${(v / 5) * 100}%` }} /></i><b>{v.toFixed(1)}</b></div>)}
      </div>
    </div>
  </V>
);
export const EvalAnalysis = () => (
  <V id="v-eval-analysis" foot="04 Deliver  결과 분석">
    <Title eye="Analysis">가장 높은 점수와 가장 낮은 점수에서 다음에 고칠 곳을 찾았습니다.</Title>
    <div className="c-ana b-in">
      <div className="c-panel"><Badge>가장 높음 4.8점</Badge><b>AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다</b><p>AI가 초안을 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조를 믿었습니다.</p><div className="c-card c-shot2"><img src="/v3/scr-03.webp" alt="AI 판독 결과와 원문 대조 화면" /></div></div>
      <div className="c-panel"><Badge k="red">가장 낮음 3.6점</Badge><b>처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다</b><p>점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.</p><div className="c-card c-shot2"><img src="/v3/scr-07.webp" alt="훈련 발령 화면" /></div></div>
    </div>
  </V>
);
export const UsedBy = () => (
  <V id="v-used-by" foot="04 Deliver  직접 사용과 반영">
    <Title eye="Field Feedback">실제 담당자와 전문가가 공개 화면을 직접 써 보고 고칠 곳을 짚었습니다.</Title>
    <div className="c-table c-ub b-in">
      <div className="c-tr c-th"><span>사용한 사람</span><span>써 본 방식</span><span>바꾼 곳</span></div>
      {USED_BY.rows.map((r) => (
        <div key={r.who} className="c-tr"><span className="k"><Ic n={avatarOf(r.who)} c="s48" />{r.who}</span><span>{r.used}</span><span className="m">{r.c}</span></div>
      ))}
    </div>
  </V>
);
export const Redesign = () => (
  <V id="v-redesign" foot="04 Deliver  평가 뒤 수정">
    <Title eye="Iteration" sub={REDESIGN.study}>같은 일을 휴대폰에서 직접 해 보며 글자와 누르는 횟수를 줄였습니다.</Title>
    <div className="c-rd b-in">
      <div className="c-panel c-rd-l">
        {REDESIGN.rows.map((r) => (
          <div key={r.k} className="c-card c-rd-r"><b>{r.k}</b><div className="c-ba"><p className="a"><Badge k="gray">이전</Badge>{r.a}</p><p className="m"><Badge>이후</Badge>{r.b}</p></div></div>
        ))}
      </div>
      <div className="c-phone big"><img src="/v3/phone-helper.webp" alt="도우미 휴대폰 화면" /></div>
    </div>
  </V>
);

// ───── 시연 ─────
export const Demo = () => (
  <V id="v-demo" tone="photo" bg="/v3/scr-07.webp" foot="05 Demo">
    <div className="b-demo">
      <header className="c-head b-in"><div><p className="c-eye">Live Demo</p><h2 className="c-title xl">부족분 계산부터 소방 인계까지 실제 화면으로 시연합니다.</h2><p className="c-sub">평가에서 쓴 흐름 그대로 담당자 웹과 도우미 휴대폰을 엽니다. AI 서류 읽기부터 보여 드립니다.</p></div></header>
      <div className="b-demo-links b-in">
        <a href={LINKS.service} target="_blank" rel="noreferrer">담당자 웹 열기</a>
        <a href={LINKS.mobile} target="_blank" rel="noreferrer">도우미 휴대폰 열기</a>
        <a href={LINKS.video} target="_blank" rel="noreferrer">시연 영상</a>
      </div>
    </div>
  </V>
);

// ───── Lessons Learned ─────
export const Lessons = () => (
  <V id="v-lessons" foot="06 Lessons Learned">
    <Title eye="Lessons Learned">현장 기록과 같은 사람과의 반복 확인이 문제와 화면을 바꿨습니다.</Title>
    <ol className="c-lessons b-in">
      {[['doc', '말보다 기록 먼저', '“구조를 만들어 놨다”는 답변과 옥계 산불 당시 기록이 달랐습니다. 그 차이에서 진짜 문제를 찾았습니다.'], ['helper', '부족보다 약속 설계', '사람과 차는 이미 정해져 있었습니다. 실제로 올지 확인하는 약속 4가지가 서비스의 뼈대가 됐습니다.'], ['search', 'AI 판단 근거 공개', '원문 대조 문항이 4.8점으로 가장 높았습니다. 근거 문구를 보여 줄 때 담당자가 결과를 믿고 씁니다.'], ['approve', '같은 사람과 다시 확인', '고친 화면을 같은 개발자와 교수와 담당자에게 다시 보였습니다. 발령 저장과 AI 정보 창이 이렇게 완성됐습니다.']].map(([ic, k, v], i) => (
        <li key={k} className="c-panel"><Ic n={ic} c="s72" /><div><em>Lesson {nn(i)}</em><b>{k}</b><p>{v}</p></div></li>
      ))}
    </ol>
  </V>
);
export const Award = () => (
  <V id="v-award">
    <Title eye="Beyond the Class">공모전 이후 지역혁신 과제로의 확장</Title>
    <div className="d-award2 b-in">
      <dl className="info">
        <div><dt>Challenge</dt><dd>2026 AI 디지털 기반 사회문제 해결 챌린지</dd></div>
        <div><dt>Theme</dt><dd>국가적 위기 상황의 민관협력과 디지털 기술 극복</dd></div>
        <div><dt>Scale</dt><dd>참가 629팀 중 서비스 개발 부문 본선 7팀</dd></div>
        <div className="win"><dt>Award</dt><dd><b>서비스 개발 부문 특별상</b><span>한국클라우드컴퓨팅연구조합 이사장상</span></dd></div>
        <div className="win"><dt>Next</dt><dd><b>과학기술정보통신부,<br />한국지능정보사회진흥원과 후속 추진</b><span>동해시 현장 적용을 위한 지역혁신 과제로 확장</span></dd></div>
      </dl>
      <div className="phs">
        <div className="ph"><img src="/v3/award/hq-give2.jpg" alt="시상 장면" /></div>
        <div className="ph"><img src="/v3/award/hq-group.jpg" alt="수상자 기념 촬영" /></div>
      </div>
    </div>
  </V>
);
