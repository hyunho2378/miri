// 최종 발표 넘김 화면의 장 모음. 디자인은 본선 발표 덱(미리_본선발표_v23.pdf)을 따른다:
// 밝은 회색 바탕, 왼쪽 정렬 머리(파랑 라벨, 굵은 제목, 설명 한 줄), 흰 둥근 면, 핵심은 파랑 띠, 숫자는 막대와 도넛.
// 장마다 1920x1080 틀 하나를 화면 크기에 맞춰 줄이고 늘린다. 들어올 때 면과 숫자가 차례로 움직인다.
import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LINKS, INTERVIEW, RESEARCH as VOICES, PARTNERS, DELIVER as USED_BY, BLUEPRINT as BP } from './caseCopy3.js';
import { REDESIGN, AI2 } from './caseCopy4.js';
import { WHYS, REAL } from './caseCopy4.js';
import './deck23.css';

gsap.registerPlugin(ScrollTrigger);
const nn = (i) => String(i + 1).padStart(2, '0');
export const TEAM23 = { no: '5', name: '오아시스', people: ['주현호', '허준희', '김서환', '김채린'] };

// 화면 비율이 16:9와 달라도 남는 띠 없이 꽉 채운다: 글자 크기는 1920x1080 기준으로 줄이고 늘리고, 틀의 가로나 세로를 화면 비율만큼 넓힌다
function useFit() {
  const [f, setF] = useState({ k: 1, w: 1920, h: 1080 });
  useEffect(() => {
    const run = () => { const W = window.innerWidth; const H = window.innerHeight; const k = W < 900 ? W / 1920 : Math.min(W / 1920, H / 1080); setF({ k, w: W < 900 ? 1920 : Math.min(2400, W / k), h: W < 900 ? 1080 : Math.min(1200, H / k) }); };
    run(); window.addEventListener('resize', run); return () => window.removeEventListener('resize', run);
  }, []);
  return f;
}
// 장 하나: 화면 높이 구역 + 가운데 1920x1080 틀
export function V({ id, dark = false, children }) {
  const { k, w, h } = useFit();
  return (
    <section className={`v-sec${dark ? ' dark' : ''}`} id={id}>
      {dark ? children[0] : null}
      <div className="v-canvas" style={{ width: w, height: h, transform: `translate(-50%, -50%) scale(${k})` }}>{dark ? children.slice(1) : children}</div>
    </section>
  );
}
export const VHead = ({ eye, title, sub }) => (
  <Head eye={eye} title={title} sub={sub} />
);
const Head = ({ eye, title, sub }) => (
  <header className="v-head v-in">
    <p className="v-eye">{eye}</p>
    <h2 className="v-title">{title}</h2>
    {sub ? <p className="v-sub">{sub}</p> : null}
  </header>
);
const Key = ({ k, children }) => <div className="v-key v-in"><span>{k}</span><b>{children}</b></div>;
const Src = ({ children }) => <p className="v-src v-in">{children}</p>;

// 들어올 때 움직임: 면은 아래에서 떠오르고, 막대는 자라고, 도넛은 돌고, 숫자는 세어 올라간다
export function useV23Motion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.v-sec').forEach((sec) => {
        const ins = sec.querySelectorAll('.v-in');
        const bars = sec.querySelectorAll('.v-bar i');
        const hbars = sec.querySelectorAll('.v-hbar b');
        const donuts = sec.querySelectorAll('.v-donut .arc');
        const nums = sec.querySelectorAll('[data-n]');
        const words = sec.querySelectorAll('.v-ch-word');
        gsap.set(ins, { autoAlpha: 0, y: 36 });
        gsap.set(bars, { scaleY: 0, transformOrigin: '50% 100%' });
        gsap.set(hbars, { scaleX: 0, transformOrigin: '0 50%' });
        gsap.set(words, { xPercent: 12, autoAlpha: 0 });
        donuts.forEach((d) => gsap.set(d, { strokeDashoffset: d.getAttribute('data-len') }));
        ScrollTrigger.create({
          trigger: sec, start: 'top 55%', once: true,
          onEnter: () => {
            gsap.to(ins, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.09 });
            gsap.to(words, { xPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out' });
            gsap.to(bars, { scaleY: 1, duration: 0.9, ease: 'power2.out', stagger: 0.12, delay: 0.3 });
            gsap.to(hbars, { scaleX: 1, duration: 0.8, ease: 'power2.out', stagger: 0.05, delay: 0.3 });
            donuts.forEach((d, i) => gsap.to(d, { strokeDashoffset: d.getAttribute('data-to'), duration: 1.1, ease: 'power2.out', delay: 0.4 + i * 0.15 }));
            nums.forEach((el) => {
              const end = Number(el.dataset.n); const dec = (el.dataset.n.split('.')[1] || '').length; const suf = el.dataset.u || ''; const o = { v: 0 };
              gsap.to(o, { v: end, duration: 1.2, ease: 'power2.out', delay: 0.3, onUpdate: () => { el.textContent = o.v.toLocaleString('ko-KR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; } });
            });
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
    <div className="v-cover">
      <div className="v-cover-l v-in">
        <img className="v-tile" src="/v3/tile.webp" alt="" />
        <h1>미리</h1>
        <p className="v-cover-t">걷기 어려운 주민을 옮겨 줄 사람과 차를<br />불이 나기 전에 약속해 둡니다.</p>
        <p className="v-cover-s">재난취약자를 위한 산불 사전 이송 배정 서비스</p>
        <div className="v-team"><b>Team {TEAM23.no} {TEAM23.name}</b>{TEAM23.people.map((n) => <span key={n}>{n}</span>)}</div>
      </div>
      <div className="v-cover-r v-in"><img src="/v3/scr-01.webp" alt="미리 담당자 현황판" /></div>
    </div>
  </V>
);

// ───── 주제 소개 ─────
export const Topic = () => (
  <V id="v-overview">
    <Head eye="주제 소개" title="미리는 이송 4단계를 한 서비스에서 처리합니다." sub="평소 계산과 훈련 발령, 도우미 수락과 소방 인계가 담당자 컴퓨터와 도우미 휴대폰에서 이어집니다." />
    <div className="v-row4 v-gap">
      {[
        ['/v3/scr-02.webp', '1단계', '평소 계산', '명부와 차량으로 마을별 부족분 계산'],
        ['/v3/scr-07.webp', '2단계', '훈련 발령', '확산 조건을 고르고 추천 배정 전송'],
        ['/v3/phone-assign.webp', '3단계', '도우미 수락', '휴대폰으로 수락, 10분 무응답 때 교체'],
        ['/v3/scr-08.webp', '4단계', '소방 인계', '옮기지 못할 분을 급한 순서로 전달'],
      ].map(([img, n, k, v]) => (
        <div key={k} className="v-card v-shot v-in">
          <div className={`v-shot-img${img.includes('phone') ? ' phone' : ''}`}><img src={img} alt="" /></div>
          <p className="v-lab">{n}</p><b className="v-k">{k}</b><p className="v-v">{v}</p>
        </div>
      ))}
    </div>
    <div className="v-row2 v-gap">
      <div className="v-card v-in"><b className="v-k">담당자는 컴퓨터, 현장은 휴대폰</b><p className="v-v">시와 동 담당자는 컴퓨터 화면에서 명부와 부족분을 봅니다. 도우미와 현장 담당자는 앱 설치 없이 문자 링크로 참여합니다.</p></div>
      <div className="v-card v-in"><b className="v-k">AI는 서류 판독, 계산과 배정은 규칙</b><p className="v-v">AI는 종이 서류를 읽어 등급 초안을 만들고 담당자가 승인합니다. 부족분과 배정은 같은 입력에 같은 결과를 내는 규칙으로 계산합니다.</p></div>
    </div>
  </V>
);
export const Terms = () => (
  <V id="v-terms">
    <Head eye="주제 소개" title="발표에 자주 나오는 말을 먼저 짚고 가겠습니다." sub="처음 듣는 분도 따라오실 수 있게 6가지 말의 뜻을 정리했습니다." />
    <div className="v-grid3 v-gap">
      {[
        ['거동 불편 주민', '산불이 나도 혼자 걸어서 대피하기 어려운 어르신과 장애인'],
        ['동 재난 담당자', '행정복지센터에서 대피 명령 때 주민을 옮기는 공무원, 미리의 주 사용자'],
        ['도우미', '통장과 반장, 자율방재단처럼 주민을 차까지 돕도록 지정된 사람'],
        ['발령', '시가 대피 명령을 내리는 일, 미리에서는 훈련으로 미리 해 볼 수 있음'],
        ['부족분', '불이 마을에 닿기 전까지 지금 차와 도우미로 옮기지 못하는 사람 수'],
        ['이송 등급', '도보와 부축, 휠체어, 침상의 4단계 이동 방법, 등급마다 필요한 차가 다름'],
      ].map(([k, v]) => <div key={k} className="v-card v-term v-in"><b className="v-k">{k}</b><p className="v-v">{v}</p></div>)}
    </div>
  </V>
);
export const DD = () => (
  <V id="v-process">
    <Head eye="Double Diamond 단계별 과업" title="수업에서 배운 방법을 단계마다 적용하고 산출물로 남겼습니다." sub="넓게 조사하고 좁혀 정의한 뒤, 다시 넓게 발상하고 좁혀 서비스로 만들었습니다." />
    <div className="v-ddw v-gap">
      <svg className="v-dd v-in" viewBox="0 0 1600 400" aria-hidden="true">
        <path d="M2 200 L400 4 L798 200 L400 396 Z" /><path d="M802 200 L1200 4 L1598 200 L1200 396 Z" />
        <line x1="400" y1="4" x2="400" y2="396" /><line x1="1200" y1="4" x2="1200" y2="396" />
        {[['Discover', '발견', 230], ['Define', '정의', 570], ['Develop', '전개', 1030], ['Deliver', '전달', 1370]].map(([en, ko, x]) => (
          <g key={en}><text className="en" x={x} y="200">{en}</text><text className="ko" x={x} y="244">{ko}</text></g>
        ))}
        <text className="tag" x="200" y="380">발산</text><text className="tag" x="600" y="380">수렴</text><text className="tag" x="1000" y="380">발산</text><text className="tag" x="1400" y="380">수렴</text>
      </svg>
      <div className="v-row4">
        {[
          ['산불 기록과 위성 영상 조사', '현장 면담 2곳과 서면 회신 51건', '이해관계자 지도'],
          ['말과 행동 비교', '5 Whys', '진짜 문제 정의와 POV, HMW 3개'],
          ['What If와 만다라트 아이디어 24개', '3가지 기준으로 수렴, 약속 4가지', '서비스 청사진과 공동창의, AI 검증'],
          ['사용성 평가 과제 4개', '만족도 10문항, 평균 4.4점', '결과 분석과 화면 수정'],
        ].map((did, i) => (
          <div key={i} className="v-card v-in"><ul className="v-list">{did.map((d) => <li key={d}>{d}</li>)}</ul></div>
        ))}
      </div>
    </div>
  </V>
);

// ───── 구간 표지 ─────
export const Chapter = ({ id, n, en, ko, lead, photo }) => (
  <V id={id} dark>
    {photo ? <div className="v-ch-ph" style={{ backgroundImage: `url(${photo})` }} aria-hidden="true" /> : null}
    <div className="v-ch">
      <p className="v-ch-n v-in">{n}</p>
      <p className="v-ch-word">{en}</p>
      <p className="v-ch-ko v-in">{ko}</p>
      <p className="v-ch-lead v-in">{lead}</p>
    </div>
  </V>
);

// ───── Discover ─────
export const Fire = () => (
  <V id="v-context">
    <Head eye="Discover 산불 기록" title="강릉 산불은 4시간 2분 만에 동해 망상동을 덮쳤습니다." sub="2022. 3. 5. 01:08 강릉 옥계에서 난 불이 05:10 동해 망상동 마을까지 번졌습니다." />
    <div className="v-row2 v-gap v-photos">
      <figure className="v-in"><img src="/v3/real/nasa.webp" alt="" /><figcaption>2022년 3월 동해안 산불 연기(NASA 위성 영상)</figcaption></figure>
      <figure className="v-in"><img src="/v3/real/gn2019.webp" alt="" /><figcaption>2019년 4월 강릉 산불 피해지 위성 영상(한국항공우주연구원, 공공누리 제1유형)</figcaption></figure>
    </div>
    <div className="v-flow v-gap">
      {[['01:08', '강릉 옥계면 남양리 발화', '주택에서 난 불이 산으로 번짐'], ['02:40', '망상동 만우마을 대피 문자', '발화 1시간 30여 분 뒤'], ['05:10', '망상동 마을까지 덮침', '발화 4시간 2분 뒤'], ['당일', '주민 228명 대피', '요양원 2곳 입소자 포함']].map(([t, k, v], i) => (
        <div key={t} className={`v-card v-in${i === 2 ? ' on' : ''}`}><p className="v-lab">{t}</p><b className="v-k">{k}</b><p className="v-v">{v}</p></div>
      ))}
    </div>
    <Src>출처: 뉴스핌(2022. 3. 5., 동해시 산림당국 발표), 연합뉴스(2022. 3. 5.)</Src>
  </V>
);
export const NowSystem = () => (
  <V id="v-situation">
    <Head eye="Discover 현행 대피 체계" title="동해시에는 제때 옮길 수 있는지 계산하는 단계가 없습니다." sub="재난문자와 1대1 도우미는 이미 있지만, 당일 차량과 도우미로 전원을 옮길 수 있는지는 누구도 계산하지 않습니다." />
    <div className="v-row3 v-gap">
      {[['지금 있는 제도', '재난문자', '산불 대피 명령은 휴대폰으로 바로 전해지지만 문자를 받아도 혼자 못 걷는 주민은 이동 불가'], ['지금 있는 제도', '1대1 대피 도우미', '거동불편자마다 통반장이나 자율방재단원을 지정하고 결과는 서류에 기록'], ['지금 없는 계산', '이송 계산', '당일 차량과 도우미로 기한 안에 옮길 수 있는지 계산하는 단계 없음']].map(([l, k, v], i) => (
        <div key={k} className={`v-card v-center v-in${i === 2 ? ' warn' : ''}`}><p className="v-lab">{l}</p><b className="v-k big">{k}</b><p className="v-v">{v}</p></div>
      ))}
    </div>
    <Key k="정부 기준">행정안전부는 재난취약자를 불길이 덮치기 8시간 전에 대피시키도록 했습니다.</Key>
    <Src>출처: 행정안전부, 초고속 산불 대비 주민대피 체계 개선방안(2025. 4. 16.)</Src>
  </V>
);
export const Research = () => (
  <V id="v-research">
    <Head eye="Discover 사용자 조사" title="동해 재난 담당과 돌봄 현장, 소방과 전문가에게 직접 물었습니다." sub="2026. 10. 26. 망상동 행정복지센터와 동해시노인종합복지관을 찾아가 면담했습니다." />
    <div className="v-split v-gap">
      <div className="v-stack">
        {[
          ['현장 면담', '망상동 행정복지센터 배종수 주무관, 동해시노인종합복지관 주간보호센터 사회복지사', '연락이 끊기면 다음 방도가 없다는 말과 와상 환자 좌석 조건'],
          ['서면 답변', '동해시청 안전과', '대피 계획 수립 주기와 1대1 지정 운영 방식'],
          ['소방관 인터뷰', '경기 파주소방서 현직 소방관', '인계 목록에 들어갈 기준 시각과 위치 항목'],
          ['교수 자문', '한림대학교 사회복지학부와 간호대학, 데이터사이언스학부', '몸 상태 판정 기준과 AI 판독 검증 방법'],
          ['서면 회신', '공공기관과 8개 대학, 현장 기관', '회신 51건을 계산 조건과 화면에 반영'],
        ].map(([k, who, got]) => (
          <div key={k} className="v-card v-line v-in"><p className="v-lab">{k}</p><b className="v-k sm">{who}</b><p className="v-v">{got}</p></div>
        ))}
      </div>
      <div className="v-ph2 v-in">
        <img src="/v3/photo-welfare.webp" alt="동해시노인종합복지관 면담" />
        <img src="/v3/photo-mangsang.webp" alt="망상동 행정복지센터 면담" />
        <p>2026. 10. 26. 면담, 위 동해시노인종합복지관, 아래 망상동 행정복지센터</p>
      </div>
    </div>
  </V>
);
// 현장 목소리: 면담에서 들은 말 그대로
export const Voices = () => (
  <V id="v-voices">
    <Head eye="Discover 현장 면담" title="현장 담당자는 사람이 정해져 있어도 그날 오지 않으면 다음 방법이 없다고 말했습니다." sub="2026. 10. 26. 망상동 행정복지센터와 동해시노인종합복지관 주간보호센터에서 들은 말입니다." />
    <div className="v-split v-gap">
      <div className="v-stack">
        {[
          ['“만약에 연락이 안되면 더 이상 할 방도가 없죠”', '망상동 행정복지센터 배종수 주무관'],
          ['“누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.”', '동해시노인종합복지관 주간보호센터 사회복지사'],
          ['“체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.”', '망상동 행정복지센터 배종수 주무관'],
        ].map(([q, w], i) => <div key={q} className={`v-card v-in${i === 0 ? ' blue' : ''}`}><p className="v-q big">{q}</p><p className="v-who">{w}</p></div>)}
      </div>
      <div className="v-ph1 v-in"><img src="/v3/photo-mangsang.webp" alt="망상동 행정복지센터 면담" /><p>2026. 10. 26. 망상동 행정복지센터 면담</p></div>
    </div>
  </V>
);
// 함께 검토한 곳: 공공기관과 대학, 민간과 시민사회
export const Partners = () => {
  const g = PARTNERS.groups;
  const total = g.reduce((n, x) => n + x.items.length, 0);
  return (
    <V id="v-partners">
      <Head eye="Discover 자문과 검토" title={`공공기관과 대학, 민간과 시민사회 ${total}곳이 의견을 보냈습니다.`} sub="서면 자문과 면담, 전화, 공개 화면 직접 사용으로 받은 의견을 계산 규칙과 화면에 옮겼습니다." />
      <div className="v-partners v-gap">
        {g.map((grp) => (
          <div key={grp.id} className={`v-card v-in v-pg-${grp.id}`}>
            <p className="v-lab">{grp.name} {grp.items.length}곳</p>
            <ul className="v-plist">{grp.items.map((it) => <li key={it.n}><b>{it.n}</b><span>{it.r}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </V>
  );
};
// 받은 의견과 바꾼 것
export const VoiceToDesign = () => (
  <V id="v-voice-design">
    <Head eye="Discover 의견 반영" title="전문가와 기관이 짚은 문제를 계산 규칙과 화면으로 바꿨습니다." sub="받은 의견 원문과 그 뒤에 바꾼 내용을 나란히 놓았습니다." />
    <div className="v-vd v-gap">
      {VOICES.cards.map((c) => (
        <div key={c.who} className="v-card v-in">
          <p className="v-q">“{c.q}”</p><p className="v-who">{c.who}</p>
          <div className="v-prom-b"><span>바꾼 것</span><b>{c.c}</b></div>
        </div>
      ))}
    </div>
  </V>
);

export const SayDo = () => (
  <V id="v-saydo">
    <Head eye="Discover 인사이트" title="도와줄 사람을 지정해 두었지만 그날 움직일지는 확인하지 않았습니다." sub="담당 기관이 한 말과 실제 기록을 나란히 놓고 차이를 찾았습니다." />
    <div className="v-pairs v-gap">
      <p className="v-lab v-in">담당 기관의 말</p><span /><p className="v-lab v-in">실제 행동과 기록</p>
      {[
        ['“지정을 해서 그분들 대피하게끔 지금 구조를 만들어 놨어요”', '망상동 배종수 주무관', '“막 발로 뛰면서 대피 먼저 시켰으니까 주민분들도 혼란이 오고 저도 어려웠어요”', '2022년 옥계 산불 당시 상황'],
        ['“통반장, 자율방재단, 사회단체 인력과 거동불편자 1대1 매칭”', '동해시청 안전과 서면 답변', '“실제 사례는 없으나, 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨.”', '동해시청 안전과 서면 답변'],
        ['“명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까”', '망상동 배종수 주무관', '이사 간 사람이 명단에 남고 상태가 나빠진 어르신이 예전 “보행 가능”으로 남아 있습니다.', '소방관 인터뷰'],
      ].map(([a, aw, b, bw]) => [
        <div key={a} className="v-card v-in"><p className="v-q">{a}</p><p className="v-who">{aw}</p></div>,
        <i key={a + 'ar'} className="v-arrow v-in" aria-hidden="true">→</i>,
        <div key={b} className="v-card blue v-in"><p className="v-q">{b}</p><p className="v-who">{bw}</p></div>,
      ])}
    </div>
  </V>
);

// ───── Define ─────
export const Whys = () => (
  <V id="v-whys">
    <Head eye="Define 5 Whys" title="거동이 불편한 어르신이 남겨지는 원인을 5번 물어 찾았습니다." sub="겉으로 보이는 문제에서 시작해 약속이 없는 구조까지 내려갔습니다." />
    <div className="v-whys v-gap">
      {WHYS.items.map((w, i) => (
        <div key={w.q} className={`v-card v-in${i >= 3 ? ' blue' : ''}`}><p className="v-lab">Why {nn(i)}</p><b className="v-k sm">{w.q.replace('산불 발생 당일', '그날')}</b><p className="v-v">{w.a}</p></div>
      ))}
    </div>
  </V>
);
export const Real = () => (
  <V id="v-problem">
    <Head eye="Define 진짜 문제" title="현장을 확인하고 문제를 다시 정의했습니다." sub="사람과 차는 모자란 것이 아니라 그날 올지 약속되어 있지 않았습니다." />
    <div className="v-row3 v-gap v-real">
      <div className="v-card v-in"><p className="v-lab">처음 생각한 문제</p><b className="v-k">차와 사람이 모자라서 거동이 불편한 주민을 제때 옮기지 못합니다.</b></div>
      <div className="v-card v-in"><p className="v-lab">현장에서 본 사실</p><b className="v-k">도와줄 사람과 차는 이미 정해져 있었습니다.</b><p className="v-v">1대1 도우미 지정과 택시와 버스 요청 경로가 있었습니다.</p></div>
      <div className="v-card blue v-in"><p className="v-lab">진짜 문제</p><b className="v-k">동 담당자는 주민을 옮겨 줄 사람과 차가 그날 올지 불이 난 뒤에야 알게 됩니다.</b></div>
    </div>
  </V>
);
export const Hmw = () => (
  <V id="v-hmw">
    <Head eye="Define POV와 HMW" title="동 재난 담당자의 관점에서 HMW 질문 3개를 세웠습니다." sub="진짜 문제를 해결 방향이 열린 질문으로 바꿨습니다." />
    <div className="v-split v-gap">
      <div className="v-card v-in v-pov">
        <p className="v-lab">POV</p>
        <dl><dt>사용자</dt><dd>동 재난 담당자</dd><dt>필요</dt><dd>불이 나기 전에 도와줄 사람과 차가 그날 올 수 있는지 확인</dd><dt>이유</dt><dd>사람도 차도 미리 약속하지 않고 그날 부탁해 봐야 알기 때문</dd></dl>
      </div>
      <div className="v-stack">
        {REAL.hmw.map((h, i) => <div key={h} className="v-card v-line v-in"><p className="v-lab">HMW {nn(i)}</p><b className="v-k sm">{h}</b></div>)}
      </div>
    </div>
  </V>
);

// ───── Develop ─────
export const Method = () => (
  <V id="v-method">
    <Head eye="Develop 기법과 통합 과정" title="HMW를 펼치고 기준으로 고른 뒤 현장과 여러 번 맞춰 봤습니다." sub="발산과 수렴을 거쳐 사람과 기관이 평소에 맺는 약속으로 묶었습니다." />
    <div className="v-steps v-gap">
      {[['HMW', '질문 3개에서 출발'], ['What If', '산불 당일 장면 8개 가정'], ['만다라트', 'HMW마다 8칸, 아이디어 24개'], ['수렴', '바람직성과 실현 가능성, 지속 가능성'], ['통합', '평소에 맺는 약속 4가지'], ['청사진', '단계별 앞무대와 뒷무대'], ['공동창의', '같은 사람에게 다시 확인']].map(([k, v], i) => (
        <div key={k} className={`v-card v-in${i === 4 ? ' blue' : ''}`}><p className="v-lab">{nn(i)}</p><b className="v-k sm">{k}</b><p className="v-v">{v}</p></div>
      ))}
    </div>
  </V>
);
export const Manda = () => (
  <V id="v-mandala">
    <Head eye="Develop 발산: 만다라트" title="HMW마다 8칸씩 기능 아이디어를 채웠습니다." sub="가운데 칸은 HMW, 둘레 8칸은 그 질문에서 나온 기능입니다." />
    <div className="v-row3 v-gap">
      {[
        ['못 옮길 사람 수 미리 알기', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과 비교', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
        ['안 오면 다음 사람 바로 찾기', ['수락과 불가 응답', '10분 무응답 교체', '교체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
        ['사람과 기관의 사전 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
      ].map(([c, cells], i) => {
        const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
        return (
          <div key={c} className="v-card v-in"><p className="v-lab">HMW {nn(i)}</p><div className="v-manda">{g.map((t, j) => <span key={t} className={j === 4 ? 'c' : ''}>{t}</span>)}</div></div>
        );
      })}
    </div>
  </V>
);
export const Converge = () => (
  <V id="v-converge">
    <Head eye="Develop 수렴: 바꾼 아이디어" title="기준에 맞지 않는 아이디어는 다른 방법으로 바꿨습니다." sub="바람직성과 실현 가능성, 지속 가능성 3가지 기준으로 아이디어를 골랐습니다." />
    <div className="v-stack v-gap">
      {[
        ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례로 보기 어렵다는 안내를 받았습니다.', '본인 동의서로 정보를 받습니다.'],
        ['요청해야 오는 택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 그날 요청해야 오는 차라 올지 알 수 없습니다.', '미확정 차량으로 따로 셉니다.'],
        ['개인 차량 등록', '실현 가능성', '멘토링에서 계산에서 빼기로 정했습니다.', '협약 승용차로 계산합니다.'],
        ['AI가 배정까지 결정', '바람직성', '배정은 담당자가 원문과 맞춰 보고 확정해야 합니다.', 'AI는 서류 읽기, 배정은 규칙이 맡습니다.'],
      ].map(([idea, c, why, to]) => (
        <div key={idea} className="v-card v-conv v-in">
          <div><b className="v-k sm">{idea}</b><p className="v-v">{why}</p></div>
          <span className="v-chip">{c}</span>
          <i className="v-arrow" aria-hidden="true">→</i>
          <b className="v-k sm v-blue">{to}</b>
        </div>
      ))}
    </div>
  </V>
);
export const Promise4 = () => (
  <V id="v-promise">
    <Head eye="Develop 통합: 약속 4가지" title="끊긴 연결마다 평소 약속을 만들어 두고, 그래도 남는 분은 소방에 미리 넘깁니다." sub="이해관계자 지도에서 찾은 끊긴 연결 3곳이 약속의 출발점입니다." />
    <div className="v-row4 v-gap">
      {[
        ['01 도우미', '도우미 확인 부재', '서류에 지정된 도우미가 그날 올 수 있는지 불이 난 뒤에야 확인됩니다.', '도우미 동의와 그날 수락'],
        ['02 차량', '차량 약속 부재', '택시와 버스는 재난 때 교통 부서가 그때 요청해 몇 대가 올지 알 수 없습니다.', '택시 운송조합 승용차 협약'],
        ['03 몸 상태', '몸 상태 소식 단절', '요양보호사와 생활지원사가 아는 변화가 명부까지 닿지 않습니다.', '돌봄 인력 현장 소식과 동 담당 승인'],
        ['04 소방', '남는 분 인계', '그래도 옮기지 못할 분은 발령 뒤에야 소방에 알려집니다.', '불이 닿기 전 위치와 함께 소방 인계'],
      ].map(([n, k, v, p]) => (
        <div key={n} className="v-card v-prom v-in"><p className="v-lab">{n}</p><b className="v-k sm">{k}</b><p className="v-v">{v}</p><div className="v-prom-b"><span>약속</span><b>{p}</b></div></div>
      ))}
    </div>
  </V>
);
export const Blueprint = () => {
  const stages = ['평시 명부 확인', '부족분 계산', '발령', '배정', '이송', '재배정', '소방 인계'];
  const rows = [
    ['고객 행동', '주민과 도우미', ['돌봄 인력이 몸 상태 변화를 알림', '주민 접점 없음', '재난문자를 받고 대기', '도우미가 문자 링크로 수락', '탑승해 대피소로 이동', '늦으면 다른 차를 기다림', '못 옮긴 분은 소방 구조 대기']],
    ['앞무대', '화면에 보이는 일', ['명부와 서류 읽기, 현장 소식', '부족분 계산과 현황판', '마을별 발령 기한', '배정 알림과 배정 검토', '도우미 단계 버튼과 진행 현황', '실패 건 위로 올림과 교체 후보', '소방 인계 목록과 이송 기록'], [1, 1, 0, 0, 1, 0, 1]],
    ['뒷무대', '보이지 않는 처리', ['AI 판독 초안과 개인정보 가림', '차량과 정원으로 규칙 계산', '마을별 도달 시각 계산', '추천 배정과 서명 링크 발급', '도착 지연 경고와 보고 저장', '10분 무응답 도우미 제외', '종료 집계와 링크 거부']],
    ['지원 프로세스', '외부 자료와 기관', ['CLOVA OCR과 HyperCLOVA X', '대피시설과 길찾기 경로', '산불위험예보와 기상특보', '협약 차량과 도우미 명단', '대피소 운영 기관', '추가 차량 요청 경로', '소방 구급 자료 3종']],
  ];
  const lines = ['상호작용선', '가시선', '내부 상호작용선'];
  return (
    <V id="v-blueprint">
      <Head eye="Develop 서비스 청사진 To-Be" title="미리는 계산과 약속, 인계를 불이 나기 전으로 옮깁니다." sub="가시선 위는 사용자가 보는 화면, 아래는 보이지 않는 처리입니다. 파랑 칸은 미리가 새로 앞무대로 올린 정보입니다." />
      <div className="v-bp v-gap v-in">
        <span className="v-bp-corner" />{stages.map((st, i) => <div key={st} className="v-bp-st"><em>{nn(i)}</em><b>{st}</b></div>)}
        {rows.map(([k, kk, cells, up], r) => [
          <div key={k} className="v-bp-k"><b>{k}</b><span>{kk}</span></div>,
          ...cells.map((c, j) => <span key={k + j} className={`v-bp-c r${r}${up?.[j] ? ' up' : ''}`}>{c}</span>),
          r < 3 ? <p key={k + 'l'} className={`v-bp-line${r === 1 ? ' main' : ''}`}><em>{lines[r]}</em></p> : null,
        ])}
      </div>
    </V>
  );
};
export const Different = () => (
  <V id="v-different">
    <Head eye="Develop 기존 방식과 다른 점" title="이송 계산과 도우미, 차량, 몸 상태, 소방 인계가 모두 불이 나기 전의 일이 됐습니다." sub="불이 난 뒤에 하던 확인을 평소로 옮긴 점이 미리의 새로운 관점입니다." />
    <div className="v-cmp v-gap">
      <span /><p className="v-lab v-in">기존 방식</p><span /><p className="v-lab v-in">미리</p>
      {[['이송 계산', '1대1 지정만 있고 부족 인원은 모름', '평소에 마을별 부족분을 계산'], ['도우미', '불이 난 뒤 전화로 확인', '평소 동의와 그날 수락, 10분 무응답 교체'], ['차량', '재난 때 교통 부서가 그때 요청', '택시 운송조합과 승용차 사전 협약'], ['몸 상태', '명부까지 닿는 길이 없음', '돌봄 인력 현장 소식과 AI 서류 판독'], ['소방', '발령 뒤에 못 옮긴 사람을 파악', '불이 닿기 전에 위치와 함께 인계']].map(([k, a, b]) => [
        <b key={k} className="v-k sm v-in">{k}</b>,
        <div key={k + 'a'} className="v-card v-in">{a}</div>,
        <i key={k + 'r'} className="v-arrow v-in" aria-hidden="true">→</i>,
        <div key={k + 'b'} className="v-card blue v-in">{b}</div>,
      ])}
    </div>
  </V>
);
export const CoCreate = () => (
  <V id="v-cocreate">
    <Head eye="Develop 공동창의" title="같은 담당자와 전문가에게 화면을 보이고 고친 뒤 다시 확인받았습니다." sub="1번 듣고 끝내지 않고, 같은 사람과 첫 연락부터 다시 확인까지 여러 번 오갔습니다." />
    <div className="v-row3 v-gap">
      {[
        ['한림대학교 응급의학 유재용 교수', [['10. 20.', 'AI 판독 결과를 어디까지 믿어야 하는지 메일로 여쭘'], ['10. 22.', '상황판과 서류 읽기를 직접 써 보고 정답지와 반복 시험을 조언'], ['반영', '판정 기준표 6차원과 5회 반복 판독, AI 정보 창'], ['다시 확인', '고친 화면으로 본선 사용성 평가에 참여']]],
        ['SafetyNevi 이상혁 개발자', [['10. 20.', '위치가 모호한 재난문자를 위험구역으로 바꾸는 방법을 여쭘'], ['10. 21. 오전', '휴대폰과 PC에서 도우미 화면과 발령 운영을 써 보고 6가지 지적'], ['반영', '발령 상태 서버 저장과 서명 링크, 소방 지원 요청'], ['10. 21. 오후', '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”']]],
        ['망상동 배종수 주무관', [['10. 26.', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”'], ['직접 사용', '계산과 발령 화면을 보며 발령 판단 순서를 설명'], ['반영', '무응답 때 고르는 다음 행동과 10분 무응답 교체'], ['다시 확인', '고친 화면으로 본선 사용성 평가 과제 4개 완료']]],
      ].map(([who, steps]) => (
        <div key={who} className="v-card v-in"><b className="v-k">{who}</b><ol className="v-tl">{steps.map(([d, t], i) => <li key={d + t} className={i === 3 ? 'on' : ''}><em>{d}</em><span>{t}</span></li>)}</ol></div>
      ))}
    </div>
  </V>
);
// ───── AI 적용: 왜 AI가 있어야 하는지, 어떻게 읽는지, 애매할 때 어떻게 하는지, 얼마나 맞는지 ─────
export const AIWhy = () => (
  <V id="v-ai-why">
    <Head eye="AI 적용 왜 AI인가" title="AI가 빠지면 명부는 1년에 한 번만 고쳐지고, 미리의 계산은 낡은 명부 위에서 돌아갑니다." sub="부족분 계산은 명부의 이송 등급에서 시작합니다. 그 등급을 최신으로 유지하는 일을 AI가 맡습니다." />
    <div className="v-aiw v-gap">
      <div className="v-card v-in">
        <p className="v-lab">AI가 없을 때</p>
        <b className="v-k">서식이 제각각인 서류를 담당자가 한 장씩 옮겨 적습니다.</b>
        <ul className="v-list">
          <li>대피계획서와 돌봄 기록, 가족과 생활지원사가 쓴 글</li>
          <li>그래서 명단은 1년에 한 번 고치고, 몸이 나빠진 어르신이 예전 “보행 가능”으로 남습니다.</li>
          <li>등급이 틀리면 차가 모자란 줄 모르고 불이 난 날 사람이 남습니다.</li>
        </ul>
      </div>
      <i className="v-arrow big v-in" aria-hidden="true">→</i>
      <div className="v-card blue v-in">
        <p className="v-lab">AI가 맡는 일</p>
        <b className="v-k">서류와 현장 소식이 들어올 때마다 이송 등급 초안과 근거 문구를 만듭니다.</b>
        <ul className="v-list w">
          <li>CLOVA OCR이 서류 글자를, CLOVA Speech가 음성 소식을 읽습니다.</li>
          <li>HyperCLOVA X가 걷기와 보조기구 같은 6가지 기준으로 등급 초안을 냅니다.</li>
          <li>담당자는 받아 적는 대신 원문과 맞춰 보고 확정만 합니다.</li>
        </ul>
      </div>
    </div>
    <div className="v-row3 v-gap-s">
      {[['AI', '서류 읽기와 등급 초안', '사람이 하기엔 반복이 많고 서식이 제각각인 일'], ['규칙', '부족분 계산과 배정', '같은 입력에 같은 결과가 나와야 하는 일'], ['사람', '등급 확정과 발령', '책임을 지고 결정해야 하는 일']].map(([t, k, v], i) => (
        <div key={t} className={`v-card v-role v-in${i === 0 ? ' on' : ''}`}><span className="v-tag">{t}</span><b className="v-k sm">{k}</b><p className="v-v">{v}</p></div>
      ))}
    </div>
  </V>
);
export const AI = () => {
  const zone = { img: '서류 이미지', srv: '서버', llm: '언어 모델', hum: '담당자' };
  return (
    <V id="v-ai">
      <Head eye="AI 적용 처리 순서" title="서류 사진은 글자 인식에만 보내고 언어 모델에는 이름과 주소를 지운 글만 보냅니다." sub="AI 단계 사이마다 서버 규칙이 끼어 개인정보와 지어낸 문구를 걸러 냅니다." />
      <div className="v-pipe v-gap">
        {AI2.steps.map((st, i) => (
          <div key={st.t} className={`v-card v-in z-${st.zone}`}>
            <p className="v-lab">{nn(i)} {zone[st.zone]}</p>
            <b className="v-k sm">{st.t}</b>
            <p className="v-v">{st.v}</p>
            {st.f ? <p className="v-stop">{st.f}</p> : null}
          </div>
        ))}
      </div>
      <div className="v-split v-gap-s v-aiscr">
        <div className="v-card v-shotbig v-in"><img src="/v3/scr-03.webp" alt="서류 읽기 화면" /></div>
        <div className="v-stack">
          <div className="v-card v-in"><p className="v-lab">개인정보</p><b className="v-k sm">판독한 서류 26장에서 언어 모델로 넘어간 개인정보 문자열 0건</b></div>
          <div className="v-card v-in"><p className="v-lab">지어낸 문구 막기</p><b className="v-k sm">AI가 낸 근거 문구가 원문에 그대로 없으면 등급을 비우고 담당자 확인으로 넘깁니다.</b></div>
        </div>
      </div>
    </V>
  );
};
export const AIRule = () => (
  <V id="v-ai-rule">
    <Head eye="AI 적용 판정 기준과 안전 규칙" title="AI는 6가지 기준의 점수와 근거만 내고 애매하면 무거운 등급으로 계산합니다." sub="가벼운 등급으로 잘못 읽으면 차가 모자라도 모릅니다. 그래서 틀리더라도 무거운 쪽으로 틀리게 만들었습니다." />
    <div className="v-row2 v-gap v-airule">
      <div className="v-card v-in">
        <p className="v-lab">판정 기준표 6차원</p>
        <ol className="v-rub">{AI2.rubric.map((r) => <li key={r.k}><em>{r.k}</em><b>{r.t}</b><span>{r.s}</span></li>)}</ol>
        <p className="v-v">언어 모델은 차원마다 1점에서 5점 점수와 원문 근거만 냅니다. 네 등급은 코드 규칙으로 계산하고, 차원끼리 다르면 높은 쪽을 고릅니다.</p>
      </div>
      <div className="v-card v-in">
        <p className="v-lab">확인 필요 규칙</p>
        <div className="v-rules">
          <span className="h">AI 판정</span><span className="h">계산에 쓰는 등급</span><span className="h">화면 표시</span>
          {AI2.rules.map((r) => [<b key={r.k}>{r.k}</b>, <b key={r.k + 'g'} className="g">{r.g}</b>, <span key={r.k + 's'}>{r.s}</span>])}
        </div>
        <p className="v-v">두 등급 사이에서 애매한 문구는 높은 등급으로 계산합니다.</p>
      </div>
    </div>
  </V>
);
export const AIModel = () => {
  const m = AI2.models;
  return (
    <V id="v-ai-model">
      <Head eye="AI 적용 모델 비교" title="같은 서류를 규칙과 작은 분류기, HyperCLOVA X로 읽혀 보고 HyperCLOVA X를 골랐습니다." sub="정답 일치는 글로 등급을 정할 수 있는 32명 기준이고 반복 일치는 3번 읽은 40명 기준입니다." />
      <div className="v-row2 v-gap v-models">
        {[['정답 일치', 'a'], ['3번 읽어 같은 결과', 'b']].map(([t, key]) => (
          <div key={t} className="v-card v-in">
            <p className="v-lab">{t}</p>
            <div className="v-mbars">{m.map((x) => (
              <div key={x.k} className={x.pick ? 'pick' : ''}>
                <span>{x.k}{x.s ? <em>{x.s}</em> : null}</span>
                <i className="v-hbar"><b style={{ width: `${x[key]}%` }} /></i>
                <strong>{x[key].toFixed(1)}%</strong>
              </div>
            ))}</div>
          </div>
        ))}
      </div>
      <Key k="고른 이유">규칙과 분류기는 결과는 늘 같지만 절반 가까이 틀렸고, HyperCLOVA X는 81.3%를 맞히면서 반복 일치도 97.5%였습니다.</Key>
    </V>
  );
};
export const AICheck = () => {
  const t = AI2.test;
  return (
    <V id="v-ai-check">
      <Head eye="AI 적용 검증" title="정답지와 봉인 서류로 시험해 실제보다 가볍게 판정한 사람이 0명임을 확인했습니다." sub="교수 자문 라벨링 지침으로 정답지 60명을 만들고 내용을 보지 않고 봉인한 서류로 1번 더 시험했습니다." />
      <div className="v-aic v-gap">
        <div className="v-card v-in">
          <div className="v-tt">
            <span className="h" /><span className="h">시험 서류 15장 40명</span><span className="h">봉인 평가 서류 11장 24명</span>
            {t.rows.map((r, i) => [
              <b key={r.k} className={i === 3 ? 'on' : ''}>{r.k}</b>,
              <span key={r.k + 'a'} className={i === 3 ? 'on' : ''}>{r.a}</span>,
              <span key={r.k + 'b'} className={i === 3 ? 'on' : ''}>{r.b}</span>,
            ])}
          </div>
        </div>
        <div className="v-stack">
          {t.more.filter((x) => x.k !== '지침 적용 일치도').map((x) => (
            <div key={x.k} className="v-card v-in v-mini"><span>{x.k}</span><b>{x.v}</b>{x.s ? <em>{x.s}</em> : null}</div>
          ))}
        </div>
      </div>
    </V>
  );
};

// ───── Deliver ─────
export const EvalPlan = () => (
  <V id="v-eval-plan">
    <Head eye="Deliver 사용성 평가 계획" title="처음 보는 사람이 혼자서 핵심 과제 4개를 끝낼 수 있는지 봤습니다." sub="진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다. 한 과제가 4분을 넘기면 시간 초과로 기록합니다." />
    <div className="v-row4 v-gap">
      {[['서류 확인', 'AI가 읽은 서류를 원문과 비교해 등급 확정', '등급 확정 뒤 명부에서 대상자 찾기'], ['차량 배정', '부족한 마을 확인과 승용차 1대 추가 효과 확인', '훈련 발령 뒤 차량별 배정 찾기'], ['현장 보고', '도우미 휴대폰으로 배정 수락', '탑승 또는 이송 보고 1회 이상'], ['소방 인계', '기한 안에 못 옮긴 분의 인계 문서 열기', '인수 기관과 대상자 칸 찾기']].map(([k, v, ok], i) => (
        <div key={k} className="v-card v-in"><p className="v-lab">과제 {i + 1}</p><b className="v-k">{k}</b><p className="v-v">{v}</p><div className="v-ok"><span>성공 기준</span>{ok}</div></div>
      ))}
    </div>
    <div className="v-card v-wide v-in"><b className="v-k sm">만족도 설문</b><p className="v-v">과제를 마친 뒤 유용성과 이해 쉬움과 현장 적용 가능성과 신뢰와 재사용 의향을 5점 척도 10문항으로 묻습니다. 이름과 연락처는 받지 않습니다.</p></div>
  </V>
);
const SCORES = [['업무에 쓸모 있음', 4.6], ['이동 불가 인원과 부족 차량 파악', 4.2], ['다음에 누를 곳 찾기', 3.6], ['글과 용어 이해', 4.6], ['현장 업무 순서와 맞음', 4.2], ['휴대폰 화면이 간단함', 4.4], ['AI 결과를 원문과 대조', 4.8], ['인원 수와 배정을 판단 자료로 씀', 4.6], ['다시 쓰고 싶음', 4.6], ['동료에게 소개할 생각', 4.6]];
export const EvalResult = () => (
  <V id="v-eval-result">
    <Head eye="Deliver 수행과 결과" title="5명 모두 과제 4개를 끝까지 마쳤고, 만족도는 5점 중 4.4점이었습니다." sub="한림대학교 교수와 동해시 공무원이 참여했고, 시간 안에 못 끝낸 과제는 없었습니다." />
    <div className="v-evr v-gap">
      <div className="v-card blue v-in v-kpis">
        <div><span>참여 인원</span><b data-n="5" data-u="명">5명</b></div>
        <div><span>과제 성공률</span><b data-n="100" data-u="%">100%</b></div>
        <div><span>만족도</span><b data-n="4.4" data-u="점">4.4점</b></div>
      </div>
      <div className="v-card v-in">
        <p className="v-lab">문항별 만족도(5점 척도, 응답 5명 평균)</p>
        <div className="v-hbars">{SCORES.map(([k, v]) => <div key={k} className={v === 4.8 ? 'hi' : v === 3.6 ? 'lo' : ''}><span>{k}</span><i className="v-hbar"><b style={{ width: `${(v / 5) * 100}%` }} /></i><em>{v.toFixed(1)}</em></div>)}</div>
      </div>
    </div>
  </V>
);
export const EvalAnalysis = () => (
  <V id="v-eval-analysis">
    <Head eye="Deliver 결과 분석" title="AI 결과를 원문과 맞춰 보는 화면을 가장 믿었고, 처음 보는 화면의 다음 단추는 찾기 어려워했습니다." sub="가장 높은 문항과 가장 낮은 문항을 보고 다음 행동을 정했습니다." />
    <div className="v-row2 v-gap">
      <div className="v-card blue v-in v-ana"><p className="v-lab">가장 높음</p><b className="v-big" data-n="4.8" data-u="점">4.8점</b><b className="v-k sm">AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다</b><p className="v-v">AI가 초안을 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조를 믿었습니다.</p></div>
      <div className="v-card v-in v-ana"><p className="v-lab">가장 낮음</p><b className="v-big" data-n="3.6" data-u="점">3.6점</b><b className="v-k sm">처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다</b><p className="v-v">점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.</p></div>
    </div>
  </V>
);

// 실제 담당자와 전문가의 직접 사용
export const UsedBy = () => (
  <V id="v-used-by">
    <Head eye="Deliver 직접 사용과 반영" title="실제 담당자와 전문가가 공개 화면을 직접 써 보고 고칠 곳을 짚었습니다." sub="누가 무엇을 써 봤는지와 그 뒤에 바꾼 화면입니다." />
    <div className="v-ub v-gap v-in">
      <p className="v-lab">사용한 사람</p><p className="v-lab">써 본 화면</p><p className="v-lab">바꾼 것</p>
      {USED_BY.rows.map((r) => [
        <b key={r.who} className="v-ub-who">{r.who}</b>,
        <span key={r.who + 'u'} className="v-ub-used">{r.used}</span>,
        <b key={r.who + 'c'} className="v-ub-c">{r.c}</b>,
      ])}
    </div>
  </V>
);
// 휴대폰에서 직접 해 보며 줄인 숫자
export const Redesign = () => (
  <V id="v-redesign">
    <Head eye="Deliver 평가 뒤 수정" title="같은 일을 휴대폰에서 직접 해 보며 글자와 누르는 횟수를 줄였습니다." sub={REDESIGN.study} />
    <div className="v-grid3 v-gap">
      {REDESIGN.rows.map((r) => (
        <div key={r.k} className="v-card v-in v-rd"><b className="v-k sm">{r.k}</b><p className="v-rd-a"><span>이전</span>{r.a}</p><p className="v-rd-b"><span>이후</span>{r.b}</p></div>
      ))}
    </div>
  </V>
);

// ───── 시연 ─────
export const Demo = () => (
  <V id="v-demo">
    <Head eye="시연" title="부족분 계산부터 소방 인계까지 실제 화면으로 시연합니다." sub="평가에서 쓴 흐름 그대로 담당자 웹과 도우미 휴대폰을 엽니다." />
    <div className="v-split v-gap">
      <a className="v-card v-shotbig v-play v-in" href={LINKS.video} target="_blank" rel="noreferrer"><img src="/v3/scr-07.webp" alt="발령 운영 화면" /><span>시연 영상 재생</span></a>
      <div className="v-stack">
        <a className="v-card v-link v-in" href={LINKS.service} target="_blank" rel="noreferrer"><p className="v-lab">담당자 웹</p><b className="v-k">현황판부터 소방 인계까지 14개 화면</b></a>
        <a className="v-card v-link v-in" href={LINKS.mobile} target="_blank" rel="noreferrer"><p className="v-lab">도우미 휴대폰</p><b className="v-k">참여 동의부터 인계 보고까지</b></a>
        <div className="v-card v-in"><p className="v-lab">시연 순서</p><p className="v-v">정상 흐름: 부족분 계산과 서류 읽기, 발령과 배정, 도우미 수락</p><p className="v-v">어긋난 경우: 도우미 불가와 연결 끊김, 소방 인계</p></div>
      </div>
    </div>
  </V>
);

// ───── Lessons Learned ─────
export const Lessons = () => (
  <V id="v-lessons">
    <Head eye="Lessons Learned 발견점" title="현장 기록과 같은 사람과의 반복 확인이 문제와 화면을 바꿨습니다." sub="과정에서 얻은 발견점 4가지입니다." />
    <div className="v-row4 v-gap">
      {[['말보다 기록 먼저', '“구조를 만들어 놨다”는 답변과 옥계 산불 당시 기록이 달랐습니다. 그 차이에서 진짜 문제를 찾았습니다.'], ['부족보다 약속 설계', '사람과 차는 이미 정해져 있었습니다. 실제로 올지 확인하는 약속 4가지가 서비스의 뼈대가 됐습니다.'], ['AI 판단 근거 공개', '원문 대조 문항이 4.8점으로 가장 높았습니다. 근거 문구를 보여 줄 때 담당자가 결과를 믿고 씁니다.'], ['같은 사람과 다시 확인', '고친 화면을 같은 개발자와 교수와 담당자에게 다시 보였습니다. 발령 저장과 AI 정보 창이 이렇게 완성됐습니다.']].map(([k, v], i) => (
        <div key={k} className="v-card v-in"><p className="v-lab">{nn(i)}</p><b className="v-k">{k}</b><p className="v-v">{v}</p></div>
      ))}
    </div>
  </V>
);
export const Award = () => (
  <V id="v-award">
    <div className="v-award">
      <div className="v-in">
        <p className="v-eye">Award</p>
        <h2 className="v-title">서비스 개발 부문 특별상</h2>
        <p className="v-award-s">한국클라우드컴퓨팅연구조합 이사장상</p>
        <dl className="v-award-dl"><dt>대회</dt><dd>2026 AI 디지털 기반 사회문제 해결 챌린지</dd><dt>시상</dt><dd>민관협력 위기대응 프로젝트 성과공유회</dd></dl>
      </div>
      <div className="v-award-ph">
        <img className="v-in" src="/v3/award/award-give.jpg" alt="시상 장면" />
        <img className="v-in" src="/v3/award/award-stand.jpg" alt="수상 기념 촬영" />
        <img className="v-in" src="/v3/award/award-solo.jpg" alt="성과공유회 무대" />
      </div>
    </div>
  </V>
);
