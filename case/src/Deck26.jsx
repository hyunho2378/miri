// 최종 발표 넘김 화면 4판(12. 19. 지적 반영). 머리말은 영문 UX 용어, 회색 판 없이 흰 바탕과 그림자, 반점과 날짜 없음.
import { useState } from 'react';
import { V, Title, Ic, Bubble } from './Deck25.jsx';
import { RESEARCH as VOICES } from './caseCopy3.js';
import { REAL } from './caseCopy4.js';
import './deck26.css';

const nn = (i) => String(i + 1).padStart(2, '0');
const Lines = ({ t }) => t.map((l) => <span key={l} className="ln">{l}</span>);

// ───── 서비스 개요 ─────
export const Topic = () => (
  <V id="v-overview">
    <Title eye="Service Overview">미리는 이송 4단계를 한 서비스에서 처리합니다.</Title>
    <div className="d-strip b-in">
      {[
        ['/v3/scr-02.webp', '평소 계산', '명부와 차량으로 마을별 부족 인원 계산', 'safe'],
        ['/v3/scr-07.webp', '훈련 발령', '확산 조건에 맞춘 차량과 도우미 배정안', 'fire'],
        ['/v3/phone-assign.webp', '도우미 수락', '휴대폰 수락과 미응답 시 다음 도우미 연결', 'helper'],
        ['/v3/scr-08.webp', '소방 인계', '이송이 어려운 주민의 위치를 소방에 미리 전달', 'firetruck'],
      ].map(([img, k, v, ic], i) => (
        <figure key={k}>
          <div className={`d-shot${img.includes('phone') ? ' ph' : ''}`}><img src={img} alt="" /></div>
          <figcaption><Ic n={ic} c="s48" /><div><em>Step {nn(i)}</em><b>{k}</b><span>{v}</span></div></figcaption>
        </figure>
      ))}
    </div>
  </V>
);

// ───── 더블 다이아몬드 ─────
const DD_COLS = [
  ['Discover', ['산불 기록 조사', '대피 체계 문헌 조사', '이해관계자 지도', '관찰과 인터뷰']],
  ['Define', ['들은 문제와 진짜 문제 비교', '5 Whys 원인 분석', '진짜 문제 정의', 'POV와 HMW']],
  ['Develop', ['What If 발산', '만다라트 발산', '기준별 아이디어 수렴', '공동창의와 프로토타이핑']],
  ['Deliver', ['실제 작동 서비스 구현', '서비스 청사진', '사용성 평가', '평가 결과 반영']],
];
export const DD = () => (
  <V id="v-process">
    <Title eye="Process">더블 다이아몬드 프로세스</Title>
    <div className="d-dd b-in">
      <svg className="d-dd-svg" viewBox="0 0 1728 470" aria-hidden="true">
        <path className="dm" d="M4 235 L432 6 L860 235 L432 464 Z" />
        <path className="dm" d="M868 235 L1296 6 L1724 235 L1296 464 Z" />
        <line x1="432" y1="6" x2="432" y2="464" /><line x1="1296" y1="6" x2="1296" y2="464" />
        {DD_COLS.map(([en], i) => <text key={en} x={[250, 614, 1114, 1478][i]} y="248">{en}</text>)}
      </svg>
      <div className="d-dd-cols">
        {DD_COLS.map(([en, did]) => (
          <div key={en}><b>{en}</b><ul>{did.map((t) => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
    </div>
  </V>
);

export const Chapter = ({ id, n, en, photo }) => (
  <V id={id} tone="photo" bg={photo}>
    <div className="b-ch">
      <p className="b-ch-n b-in">{n}</p>
      <p className="b-ch-word">{en}</p>
    </div>
  </V>
);

// ───── Discover: 2022 산불 ─────
const FIRE_BLOCKS = [
  { t: '01:08', k: '강릉 옥계면 남양리 발화', len: 92, tone: 'a' },
  { t: '02:40', k: '망상동 만우마을 대피 문자', len: 150, tone: 'b' },
  { t: '05:10', k: '망상동 마을까지 불이 번짐', len: 0, tone: 'c' },
];
export const Fire = () => (
  <V id="v-context">
    <Title eye="Background" sub="강릉 옥계에서 난 불이 동해 망상동 마을까지 번져 주민 228명이 대피했습니다.">강릉 산불은 4시간 만에 동해 망상동 마을을 덮쳤습니다.</Title>
    <div className="d-fire b-in">
      <figure className="d-photo"><img src="/v3/real/fire22-house.webp" alt="불이 옮겨붙은 동해 망상동 주택" /><figcaption>불이 옮겨붙은 동해 망상동 주택</figcaption></figure>
      <div className="d-fire-r">
        <p className="d-k">불이 마을에 닿기까지 걸린 시간</p>
        <div className="d-blocks">
          <div className="d-blk a" style={{ flex: 92 }}><span>1시간 32분</span></div>
          <div className="d-blk b" style={{ flex: 150 }}><span>문자 수신 뒤 2시간 30분</span></div>
        </div>
        <div className="d-marks">
          {FIRE_BLOCKS.map((p) => (
            <div key={p.t} className={`d-mark ${p.tone}`}><b>{p.t}</b><p>{p.k}</p></div>
          ))}
        </div>
        <div className="d-pain"><em>Pain Point</em><p>문자는 닿았지만 혼자 걷지 못하는 주민을 <b>누가 어떤 차로</b> 옮길지는 정해지지 않았습니다.</p></div>
      </div>
    </div>
    <p className="c-src b-in">출처: 연합뉴스와 뉴스핌</p>
  </V>
);

// ───── Discover: 최근 강릉 산불 ─────
export const Fire26 = () => (
  <V id="v-fire26">
    <Title eye="Recent Case">최근 강릉 산불에서도 이웃이 전화로 어르신을 깨웠습니다.</Title>
    <div className="d-f26 b-in">
      <figure className="d-photo big"><img src="/v3/real/fire26-village.webp" alt="민가 주변까지 번지는 강릉 산불" /><figcaption>민가 주변까지 번지는 강릉 성산면 산불</figcaption></figure>
      <div className="d-f26-r">
        <blockquote className="d-quote">“방송 시설이 없는 집도 있고 혼자 사시는 어르신들도 있어 <b>전화로 깨워 대피시켰다.</b>”<cite>강릉 금산리 주민</cite></blockquote>
        <dl className="d-facts">
          <div><dt>03:09</dt><dd>야산에서 발화</dd></div>
          <div className="on"><dt>52분 뒤</dt><dd>대피 긴급재난문자</dd></div>
          <div><dt>512명</dt><dd>주민과 학생 대피</dd></div>
        </dl>
      </div>
    </div>
    <p className="c-src b-in">출처: 연합뉴스</p>
  </V>
);

// ───── Discover: 현행 체계 ─────
export const NowSystem = () => (
  <V id="v-situation">
    <Title eye="Current System" sub="행정안전부는 재난취약자를 불길이 덮치기 8시간 전에 대피시키도록 했습니다.">동해시에는 제때 옮길 수 있는지 계산하는 단계가 없습니다.</Title>
    <div className="d-flow b-in">
      <div className="d-card"><Ic n="pulse" c="s72" /><b>재난문자</b><p><Lines t={['대피 명령은 휴대폰으로 바로 전해집니다.', '하지만 혼자 못 걷는 주민은', '문자를 받아도 움직이지 못합니다.']} /></p></div>
      <span className="d-arrow" />
      <div className="d-card"><Ic n="tong" c="s72" /><b>1대1 대피 도우미</b><p><Lines t={['거동이 불편한 주민마다', '통반장이나 자율방재단원을 지정하고', '결과를 서류에 기록합니다.']} /></p></div>
      <span className="d-arrow" />
      <div className="d-card miss"><Ic n="car" c="s72" /><b>이송 계산</b><p><Lines t={['차량과 도우미로 기한 안에', '모두 옮길 수 있는지', '계산하는 단계가 없습니다.']} /></p></div>
    </div>
    <p className="c-src b-in">출처: 행정안전부 초고속 산불 대비 주민대피 체계 개선방안</p>
  </V>
);

// ───── Discover: 사용자 조사 ─────
export const Research = () => (
  <V id="v-research">
    <Title eye="User Research">공무원과 소방관 돌봄 종사자와 교수에게 직접 물었습니다.</Title>
    <div className="d-research b-in">
      <div className="d-photos">
        {[['/v3/photo-mangsang.webp', '망상동 행정복지센터'], ['/v3/photo-welfare.webp', '동해시노인종합복지관'], ['/v3/photo-yoo.webp', '유재용 교수'], ['/v3/photo-bang.webp', '방기석 교수']].map(([src, cap]) => (
          <figure key={src}><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
      <ul className="d-people">
        {[
          ['av-official', '공무원', '동해시청 안전과와 망상동 행정복지센터', '연락이 끊길 때의 대책과 1대1 지정 운영 방식'],
          ['av-fire', '소방관', '경기 파주소방서 현직 소방관', '인계 목록에 들어갈 기준 시각과 위치'],
          ['av-social', '돌봄 종사자', '동해시노인종합복지관 사회복지사와 유케어센터', '와상 환자 좌석 조건과 생활지원사 연락 경로'],
          ['av-prof', '교수', '한림대학교 사회복지학부와 간호대학 교수진', '몸 상태 판정 기준과 AI 판독 검증 방법'],
        ].map(([av, k, who, got]) => (
          <li key={k}><Ic n={av} c="s72" /><div><em>{k}</em><b>{who}</b><p>{got}</p></div></li>
        ))}
      </ul>
    </div>
  </V>
);

// ───── Discover: 인터뷰 인사이트(표) ─────
export const Voices = () => (
  <V id="v-voices">
    <Title eye="Interview Insight">동해시의 1대1 도우미 지정 체계에는 도우미가 오지 않을 때의 대책이 없었습니다.</Title>
    <div className="d-table d-voice b-in">
      <div className="tr th"><span>응답자</span><span>역할</span><span>답변</span><span>드러난 문제</span></div>
      {[
        ['av-official', '김정훈', '동 행정복지센터 재난 담당', '만약에 연락이 안되면 더 이상 할 방도가 없죠', '지정 도우미 연락 두절 시 대책 없음', true],
        ['av-social', '이수진', '주간보호센터 사회복지사', '누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.', '와상 환자 차량 1대에 1명 탑승'],
        ['av-official', '김정훈', '동 행정복지센터 재난 담당', '체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.', '지정 도우미 불참 대비 없음', true],
      ].map(([av, nm, role, q, p, hot], i) => (
        <div key={i} className={`tr${hot ? ' hot' : ''}`}>
          <span className="who"><Ic n={av} c="s56" /><b>{nm}</b></span>
          <span className="role">{role}</span>
          <span className="q">“{q}”</span>
          <span className="p">{p}</span>
        </div>
      ))}
    </div>
  </V>
);

// ───── 의견 반영 ─────
const FEED = [
  { who: '동해시청 안전과', q: <>지방정부의 <b>일방적인 지정</b>으로 실제 운용효과를 이룰 수 있을지 가능성이 높지 않다고 판단됨</>, c: '요청 차량과 확정 차량 분리 계산' },
  { who: '동해시노인종합복지관 사회복지사', q: <>가장 먼저 필요한 기반은 <b>대상자의 몸 상태 정보</b>입니다.</>, c: '이송 등급 4단계와 수락 도우미 전용 탑승 메모' },
  { who: '강원대학교 행정학과 최충익 교수', q: <>가장 큰 문제는 <b>재난취약자 명부의 현행화</b> (중략) 기관 간 정보 전달 지연일 것으로 판단됩니다.</>, c: '야간과 휴일 시간대별 부족 인원 계산' },
  { who: '한림대학교 사회복지학부 이아영 교수', q: <>돌봄 인력이 쉽게 고친 정보가 <b>읍면동에 바로 공유</b>되어야 합니다.</>, c: '생활지원사 현장 소식 보내기' },
  { who: '디멘시아뉴스 황교진 기자', q: <>누가 이를 확인했고 <b>누가 환자를 직접 찾아가</b> 대피를 도울 것인지까지 연결되는 시스템이 필요합니다.</>, c: '평소 돌봄 담당자 동행 연락 표시' },
  { who: '디지털 인권 시민단체', q: <>어르신께는 <b>대면 설명 뒤 서면 서명</b>을 받는 방식이 적절합니다.</>, c: '3단 동의서와 대리인 칸' },
];
export const VoiceToDesign = () => (
  <V id="v-voice-design">
    <Title eye="Feedback Loop">전문가와 기관의 의견을 계산 규칙과 화면에 반영했습니다.</Title>
    <div className="d-feed b-in">
      {FEED.map((c) => (
        <div key={c.who} className="d-card">
          <p className="q">“{c.q}”</p>
          <cite>{c.who}</cite>
          <p className="to"><em>개선</em><b>{c.c}</b></p>
        </div>
      ))}
    </div>
  </V>
);

// ───── 말과 행동 ─────
export const SayDo = () => (
  <V id="v-saydo">
    <Title eye="Say vs Do">도와줄 사람을 지정해 두었지만 실제로 올 수 있는지는 확인하지 않았습니다.</Title>
    <div className="d-saydo b-in">
      <p className="h"><em>Say</em>담당자 답변</p><span /><p className="h red"><em>Do</em>실제 기록</p>
      {[
        ['지정을 해서 그분들 대피하게끔 (중략) 구조를 만들어 놨어요', '망상동 배종수 주무관', '막 발로 뛰면서 대피 먼저 시켰으니까 주민분들도 혼란이 오고 저도 어려웠어요', '옥계 산불 당시 상황'],
        ['통반장과 자율방재단 인력의 거동불편자 1대1 매칭', '동해시청 안전과', '실제 사례는 없으나 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨', '동해시청 안전과'],
        ['명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까', '망상동 배종수 주무관', '이사 간 사람과 “보행 가능”으로 남은 어르신이 그대로인 명부', '파주소방서 소방관'],
      ].map(([a, aw, b, bw]) => [
        <div key={a} className="d-card say"><Ic n="av-official" c="s48" /><div><p>{a}</p><cite>{aw}</cite></div></div>,
        <span key={a + 'x'} className="vs">≠</span>,
        <div key={b} className="d-card do"><Ic n="doc" c="s48" /><div><p>{b}</p><cite>{bw}</cite></div></div>,
      ])}
    </div>
  </V>
);

// ───── Define: 이해관계자 지도 ─────
const MN = {
  fire: [470, 20, '동해소방서'], safe: [880, 20, '시 안전과'], traf: [1388, 20, '시 교통과'],
  tong: [40, 330, '통장과 반장'], taxi: [1388, 330, '택시와 운송조합'],
  resi: [40, 640, '거동 불편 주민'], care: [660, 640, '요양보호사와 생활지원사', 400], welf: [1388, 640, '복지관과 유케어센터'],
};
const TW = 300; const TH = 104;
const HUB = [864, 386, 104];
const MLINKS = [
  { p: 'M620 124 C620 200 760 260 790 300', c: 'b', t: '진행 방향을 알려 줌', x: 600, y: 222, a: 'end' },
  { p: 'M1030 124 C1030 200 960 250 935 300', c: 'b', t: '대피 계획을 매년 내려보냄', x: 1040, y: 222, a: 'start' },
  { p: 'M1538 124 L1538 318', c: 'b', t: '필요할 때 그때 부탁', x: 1556, y: 228, a: 'start' },
  { p: 'M760 356 C600 340 480 360 352 370', c: 'b', t: '명단 확인과 동의를 맡김', x: 560, y: 334, a: 'middle' },
  { p: 'M760 420 C600 436 480 420 352 412', c: 'r', t: '산불 발생 당일 올지 확인한 적 없음', x: 560, y: 470, a: 'middle', m: [556, 426] },
  { p: 'M968 386 C1120 386 1240 386 1376 386', c: 'r', t: '차가 산불 발생 당일 올지 약속 없음', x: 1172, y: 360, a: 'middle', m: [1172, 386] },
  { p: 'M190 446 L190 628', c: 'b', t: '도와줄 사람으로 정함', x: 208, y: 546, a: 'start' },
  { p: 'M864 490 C864 540 850 580 850 628', c: 'r', t: '몸 상태 변화가 명단에 닿는 길 없음', x: 884, y: 556, a: 'start', m: [858, 560] },
  { p: 'M648 692 L352 692', c: 'b', t: '평소 방문하며 몸 상태를 앎', x: 520, y: 672, a: 'middle' },
  { p: 'M1376 692 L1072 692', c: 'b', t: '직원으로 두고 관리', x: 1194, y: 672, a: 'middle' },
];
export function Map3D() {
  const [act, setAct] = useState(null);
  return (
    <svg className={`d-map${act ? ' focus' : ''}`} viewBox="0 0 1728 770" role="img" aria-label="이해관계자 지도">
      <defs>
        <filter id="tile-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#1E3A8A" floodOpacity="0.16" /></filter>
        <filter id="hub-sh" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#1E6EF4" floodOpacity="0.35" /></filter>
        <linearGradient id="hub-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4C8DFF" /><stop offset="1" stopColor="#1554D1" /></linearGradient>
        <marker id="ah-b" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 L11 6 L1 11 Z" fill="#1E6EF4" /></marker>
      </defs>
      {MLINKS.map((l) => (
        <g key={l.t} className={`lk ${l.c}`}>
          <path className="ln" d={l.p} markerEnd={l.c === 'b' ? 'url(#ah-b)' : undefined} />
          {l.m ? <g className="cut" transform={`translate(${l.m[0]} ${l.m[1]})`}><circle r="17" /><path d="M-6 -6 L6 6 M6 -6 L-6 6" /></g> : null}
          <text className="lb" x={l.x} y={l.y} textAnchor={l.a}>{l.t}</text>
        </g>
      ))}
      {Object.entries(MN).map(([id, [x, y, name, w = TW]]) => (
        <g key={id} className={`tile${act === id ? ' act' : ''}`} onMouseEnter={() => setAct(id)} onMouseLeave={() => setAct(null)}>
          <rect className="base" x={x} y={y + 10} width={w} height={TH} rx="22" />
          <rect className="face" x={x} y={y} width={w} height={TH} rx="22" filter="url(#tile-sh)" />
          <image href={`/v3/ic/${id}.png`} x={x + 22} y={y + 20} width="64" height="64" />
          <text className="nm" x={x + 100} y={y + 62}>{name}</text>
        </g>
      ))}
      <g className="hub">
        <circle className="hub-base" cx={HUB[0]} cy={HUB[1] + 12} r={HUB[2]} />
        <circle cx={HUB[0]} cy={HUB[1]} r={HUB[2]} fill="url(#hub-g)" filter="url(#hub-sh)" />
        <image href="/v3/ic/av-official.png" x={HUB[0] - 30} y={HUB[1] - 70} width="60" height="60" />
        <text x={HUB[0]} y={HUB[1] + 24} textAnchor="middle">동 재난</text>
        <text x={HUB[0]} y={HUB[1] + 56} textAnchor="middle">담당자</text>
      </g>
    </svg>
  );
}
export const MapV = () => (
  <V id="v-define-map">
    <Title eye="Stakeholder Map">이해관계자 지도</Title>
    <div className="d-mapwrap b-in"><Map3D /></div>
  </V>
);

// ───── Define: 5 Whys ─────
const WHY5 = [
  ['왜 거동이 불편한 어르신이 남겨지나?', '데리러 올 사람이 오지 않거나 늦음'],
  ['왜 오지 않나?', '정해 둔 사람과 연락이 끊기거나 다른 곳에 있음'],
  ['왜 미리 몰랐나?', '지정만 하고 올 수 있는지는 확인하지 않음'],
  ['왜 사람에게 산불이 난 뒤에야 부탁하나?', '시가 일방적으로 지정했고 지정된 사람은 생업으로 훈련에도 불참'],
  ['왜 차도 산불이 난 뒤에야 부탁하나?', '택시와 버스와 맺은 약속 없이 교통 부서가 그때 요청'],
];
export const Whys = () => (
  <V id="v-whys">
    <Title eye="5 Whys">어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <ol className="d-whys b-in">
      {WHY5.map(([q, a], i) => (
        <li key={q} className={`d-card${i === 4 ? ' root' : ''}`} style={{ marginLeft: i * 64 }}>
          <em>Why {nn(i)}</em><b>{q}</b><p>{a}</p>
        </li>
      ))}
    </ol>
  </V>
);

// ───── Define: 문제 재정의(장 안 4단계) ─────
export const Real = () => (
  <V id="v-problem" steps={4}>
    <div className="d-real">
      <p className="d-real-eye">Problem Reframing</p>
      <h2 className="d-real-h">진짜 문제</h2>
      <div className="d-real-card r1"><em>처음 생각한 문제</em><p>차와 사람이 모자라서 거동이 불편한 주민을 제때 옮기지 못한다.</p></div>
      <div className="d-real-card r2"><em>현장에서 확인한 사실</em><p>도와줄 사람과 차는 이미 정해져 있었다.</p></div>
      <div className="d-real-card r3"><em>진짜 문제</em><p>동 재난 담당자는 주민을 옮겨 줄 사람과 차가 <b>실제로 올지</b> 불이 난 뒤에야 알게 된다.</p></div>
      <p className="d-real-hint" aria-hidden="true" />
    </div>
  </V>
);

// ───── Define: POV와 HMW ─────
export const Hmw = () => (
  <V id="v-hmw">
    <Title eye="POV & HMW">동 재난 담당자의 관점과 HMW 질문 3개</Title>
    <div className="d-hmw b-in">
      <div className="d-card d-pov">
        <em>POV</em>
        <div className="row"><Ic n="av-official" c="s96" /><p><b>동 재난 담당자</b>는 불이 나기 전에 도와줄 사람과 차가 실제로 올 수 있는지 확인해야 합니다. 사람도 차도 미리 약속하지 않고 산불이 난 뒤에 부탁해 봐야 알기 때문입니다.</p></div>
      </div>
      <ol className="d-hmw-l">
        {REAL.hmw.map((h, i) => <li key={h} className="d-card"><em>HMW {nn(i)}</em><p>{h}</p></li>)}
      </ol>
    </div>
  </V>
);

// ───── Develop: 발상 과정(발산과 수렴 도식) ─────
const METHOD = [
  ['HMW', '질문 3개', 300], ['What If', '산불 장면 8개', 560], ['Mandal-Art', '아이디어 24개', 820],
  ['수렴 기준', '3가지 기준', 1080], ['통합', '사전 약속 4가지', 1300], ['청사진', '단계별 역할', 1490], ['공동창의', '같은 사람과 재확인', 1640],
];
export const Method = () => (
  <V id="v-method">
    <Title eye="Ideation Process">HMW에서 사전 약속 4가지까지의 발산과 수렴</Title>
    <div className="d-method b-in">
      <svg viewBox="0 0 1728 560" aria-hidden="true">
        <path className="wedge" d="M120 280 L960 30 L1728 280 L960 530 Z" />
        <line className="mid" x1="960" y1="30" x2="960" y2="530" />
        <text className="ph" x="540" y="90">Diverge</text><text className="ph" x="1340" y="90">Converge</text>
        <line className="axis" x1="160" y1="280" x2="1690" y2="280" />
        {METHOD.map(([k, v, x], i) => (
          <g key={k} className={`nd${i === 4 ? ' key' : ''}`} transform={`translate(${x} 280)`}>
            <circle r={i === 4 ? 40 : 30} />
            <text className="n" y="9">{nn(i)}</text>
          </g>
        ))}
      </svg>
      <ol className="d-method-l">
        {METHOD.map(([k, v], i) => <li key={k} className={i === 4 ? 'key' : ''}><em>{nn(i)}</em><b>{k}</b><span>{v}</span></li>)}
      </ol>
    </div>
  </V>
);

// ───── Develop: 만다라트(장 안 3단계, 칸 호버) ─────
const MANDA = [
  ['이송 못 할 인원 계산', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
  ['불참 도우미 대체', ['수락과 불가 응답', '10분 미응답 시 다음 도우미', '대체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
  ['사전 이송 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 소식 경로', '소방 사전 인계 목록']],
];
export const Manda = () => {
  const [hov, setHov] = useState(null);
  return (
    <V id="v-mandala" steps={3}>
      <Title eye="Mandal-Art">HMW마다 8칸씩 기능 아이디어 24개</Title>
      <div className="d-manda b-in">
        {MANDA.map(([c, cells], i) => {
          const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
          return (
            <div key={c} className={`d-md m${i}`}>
              <em>HMW {nn(i)}</em>
              <div className="g">
                {g.map((t, j) => (
                  <span key={t} className={`${j === 4 ? 'c' : ''}${hov === `${i}-${j}` ? ' on' : ''}`} onMouseEnter={() => setHov(`${i}-${j}`)} onMouseLeave={() => setHov(null)}>{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </V>
  );
};

// ───── Develop: 수렴 ─────
export const Converge = () => (
  <V id="v-converge">
    <Title eye="Convergence" sub="바람직성과 실현 가능성과 지속 가능성 3가지 기준">기준에 맞지 않은 아이디어 4개와 대체 방법</Title>
    <div className="d-table d-conv b-in">
      <div className="tr th"><span>걸러진 아이디어</span><span>기준</span><span>걸러진 이유</span><span>대체 방법</span></div>
      {[
        ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례 적용이 어렵다는 안내', '본인 동의서로 정보 수집'],
        ['택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 산불이 난 뒤에 요청하는 차라 도착 여부 불확실', '미확정 차량으로 따로 계산'],
        ['주민 개인 차량 등록', '실현 가능성', '기술고문 자문 결과 계산 대상 제외', '협약 승용차로 계산'],
        ['AI가 주민별 차량과 도우미를 직접 배정', '바람직성', '배정은 담당자가 서류 원문과 대조한 뒤 확정 필요', 'AI는 서류 판독만 담당하고 배정은 계산 규칙으로 처리'],
      ].map(([idea, c, why, to]) => (
        <div key={idea} className="tr"><span className="k">{idea}</span><span><i className="tag">{c}</i></span><span>{why}</span><span className="m">{to}</span></div>
      ))}
    </div>
  </V>
);

// ───── Develop: 사전 약속 4가지 ─────
export const Promise4 = () => (
  <V id="v-promise">
    <Title eye="Solution">끊긴 연결 3곳을 잇는 사전 약속 4가지</Title>
    <div className="d-promise b-in">
      {[
        ['도우미', '도우미 사전 동의와 발령 시 수락 확인', '지정된 도우미의 출동 여부를 산불 발생 뒤에 확인', 'helper'],
        ['차량', '택시 운송조합과 승용차 사전 협약', '교통 부서가 재난 발생 뒤에 요청해 도착 대수 불확실', 'taxi'],
        ['몸 상태', '돌봄 인력 현장 소식과 동 담당자 승인', '요양보호사와 생활지원사가 아는 변화가 명부에 미반영', 'pulse'],
        ['소방', '이송이 어려운 주민 위치의 소방 사전 인계', '이송하지 못한 주민을 발령 뒤에야 소방에 전달', 'firetruck'],
      ].map(([k, to, as, ic], i) => (
        <div key={k} className="d-card">
          <Ic n={ic} c="s96" />
          <div className="tx">
            <em>약속 {nn(i)} {k}</em>
            <b>{to}</b>
            <div className="asis"><i>As-Is</i><p>{as}</p></div>
          </div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Develop: 서비스 청사진(올리브영 청사진 구조) ─────
const BP_STAGES = ['평시 명부 확인', '부족분 계산', '발령', '배정', '이송', '재배정', '소방 인계'];
const BP_LANES = [
  ['물리적 증거', 'Physical Evidence', [['대피 지원 카드', '재난취약자 명부'], ['부족분 현황판', '마을별 부족 인원'], ['재난문자', '마을별 발령 기한'], ['배정 알림 문자', '서명 링크'], ['도우미 휴대폰 화면', '이송 차량'], ['교체 알림 문자'], ['소방 인계 목록', '이송 기록']]],
  ['고객의 행동', 'Customer Action', [['돌봄 인력이', '몸 상태 변화를', '미리에 알림'], ['주민 접점 없음'], ['재난문자 수신', '대피 준비 후 대기'], ['도우미가', '문자 링크로', '배정 수락'], ['차량 탑승', '대피소로 이동'], ['늦으면', '다른 차를 기다림'], ['이송하지 못한 주민', '소방 구조 대기']]],
  ['일선 종업원', 'Onstage', [['[명부 확인]', '서류 읽기 화면', '현장 소식 확인'], ['[부족분 계산]', '차량 추가 효과 비교', '현황판 공유'], ['[훈련 발령]', '확산 조건 선택', '마을별 기한 확인'], ['[배정 검토]', '추천 배정 확인', '담당자 확정'], ['[진행 현황]', '도우미 단계 버튼', '출발과 도착 보고'], ['[실패 건 처리]', '실패 건 상단 표시', '교체 후보 제시'], ['[소방 인계]', '주민 위치와 상태', '소방에 전달']]],
  ['후방 종업원', 'Backstage', [['[AI 판독]', '등급 초안 작성', '개인정보 가림'], ['[규칙 계산]', '차량과 정원으로', '이송 가능 인원 계산'], ['[도달 시각 계산]', '마을별 불 도달 시각', '발령 순서 결정'], ['[추천 배정]', '차량과 도우미 짝', '서명 링크 발급'], ['[지연 감시]', '도착 지연 경고', '보고 기록 저장'], ['[도우미 교체]', '10분 미응답 도우미', '다음 후보 연결'], ['[종료 집계]', '이송 결과 집계', '링크 사용 종료']]],
  ['지원 프로세스', '', [['CLOVA OCR', 'HyperCLOVA X', 'CLOVA Speech'], ['대피시설 목록', '길찾기 경로'], ['산불위험예보', '기상특보'], ['협약 차량 명단', '도우미 명단'], ['대피소 운영 기관'], ['추가 차량 요청 경로'], ['소방 구급 자료 3종']]],
];
const BP_LINES = { 1: '상호작용선 (Line of Interaction)', 2: '가시선 (Line of Visibility)', 3: '내부 상호작용선 (Line of Internal Interaction)' };
// 화살표: [레인 사이 번호(1~4), 열, 방향 down|up|both, 빨강]
const BP_ARROWS = [[2, 0, 'down'], [2, 3, 'both'], [2, 4, 'both'], [2, 5, 'up', true], [2, 6, 'down'], [3, 0, 'down'], [3, 1, 'down'], [3, 2, 'down'], [3, 3, 'down'], [3, 4, 'up'], [3, 5, 'up', true], [3, 6, 'down'], [4, 0, 'up'], [4, 1, 'up'], [4, 3, 'up'], [4, 5, 'up', true]];
export const Blueprint = () => (
  <V id="v-blueprint">
    <Title eye="Service Blueprint">평시 명부 확인부터 소방 인계까지의 서비스 청사진</Title>
    <div className="d-bp b-in">
      <div className="bp-row bp-head"><span />{BP_STAGES.map((s, i) => <b key={s}>{i + 1}. {s}</b>)}</div>
      {BP_LANES.map(([k, en, cells], r) => (
        <div key={k} className="bp-lane">
          {BP_LINES[r] ? <p className="bp-line"><span>{BP_LINES[r]}</span></p> : r === 1 ? <p className="bp-gap" /> : null}
          {r > 0 ? (
            <div className="bp-arrows">
              {BP_ARROWS.filter((a) => a[0] === r + 0 && r > 0).map(([, col, dir, red]) => <i key={col} className={`ar ${dir}${red ? ' red' : ''}`} style={{ '--c': col }} />)}
            </div>
          ) : null}
          <div className="bp-row">
            <span className="lab">{k}{en ? <small>({en})</small> : null}</span>
            {cells.map((c, j) => <div key={j} className={`cell${r === 3 && j === 5 ? ' red' : ''}`}>{c.map((l) => <span key={l}>{l}</span>)}</div>)}
          </div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Develop: As-Is와 To-Be ─────
export const Different = () => (
  <V id="v-different">
    <Title eye="As-Is / To-Be">산불 발생 뒤의 확인을 평소 준비로 전환</Title>
    <div className="d-table d-cmp b-in">
      <div className="tr th"><span>항목</span><span>As-Is</span><span>To-Be 미리</span></div>
      {[['이송 계산', '1대1 지정만 있고 부족 인원 파악 불가', '평소 마을별 부족 인원 계산', 'safe'], ['도우미', '산불 발생 뒤 전화로 출동 확인', '평소 동의와 발령 시 수락 확인', 'helper'], ['차량', '재난 발생 뒤 교통 부서의 요청', '택시 운송조합과 승용차 사전 협약', 'taxi'], ['몸 상태', '명부까지 닿는 경로 없음', '돌봄 인력 현장 소식과 AI 서류 판독', 'pulse'], ['소방', '발령 뒤에야 이송 못 한 주민 파악', '불이 닿기 전 위치와 함께 소방 인계', 'firetruck']].map(([k, a, b, ic]) => (
        <div key={k} className="tr"><span className="k"><Ic n={ic} c="s48" />{k}</span><span>{a}</span><span className="m">{b}</span></div>
      ))}
    </div>
  </V>
);

// ───── Develop: 공동창의 ─────
export const CoCreate = () => (
  <V id="v-cocreate">
    <Title eye="Co-Creation">같은 담당자와 전문가에게 화면을 보이고 고친 뒤 다시 확인받았습니다.</Title>
    <div className="d-co b-in">
      {[
        ['av-prof', '한림대학교 응급의학', '유재용 교수', [['질문', 'AI 판독 결과를 어디까지 믿어야 하는지 문의'], ['직접 사용', '상황판과 서류 읽기 사용 후 정답지와 반복 시험 조언'], ['반영', '판정 기준표 6차원과 5회 반복 판독과 AI 정보 창'], ['다시 확인', '고친 화면으로 사용성 평가 참여']]],
        ['av-dev', 'SafetyNevi', '이상혁 개발자', [['질문', '위치가 모호한 재난문자를 위험구역으로 바꾸는 방법 문의'], ['직접 사용', '도우미 화면과 발령 운영 사용 후 6가지 지적'], ['반영', '발령 상태 서버 저장과 서명 링크와 소방 지원 요청'], ['다시 확인', '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”']]],
        ['av-official', '망상동 행정복지센터', '배종수 주무관', [['질문', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”'], ['직접 사용', '계산과 발령 화면을 보며 발령 판단 순서 설명'], ['반영', '미응답 시 다음 행동 선택과 10분 미응답 시 다음 도우미 연결'], ['다시 확인', '고친 화면으로 사용성 평가 과제 4개 완료']]],
      ].map(([av, org, who, steps]) => (
        <div key={who} className="d-co-col">
          <div className="h"><Ic n={av} c="s72" /><div><span>{org}</span><b>{who}</b></div></div>
          <ol>{steps.map(([d, t], i) => <li key={d} className={`d-card${i === 2 ? ' on' : ''}`}><em>{d}</em><p>{t}</p></li>)}</ol>
        </div>
      ))}
    </div>
  </V>
);

// ───── Contributors ─────
const CONTRIB = [
  ['공무원과 공공기관', 'av-official', ['동해시청 안전도시국 안전과', '망상동 행정복지센터 배종수 주무관', '한국지능정보사회진흥원 공공데이터활용지원센터', '가명정보 지원 플랫폼', '한국정보접근성인증평가원', '공간정보산업진흥원 브이월드', '한림봉사센터 박영란 선생님']],
  ['소방', 'av-fire', ['경기 파주소방서 소방관', '소방안전 빅데이터 플랫폼 운영사업단']],
  ['돌봄과 복지 현장', 'av-social', ['동해시노인종합복지관 주간보호센터', '동해시 유케어센터']],
  ['대학 교수와 연구자', 'av-prof', ['한림대학교 방기석 교수', '한림대학교 유재용 교수', '한림대학교 이재화 교수', '한림대학교 김유섭 교수', '한림대학교 최정원 교수', '한림대학교 이아영 교수', '한림대학교 유지영 교수', '한림대학교 김영범 교수', '한림대학교 김수희 교수', '한림대학교 김은정 교수', '한림대학교 권명순 교수', '창신대학교 김순희 교수', '창신대학교 김인숙 교수', '강원대학교 최충익 교수', '강원대학교 이시영 명예교수', '충북대학교 이주호 교수', '아주대학교 박영훈 교수', '세명대학교 나영우 교수', '가톨릭관동대학교 고재욱 교수', '호남대학교 문현철 교수', '인천대학교 조유석 교수', '인천연구원', '한국재난정보학회', '한국사회복지학회', '해외 연구기관 재난 연구자']],
  ['장애인과 시민단체', 'av-elder', ['한국척수장애인협회', '사단법인 오픈넷', '빠띠 시민기술센터', '사단법인 더프라미스', '동해 청년공간 열림']],
  ['언론', 'doc', ['디멘시아뉴스 황교진 기자', '뉴스타파 김강민 기자']],
  ['기업과 개발자', 'av-dev', ['SafetyNevi 이상혁 개발자', '김현규 개발자', '경상국립대학교 문기준 개발자', '카카오모빌리티', '공공데이터 전문가 윤태호', '오픈소스 컨트리뷰션 아카데미']],
];
export const Contributors = () => (
  <V id="v-partners">
    <Title eye="Contributors">미리를 검토하고 의견을 준 사람들</Title>
    <div className="d-contrib b-in">
      {[[0, 1, 2], [3], [4, 5, 6]].map((col, ci) => (
        <div key={ci} className={`col c${ci}`}>
          {col.map((gi) => {
            const [g, av, items] = CONTRIB[gi];
            return (
              <section key={g} className="grp">
                <h3><Ic n={av} c="s48" />{g}</h3>
                <ul>{items.map((t) => <li key={t}><Ic n={av} c="s32" />{t}</li>)}</ul>
              </section>
            );
          })}
        </div>
      ))}
    </div>
  </V>
);
