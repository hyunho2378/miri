// 최종 발표 넘김 화면 2판. 비핸스와 플러스엑스 상세 페이지 방식:
// 상자와 칸 테두리 없이 글자 위계와 여백으로 나누고, 글은 두 축(왼쪽 가장자리, 가운데)에만 맞춘다.
// 장마다 바탕을 흰색, 검정, 파랑, 사진으로 바꿔 리듬을 만들고 실제 화면과 사진이 화면 끝까지 닿게 놓는다.
import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LINKS, PARTNERS, RESEARCH as VOICES, DELIVER as USED_BY } from './caseCopy3.js';
import { WHYS, REAL, REDESIGN, AI2 } from './caseCopy4.js';
import { Users, Car, HeartPulse, Siren, ScanText, EyeOff, ShieldCheck, Split, Sparkles, FileSearch, UserCheck } from 'lucide-react';
import './deck24.css';

gsap.registerPlugin(ScrollTrigger);
const nn = (i) => String(i + 1).padStart(2, '0');
export const TEAM23 = { no: '5', name: '오아시스', people: ['주현호', '허준희', '김서환', '김채린'] };

// 창 비율이 16:9와 달라도 꽉 채운다. 글자는 1920x1080 기준으로 줄이고 늘린다
function useFit() {
  const [f, setF] = useState({ k: 1, w: 1920, h: 1080 });
  useEffect(() => {
    const run = () => { const W = window.innerWidth; const H = window.innerHeight; const k = Math.min(W / 1920, H / 1080); setF({ k, w: W / k, h: H / k }); };
    run(); window.addEventListener('resize', run); return () => window.removeEventListener('resize', run);
  }, []);
  return f;
}
// tone: light(흰), dark(검정), blue(파랑). bg: 화면 전체 사진. foot: 아래 왼쪽 구간 표시
export function V({ id, tone = 'light', bg, foot, children }) {
  const { k, w, h } = useFit();
  return (
    <section className={`b-sec t-${tone}`} id={id}>
      {bg ? <div className="b-bg" style={{ backgroundImage: `url(${bg})` }} aria-hidden="true" /> : null}
      <div className="b-canvas" style={{ width: w, height: h, transform: `translate(-50%, -50%) scale(${k})` }}>
        {children}
        {foot ? <p className="b-foot">{foot}</p> : null}
      </div>
    </section>
  );
}
const Title = ({ children, sub, size }) => (
  <header className="b-head b-in">
    <h2 className={`b-title${size ? ` ${size}` : ''}`}>{children}</h2>
    {sub ? <p className="b-lead">{sub}</p> : null}
  </header>
);
// CaseV3의 지도와 계산 장이 쓰는 머리
export const VHead = ({ eye, title, sub }) => <Title sub={sub}>{title}</Title>;

export function useV23Motion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.b-sec').forEach((sec) => {
        const ins = sec.querySelectorAll('.b-in, .v-in');
        const bars = sec.querySelectorAll('.b-bar i');
        const words = sec.querySelectorAll('.b-ch-word');
        const nums = sec.querySelectorAll('[data-n]');
        gsap.set(ins, { autoAlpha: 0, y: 40 });
        gsap.set(bars, { scaleX: 0, transformOrigin: '0 50%' });
        gsap.set(words, { yPercent: 18, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: sec, start: 'top 55%', once: true,
          onEnter: () => {
            gsap.to(ins, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 });
            gsap.to(words, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out' });
            gsap.to(bars, { scaleX: 1, duration: 1, ease: 'power2.out', stagger: 0.06, delay: 0.3 });
            nums.forEach((el) => {
              const end = Number(el.dataset.n); const dec = (el.dataset.n.split('.')[1] || '').length; const suf = el.dataset.u || ''; const o = { v: 0 };
              gsap.to(o, { v: end, duration: 1.3, ease: 'power2.out', delay: 0.3, onUpdate: () => { el.textContent = o.v.toLocaleString('ko-KR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; } });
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
    <div className="b-cover">
      <div className="b-cover-l b-in">
        <img className="b-tile" src="/v3/tile.webp" alt="" />
        <h1>미리</h1>
        <p className="b-cover-t">걷기 어려운 주민을 옮겨 줄 사람과 차,<br />불이 나기 전에 약속해 둡니다.</p>
        <p className="b-cover-s">재난취약자를 위한 산불 사전 이송 배정 서비스</p>
        <p className="b-team"><b>Team {TEAM23.no} {TEAM23.name}</b>{TEAM23.people.join('   ')}</p>
      </div>
      <img className="b-cover-img b-in" src="/v3/mock-desk.webp" alt="미리 담당자 화면" />
    </div>
  </V>
);

// ───── 주제 소개 ─────
export const Topic = () => (
  <V id="v-overview" foot="주제 소개">
    <Title sub="평소 계산부터 소방 인계까지 담당자 컴퓨터와 도우미 휴대폰에서 이어집니다.">미리는 이송 4단계를<br />한 서비스에서 처리합니다.</Title>
    <div className="b-strip">
      {[
        ['/v3/scr-02.webp', '평소 계산', '명부와 차량으로 마을별 부족분을 계산합니다.'],
        ['/v3/scr-07.webp', '훈련 발령', '확산 조건을 고르면 추천 배정이 나갑니다.'],
        ['/v3/phone-assign.webp', '도우미 수락', '휴대폰으로 수락하고 10분 무응답이면 교체합니다.'],
        ['/v3/scr-08.webp', '소방 인계', '옮기지 못할 분을 급한 순서로 넘깁니다.'],
      ].map(([img, k, v], i) => (
        <figure key={k} className="b-in">
          <div className={`b-strip-img${img.includes('phone') ? ' ph' : ''}`}><img src={img} alt="" /></div>
          <figcaption><em>{nn(i)}</em><b>{k}</b><span>{v}</span></figcaption>
        </figure>
      ))}
    </div>
  </V>
);
export const DD = () => (
  <V id="v-process" tone="dark" foot="Double Diamond 단계별 과업">
    <Title sub="넓게 조사하고 좁혀 정의한 뒤, 다시 넓게 발상하고 좁혀 서비스로 만들었습니다.">수업에서 배운 방법을 단계마다 적용했습니다.</Title>
    <div className="b-ddw">
      <svg className="b-dd b-in" viewBox="0 0 1600 400" aria-hidden="true">
        <path d="M2 200 L400 4 L798 200 L400 396 Z" /><path className="on" d="M802 200 L1200 4 L1598 200 L1200 396 Z" />
        {[['Discover', 210], ['Define', 590], ['Develop', 1010], ['Deliver', 1390]].map(([en, x]) => <text key={en} x={x} y="214">{en}</text>)}
      </svg>
      <div className="b-dd-tasks">
        {[
          ['발견', ['산불 기록과 위성 영상', '현장 면담과 자문 35곳', '이해관계자 지도']],
          ['정의', ['말과 행동 비교', '5 Whys', '진짜 문제, POV, HMW 3개']],
          ['전개', ['What If와 만다라트 24개', '수렴과 약속 4가지', '청사진, 공동창의, AI 검증']],
          ['전달', ['사용성 평가 과제 4개', '만족도 10문항 4.4점', '직접 사용과 화면 수정']],
        ].map(([ko, did]) => (
          <div key={ko} className="b-in"><b>{ko}</b>{did.map((d) => <span key={d}>{d}</span>)}</div>
        ))}
      </div>
    </div>
  </V>
);

// ───── 구간 표지: 사진 위 검정 ─────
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
export const Fire = () => (
  <V id="v-context" tone="photo" bg="/v3/real/nasa.webp" foot="01 Discover  산불 기록">
    <Title sub="2022. 3. 5. 강릉 옥계에서 난 불이 동해 망상동 마을까지 번졌습니다.">강릉 산불은 4시간 2분 만에<br />동해 망상동을 덮쳤습니다.</Title>
    <div className="b-scatter">
      {[['01:08', '강릉 옥계면 남양리에서 발화', 's1'], ['02:40', '망상동 만우마을에 대피 문자', 's2'], ['05:10', '망상동 마을까지 불이 덮침', 's3 on'], ['228명', '그날 대피한 주민, 요양원 2곳 포함', 's4']].map(([n, t, c]) => (
        <p key={n} className={`b-in ${c}`}><b>{n}</b><span>{t}</span></p>
      ))}
    </div>
    <p className="b-src b-in">출처: 뉴스핌(2022. 3. 5., 동해시 산림당국 발표), 연합뉴스(2022. 3. 5.). 사진: NASA 위성 영상</p>
  </V>
);
export const NowSystem = () => (
  <V id="v-situation" tone="blue" foot="01 Discover  현행 대피 체계">
    <Title sub="행정안전부는 재난취약자를 불길이 덮치기 8시간 전에 대피시키도록 했습니다.">동해시에는 제때 옮길 수 있는지 계산하는 단계가 없습니다.</Title>
    <div className="b-cols3 b-push">
      {[['있음', '재난문자', '대피 명령은 휴대폰으로 바로 전해지지만 문자를 받아도 혼자 못 걷는 주민은 움직이지 못합니다.'], ['있음', '1대1 대피 도우미', '거동불편자마다 통반장이나 자율방재단원을 지정하고 결과는 서류에 기록합니다.'], ['없음', '이송 계산', '당일 차량과 도우미로 기한 안에 옮길 수 있는지 계산하는 단계가 없습니다.']].map(([l, k, v], i) => (
        <div key={k} className={`b-in${i === 2 ? ' b-strong' : ' b-soft'}`}><em>{l}</em><b>{k}</b><p>{v}</p></div>
      ))}
    </div>
    <p className="b-src b-in">출처: 행정안전부, 초고속 산불 대비 주민대피 체계 개선방안(2025. 4. 16.)</p>
  </V>
);
export const Research = () => (
  <V id="v-research" foot="01 Discover  사용자 조사">
    <div className="b-split r">
      <div className="b-split-t">
        <Title sub="2026. 10. 26. 망상동 행정복지센터와 동해시노인종합복지관을 찾아갔습니다.">동해 재난 담당과 돌봄 현장, 소방과 전문가에게 직접 물었습니다.</Title>
        <dl className="b-dl">
          {[
            ['현장 면담', '망상동 배종수 주무관과 복지관 주간보호센터 사회복지사', '연락이 끊기면 다음 방도가 없다는 말과 와상 환자 좌석 조건'],
            ['서면 답변', '동해시청 안전과', '대피 계획 수립 주기와 1대1 지정 운영 방식'],
            ['소방관 인터뷰', '경기 파주소방서 현직 소방관', '인계 목록에 들어갈 기준 시각과 위치 항목'],
            ['교수 자문', '한림대학교 사회복지학부, 간호대학, 데이터사이언스학부', '몸 상태 판정 기준과 AI 판독 검증 방법'],
            ['서면 회신', '공공기관과 8개 대학, 현장 기관', '회신 51건을 계산 조건과 화면에 반영'],
          ].map(([k, who, got]) => [<dt key={k} className="b-in">{k}</dt>, <dd key={k + 'd'} className="b-in"><b>{who}</b><span>{got}</span></dd>])}
        </dl>
      </div>
      <div className="b-grid4 b-in">
        {[['/v3/photo-welfare.webp', '동해시노인종합복지관, 10. 26.'], ['/v3/photo-mangsang.webp', '망상동 행정복지센터, 10. 26.'], ['/v3/photo-yoo.webp', '유재용 교수 면담, 10. 22.'], ['/v3/photo-bang.webp', '방기석 교수 멘토링, 10. 21.']].map(([src, cap]) => (
          <figure key={src}><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
    </div>
  </V>
);
export const Voices = () => (
  <V id="v-voices" tone="dark" foot="01 Discover  현장 면담">
    <div className="b-quotes">
      {[
        ['만약에 연락이 안되면 더 이상 할 방도가 없죠', '망상동 행정복지센터 배종수 주무관', 'l'],
        ['누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.', '동해시노인종합복지관 주간보호센터 사회복지사', 'r'],
        ['체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.', '망상동 행정복지센터 배종수 주무관', 'l'],
      ].map(([q, w, side], i) => (
        <blockquote key={q} className={`b-in ${side}${i === 0 ? ' on' : ''}`}><p>“{q}”</p><cite>{w}, 2026. 10. 26.</cite></blockquote>
      ))}
    </div>
  </V>
);
export const Partners = () => {
  const g = PARTNERS.groups;
  const total = g.reduce((n, x) => n + x.items.length, 0);
  return (
    <V id="v-partners" foot="01 Discover  자문과 검토">
      <div className="b-two">
        <Title sub="서면 자문과 면담, 전화, 공개 화면 직접 사용으로 받은 의견을 계산 규칙과 화면에 옮겼습니다.">
          <span className="b-num" data-n={total} data-u="곳">{total}곳</span><br />공공기관과 대학, 민간과 시민사회가 의견을 보냈습니다.
        </Title>
        <div className="b-names b-in">
          {g.map((grp) => (
            <div key={grp.id} className={`b-names-g g-${grp.id}`}>
              <p className="b-lab">{grp.name} {grp.items.length}</p>
              <ul>{grp.items.map((it) => <li key={it.n} title={it.r}>{it.n}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </V>
  );
};
export const VoiceToDesign = () => (
  <V id="v-voice-design" foot="01 Discover  의견 반영">
    <Title>전문가와 기관이 짚은 문제를 계산 규칙과 화면으로 바꿨습니다.</Title>
    <div className="b-vd b-push">
      {VOICES.cards.map((c) => (
        <div key={c.who} className="b-in">
          <p className="b-vd-q">“{c.q}”</p>
          <p className="b-vd-w">{c.who}</p>
          <p className="b-vd-c">{c.c}</p>
        </div>
      ))}
    </div>
  </V>
);
export const SayDo = () => (
  <V id="v-saydo" foot="01 Discover  인사이트">
    <Title sub="담당 기관이 한 말과 실제 기록을 나란히 놓고 차이를 찾았습니다.">도와줄 사람을 지정해 두었지만 그날 움직일지는 확인하지 않았습니다.</Title>
    <div className="b-saydo b-push">
      <p className="b-lab b-in">담당 기관의 말</p><p className="b-lab b-in">실제 행동과 기록</p>
      {[
        ['“지정을 해서 그분들 대피하게끔 지금 구조를 만들어 놨어요”', '망상동 배종수 주무관', '“막 발로 뛰면서 대피 먼저 시켰으니까 주민분들도 혼란이 오고 저도 어려웠어요”', '2022년 옥계 산불 당시 상황'],
        ['“통반장, 자율방재단, 사회단체 인력과 거동불편자 1대1 매칭”', '동해시청 안전과 서면 답변', '“실제 사례는 없으나, 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨.”', '동해시청 안전과 서면 답변'],
        ['“명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까”', '망상동 배종수 주무관', '이사 간 사람이 명단에 남고 상태가 나빠진 어르신이 예전 “보행 가능”으로 남아 있습니다.', '소방관 인터뷰'],
      ].map(([a, aw, b, bw]) => [
        <div key={a} className="b-in s"><p>{a}</p><cite>{aw}</cite></div>,
        <div key={b} className="b-in d"><p>{b}</p><cite>{bw}</cite></div>,
      ])}
    </div>
  </V>
);

// ───── Define ─────
export const Whys = () => (
  <V id="v-whys" foot="02 Define  5 Whys">
    <Title sub="겉으로 보이는 문제에서 시작해 약속이 없는 구조까지 내려갔습니다.">거동이 불편한 어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <ol className="b-whys b-push">
      {WHYS.items.map((w, i) => (
        <li key={w.q} className={`b-in${i >= 3 ? ' on' : ''}`} style={{ '--d': i }}><em>Why {nn(i)}</em><b>{w.q.replace('산불 발생 당일', '그날')}</b><span>{w.a}</span></li>
      ))}
    </ol>
  </V>
);
export const Real = () => (
  <V id="v-problem" tone="blue" foot="02 Define  진짜 문제">
    <div className="b-real">
      <p className="b-in b-real-a"><em>처음 생각한 문제</em>차와 사람이 모자라서 거동이 불편한 주민을 제때 옮기지 못합니다.</p>
      <p className="b-in b-real-b"><em>현장에서 본 사실</em>도와줄 사람과 차는 이미 정해져 있었습니다.</p>
      <p className="b-in b-real-c"><em>진짜 문제</em>동 담당자는 주민을 옮겨 줄 사람과 차가 그날 올지 불이 난 뒤에야 알게 됩니다.</p>
    </div>
  </V>
);
export const Hmw = () => (
  <V id="v-hmw" tone="dark" foot="02 Define  POV와 HMW">
    <div className="b-two">
      <div className="b-pov b-in">
        <p className="b-lab">POV</p>
        <p className="b-pov-t"><b>동 재난 담당자</b>는 불이 나기 전에 도와줄 사람과 차가 그날 올 수 있는지 확인해야 합니다. 사람도 차도 미리 약속하지 않고 그날 부탁해 봐야 알기 때문입니다.</p>
      </div>
      <ol className="b-hmw">
        {REAL.hmw.map((h, i) => <li key={h} className="b-in"><em>HMW {nn(i)}</em>{h}</li>)}
      </ol>
    </div>
  </V>
);

// ───── Develop ─────
export const Method = () => (
  <V id="v-method" foot="03 Develop  기법과 통합 과정">
    <Title sub="발산과 수렴을 거쳐 사람과 기관이 평소에 맺는 약속으로 묶었습니다.">HMW를 펼치고 기준으로 고른 뒤 현장과 여러 번 맞춰 봤습니다.</Title>
    <ol className="b-steps b-push">
      {[['HMW', '질문 3개에서 출발'], ['What If', '산불 당일 장면 8개 가정'], ['만다라트', 'HMW마다 8칸, 아이디어 24개'], ['수렴', '바람직성과 실현 가능성, 지속 가능성'], ['통합', '평소에 맺는 약속 4가지'], ['청사진', '단계별 앞무대와 뒷무대'], ['공동창의', '같은 사람에게 다시 확인']].map(([k, v], i) => (
        <li key={k} className={`b-in${i === 4 ? ' on' : ''}`} style={{ '--i': i }}><em>{nn(i)}</em><b>{k}</b><span>{v}</span></li>
      ))}
    </ol>
  </V>
);
export const Manda = () => (
  <V id="v-mandala" foot="03 Develop  발산: 만다라트">
    <Title>HMW마다 8칸씩 기능 아이디어를 채웠습니다.</Title>
    <div className="b-manda b-push">
      {[
        ['못 옮길 사람 수 미리 알기', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과 비교', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
        ['안 오면 다음 사람 바로 찾기', ['수락과 불가 응답', '10분 무응답 교체', '교체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
        ['사람과 기관의 사전 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
      ].map(([c, cells], i) => {
        const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
        return (
          <div key={c} className="b-in"><p className="b-lab">HMW {nn(i)}</p><div className="b-manda-g">{g.map((t, j) => <span key={t} className={j === 4 ? 'c' : ''}>{t}</span>)}</div></div>
        );
      })}
    </div>
  </V>
);
export const Converge = () => (
  <V id="v-converge" foot="03 Develop  수렴">
    <div className="b-two">
      <Title sub="바람직성과 실현 가능성, 지속 가능성 3가지 기준으로 걸렀습니다.">기준에 맞지 않는 아이디어는 다른 방법으로 바꿨습니다.</Title>
      <ul className="b-conv">
        {[
          ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례로 보기 어렵다는 안내를 받았습니다.', '본인 동의서로 정보를 받습니다.'],
          ['요청해야 오는 택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 그날 요청해야 오는 차라 올지 알 수 없습니다.', '미확정 차량으로 따로 셉니다.'],
          ['개인 차량 등록', '실현 가능성', '멘토링에서 계산에서 빼기로 정했습니다.', '협약 승용차로 계산합니다.'],
          ['AI가 배정까지 결정', '바람직성', '배정은 담당자가 원문과 맞춰 보고 확정해야 합니다.', 'AI는 서류 읽기, 배정은 규칙이 맡습니다.'],
        ].map(([idea, c, why, to]) => (
          <li key={idea} className="b-in"><p className="b-conv-i"><s>{idea}</s><em>{c}</em></p><p className="b-conv-w">{why}</p><b>{to}</b></li>
        ))}
      </ul>
    </div>
  </V>
);
export const Promise4 = () => (
  <V id="v-promise" tone="blue" foot="03 Develop  통합: 약속 4가지">
    <Title sub="이해관계자 지도에서 찾은 끊긴 연결 3곳이 약속의 출발점입니다.">끊긴 연결마다 평소 약속을 만들어 두고, 그래도 남는 분은 소방에 미리 넘깁니다.</Title>
    <div className="b-cols4 b-push">
      {[
        ['도우미', '서류에 지정된 도우미가 그날 올 수 있는지 불이 난 뒤에야 확인됩니다.', '도우미 동의와 그날 수락'],
        ['차량', '택시와 버스는 재난 때 교통 부서가 그때 요청해 몇 대가 올지 알 수 없습니다.', '택시 운송조합 승용차 협약'],
        ['몸 상태', '요양보호사와 생활지원사가 아는 변화가 명부까지 닿지 않습니다.', '돌봄 인력 현장 소식과 동 담당 승인'],
        ['소방', '그래도 옮기지 못할 분은 발령 뒤에야 소방에 알려집니다.', '불이 닿기 전 위치와 함께 소방 인계'],
      ].map(([k, v, p], i) => {
        const I = [Users, Car, HeartPulse, Siren][i];
        return <div key={k} className="b-in"><span className="b-ic"><I size={44} strokeWidth={1.6} /></span><em>{nn(i)} {k}</em><b>{p}</b><p>{v}</p></div>;
      })}
    </div>
  </V>
);
export const Blueprint = () => {
  const stages = ['평시 명부 확인', '부족분 계산', '발령', '배정', '이송', '재배정', '소방 인계'];
  const rows = [
    ['고객 행동', ['돌봄 인력이 몸 상태 변화를 알림', '주민 접점 없음', '재난문자를 받고 대기', '도우미가 문자 링크로 수락', '탑승해 대피소로 이동', '늦으면 다른 차를 기다림', '못 옮긴 분은 소방 구조 대기']],
    ['앞무대', ['명부와 서류 읽기, 현장 소식', '부족분 계산과 현황판', '마을별 발령 기한', '배정 알림과 배정 검토', '도우미 단계 버튼과 진행 현황', '실패 건 위로 올림과 교체 후보', '소방 인계 목록과 이송 기록'], [1, 1, 0, 0, 1, 0, 1]],
    ['뒷무대', ['AI 판독 초안과 개인정보 가림', '차량과 정원으로 규칙 계산', '마을별 도달 시각 계산', '추천 배정과 서명 링크 발급', '도착 지연 경고와 보고 저장', '10분 무응답 도우미 제외', '종료 집계와 링크 거부']],
    ['지원 프로세스', ['CLOVA OCR과 HyperCLOVA X', '대피시설과 길찾기 경로', '산불위험예보와 기상특보', '협약 차량과 도우미 명단', '대피소 운영 기관', '추가 차량 요청 경로', '소방 구급 자료 3종']],
  ];
  return (
    <V id="v-blueprint" foot="03 Develop  서비스 청사진 To-Be">
      <Title sub="파랑 글씨는 미리가 새로 앞무대로 올린 정보입니다.">미리는 계산과 약속, 인계를 불이 나기 전으로 옮깁니다.</Title>
      <div className="b-bp b-push b-in">
        <span />{stages.map((st, i) => <p key={st} className="b-bp-st"><em>{nn(i)}</em>{st}</p>)}
        {rows.map(([k, cells, up], r) => [
          <p key={k} className={`b-bp-k r${r}`}>{k}</p>,
          ...cells.map((c, j) => <p key={k + j} className={`b-bp-c r${r}${up?.[j] ? ' up' : ''}`}>{c}</p>),
          r === 1 ? <p key="vis" className="b-bp-vis"><span>가시선</span></p> : null,
        ])}
      </div>
    </V>
  );
};
export const Different = () => (
  <V id="v-different" tone="dark" foot="03 Develop  기존 방식과 다른 점">
    <Title sub="불이 난 뒤에 하던 확인을 평소로 옮긴 점이 미리의 새로운 관점입니다.">이송 계산과 도우미, 차량, 몸 상태, 소방 인계가 모두 불이 나기 전의 일이 됐습니다.</Title>
    <div className="b-cmp b-push">
      <span /><p className="b-lab b-in">기존 방식</p><p className="b-lab b-in">미리</p>
      {[['이송 계산', '1대1 지정만 있고 부족 인원은 모름', '평소에 마을별 부족분을 계산'], ['도우미', '불이 난 뒤 전화로 확인', '평소 동의와 그날 수락, 10분 무응답 교체'], ['차량', '재난 때 교통 부서가 그때 요청', '택시 운송조합과 승용차 사전 협약'], ['몸 상태', '명부까지 닿는 길이 없음', '돌봄 인력 현장 소식과 AI 서류 판독'], ['소방', '발령 뒤에 못 옮긴 사람을 파악', '불이 닿기 전에 위치와 함께 인계']].map(([k, a, b]) => [
        <b key={k} className="b-in">{k}</b>, <span key={k + 'a'} className="b-in a">{a}</span>, <span key={k + 'b'} className="b-in m">{b}</span>,
      ])}
    </div>
  </V>
);
export const CoCreate = () => (
  <V id="v-cocreate" foot="03 Develop  공동창의">
    <Title sub="한 번 듣고 끝내지 않고, 같은 사람과 첫 연락부터 다시 확인까지 여러 번 오갔습니다.">같은 담당자와 전문가에게 화면을 보이고 고친 뒤 다시 확인받았습니다.</Title>
    <div className="b-cols3 b-push b-co">
      {[
        ['한림대학교 응급의학', '유재용 교수', [['10. 20.', 'AI 판독 결과를 어디까지 믿어야 하는지 메일로 여쭘'], ['10. 22.', '상황판과 서류 읽기를 직접 써 보고 정답지와 반복 시험을 조언'], ['반영', '판정 기준표 6차원과 5회 반복 판독, AI 정보 창'], ['다시 확인', '고친 화면으로 본선 사용성 평가에 참여']]],
        ['SafetyNevi', '이상혁 개발자', [['10. 20.', '위치가 모호한 재난문자를 위험구역으로 바꾸는 방법을 여쭘'], ['10. 21. 오전', '도우미 화면과 발령 운영을 써 보고 6가지 지적'], ['반영', '발령 상태 서버 저장과 서명 링크, 소방 지원 요청'], ['10. 21. 오후', '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”']]],
        ['망상동 행정복지센터', '배종수 주무관', [['10. 26.', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”'], ['직접 사용', '계산과 발령 화면을 보며 발령 판단 순서를 설명'], ['반영', '무응답 때 고르는 다음 행동과 10분 무응답 교체'], ['다시 확인', '고친 화면으로 본선 사용성 평가 과제 4개 완료']]],
      ].map(([org, who, steps]) => (
        <div key={who} className="b-in"><p className="b-co-org">{org}</p><b className="b-co-who">{who}</b>
          <ol>{steps.map(([d, t], i) => <li key={d + t} className={i === 3 ? 'on' : ''}><em>{d}</em><span>{t}</span></li>)}</ol>
        </div>
      ))}
    </div>
  </V>
);

// ───── AI 적용 ─────
export const AIWhy = () => (
  <V id="v-ai-why" foot="03 Develop  AI 적용: 왜 AI인가">
    <div className="b-split">
      <div className="b-split-t">
        <Title sub="부족분 계산은 명부의 이송 등급에서 시작합니다. 그 등급을 최신으로 유지하는 일을 AI가 맡습니다.">AI가 빠지면 명부는 1년에 한 번만 고쳐지고, 계산은 낡은 명부 위에서 돌아갑니다.</Title>
        <div className="b-roles">
          {[['AI', '서류 읽기와 등급 초안', '서식이 제각각인 서류와 음성 소식을 사람이 매번 옮겨 적기엔 반복이 너무 많습니다.'], ['규칙', '부족분 계산과 배정', '같은 입력에 같은 결과가 나와야 하므로 AI에 맡기지 않습니다.'], ['사람', '등급 확정과 발령', '책임을 지고 결정하는 일은 담당자가 합니다.']].map(([t, k, v], i) => (
            <div key={t} className={`b-in${i === 0 ? ' on' : ''}`}><em>{t}</em><b>{k}</b><p>{v}</p></div>
          ))}
        </div>
      </div>
      <figure className="b-bleed b-in contain"><img src="/v3/doc-card.webp" alt="AI가 읽는 대피 지원 카드" /><figcaption>동마다 서식이 다른 대피 지원 카드</figcaption></figure>
    </div>
  </V>
);
export const AI = () => {
  const zone = { img: '서류 이미지', srv: '서버 규칙', llm: '언어 모델', hum: '담당자' };
  return (
    <V id="v-ai" tone="dark" foot="03 Develop  AI 적용: 처리 순서">
      <Title sub="AI 단계 사이마다 서버 규칙이 끼어 개인정보와 지어낸 문구를 걸러 냅니다.">서류 사진은 글자 인식에만 보내고, 언어 모델에는 이름과 주소를 지운 글만 보냅니다.</Title>
      <ol className="b-pipe b-push">
        {AI2.steps.map((st, i) => {
          const I = [ScanText, EyeOff, ShieldCheck, Split, Sparkles, FileSearch, UserCheck][i];
          return (
          <li key={st.t} className={`b-in z-${st.zone}`}>
            <span className="b-ic"><I size={36} strokeWidth={1.7} /></span>
            <em>{nn(i)}  {zone[st.zone]}</em>
            <b>{st.t}</b>
            <span>{st.v}</span>
            {st.f ? <small>{st.f}</small> : null}
          </li>
          );
        })}
      </ol>
      <div className="b-ai-facts">
        <p className="b-in"><b data-n="0" data-u="건">0건</b>판독한 서류 26장에서 언어 모델로 넘어간 개인정보 문자열</p>
        <p className="b-in"><b>원문 대조</b>AI가 낸 근거 문구가 원문에 그대로 없으면 등급을 비우고 담당자 확인으로 넘깁니다.</p>
      </div>
    </V>
  );
};
export const AIRule = () => (
  <V id="v-ai-rule" foot="03 Develop  AI 적용: 판정 기준과 안전 규칙">
    <Title sub="가벼운 등급으로 잘못 읽으면 차가 모자라도 모릅니다. 그래서 틀리더라도 무거운 쪽으로 틀리게 만들었습니다.">AI는 6가지 기준의 점수와 근거만 내고, 애매하면 무거운 등급으로 계산합니다.</Title>
    <div className="b-two b-push">
      <div className="b-in">
        <p className="b-lab">판정 기준표 6차원</p>
        <ol className="b-rub">{AI2.rubric.map((r) => <li key={r.k}><em>{r.k}</em><b>{r.t}</b><span>{r.s}</span></li>)}</ol>
      </div>
      <div className="b-in">
        <p className="b-lab">확인 필요 규칙</p>
        <ul className="b-rules">
          {AI2.rules.map((r) => <li key={r.k}><span>{r.k}</span><b>{r.g}</b><small>{r.s}</small></li>)}
        </ul>
      </div>
    </div>
  </V>
);
export const AIModel = () => (
  <V id="v-ai-model" tone="blue" foot="03 Develop  AI 적용: 모델 비교">
    <Title sub="정답 일치는 글로 등급을 정할 수 있는 32명, 반복 일치는 3번 읽은 40명 기준입니다.">같은 서류를 규칙과 작은 분류기, HyperCLOVA X로 읽혀 보고 HyperCLOVA X를 골랐습니다.</Title>
    <div className="b-models b-push">
      {AI2.models.map((x) => (
        <div key={x.k} className={`b-in${x.pick ? ' on' : ''}`}>
          <b className="b-mk">{x.k}</b>
          <p><span className="b-big" data-n={x.a.toFixed(1)} data-u="%">{x.a.toFixed(1)}%</span><small>정답 일치</small></p>
          <p><span className="b-mid">{x.b.toFixed(1)}%</span><small>3번 읽어 같은 결과</small></p>
        </div>
      ))}
    </div>
  </V>
);
export const AICheck = () => {
  const t = AI2.test;
  return (
    <V id="v-ai-check" foot="03 Develop  AI 적용: 검증">
      <div className="b-two">
        <div>
          <Title sub="교수 자문 라벨링 지침으로 정답지 60명을 만들고, 내용을 보지 않고 봉인한 서류로 한 번 더 시험했습니다.">실제보다 가볍게 판정한 사람은 두 시험 모두 0명이었습니다.</Title>
          <p className="b-hero-n b-in"><span data-n="0" data-u="명">0명</span></p>
        </div>
        <div className="b-tt b-in">
          <span /><p className="b-lab">시험 서류 40명</p><p className="b-lab">봉인 서류 24명</p>
          {t.rows.map((r, i) => [<b key={r.k} className={i === 3 ? 'on' : ''}>{r.k}</b>, <span key={r.k + 'a'} className={i === 3 ? 'on' : ''}>{r.a}</span>, <span key={r.k + 'b'} className={i === 3 ? 'on' : ''}>{r.b}</span>])}
          <b>서류 한 장 처리</b><span>평균 5.4초</span><span />
        </div>
      </div>
    </V>
  );
};

// ───── Deliver ─────
export const EvalPlan = () => (
  <V id="v-eval-plan" foot="04 Deliver  사용성 평가 계획">
    <Title sub="진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다. 한 과제가 4분을 넘기면 시간 초과로 기록합니다.">처음 보는 사람이 혼자서 핵심 과제 4개를 끝낼 수 있는지 봤습니다.</Title>
    <ol className="b-tasks b-push">
      {[['서류 확인', 'AI가 읽은 서류를 원문과 비교해 등급 확정', '확정 뒤 명부에서 대상자 찾기'], ['차량 배정', '부족한 마을 확인과 승용차 1대 추가 효과 확인', '훈련 발령 뒤 차량별 배정 찾기'], ['현장 보고', '도우미 휴대폰으로 배정 수락', '탑승 또는 이송 보고 1회 이상'], ['소방 인계', '기한 안에 못 옮긴 분의 인계 문서 열기', '인수 기관과 대상자 칸 찾기']].map(([k, v, ok], i) => (
        <li key={k} className="b-in"><em>{i + 1}</em><b>{k}</b><span>{v}</span><small>성공 기준: {ok}</small></li>
      ))}
    </ol>
    <p className="b-note b-in">과제를 마친 뒤 유용성과 이해 쉬움, 현장 적용 가능성, 신뢰와 재사용 의향을 5점 척도 10문항으로 물었습니다.</p>
  </V>
);
const SCORES = [['업무에 쓸모 있음', 4.6], ['이동 불가 인원과 부족 차량 파악', 4.2], ['다음에 누를 곳 찾기', 3.6], ['글과 용어 이해', 4.6], ['현장 업무 순서와 맞음', 4.2], ['휴대폰 화면이 간단함', 4.4], ['AI 결과를 원문과 대조', 4.8], ['인원 수와 배정을 판단 자료로 씀', 4.6], ['다시 쓰고 싶음', 4.6], ['동료에게 소개할 생각', 4.6]];
export const EvalResult = () => (
  <V id="v-eval-result" foot="04 Deliver  수행과 결과">
    <div className="b-evr">
      <div className="b-evr-l">
        <Title sub="한림대학교 교수와 동해시 공무원 5명이 참여했고, 시간 안에 못 끝낸 과제는 없었습니다.">5명 모두 과제 4개를 끝까지 마쳤습니다.</Title>
        <div className="b-kpi">
          <p className="b-in"><b data-n="100" data-u="%">100%</b><span>과제 성공률</span></p>
          <p className="b-in"><b data-n="4.4" data-u="점">4.4점</b><span>만족도, 5점 만점</span></p>
        </div>
      </div>
      <div className="b-bars b-in">
        {SCORES.map(([k, v]) => <div key={k} className={v === 4.8 ? 'hi' : v === 3.6 ? 'lo' : ''}><span>{k}</span><i className="b-bar"><i style={{ width: `${(v / 5) * 100}%` }} /></i><em>{v.toFixed(1)}</em></div>)}
      </div>
    </div>
  </V>
);
export const EvalAnalysis = () => (
  <V id="v-eval-analysis" foot="04 Deliver  결과 분석">
    <div className="b-halves">
      <div className="b-half blue b-in"><p className="b-lab">가장 높음</p><b className="b-big" data-n="4.8" data-u="점">4.8점</b><p className="b-half-k">AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다</p><p>AI가 초안을 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조를 믿었습니다.</p></div>
      <div className="b-half b-in"><p className="b-lab">가장 낮음</p><b className="b-big">3.6점</b><p className="b-half-k">처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다</p><p>점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.</p></div>
    </div>
  </V>
);
export const UsedBy = () => (
  <V id="v-used-by" tone="dark" foot="04 Deliver  직접 사용과 반영">
    <Title>실제 담당자와 전문가가 공개 화면을 직접 써 보고 고칠 곳을 짚었습니다.</Title>
    <div className="b-ub b-push">
      {USED_BY.rows.map((r) => (
        <div key={r.who} className="b-in"><b>{r.who}</b><span>{r.used}</span><strong>{r.c}</strong></div>
      ))}
    </div>
  </V>
);
export const Redesign = () => (
  <V id="v-redesign" foot="04 Deliver  평가 뒤 수정">
    <div className="b-split">
      <div className="b-split-t">
        <Title sub={REDESIGN.study}>같은 일을 휴대폰에서 직접 해 보며 글자와 누르는 횟수를 줄였습니다.</Title>
        <ul className="b-rd">
          {REDESIGN.rows.map((r) => <li key={r.k} className="b-in"><b>{r.k}</b><s>{r.a}</s><span>{r.b}</span></li>)}
        </ul>
      </div>
      <figure className="b-bleed b-in contain dark"><img src="/v3/phone-helper.webp" alt="도우미 휴대폰 화면" /></figure>
    </div>
  </V>
);

// ───── 시연 ─────
export const Demo = () => (
  <V id="v-demo" tone="photo" bg="/v3/scr-07.webp" foot="05 Demo">
    <div className="b-demo">
      <Title sub="평가에서 쓴 흐름 그대로 담당자 웹과 도우미 휴대폰을 엽니다. AI 서류 읽기부터 보여 드립니다." size="xl">부족분 계산부터 소방 인계까지 실제 화면으로 시연합니다.</Title>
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
    <Title>현장 기록과 같은 사람과의 반복 확인이 문제와 화면을 바꿨습니다.</Title>
    <ol className="b-lessons b-push">
      {[['말보다 기록 먼저', '“구조를 만들어 놨다”는 답변과 옥계 산불 당시 기록이 달랐습니다. 그 차이에서 진짜 문제를 찾았습니다.'], ['부족보다 약속 설계', '사람과 차는 이미 정해져 있었습니다. 그날 올지 확인하는 약속 4가지가 서비스의 뼈대가 됐습니다.'], ['AI 판단 근거 공개', '원문 대조 문항이 4.8점으로 가장 높았습니다. 근거 문구를 보여 줄 때 담당자가 결과를 믿고 씁니다.'], ['같은 사람과 다시 확인', '고친 화면을 같은 개발자와 교수, 담당자에게 다시 보였습니다. 발령 저장과 AI 정보 창이 이렇게 완성됐습니다.']].map(([k, v], i) => (
        <li key={k} className="b-in"><em>{nn(i)}</em><b>{k}</b><p>{v}</p></li>
      ))}
    </ol>
  </V>
);
export const Award = () => (
  <V id="v-award" tone="dark">
    <div className="b-award">
      <div className="b-in">
        <p className="b-lab">2026 AI 디지털 기반 사회문제 해결 챌린지</p>
        <h2 className="b-title xl">서비스 개발 부문 특별상</h2>
        <p className="b-award-s">한국클라우드컴퓨팅연구조합 이사장상</p>
        <p className="b-award-d">본선 발표 2026. 12. 2.<br />시상 2026. 12. 15. 민관협력 위기대응 프로젝트 성과공유회</p>
      </div>
      <div className="b-award-ph">
        <img className="b-in" src="/v3/award/award-give.jpg" alt="시상 장면" />
        <img className="b-in" src="/v3/award/award-solo.jpg" alt="성과공유회 무대" />
      </div>
    </div>
  </V>
);
