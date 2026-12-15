// 최종 발표(2026. 12. 14.)용 화살표 넘김 화면. 순서는 강의계획서 최종 발표 양식 8칸을 그대로 따른다.
// 내용 출처: 공모전/본선/서비스디자인_전달 00~15, Define과 Develop 공유회 장표, caseCopy3, caseCopy4
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './present.css';
import { buildSeed } from '../../client/src/mock/seed.js';
import { computeShortage } from '../../client/src/lib/shortageCalc.js';
import { LINKS, CONTEXT, INTERVIEW } from './caseCopy3.js';
import { FIRST, WHYS, REAL, SITUATION } from './caseCopy4.js';

const SECTIONS = ['Title', '주제 요약', 'Empathize', 'Define', 'Ideate', 'Prototype', 'Evaluate', 'Lessons Learned'];

// ───── 공통 조각 ─────
const Head = ({ title, tag }) => (
  <header className="p-head">
    {tag && <p className="p-tag">{tag}</p>}
    <h2 className="p-title">{title.map((l, i) => <span key={i}>{l}</span>)}</h2>
  </header>
);
const Items = ({ rows, cols = 2, num = false, lg = false }) => (
  <div className={`p-items${lg ? ' lg' : ''}`} style={{ '--cols': cols }}>
    {rows.map((r, i) => (
      <div className="p-item" key={i}>
        {num && <b className="p-num">{String(i + 1).padStart(2, '0')}</b>}
        <h3>{r.k}</h3>
        {r.v && <p>{r.v}</p>}
      </div>
    ))}
  </div>
);
const Src = ({ children }) => <p className="p-src">{children}</p>;

// ───── 부족분 계산: 서비스 계산 코드(computeShortage)를 그대로 부른다 ─────
let calcInput = null;
const inputOf = () => {
  if (calcInput) return calcInput;
  const s = buildSeed();
  const scenario = s.scenarios.find((x) => x.id === s.activeScenarioId) || s.scenarios[0];
  calcInput = { base: { persons: s.persons, villages: s.villages, vehicles: s.vehicles, helpers: s.helpers, settings: s.settings, scenario, t0: s.today }, names: Object.fromEntries(s.villages.map((v) => [v.code, v.label])) };
  return calcInput;
};
const runCalc = (cars) => { const { base } = inputOf(); return computeShortage({ ...base, scenario: { ...base.scenario, extraVehicles: { ...(base.scenario.extraVehicles || {}), car: cars } } }); };
function Calc() {
  const [cars, setCars] = useState(0);
  const all = useMemo(() => Array.from({ length: 31 }, (_, n) => runCalc(n)), []);
  const r = all[cars]; const { names } = inputOf();
  const villages = useMemo(() => Object.entries(all[0].byVillage).filter(([, x]) => x.total > 0).sort((a, b) => b[1].total - a[1].total).map(([code, x]) => ({ code, name: names[code] || code, start: x.total })), [all, names]);
  const vmax = Math.max(1, ...villages.map((v) => v.start));
  const say = cars === 0 ? `지금 차량만으로는 ${r.total}명을 기한 안에 옮기지 못합니다.` : r.total === 0 ? `승용차 ${cars}대를 더 약속하면 모두 옮길 수 있습니다.` : `승용차 ${cars}대를 더 약속해도 ${r.total}명이 남습니다.`;
  return (
    <div className="p-calc" onKeyDown={(e) => e.stopPropagation()}>
      <div className="p-calc-l">
        <p className="p-calc-lb">더 약속하는 승용차</p>
        <p className="p-calc-n">{cars}대</p>
        <input type="range" min="0" max="30" value={cars} onChange={(e) => setCars(Number(e.target.value))} aria-valuetext={`승용차 ${cars}대`} />
        <div className="p-calc-ticks">{[0, 5, 10, 15, 20, 25, 30].map((n) => <button key={n} type="button" className={n === cars ? 'on' : ''} onClick={() => setCars(n)}>{n}</button>)}</div>
        <p className="p-calc-say" aria-live="polite">{say}</p>
      </div>
      <div className="p-bars">
        {villages.map((v) => {
          const now = r.byVillage[v.code]?.total || 0;
          return (
            <div className="p-bar" key={v.code}>
              <span>{v.name}</span>
              <i><b style={{ width: `${(now / vmax) * 100}%` }} /></i>
              <em>{now}명</em>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ───── 이해관계자 지도: 동 재난 담당자를 가운데 두고 끊긴 연결 세 곳을 빨강으로 ─────
const MAPN = [
  { id: 'fire', n: '동해소방서', r: '산불 진행 방향을 먼저 압니다', x: 330, y: 150, l: '진행 방향을 알려 줌' },
  { id: 'safe', n: '시 안전과', r: '대피 계획을 짜고 알립니다', x: 960, y: 110, l: '계획을 매년 짜서 내려보냄' },
  { id: 'traf', n: '시 교통과', r: '택시와 버스를 부르는 곳', x: 1590, y: 150, l: '필요할 때 그때 부탁' },
  { id: 'tong', n: '통장과 반장', r: '명단을 확인하고 동의를 받습니다', x: 230, y: 470, l: '명단 확인과 동의를 맡김' },
  { id: 'taxi', n: '택시와 운송조합', r: '부탁받아야 움직입니다', x: 1690, y: 470, l: '차가 그날 올지 약속 없음', cut: true },
  { id: 'resi', n: '거동 불편 주민', r: '도와줄 사람이 정해져 있습니다', x: 330, y: 790, l: '그날 올지 확인한 적 없음', cut: true },
  { id: 'care', n: '요양보호사와 생활지원사', r: '몸 상태를 가장 먼저 압니다', x: 960, y: 830, l: '몸 상태 변화가 명단에 닿는 길 없음', cut: true },
  { id: 'welf', n: '복지관과 유케어센터', r: '혼자 사는 어르신을 찾아갑니다', x: 1590, y: 790, l: '직원으로 두고 관리' },
];
function StakeMap() {
  const cx = 960, cy = 470;
  return (
    <svg className="p-map" viewBox="0 0 1920 900" role="img" aria-label="이해관계자 지도">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1E2124" /></marker>
        <marker id="ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#D92D20" /></marker>
      </defs>
      {MAPN.map((m) => {
        const dx = m.x - cx, dy = m.y - cy, d = Math.hypot(dx, dy);
        const x1 = cx + (dx / d) * 120, y1 = cy + (dy / d) * 90, x2 = m.x - (dx / d) * 150, y2 = m.y - (dy / d) * 60;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return (
          <g key={m.id}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={m.cut ? '#D92D20' : '#1E2124'} strokeWidth={m.cut ? 4 : 2} strokeDasharray={m.cut ? '14 10' : undefined} markerEnd={`url(#${m.cut ? 'ahr' : 'ah'})`} />
            <text x={mx} y={my - 12} textAnchor="middle" className={m.cut ? 'cut' : 'lk'}>{m.l}</text>
          </g>
        );
      })}
      <text x={cx} y={cy - 8} textAnchor="middle" className="hub">동 재난</text>
      <text x={cx} y={cy + 40} textAnchor="middle" className="hub">담당자</text>
      {MAPN.map((m) => (
        <g key={m.id + 't'}>
          <text x={m.x} y={m.y} textAnchor="middle" className="nd">{m.n}</text>
          <text x={m.x} y={m.y + 36} textAnchor="middle" className="nr">{m.r}</text>
        </g>
      ))}
    </svg>
  );
}

// ───── 청사진 표: 단계 열과 4층 행, 선 3개 ─────
function BP({ stages, rows, lines }) {
  return (
    <div className="p-bp" style={{ '--n': stages.length }}>
      <div className="p-bp-row p-bp-stage"><span />{stages.map((s, i) => <b key={i}>{s}</b>)}</div>
      {rows.map((r, i) => (
        <div key={i}>
          <div className="p-bp-row"><span className="p-bp-k">{r.k}</span>{r.c.map((c, j) => <p key={j} className={r.mark?.[j] ? `mk-${r.mark[j]}` : ''}>{c}</p>)}</div>
          {lines[i] && <div className="p-bp-line"><em>{lines[i]}</em></div>}
        </div>
      ))}
    </div>
  );
}

// ───── 장 목록 ─────
const S = [];
const add = (sec, render, opt = {}) => S.push({ sec, render, ...opt });
const divider = (sec, n, ko, lead) => add(sec, () => (
  <div className="p-div">
    <p className="p-div-n">{n}</p>
    <h2 className="p-div-t">{SECTIONS[sec]}</h2>
    {ko && <p className="p-div-ko">{ko}</p>}
    {lead && <p className="p-div-lead">{lead}</p>}
  </div>
), { dark: true });

// 1 Title
add(0, () => (
  <div className="p-cover">
    <p className="p-cover-top">한림대학교 서비스 디자인 2026 최종 발표</p>
    <h1 className="p-cover-t">미리</h1>
    <p className="p-cover-s">동해시 재난취약자 사전 이송 서비스</p>
    <div className="p-cover-team">
      <b>Team 오아시스</b>
      <span>주현호</span><span>허준희</span><span>김서환</span><span>김채린</span>
    </div>
  </div>
), { dark: true, photo: '/v3/real/fire-sancheong.webp' });

// 2 주제 요약
add(1, () => (
  <>
    <Head tag="주제 요약" title={['산불이 나기 전에 혼자 피하기 어려운 이웃마다', '도와줄 사람과 차를 정해 둡니다.']} />
    <div className="p-sum">
      <Items cols={3} rows={[
        { k: '쓰는 사람', v: '시와 동 재난 담당자는 컴퓨터로, 도우미와 현장 담당자는 문자 링크로 연 휴대폰 화면으로 같은 계획을 봅니다.' },
        { k: '하는 일', v: '평소에 마을별로 기한 안에 옮기지 못할 인원을 계산하고, 불이 나면 차와 도우미를 배정해 도우미 수락을 받고, 끝내 못 옮길 분은 소방에 넘깁니다.' },
        { k: 'AI가 맡는 일', v: '서식이 제각각인 종이 서류와 돌봄 인력의 현장 소식을 읽어 이송 등급 초안을 만듭니다. 확정은 담당자가 하고 계산과 배정은 규칙이 합니다.' },
      ]} />
      <div className="p-nums">
        <div><b>848명</b><span>불이 기한 안에 닿는 동해 12개 마을의 이송 대상</span></div>
        <div><b>291명</b><span>지금 차량 39대로 기한 안에 옮기지 못하는 인원</span></div>
        <div><b>0명</b><span>승용차 20대를 평소에 협약해 두었을 때</span></div>
      </div>
    </div>
  </>
));

// 3 Empathize
divider(2, '01', '공감', '동해 산불 기록과 현장 담당자, 돌봄 현장을 직접 찾아 확인했습니다.');
add(2, () => (
  <>
    <Head tag="Empathize 배경" title={['2022년 3월 5일 새벽,', '불은 4시간 2분 만에 동해 마을에 닿았습니다.']} />
    <div className="p-two">
      <div className="p-time">
        {CONTEXT.rows.map((r) => <div key={r.time}><b>{r.time}</b><span>{r.text}</span></div>)}
        <Src>{CONTEXT.src}</Src>
      </div>
      <div className="p-facts">
        {SITUATION.facts.slice(0, 3).map((f) => <div key={f.t}><b>{f.n}<small>{f.u}</small></b><span>{f.t}</span><em>{f.s}</em></div>)}
      </div>
    </div>
  </>
));
add(2, () => (
  <>
    <Head tag="Empathize 처음 가설" title={['처음에는 차와 사람이 모자라서', '제때 옮기지 못한다고 봤습니다.']} />
    <div className="p-two">
      <div className="p-item big"><h3>{FIRST.desk.k}</h3><p className="lg">{FIRST.desk.t}</p><p>{FIRST.desk.s}</p></div>
      <div className="p-item big"><h3>{FIRST.hyp.k}</h3><p className="lg">{FIRST.hyp.t}</p><p>{FIRST.next}</p></div>
    </div>
  </>
));
add(2, () => (
  <>
    <Head tag="Empathize 사용자 조사" title={['동해 재난 담당과 돌봄 현장,', '소방과 전문가에게 직접 물었습니다.']} />
    <div className="p-two wide">
      <Items cols={3} rows={[
        { k: '현장 면담', v: '동해시 망상동 행정복지센터 재난 담당, 동해시노인종합복지관 주간보호센터 사회복지사' },
        { k: '서면 답변', v: '동해시청 안전과: 대피 계획 수립 주기와 1대1 지정 운영' },
        { k: '전화', v: '동해시 유케어센터: 혼자 사는 어르신 방문과 생활지원사 경로' },
        { k: '소방관 인터뷰', v: '경기 파주소방서 현직 소방관: 인계 목록에 필요한 기준 시각과 위치' },
        { k: '교수 자문', v: '한림대학교 사회복지학부, 간호대학, 데이터사이언스학부와 타 대학 재난, 교통, 행정 분야' },
        { k: '서면 회신', v: '공공기관과 8개 대학, 현장 기관과 시민사회의 회신 51건' },
      ]} />
      <div className="p-photos">
        <img src="/v3/photo-mangsang.webp" alt="망상동 행정복지센터 면담" />
        <img src="/v3/photo-welfare.webp" alt="노인종합복지관 면담" />
      </div>
    </div>
  </>
));
add(2, () => (
  <>
    <Head tag="Empathize 현장의 말" title={['정해 둔 사람이 오지 않는 날을', '대비한 사람은 없었습니다.']} />
    <div className="p-quotes">
      {INTERVIEW.chats.map((c) => <figure key={c.q}><blockquote>“{c.q}”</blockquote><figcaption>{c.who}</figcaption></figure>)}
    </div>
  </>
));
add(2, () => (
  <>
    <Head tag="Empathize 이해관계자 지도" title={['산불 발생 당일 확인되지 않는 연결 세 곳을 찾았습니다.']} />
    <StakeMap />
  </>
));
add(2, () => (
  <>
    <Head tag="Empathize 인사이트: 말과 행동의 차이" title={['지정은 해 두었지만', '그날 움직일지는 한 번도 확인하지 않았습니다.']} />
    <div className="p-saydo">
      <div className="p-saydo-h"><span>말</span><span>실제 행동과 기록</span></div>
      {[
        ['“지정을 해서 그분들 대피하게끔 지금 구조를 만들어 놨어요”', '망상동 재난 담당', '“막 발로 뛰면서 대피 먼저 시켰으니까 주민분들도 혼란이 오고 저도 어려웠어요”', '2022년 옥계 산불 당시 상황'],
        ['“통반장, 자율방재단, 사회단체 인력과 거동불편자 1대1 매칭”', '동해시청 안전과 서면 답변', '“실제 사례는 없으나, 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨.”', '동해시청 안전과 답변'],
        ['“명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까”', '망상동 재난 담당', '이사 간 사람 정보가 그대로 남고, 상태가 나빠졌는데 예전 “보행 가능”으로 남아 있음', '소방관 인터뷰'],
        ['“저희 대상자 아니고 저희 가족 아니에요. 그러니까 저희가 도와줄 이유는 없어요”', '복지관 사회복지사', '자기 대상자 어르신은 직원 개인 차로 직접 대피시킴', '복지관 사회복지사'],
      ].map((r, i) => (
        <div className="p-saydo-r" key={i}>
          <div><p>{r[0]}</p><em>{r[1]}</em></div>
          <div><p>{r[2]}</p><em>{r[3]}</em></div>
        </div>
      ))}
    </div>
  </>
));

// 4 Define
divider(3, '02', '정의', '5 Whys로 원인을 좁히고 처음 가설을 다시 썼습니다.');
add(3, () => (
  <>
    <Head tag="Define 5 Whys" title={['거동이 불편한 어르신이 남겨지는 원인을', '다섯 번 물어 찾았습니다.']} />
    <div className="p-whys">
      {WHYS.items.map((w, i) => <div key={i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{w.q.replace('산불 발생 당일', '그날')}</h3><p>{w.a}</p></div>)}
    </div>
  </>
));
add(3, () => (
  <>
    <Head tag="Define 진짜 문제" title={['현장을 확인하고 문제를 다시 정의했습니다.']} />
    <div className="p-real">
      <div><h3>{REAL.before.k}</h3><p>{REAL.before.t}</p></div>
      <div className="on"><h3>{REAL.after.k}</h3><p className="lg">동 담당자는 거동이 불편한 주민을 옮겨 줄 사람과 차가 그날 올지, 불이 난 뒤에야 알게 됩니다.</p><p>{REAL.after.s}</p></div>
    </div>
  </>
));
add(3, () => (
  <>
    <Head tag="Define POV와 HMW" title={['동 재난 담당자의 관점에서', '세 가지 질문을 세웠습니다.']} />
    <div className="p-two">
      <div className="p-pov">
        <h3>POV</h3>
        <dl>
          <dt>사용자</dt><dd>동 재난 담당자</dd>
          <dt>필요</dt><dd>불이 나기 전에 도와줄 사람과 차가 그날 올 수 있는지 아는 일</dd>
          <dt>이유</dt><dd>사람도 차도 미리 약속하지 않고 그날 부탁해 봐야 알기 때문</dd>
        </dl>
      </div>
      <div className="p-hmw">
        <h3>HMW</h3>
        {REAL.hmw.map((h, i) => <p key={i}><b>{String(i + 1).padStart(2, '0')}</b>{h}</p>)}
      </div>
    </div>
  </>
));
add(3, () => (
  <>
    <Head tag="Define 디자인 브리프" title={['평소 확인과 그날 배정까지를', '서비스 범위로 정했습니다.']} />
    <Items cols={3} rows={[
      { k: '배경과 팩트', v: '도와줄 사람을 미리 정함, 명단은 1년에 한 번 고침, 훈련은 공무원만, 차는 그때 가서 요청' },
      { k: '대상 이해관계자', v: '쓰는 사람은 동 재난 담당자, 함께 움직이는 사람은 통장과 반장, 요양보호사, 시 안전과와 소방' },
      { k: '진짜 문제', v: '도와줄 사람과 차가 그날 올지 불이 난 날 부탁해 봐야 앎' },
      { k: '하는 일', v: '평소 확인과 불이 난 날 배정' },
      { k: '하지 않는 일', v: '불 끄기와 대피소 운영, 강제 대피' },
      { k: '성공의 기준', v: '불이 나기 전에 못 옮길 사람 수가 보이고, 안 오는 사람이 있어도 다음 사람이 정해져 있음' },
    ]} />
  </>
));

// 5 Ideate
divider(4, '03', '발상', 'HMW마다 아이디어를 펼치고 세 가지 기준으로 모아 약속 네 가지와 청사진으로 통합했습니다.');
add(4, () => (
  <>
    <Head tag="Ideate 기법과 통합 과정" title={['질문을 펼치고 기준으로 모은 뒤', '현장과 여러 번 맞춰 봤습니다.']} />
    <div className="p-steps">
      {[
        ['HMW', '정의 단계의 질문 세 개를 출발점으로 삼았습니다.'],
        ['What If', '밤과 휴일, 무응답, 차 부족 같은 산불 당일 장면 8개를 가정했습니다.'],
        ['만다라트', 'HMW마다 8칸씩 기능 아이디어 24개를 채웠습니다.'],
        ['수렴', '바람직성과 실현 가능성, 지속 가능성으로 골랐습니다.'],
        ['통합', '사람과 기관이 평소에 맺는 약속 네 가지로 묶었습니다.'],
        ['청사진', '약속을 단계별 고객 행동과 앞무대, 뒷무대에 배치했습니다.'],
        ['공동창의', '같은 담당자와 전문가에게 화면을 보여 주고 다시 확인받았습니다.'],
      ].map((s, i) => <div key={i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
    </div>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 발산: What If" title={['산불 당일 일어날 수 있는 장면을', '여덟 가지로 가정했습니다.']} />
    <div className="p-whatif">
      {[
        ['만약 밤이나 휴일에 불이 난다면?', '시간대별 다시 계산'],
        ['만약 정해 둔 도우미가 답하지 않는다면?', '10분 무응답 교체'],
        ['만약 끝까지 차가 모자란다면?', '소방 지원 요청'],
        ['만약 타고 내리는 데 더 오래 걸린다면?', '승하차 시간 비교'],
        ['만약 휠체어에 앉은 채 타야 한다면?', '휠체어 특장차 조건'],
        ['만약 보호자가 없거나 반려동물이 있다면?', '훈련 장면 추가'],
        ['만약 몸 상태가 지난달과 달라졌다면?', '현장 소식 알림'],
        ['만약 이동 중에 의식이 흐려진다면?', '긴급 화면'],
      ].map((w, i) => <div key={i}><p>{w[0]}</p><h3>{w[1]}</h3></div>)}
    </div>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 발산: 만다라트" title={['HMW마다 여덟 칸씩 기능 아이디어를 채웠습니다.']} />
    <div className="p-manda">
      {[
        ['불이 나기 전에 못 옮길 사람 수 알기', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차 1대와 도우미 1명 효과 비교', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
        ['안 오면 다음 사람 바로 찾기', ['수락과 불가 응답', '10분 무응답 교체', '교체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착, 인계 보고']],
        ['사람과 기관이 미리 약속 맺기', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통장과 반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
      ].map(([c, cells], i) => {
        const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
        return (
          <div key={i} className="p-manda-g">
            <p className="p-manda-h">HMW {String(i + 1).padStart(2, '0')}</p>
            <div className="p-manda-grid">{g.map((t, j) => <span key={j} className={j === 4 ? 'c' : ''}>{t}</span>)}</div>
          </div>
        );
      })}
    </div>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 수렴: 선정 기준" title={['세 가지 기준으로 아이디어를 골랐습니다.']} />
    <Items cols={3} num lg rows={[
      { k: '바람직성', v: '산불 발생 당일 담당자가 믿고 쓸 수 있는지, 주민에게 해가 없는지 봤습니다.' },
      { k: '실현 가능성', v: '지금 받을 수 있는 자료와 법, 시의 실제 업무 절차로 만들 수 있는지 봤습니다.' },
      { k: '지속 가능성', v: '훈련 한 번으로 끝나지 않고 매년 명부와 약속을 고쳐 가며 쓸 수 있는지 봤습니다.' },
    ]} />
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 수렴: 바꾼 아이디어" title={['기준에 맞지 않는 아이디어는 다른 방법으로 바꿨습니다.']} />
    <table className="p-table sm">
      <colgroup><col style={{ width: '24%' }} /><col style={{ width: '14%' }} /><col style={{ width: '34%' }} /><col style={{ width: '28%' }} /></colgroup>
      <thead><tr><th>아이디어</th><th>맞지 않은 기준</th><th>이유</th><th>바꾼 방법</th></tr></thead>
      <tbody>
        {[
          ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례로 보기 어렵다는 안내를 받았습니다.', '본인 동의서로 정보를 받습니다.'],
          ['공공데이터로 취약계층 명부 받기', '실현 가능성', '명부는 공개 제공이 어렵다는 답을 받았습니다.', '시 내부 명부는 시 안에서만 계산합니다.'],
          ['요청해야 오는 택시와 버스를 확정 차량으로 계산', '바람직성', '산불 발생 당일 교통 부서가 요청해야 오는 차라 올지 알 수 없습니다.', '미확정 차량으로 따로 셉니다.'],
          ['개인 차량 등록', '실현 가능성', '멘토링에서 계산에서 빼기로 정했습니다.', '협약 승용차로 계산합니다.'],
          ['AI가 배정까지 결정', '바람직성', '배정은 담당자가 원문과 맞춰 보고 확정해야 합니다.', 'AI는 서류 읽기만 맡고 배정은 정해진 규칙으로 합니다.'],
        ].map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
      </tbody>
    </table>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 통합: 약속 네 가지" title={['남은 아이디어를 사람과 기관이', '평소에 맺는 약속 네 가지로 묶었습니다.']} />
    <div className="p-promise">
      {[
        ['Consent', '도우미 참여 동의', '도우미가 할 수 있는 도움을 직접 고르고 동의합니다. 산불 발생 당일 한 번 더 수락해야 배정이 확정됩니다.', '정해 둔 도우미가 그날 오는지 확인한 적 없음'],
        ['Contract', '승용차 사전 협약', '시 안전과와 교통과가 택시 운송조합과 평소에 협약을 맺어 산불 발생 당일 올 차를 정해 둡니다.', '차가 그날 오는지 약속 없음'],
        ['Condition', '거동 변화 보고', '요양보호사와 생활지원사가 방문 때 본 몸 상태 변화를 복지관을 거쳐 동 담당자에게 알립니다.', '몸 상태 변화가 명단에 닿는 길 없음'],
        ['Handover', '소방 사전 인계', '세 약속으로도 옮기지 못하는 분은 불이 닿기 전에 위치와 함께 소방에 넘깁니다.', '세 약속으로도 남는 사람'],
      ].map((p) => (
        <div key={p[0]}>
          <p className="p-en">{p[0]}</p>
          <h3>{p[1]}</h3>
          <p>{p[2]}</p>
          <p className="p-gap"><b>채우는 빈자리</b>{p[3]}</p>
        </div>
      ))}
    </div>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 공동창의" title={['같은 담당자와 전문가에게', '화면을 보여 주고 고친 뒤 다시 확인받았습니다.']} />
    <div className="p-co">
      {[
        { who: '한림대학교 유재용 교수', org: '응급의학과, 의료 AI', flow: [
          ['10. 20.', '메일로 AI 판독 결과를 어디까지 믿어야 하는지 물음'],
          ['10. 22.', '연구실에서 상황판과 서류 읽기 화면을 직접 써 보고 정답지와 판정 기준표, 반복 시험을 조언'],
          ['10. 22.', '판정 기준표 6차원과 5회 반복 판독, 담당자용 AI 정보 창을 만들어 다시 보냄'],
          ['11월', '고친 화면으로 본선 사용성 평가에 참여'],
        ] },
        { who: 'SafetyNevi 개발자 이상혁', org: '재난문자 지도 서비스', flow: [
          ['10. 20.', '위치가 모호한 재난문자를 위험구역으로 바꾸는 방법을 물음'],
          ['10. 21. 오전', '휴대폰과 PC에서 도우미 화면과 발령 운영을 직접 써 보고 여섯 가지를 지적'],
          ['10. 21.', '발령 상태 서버 저장, 도우미별 서명 링크, 미배정자 소방 지원 요청을 반영'],
          ['10. 21. 오후', '고친 화면을 다시 보고 “짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”'],
        ] },
        { who: '동해시 망상동 행정복지센터', org: '재난 담당', flow: [
          ['10. 26.', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”'],
          ['10월 말', '응답이 없을 때 고르는 다음 할 일과 10분 무응답 교체, 발령 판단 순서를 화면에 넣음'],
          ['11월', '고친 화면으로 본선 사용성 평가에서 과제 4개를 수행'],
        ] },
      ].map((p) => (
        <div key={p.who} className="p-co-col">
          <h3>{p.who}</h3><p className="p-co-org">{p.org}</p>
          <ol>{p.flow.map((f, i) => <li key={i}><b>{f[0]}</b><span>{f[1]}</span></li>)}</ol>
        </div>
      ))}
    </div>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 서비스 청사진 As-Is" title={['지금은 불이 난 뒤에야', '담당자가 전화로 차와 사람을 찾습니다.']} />
    <BP
      stages={['평소 명부', '화재 인지', '차량 수소문', '배정', '사후 파악']}
      lines={['상호작용선', '가시선', '내부 상호작용선']}
      rows={[
        { k: '고객 행동', c: ['명부에 이름이 오르고 바뀐 몸 상태는 그대로 남음', '재난문자를 받고 기다림', '집에서 계속 기다림', '지정된 사람이 오면 차에 탐', '오지 않으면 집에 남음'] },
        { k: '앞무대', c: ['명단 보충 공문이 1년에 한 번 내려옴', '담당자가 전화와 방송으로 알림', '담당자가 직접 뛰어다니며 대피시킴', '즉석 판단으로 사람과 차를 붙임', '못 옮긴 분을 소방이 발령 뒤에 앎'] },
        { k: '뒷무대', c: ['종이와 파일로 흩어진 명부', '화재 인지 뒤 상황 파악', '전화로 가용 차량 수소문', '지정된 사람이 오는지 그때 확인', '사후 미이송자 파악'] },
        { k: '지원 프로세스', c: ['시 안전과 대피 계획과 1대1 지정', '재난문자', '시 교통과가 택시와 버스 요청', '통장과 반장, 자율방재단', '소방 구조'] },
      ]}
    />
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 서비스 청사진 To-Be" title={['미리는 계산과 약속, 인계를', '불이 나기 전으로 옮깁니다.']} />
    <BP
      stages={['평시 명부 확인', '부족분 계산', '발령', '배정', '이송', '재배정', '소방 인계']}
      lines={['상호작용선', '가시선', '내부 상호작용선']}
      rows={[
        { k: '고객 행동', c: ['주민과 돌봄 인력이 상태 변화를 알림', '주민 접점 없음', '재난문자 받고 대기', '도우미가 문자 링크로 수락', '탑승해 대피소로', '늦으면 다른 차를 기다림', '미이송이면 소방 구조 대기'] },
        { k: '앞무대', c: ['명부와 서류 읽기, 현장 소식', '부족분 계산과 현황판', '마을별 발령 기한', '배정 알림과 배정 검토', '도우미 단계 버튼과 진행 현황', '실패 건을 위로, 교체 후보', '소방 인계 목록과 이송 기록'], mark: ['up', 'up', '', '', 'up', '', 'up'] },
        { k: '뒷무대', c: ['AI 판독 초안과 개인정보 가림, 담당자 승인', '시간대별 차량과 정원으로 규칙 계산', '확산 가정으로 마을별 도달 시각', '추천 배정과 서명 링크 발급', '도착 지연 경고와 보고 저장', '10분 무응답 도우미 제외', '종료 집계와 링크 거부'], mark: ['down', 'down', '', 'down', 'down', 'down', ''] },
        { k: '지원 프로세스', c: ['CLOVA OCR과 HyperCLOVA X, CLOVA Speech', '공공데이터 대피시설과 길찾기 경로', '산불위험예보와 기상특보', '협약 차량과 도우미 명단', '대피소 운영 기관', '추가 차량 요청 경로', '소방 구급 자료 3종'] },
      ]}
    />
    <p className="p-bp-key"><b className="up">파랑</b>뒤에서 앞무대로 올라와 보이게 된 정보 <b className="down">굵게</b>앞무대 수작업을 뒷무대 자동 처리로 옮긴 일</p>
  </>
));
add(4, () => (
  <>
    <Head tag="Ideate 가시선 다시 긋기(Repositioning)" title={['보여야 할 정보는 앞으로 꺼내고,', '손이 가던 일은 뒤로 보냈습니다.']} />
    <div className="p-two">
      <div className="p-move">
        <h3>뒷무대에서 앞무대로: 투명성</h3>
        <ul>
          <li><b>도우미 응답</b>전화로 확인하던 응답이 수락과 불가, 단계 보고로 담당자 화면에 바로 보임</li>
          <li><b>부족 인원</b>발령 뒤에야 드러나던 부족이 평소 현황판 첫 줄에 보임</li>
          <li><b>소방 목록의 신선도</b>목록 기준 시각과 명부 마지막 확인일이 숫자 옆에 붙음</li>
          <li><b>AI 판단 근거</b>근거 문구를 원문 위에 강조하고 원문에 없으면 경고</li>
        </ul>
      </div>
      <div className="p-move">
        <h3>앞무대에서 뒷무대로: 편리함</h3>
        <ul>
          <li><b>서류 옮겨 적기</b>AI가 서류를 읽어 등급 초안과 근거 문구를 만듦</li>
          <li><b>개인정보 지우기</b>AI에 보내기 전에 이름과 연락처, 주소를 자동으로 가림</li>
          <li><b>차량 수소문</b>평소 협약 차량으로 부족분과 추천 배정을 계산</li>
          <li><b>무응답 확인</b>10분 동안 답이 없는 도우미를 빼고 다음 후보에게 알림</li>
          <li><b>보고 정리</b>도우미 단계 보고를 서버에 저장하고 끊기면 다시 보냄</li>
        </ul>
      </div>
    </div>
  </>
));

// 6 Prototype
divider(5, '04', '시제품', '담당자 웹과 도우미 휴대폰을 실제로 작동하는 서비스로 만들고 AI 서류 읽기를 붙였습니다.');
add(5, () => (
  <>
    <Head tag="Prototype 시연" title={['담당자 웹과 도우미 휴대폰을', '직접 눌러 봅니다.']} />
    <div className="p-demo">
      <img src="/v3/mock-desk.webp" alt="담당자 웹 화면" />
      <div className="p-demo-r">
        <a href={LINKS.service} target="_blank" rel="noreferrer"><b>담당자 웹 열기</b><span>현황판, 부족분 계산, 명부, 서류 읽기, 발령 운영, 소방 인계</span></a>
        <a href={LINKS.mobile} target="_blank" rel="noreferrer"><b>도우미 휴대폰 열기</b><span>참여 동의, 배정 알림 수락, 출발과 도착, 인계 보고</span></a>
        <a href={LINKS.video} target="_blank" rel="noreferrer"><b>시연 영상 보기</b><span>훈련 발령부터 소방 인계까지</span></a>
      </div>
    </div>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype 핵심 시나리오" title={['훈련 발령 한 번으로', '계산부터 소방 인계까지 이어집니다.']} />
    <div className="p-steps four">
      {[
        ['평소 계산', '명부와 차량으로 마을별 부족분을 계산하고 협약할 차 대수를 정합니다.'],
        ['훈련 발령', '확산 조건을 고르고 발령하면 추천 배정이 계산되어 도우미에게 문자로 갑니다.'],
        ['도우미 수락', '도우미가 휴대폰으로 수락하고 단계마다 보고합니다. 10분 동안 답이 없으면 다른 도우미로 바뀝니다.'],
        ['소방 인계', '끝내 옮기지 못할 분의 목록을 급한 순서와 위치를 붙여 소방에 넘깁니다.'],
      ].map((s, i) => <div key={i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
    </div>
    <div className="p-shots">
      <img src="/v3/scr-01.webp" alt="현황판" /><img src="/v3/scr-07.webp" alt="발령 운영" /><img src="/v3/phone-assign.webp" alt="도우미 배정 알림" /><img src="/v3/scr-08.webp" alt="소방 인계" />
    </div>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype 부족분 계산" title={['승용차 20대를 더 약속하면', '남는 사람이 291명에서 0명이 됩니다.']} />
    <Calc />
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype 배정 규칙" title={['침상과 휠체어 대상자부터 차를 붙이고', '같은 등급이면 불이 먼저 닿는 마을부터 태웁니다.']} />
    <Items cols={3} num rows={[
      { k: '도달 시각과 발령 기한', v: '확산 가정으로 마을별 도달 시각을 계산하고 그 전에 끝낼 기한을 정합니다.' },
      { k: '기준 순서', v: '침상과 휠체어, 부축, 도보 순서로 태우고 같은 등급은 도달이 빠른 마을 먼저입니다.' },
      { k: '차량 배정', v: '그 등급을 태울 수 있는 차량 가운데 가장 빨리 비는 차량을 붙입니다.' },
      { k: '대피소 목적지', v: '정원을 넘기지 않고, 안전한 시설이 없으면 배정하지 않습니다.' },
      { k: '도우미 짝짓기', v: '활동 중이고 그 회차의 모든 등급을 도울 수 있는 도우미만 붙입니다.' },
      { k: '추천 배정', v: '마을 순서를 바꿔 보며 남는 사람을 줄여 291명을 267명으로 낮춥니다.' },
    ]} />
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype AI 적용" title={['AI가 서류를 읽어야', '명부가 해마다 최신으로 남습니다.']} />
    <div className="p-two lg">
      <div className="p-item big">
        <h3>AI가 없으면</h3>
        <p className="lg">대피계획서와 가족 편지, 생활지원사 수첩, 주간보호 인계 기록처럼 서식이 제각각인 서류를 담당자가 한 장씩 옮겨 적어야 합니다.</p>
        <p>그래서 명단은 1년에 한 번 고치고, 몸이 나빠진 어르신이 예전 “보행 가능”으로 남습니다.</p>
      </div>
      <div className="p-item big">
        <h3>AI가 맡는 일</h3>
        <p className="lg">네이버 클라우드 CLOVA OCR과 HyperCLOVA X가 서류와 현장 소식을 읽어 이송 등급 초안과 근거 문구를 만듭니다.</p>
        <p>담당자가 원문과 맞춰 보고 확정하고, 부족분과 배정은 같은 입력에 같은 결과를 내는 규칙으로 계산합니다.</p>
      </div>
    </div>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype AI 처리 순서" title={['서류 속 이름과 연락처는', '가린 뒤에 AI가 읽습니다.']} />
    <div className="p-steps seven">
      {[
        ['글자 인식', '서류 사진을 CLOVA OCR에만 보냅니다.'],
        ['개인정보 가림', '이름과 연락처, 주소와 생년월일을 가립니다.'],
        ['잔존 검사', '남은 개인정보가 있으면 AI 호출을 멈춥니다.'],
        ['대상자 나누기', '빠진 대상자는 확인 필요로 채웁니다.'],
        ['등급 초안', 'HyperCLOVA X가 등급과 근거 문구를 냅니다.'],
        ['원문 대조', '근거가 원문에 없으면 등급을 비우고 높은 등급 단서가 있으면 올립니다.'],
        ['담당자 확정', '원문과 대조한 뒤 명부에 반영합니다.'],
      ].map((s, i) => <div key={i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
    </div>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype 판정 기준표" title={['AI는 여섯 차원의 점수와 근거만 내고', '등급은 규칙이 계산합니다.']} />
    <div className="p-two">
      <table className="p-table sm">
        <thead><tr><th>차원</th><th>내용</th><th>근거 기준</th></tr></thead>
        <tbody>
          {[['D1', '걷기와 집 밖 이동', '장기요양인정조사표'], ['D2', '앉기와 자세 바꾸기', '장기요양인정조사표'], ['D3', '이동 보조기구', '미국 보건복지부 C-MIST'], ['D4', '의사소통과 지시 이해', '장기요양 인지기능, C-MIST'], ['D5', '의료기기와 건강 유지', 'C-MIST'], ['D6', '동행과 돌봄', 'C-MIST']].map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <table className="p-table sm">
        <thead><tr><th>등급</th><th>정의</th><th>필요한 자원</th></tr></thead>
        <tbody>
          {[['침상', '앉은 자세 유지가 어려워 누운 채 이송', '구급차 또는 침상 승합차'], ['휠체어', '걸을 수 없으나 앉은 자세는 유지', '리프트 차량'], ['부축', '사람이나 보조기구가 있어야 걸음', '승용차와 동행 도우미'], ['도보', '차량까지 도움 없이 걸음', '승용차']].map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
    <Src>애매하면 높은 등급으로 정하고, 판독 불가는 휠체어로 계산해 담당자 확인으로 넘깁니다.</Src>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype AI 검증" title={['같은 서류를 다섯 번씩 읽혀', '실제보다 가볍게 판정한 사람이 없음을 확인했습니다.']} />
    <div className="p-nums four">
      <div><b>60명</b><span>라벨링 지침으로 만든 정답지(시험 서류 40명, 경계 사례 20명)</span></div>
      <div><b>31/35명</b><span>시험 서류에서 찾은 사람 가운데 등급 일치</span></div>
      <div><b>18/20명</b><span>만든 직후 봉인한 평가 서류에서 찾은 사람 가운데 등급 일치</span></div>
      <div><b>0명</b><span>두 시험 모두 실제보다 가볍게 판정한 사람</span></div>
    </div>
    <Items cols={3} rows={[
      { k: '개인정보', v: '판독한 서류 26장에서 언어 모델 입력과 결과에 남은 개인정보 문자열 0건' },
      { k: '처리 시간', v: '서류당 평균 5.4초' },
      { k: '채점 모델', v: 'HCX-007이 판정 기준표로 판독 결과를 채점해 25명 중 20명이 정답과 일치' },
    ]} />
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype AI 모델 선택과 자문 반영" title={['후보 세 가지를 같은 시험대에 올려', 'HyperCLOVA X를 골랐습니다.']} />
    <div className="p-two">
      <table className="p-table sm">
        <thead><tr><th>후보</th><th>정답 일치</th><th>반복 일치</th></tr></thead>
        <tbody>
          {[['규칙 기준선(낱말 목록)', '50.0%', '100%'], ['작은 분류기(문장 400개 학습)', '59.4%', '100%'], ['HyperCLOVA X HCX-005', '81.3%', '97.5%']].map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <table className="p-table sm">
        <thead><tr><th>유재용 교수 조언</th><th>반영</th></tr></thead>
        <tbody>
          {[['정답지가 있어야 신뢰도를 말할 수 있음', '라벨링 지침과 정답지 60명'], ['차원별 1점부터 5점까지 루브릭', '판정 기준표 6차원'], ['같은 입력에 같은 결과', '같은 서류 5회 반복 판독'], ['다른 모델이 루브릭으로 평가', 'HCX-007 채점 도구'], ['대상별 모델 카드', '담당자용 AI 정보 창']].map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
    <Src>HyperCLOVA X 튜닝용 학습 데이터 1,400건(시험 서류 겹침 0건)과 학습 도구를 함께 준비했습니다.</Src>
  </>
));
add(5, () => (
  <>
    <Head tag="Prototype 개발" title={['국내 클라우드에서 돌아가는', '실제 서비스로 배포했습니다.']} />
    <div className="p-nums four">
      <div><b>372개</b><span>배포 전에 모두 통과하는 자동 시험</span></div>
      <div><b>9종</b><span>산불위험예보와 기상특보, 응급실 병상 등 공공데이터</span></div>
      <div><b>451개</b><span>10. 2.부터 11. 30.까지 저장소 커밋</span></div>
      <div><b>1,647명</b><span>같은 계산을 옮겨 본 삼척시 128개 마을 대상</span></div>
    </div>
    <Items cols={3} rows={[
      { k: '네이버 클라우드 이전', v: '2026. 11. 23. 서버와 저장소를 국내 클라우드로 옮기고 주민 정보가 밖으로 나가지 않게 했습니다.' },
      { k: '범정부 디자인 시스템', v: 'KRDS 서체와 색, 간격에 맞춰 담당자 웹 14개 화면과 휴대폰 화면을 만들었습니다.' },
      { k: '휴대폰 화면 재설계', v: '동 담당자 평시 홈 글자를 575자에서 129자로, 도우미 출발에서 인계까지 8번 탭을 4번으로 줄였습니다.' },
    ]} />
  </>
));

// 7 Evaluate
divider(6, '05', '평가', '담당자와 전문가가 과제 네 개를 직접 해 보고 만족도에 답했습니다.');
add(6, () => (
  <>
    <Head tag="Evaluate 계획" title={['처음 보는 사람이 혼자서', '핵심 과제 네 개를 끝낼 수 있는지 봤습니다.']} />
    <div className="p-two">
      <div className="p-tasks">
        {[
          ['과제 1', '서류 확인으로 이송 등급 확정', '등급을 확정하고 명부에서 같은 대상자를 찾음'],
          ['과제 2', '부족한 차량 확인과 훈련 발령', '가장 많이 남는 마을과 승용차 1대 효과를 말하고 발령'],
          ['과제 3', '도우미 휴대폰으로 현장 보고', '배정을 수락하고 탑승 보고를 한 번 이상 보냄'],
          ['과제 4', '소방 인계 문서 열기', '인수 기관 칸과 미이송 대상자 칸을 찾음'],
        ].map((t) => <div key={t[0]}><b>{t[0]}</b><h3>{t[1]}</h3><p>성공 기준: {t[2]}</p></div>)}
      </div>
      <Items cols={1} rows={[
        { k: '진행 규칙', v: '진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다. 한 과제가 4분을 넘기면 시간 초과로 기록합니다.' },
        { k: '만족도 설문 10문항', v: '유용성과 이해 쉬움, 현장 적용 가능성, 신뢰, 다시 쓰고 싶음을 5점 척도로 2문항씩 묻습니다.' },
        { k: '개인정보', v: '화면 속 명부와 서류는 모두 가상 자료이고 이름과 연락처는 받지 않았습니다.' },
      ]} />
    </div>
  </>
));
const SCORES = [['업무에 쓸모 있음', 4.6], ['이동 불가 인원과 부족 차량 파악', 4.2], ['다음에 누를 곳 찾기', 3.6], ['글과 용어 이해', 4.6], ['현장 업무 순서와 맞음', 4.2], ['휴대폰 화면이 간단함', 4.4], ['AI 결과를 원문과 대조', 4.8], ['인원 수와 배정을 판단 자료로 씀', 4.6], ['다시 쓰고 싶음', 4.6], ['동료에게 소개할 생각', 4.6]];
add(6, () => (
  <>
    <Head tag="Evaluate 수행과 결과" title={['한림대 교수와 동해시 공무원 5명이', '과제 네 개를 모두 끝냈습니다.']} />
    <div className="p-ev">
      <div className="p-nums col">
        <div><b>100%</b><span>과제 성공률</span></div>
        <div><b>0건</b><span>4분을 넘긴 과제</span></div>
        <div><b>4.4점</b><span>만족도 5점 만점, 10문항 평균</span></div>
        <p className="p-ev-who">참여: 한림대학교 교수, 동해시 망상동 행정복지센터 재난 담당, 동해시청 안전과</p>
      </div>
      <div className="p-score">
        {SCORES.map(([k, v], i) => (
          <div key={k} className={v === 4.8 ? 'hi' : v === 3.6 ? 'lo' : ''}>
            <span>C{i + 1} {k}</span><i><b style={{ width: `${(v / 5) * 100}%` }} /></i><em>{v.toFixed(1)}</em>
          </div>
        ))}
      </div>
    </div>
  </>
));
add(6, () => (
  <>
    <Head tag="Evaluate 결과 분석" title={['AI 결과를 원문과 맞춰 보는 화면을 가장 믿었고,', '처음 보는 화면에서 다음 단추를 찾기 어려워했습니다.']} />
    <div className="p-two lg">
      <div className="p-item big">
        <h3>가장 높은 문항 4.8점</h3>
        <p className="lg">AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다.</p>
        <p>AI는 초안만 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조가 신뢰로 이어졌습니다.</p>
      </div>
      <div className="p-item big">
        <h3>가장 낮은 문항 3.6점</h3>
        <p className="lg">처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다.</p>
        <p>점수 50개 가운데 3점 세 개가 모두 이 문항에서 나왔습니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인하며 고칩니다.</p>
      </div>
    </div>
  </>
));
add(6, () => (
  <>
    <Head tag="Evaluate 현장 사용" title={['현장 기관과 전문가 다섯 곳이', '공개 화면을 직접 쓰고 고칠 점을 남겼습니다.']} />
    <table className="p-table">
      <thead><tr><th>누가</th><th>무엇을 써 봤나</th><th>바뀐 점</th></tr></thead>
      <tbody>
        {[
          ['동해시 망상동 행정복지센터 재난 담당', '계산과 발령 화면', '응답이 없을 때 다음 할 일과 발령 판단 순서'],
          ['동해시노인종합복지관 주간보호센터 사회복지사', '사전 전달 자료', '도우미 탑승 메모와 기관 차량 문구'],
          ['SafetyNevi 개발자 이상혁', '휴대폰과 PC의 도우미 화면, 발령 운영, 상황판', '발령 상태 서버 저장과 미배정자 소방 지원 요청'],
          ['한림대학교 유재용 교수', '상황판과 서류 읽기', '확인 필요 사유 구분과 AI 정보 창'],
          ['한국척수장애인협회', '장애인 당사자 직원과 시안 확인', '휠체어 특장차 탑승 조건'],
        ].map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
      </tbody>
    </table>
  </>
));

// 8 Lessons Learned
divider(7, '06', '배운 점', '');
add(7, () => (
  <>
    <Head tag="Lessons Learned 발견점" title={['현장의 기록과 같은 사람과의 여러 번의 확인이', '문제와 화면을 바꿨습니다.']} />
    <Items cols={2} num lg rows={[
      { k: '말보다 기록을 먼저 확인합니다', v: '“구조를 만들어 놨다”는 답변과 옥계 산불 당시 기록이 달랐고, 그 차이에서 진짜 문제를 찾았습니다.' },
      { k: '부족보다 약속을 설계합니다', v: '사람과 차는 이미 정해져 있었고, 그날 올지 확인하는 약속 네 가지가 서비스의 뼈대가 됐습니다.' },
      { k: 'AI는 읽기를 맡기고 결정은 사람에게', v: 'AI 결과를 원문과 대조하는 문항이 4.8점으로 가장 높았습니다. 판정 근거를 보여 줄 때 담당자가 결과를 씁니다.' },
      { k: '같은 사람에게 다시 보여 줍니다', v: '고친 화면을 같은 개발자와 교수, 담당자에게 다시 보이며 발령 저장과 AI 정보 창, 무응답 교체를 완성했습니다.' },
    ]} />
  </>
));
add(7, () => (
  <>
    <Head tag="Lessons Learned 다음 단계" title={['동해시 탁상 훈련에서 시작해', '강원 동해안 시군으로 넓힙니다.']} />
    <div className="p-steps four">
      {[
        ['시범 운영', '동해시 탁상 훈련에서 훈련 발령을 시범 운영합니다.'],
        ['공공 클라우드', '보안인증(CSAP)을 받은 공공기관용 클라우드로 옮기고 차량 사전 협약을 맺습니다.'],
        ['동해안 확대', '강원 동해안 산불 위험 시군으로 넓힙니다.'],
        ['강원 18개 시군', '같은 계산 방식을 강원 전 시군에 적용합니다.'],
      ].map((s, i) => <div key={i}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
    </div>
  </>
));
add(7, () => (
  <div className="p-award">
    <div className="p-award-t">
      <p className="p-tag">Award</p>
      <h2 className="p-title"><span>서비스 개발 부문 특별상</span><span>한국클라우드컴퓨팅연구조합 이사장상</span></h2>
      <dl>
        <dt>대회</dt><dd>2026 AI 디지털 기반 사회문제 해결 챌린지</dd>
        <dt>본선 발표</dt><dd>2026. 12. 2.</dd>
        <dt>시상</dt><dd>2026 민관협력 위기대응 프로젝트 성과공유회</dd>
        <dt>수상</dt><dd>오아시스, 주현호</dd>
      </dl>
    </div>
    <div className="p-award-ph">
      <img src="/v3/award/award-give.jpg" alt="시상 장면" />
      <img src="/v3/award/award-stand.jpg" alt="수상 기념 촬영" />
      <img src="/v3/award/award-solo.jpg" alt="성과공유회 무대에서 상장을 든 모습" />
    </div>
  </div>
));
add(7, () => (
  <div className="p-end">
    <h2>감사합니다</h2>
    <p>미리, 동해시 재난취약자 사전 이송 서비스</p>
    <p className="p-end-team">Team 오아시스 주현호 허준희 김서환 김채린</p>
    <div className="p-end-links">
      <a href={LINKS.service} target="_blank" rel="noreferrer">서비스</a>
      <a href={LINKS.video} target="_blank" rel="noreferrer">시연 영상</a>
      <a href="?view=scroll">상세 기록</a>
    </div>
    <Src>표지 사진: 2025년 3월 21일 경남 산청 산불, 경상남도 산림관리과, 공공누리 제1유형</Src>
  </div>
), { dark: true });

// ───── 화면 틀 ─────
export default function Present() {
  const init = () => { const n = parseInt(location.hash.replace('#', ''), 10); return Number.isFinite(n) && n >= 1 && n <= S.length ? n - 1 : 0; };
  const [i, setI] = useState(init);
  const [scale, setScale] = useState(1);
  const go = useCallback((d) => setI((x) => Math.max(0, Math.min(S.length - 1, x + d))), []);
  useEffect(() => { if (!location.search.includes('cap')) history.replaceState(null, '', `#${i + 1}`); }, [i]);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit(); window.addEventListener('resize', fit);
    const key = (e) => {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(1); }
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') setI(0);
      else if (e.key === 'End') setI(S.length - 1);
      else if (e.key === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    };
    window.addEventListener('keydown', key);
    const hash = () => setI(init());
    window.addEventListener('hashchange', hash);
    return () => { window.removeEventListener('resize', fit); window.removeEventListener('keydown', key); window.removeEventListener('hashchange', hash); };
  }, [go]);
  useEffect(() => { ['/v3/award/award-give.jpg', '/v3/award/award-stand.jpg', '/v3/award/award-solo.jpg', '/v3/mock-desk.webp', '/v3/scr-01.webp', '/v3/scr-07.webp', '/v3/scr-08.webp', '/v3/phone-assign.webp', '/v3/photo-mangsang.webp', '/v3/photo-welfare.webp'].forEach((u) => { const im = new Image(); im.src = u; }); }, []);
  const s = S[i];
  const firstOf = useMemo(() => SECTIONS.map((_, k) => S.findIndex((x) => x.sec === k)), []);
  return (
    <div className="p-stage">
      <div className={`p-slide${s.dark ? ' dark' : ''}`} style={{ transform: `translate(-50%, -50%) scale(${scale})` }} key={i}>
        {s.photo && <img className="p-bg" src={s.photo} alt="" />}
        <nav className="p-nav" aria-label="발표 순서">
          {SECTIONS.map((n, k) => <button type="button" key={n} className={k === s.sec ? 'on' : ''} onClick={() => setI(firstOf[k])}>{n}</button>)}
        </nav>
        <div className="p-body">{s.render()}</div>
        <div className="p-foot">
          <button type="button" onClick={() => go(-1)} aria-label="이전 장" disabled={i === 0}>‹</button>
          <span>{i + 1} / {S.length}</span>
          <button type="button" onClick={() => go(1)} aria-label="다음 장" disabled={i === S.length - 1}>›</button>
        </div>
      </div>
    </div>
  );
}
