// 최종 발표 넘김 화면 4판(12. 19. 지적 반영). 머리말은 영문 UX 용어, 회색 판 없이 흰 바탕과 그림자, 반점과 날짜 없음.
import { useState, useEffect } from 'react';
import { V, Title, Ic, Bubble, SCORES } from './Deck25.jsx';
import { RESEARCH as VOICES } from './caseCopy3.js';
import { REAL } from './caseCopy4.js';
import './deck26.css';

const nn = (i) => String(i + 1).padStart(2, '0');
const Lines = ({ t }) => t.map((l) => <span key={l} className="ln">{l}</span>);

// ───── 주제 요약: 동해시 재난취약자 사전 이송 배정 ─────
export const Band = ({ src, pos = 'center' }) => <div className="d-band" style={{ backgroundImage: `url(${src})`, backgroundPosition: pos }} aria-hidden="true" />;

export const Topic = () => (
  <V id="v-overview">
    <div className="d-topic-ph" style={{ backgroundImage: 'url(/v3/topic-scene.webp)' }} aria-hidden="true" />
    <Title eye="Topic" sub="산불이 마을에 닿기 전에 혼자 대피하지 못하는 주민을 옮길 사람과 차를 미리 정해 두는 동해시의 대피 정책">동해시 재난취약자 사전 이송 배정</Title>
    <div className="d-topic2 b-in">
      <div className="d-card"><Ic n="av-elder" c="s48" /><div><em>Who</em><b>거동이 불편해 혼자 대피하지 못하는 재난취약자</b></div></div>
      <div className="d-card"><Ic n="tong" c="s48" /><div><em>How</em><b>통반장과 자율방재단원을 주민마다 1대1로 지정</b></div></div>
      <div className="d-card"><img className="d-topic-logo" src="/logo-mark.svg" alt="" /><div><em>Service</em><b>지정한 도우미와 차량이 실제로 올 수 있는지 산불 전에 확인하는 서비스 미리</b></div></div>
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
      <p className={`b-ch-word${en.length > 10 ? ' long' : ''}`}>{en}</p>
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
    <Band src="/v3/real/gn2019.webp" />
    <Title eye="Initial Hypothesis" sub="행정안전부는 재난취약자를 불길이 덮치기 8시간 전에 대피시키도록 했습니다.">처음에는 차와 사람이 모자라 대피 기한 안에 옮기지 못한다고 가설을 세웠습니다.</Title>
    <div className="d-flow b-in">
      <div className="d-card"><Ic n="pulse" c="s72" /><b>재난문자</b><p><Lines t={['대피 명령은 휴대폰으로 바로 전해집니다.', '하지만 혼자 걷지 못하는 주민은', '문자를 받아도 움직이지 못합니다.']} /></p></div>
      <span className="d-arrow" />
      <div className="d-card"><Ic n="car" c="s72" /><b>이송 자원 부족</b><p><Lines t={['울진 삼척 산불 때', '요양시설 이송 차량과', '담당자가 모자랐습니다.']} /></p></div>
      <span className="d-arrow" />
      <div className="d-card hyp"><em className="d-hyp-tag">Hypothesis</em><b>계산 도구 부재</b><p><Lines t={['재난 때 필요한 차와 담당자를', '미리 계산해 주는 서비스가', '없다고 봤습니다.']} /></p></div>
    </div>
  </V>
);

// ───── Discover: 사용자 조사 ─────
const RESEARCH_PEOPLE = [
  ['av-official', '공무원과 공공기관', ['동해시청 안전과 이주영 주무관', '망상동 행정복지센터 배종수 주무관', '한림봉사센터 박영란 담당자', '공공데이터활용지원센터 민원관리자', '가명정보 지원 플랫폼 담당자']],
  ['av-fire', '소방', ['경기 파주소방서 박○찬 소방관', '소방안전 빅데이터 플랫폼 운영담당자']],
  ['av-social', '돌봄과 복지 현장', ['동해시노인종합복지관 사회복지사', '동해시 유케어센터 담당자']],
  ['av-prof', '대학 교수와 연구자', ['한림대학교 방기석 교수', '한림대학교 유재용 교수', '한림대학교 이아영 조교수', '한림대학교 김수희 부교수', '한림대학교 최정원 조교수', '강원대학교 최충익 교수', '충북대학교 이주호 교수', '창신대학교 김순희 교수', '세명대학교 나영우 교수', '호남대학교 문현철 교수']],
  ['av-elder', '장애인과 시민단체', ['한국척수장애인협회 임형빈 담당자', '사단법인 오픈넷 윤홍기 연구원']],
  ['doc', '언론', ['디멘시아뉴스 황교진 기자', '뉴스타파 김강민 기자']],
  ['av-dev', '기업과 개발자', ['SafetyNevi 이상혁 개발자', '경상국립대학교 문기준 개발자', '김현규 개발자']],
];
export const Research = () => (
  <V id="v-research">
    <Title eye="User Research">공무원과 소방관 돌봄 종사자와 교수에게 직접 물었습니다.</Title>
    <div className="d-research2 b-in">
      <div className="d-photos">
        {[['/v3/photo-mangsang.webp', '망상동 행정복지센터 배종수 주무관'], ['/v3/photo-welfare.webp', '동해시노인종합복지관 사회복지사'], ['/v3/photo-yoo.webp', '한림대학교 유재용 교수'], ['/v3/photo-bang.webp', '한림대학교 방기석 교수']].map(([src, cap]) => (
          <figure key={src}><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
      <div className="d-ppl">
        {RESEARCH_PEOPLE.map(([av, g, list]) => (
          <section key={g} className={g === '대학 교수와 연구자' ? 'wide' : ''}>
            <h3><Ic n={av} c="s40" />{g}</h3>
            <ul>{list.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        ))}
      </div>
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
        ['av-official', '김정훈', '동 행정복지센터 재난 담당', '체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.', '지정 도우미 불참 대비 없음', true],
        ['av-social', '이수진', '주간보호센터 사회복지사', '누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.', '와상 환자 차량 1대에 1명 탑승'],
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
  { who: '한림대학교 유재용 교수', q: <><b>3학년에 이 정도 수준이면 아주 훌륭한 겁니다.</b> (중략) 이거를 알려면은 정답지가 있어야 돼요.</>, c: '정답지와 판정 기준표 도입' },
  { who: 'SafetyNevi 이상혁 개발자', q: <><b>짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.</b> 특히 도우미 화면과 배정 문자, 미배정자를 바로 소방 지원 요청으로 넘기는 단계가 좋아 보입니다.</>, c: '미배정자 소방 지원 요청 단계' },
  { who: '충북대학교 행정학과 이주호 교수', q: <><b>본 시스템 개발 자체는 매우 유용하다고 생각합니다.</b></>, c: '취약계층 보호 중심 첫 화면 문장' },
  { who: '김현규 개발자', q: <><b>미리의 출처 표는 제가 본 학생 기획서 가운데 가장 꼼꼼합니다.</b></>, c: '계산 기준일과 규칙 판 표시' },
  { who: '디멘시아뉴스 황교진 기자', q: <><b>의미 있는 시도라고 생각합니다.</b> (중략) 누가 환자를 직접 찾아가 대피를 도울 것인지까지 연결되는 시스템이 필요합니다.</>, c: '평소 돌봄 담당자 동행 연락 표시' },
  { who: '창신대학교 간호학과 김순희 교수', q: <><b>훌륭한 시스템을 개발 중에 있네요.</b> (중략) <b>실제 개발이 잘 되면 활용도가 매우 높다고 생각합니다.</b></>, c: '도우미 이동 중단과 119 연결 화면' },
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
    <div className="d-saydo2 b-in">
      <div className="hd"><p className="say">Say <span>담당자 답변</span></p><span /><p className="do">Do <span>실제 기록</span></p></div>
      {[
        ['지정을 해서 그분들 대피하게끔 (중략) 구조를 만들어 놨어요', '망상동 배종수 주무관', '지정만 있고 출동 확인 없음', '막 발로 뛰면서 대피 먼저 시켰으니까', '옥계 산불 당시 망상동 배종수 주무관'],
        ['통반장과 자율방재단 인력의 거동불편자 1대1 매칭', '동해시청 안전과', '실제 운용 사례 없음', '실제 사례는 없으나 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨', '동해시청 안전과'],
        ['명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까', '망상동 배종수 주무관', '명부 갱신 1년 1번', '이사 간 사람과 “보행 가능”으로 남은 어르신이 그대로인 명부', '파주소방서 소방관'],
      ].map(([a, aw, gap, b, bw]) => (
        <div key={a} className="row">
          <div className="say"><p>“{a}”</p><cite>{aw}</cite></div>
          <div className="gap"><b>{gap}</b></div>
          <div className="do"><p>{b}</p><cite>{bw}</cite></div>
        </div>
      ))}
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
// [x1,y1,x2,y2, 색, 설명, 설명x, 설명y, 정렬, 끊김]
const MLINKS = [
  [640, 134, 800, 300, 'b', '진행 방향을 알려 줌', 690, 240, 'end'],
  [1030, 134, 930, 290, 'b', '대피 계획을 매년 내려보냄', 1010, 240, 'start'],
  [1538, 134, 1538, 322, 'b', '필요할 때만 요청', 1566, 236, 'start'],
  [760, 350, 352, 350, 'b', '명단 확인과 동의를 맡김', 556, 322, 'middle'],
  [760, 424, 352, 424, 'r', '산불 발생 당일 올지 확인한 적 없음', 556, 476, 'middle', 1],
  [968, 386, 1376, 386, 'r', '차가 산불 발생 당일 올지 약속 없음', 1172, 352, 'middle', 1],
  [190, 444, 190, 632, 'b', '도와줄 사람으로 정함', 218, 546, 'start'],
  [864, 500, 864, 632, 'r', '몸 상태 변화가 명단에 닿는 길 없음', 894, 572, 'start', 1],
  [648, 692, 352, 692, 'b', '평소 방문하며 몸 상태를 앎', 500, 664, 'middle'],
  [1376, 692, 1072, 692, 'b', '직원으로 두고 관리', 1224, 664, 'middle'],
];
function Arrow({ l: [x1, y1, x2, y2, c, , , , , cut], i }) {
  const dx = x2 - x1; const dy = y2 - y1; const L = Math.hypot(dx, dy); const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const H = cut ? 0 : 40; const W = 22; const HW = 30;
  const col = c === 'r' ? ['#FF9A9D', '#E5484D'] : ['#8DB6FF', '#1E6EF4'];
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${ang})`}>
      <defs>
        <linearGradient id={`ag${i}`} x1="0" y1="0" x2={L} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={col[0]} stopOpacity="0" /><stop offset="0.45" stopColor={col[0]} /><stop offset="1" stopColor={col[1]} />
        </linearGradient>
      </defs>
      <path d={cut ? `M0 ${-W / 2} H${L} V${W / 2} H0 Z` : `M0 ${-W / 2} H${L - H} V${-HW} L${L} 0 L${L - H} ${HW} V${W / 2} H0 Z`} fill={`url(#ag${i})`} />
      {cut ? <g transform={`translate(${L / 2} 0) rotate(${-ang})`} className="cut"><circle r="22" /><path d="M-8 -8 L8 8 M8 -8 L-8 8" /></g> : null}
    </g>
  );
}
export function Map3D() {
  return (
    <svg className="d-map" viewBox="0 0 1728 770" role="img" aria-label="이해관계자 지도">
      <defs>
        <filter id="tile-sh" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#1E3A8A" floodOpacity="0.18" /></filter>
        <filter id="hub-sh" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="20" stdDeviation="22" floodColor="#1E6EF4" floodOpacity="0.4" /></filter>
        <linearGradient id="hub-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A97FF" /><stop offset="1" stopColor="#1554D1" /></linearGradient>
        <linearGradient id="tile-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#F4F7FD" /></linearGradient>
      </defs>
      {MLINKS.map((l, i) => <Arrow key={i} l={l} i={i} />)}
      {MLINKS.map(([, , , , c, t, x, y, a]) => <text key={t} className={`lb ${c}`} x={x} y={y} textAnchor={a}>{t}</text>)}
      {Object.entries(MN).map(([id, [x, y, name, w = TW]]) => (
        <g key={id} className="tile">
          <rect x={x} y={y} width={w} height={TH} rx="22" fill="url(#tile-g)" filter="url(#tile-sh)" />
          <foreignObject x={x} y={y} width={w} height={TH}>
            <div className="tile-in"><img src={`/v3/ic/${id}.png`} alt="" /><span>{name}</span></div>
          </foreignObject>
        </g>
      ))}
      <g className="hub">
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
  ['왜 차도 산불이 난 뒤에야 부탁하나?', '택시와 버스와 맺은 약속 없이 산불이 난 뒤 교통 부서가 요청'],
];
export const Whys = () => (
  <V id="v-whys">
    <Band src="/v3/real/fire22-house.webp" />
    <Title eye="5 Whys">어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <ol className="d-whys2 b-in">
      {WHY5.map(([q, a], i) => (
        <li key={q} className={i === 4 ? 'root' : ''}>
          <span className="n">{i + 1}</span>
          <b>{q}</b>
          <p>{a}</p>
        </li>
      ))}
    </ol>
  </V>
);

// ───── Define: 문제 재정의(장 안 4단계) ─────
export const Real = () => (
  <V id="v-problem" steps={2}>
    <Title eye="Problem Reframing">진짜 문제</Title>
    <div className="d-real2" data-noanim="">
      <div className="card r1"><em>처음 생각한 문제</em><p>차와 사람이 모자라서<br />거동이 불편한 주민을<br />대피 기한 안에 옮기지 못한다.</p></div>
      <div className="card r2"><em>현장에서 확인한 사실</em><p>도와줄 사람과 차는<br />이미 정해져 있었다.</p></div>
      <div className="card r3"><em>진짜 문제</em><p>동 재난 담당자는<br />주민을 옮겨 줄 사람과 차가<br /><b>실제로 올지</b><br />불이 난 뒤에야 알게 된다.</p></div>
    </div>
  </V>
);

// ───── Define: POV와 HMW ─────
export const Hmw = () => (
  <V id="v-hmw">
    <Band src="/v3/real/mukho-port.webp" />
    <Title eye="POV & HMW">동 재난 담당자의 관점과 HMW 질문 3개</Title>
    <div className="d-hmw b-in">
      <div className="d-card d-pov">
        <em>POV</em>
        <div className="row"><Ic n="av-official" c="s96" /><div><p className="pv"><b>동 재난 담당자</b>는<br />불이 나기 전에<br />도와줄 사람과 차가<br />실제로 올 수 있는지<br />확인해야 합니다.</p><p className="why">사람도 차도 미리 약속하지 않고<br />산불이 난 뒤에 부탁해 봐야 알기 때문입니다.</p></div></div>
      </div>
      <ol className="d-hmw-l">
        {REAL.hmw.map((h, i) => <li key={h} className="d-card"><em>HMW {nn(i)}</em><p>{h}</p></li>)}
      </ol>
    </div>
  </V>
);

// ───── Develop: 발상 과정(발산과 수렴 도식) ─────
const METHOD = [
  ['HMW', '질문 3개', 'd'], ['What If', '산불 장면 8개', 'd'], ['Mandal-Art', '기능 아이디어 24개', 'd'],
  ['수렴 기준', '기준 3가지', 'c'], ['통합', '사전 약속 4가지', 'c', 1], ['서비스 청사진', '단계 7개', 'c'], ['공동창의', '같은 사람과 다시 확인', 'c'],
];
export const Method = () => (
  <V id="v-method">
    <Title eye="Ideation Process">HMW에서 사전 약속 4가지까지의 발산과 수렴</Title>
    <div className="d-method3 b-in" data-noanim="">
      <div className="grp d"><p className="gh">Diverge</p><ol>{METHOD.slice(0, 3).map(([k, v], i) => <li key={k}><em>{nn(i)}</em><b>{k}</b><span>{v}</span></li>)}</ol></div>
      <div className="grp c"><p className="gh">Converge</p><ol>{METHOD.slice(3).map(([k, v, , key], i) => <li key={k} className={key ? 'key' : ''}><em>{nn(i + 3)}</em><b>{k}</b><span>{v}</span></li>)}</ol></div>
    </div>
  </V>
);

// ───── Develop: 만다라트(장 안 3단계, 칸 호버) ─────
const MANDA = [
  ['이송하지 못하는 인원 계산', ['모자라는 인원 계산', '시간대별 다시 계산', '불이 번지는 방향 지도', '차와 도우미 추가 효과', '더 필요한 승용차 대수', '몸 상태 변화 반영', 'AI 서류 읽기', '명부 마지막 확인 날짜']],
  ['불참 도우미 대체', ['수락과 불가 응답', '10분 미응답 시 다음 도우미', '대체 도우미 추천', '개인 차량 등록', '소방 지원 요청', '동 담당자 휴대폰 현황', '보고 다시 보내기', '출발과 도착 보고']],
  ['사전 이송 약속', ['도우미 참여 동의', '본인 동의서와 대리인 칸', '승용차 사전 협약', '가명정보로 명부 계산', '휠체어 특장차 탑승 조건', '통반장 명단 확인', '생활지원사 보고 경로', '소방 사전 인계 목록']],
];
// 서비스에 쓰지 않은 아이디어(수렴 장에서 기준에 맞지 않아 대체 방법으로 바꿈). 나머지는 미리 화면에 들어감
const MANDA_DROP = ['개인 차량 등록', '가명정보로 명부 계산'];
export const Manda = () => {
  const [st, setSt] = useState(0);
  useEffect(() => {
    const el = document.getElementById('v-mandala'); if (!el) return undefined;
    const on = (e) => setSt(e.detail); el.addEventListener('deckstep', on);
    return () => el.removeEventListener('deckstep', on);
  }, []);
  return (
    <V id="v-mandala" steps={2}>
      <Title eye="Mandal-Art">{st ? '만다라트 아이디어 24개 중 22개를 미리에 반영' : '만다라트'}</Title>
      <div className={`d-manda b-in${st ? ' used' : ''}`}>
        {MANDA.map(([c, cells], i) => {
          const g = [...cells.slice(0, 4), c, ...cells.slice(4)];
          return (
            <div key={c} className={`d-md m${i}`}>
              <em>HMW {nn(i)}</em>
              <div className="g">
                {g.map((t, j) => (
                  <span key={t} className={j === 4 ? 'c' : MANDA_DROP.includes(t) ? 'drop' : 'ok'}>{t}{j !== 4 && MANDA_DROP.includes(t) ? <small>제외</small> : null}</span>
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
    <div className="d-conv2 b-in">
      {[
        ['가명정보로 명부 계산', '지속 가능성', '재난 이송용 정보는 가명정보 특례 적용이 어렵다는 안내', '본인 동의서로 정보 수집'],
        ['택시와 버스를 확정 차량으로 계산', '바람직성', '교통 부서가 산불이 난 뒤에 요청하는 차라 도착 여부 불확실', '미확정 차량으로 따로 계산'],
        ['주민 개인 차량 등록', '실현 가능성', '기술고문 자문 결과 계산 대상 제외', '협약 승용차로 계산'],
        ['AI가 주민별 차량과 도우미를 직접 배정', '바람직성', '배정은 담당자가 서류 원문과 대조한 뒤 확정 필요', 'AI는 서류 판독만 담당하고 배정은 계산 규칙으로 처리'],
      ].map(([idea, c, why, to]) => (
        <div key={idea} className="col">
          <div className="from"><em>{c}</em><b>{idea}</b><p>{why}</p></div>
          <span className="ar" aria-hidden="true" />
          <div className="to"><em>대체 방법</em><b>{to}</b></div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Develop: 사전 약속 4가지 ─────
export const Promise4 = () => (
  <V id="v-promise">
    <Title eye="Solution">산불 발생 전 맺는 사전 약속 4가지</Title>
    <div className="d-promise b-in">
      {[
        ['도우미', '도우미 사전 동의와 발령 시 수락 확인', '지정된 도우미의 출동 여부를 산불 발생 뒤에 확인', 'helper'],
        ['차량', '택시 운송조합과 승용차 사전 협약', '교통 부서가 재난 발생 뒤에 요청해 도착 대수 불확실', 'taxi'],
        ['몸 상태', '돌봄 인력 거동 변화 보고와 동 담당자 승인', '요양보호사와 생활지원사가 아는 변화가 명부에 미반영', 'pulse'],
        ['소방', '이송이 어려운 주민 위치의 소방 사전 인계', '이송하지 못한 주민을 발령 뒤에야 소방에 전달', 'firetruck'],
      ].map(([k, to, as, ic], i) => (
        <div key={k} className="d-card">
          <Ic n={ic} c="s96" />
          <div className="tx">
            <em><i>{nn(i)}</i>{k}</em>
            <b>{to}</b>
            <p className="asis"><i>기존</i>{as}</p>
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
  ['일선 종업원', 'Onstage', [['[명부 확인]', '서류 읽기 화면', '거동 변화 보고 확인'], ['[부족분 계산]', '차량 추가 효과 비교', '현황판 공유'], ['[훈련 발령]', '확산 조건 선택', '마을별 기한 확인'], ['[배정 검토]', '추천 배정 확인', '담당자 확정'], ['[진행 현황]', '도우미 단계 버튼', '출발과 도착 보고'], ['[실패 건 처리]', '실패 건 상단 표시', '교체 후보 제시'], ['[소방 인계]', '주민 위치와 상태', '소방에 전달']]],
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
            {cells.map((c, j) => <div key={j} className={`cell${r === 3 && j === 5 ? ' red' : ''}${c.some((l) => /AI|CLOVA|서류 읽기/.test(l)) ? ' ai' : ''}`}>{c.map((l) => <span key={l}>{l}</span>)}</div>)}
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
      <div className="tr th"><span /><span>As-Is</span><span /><span>To-Be</span></div>
      {[['이송 계산', '1대1 지정만 있고 부족 인원 파악 불가', '평소 마을별 부족 인원 계산', 'safe'], ['도우미', '산불 발생 뒤 전화로 출동 확인', '평소 동의와 발령 시 수락 확인', 'helper'], ['차량', '재난 발생 뒤 교통 부서의 요청', '택시 운송조합과 승용차 사전 협약', 'taxi'], ['몸 상태', '명부까지 닿는 경로 없음', '돌봄 인력 거동 변화 보고와 AI 서류 판독', 'pulse'], ['소방', '발령 뒤에야 이송하지 못한 주민 파악', '불이 닿기 전 위치와 함께 소방 인계', 'firetruck']].map(([k, a, b, ic]) => (
        <div key={k} className="tr"><span className="k"><Ic n={ic} c="s56" />{k}</span><span className="a">{a}</span><span className="ar" aria-hidden="true" /><span className="m">{b}</span></div>
      ))}
    </div>
  </V>
);

// ───── Develop: 공동창의 ─────
const CO_MAIN = [
  ['av-prof', '한림대학교', '유재용 교수', '지적 14건', '“정답지가 있어야지 사실 우리가 학습이 되는 거잖아요.”', ['라벨링 지침과 정답지 제작', '판정 기준표 6차원 도입', '같은 서류 5회 반복 판독 시험'], '고친 화면으로 사용성 평가 참여'],
  ['av-dev', 'SafetyNevi', '이상혁 개발자', '지적 22건', '“발령 도중 새로고침하면 다시 평시로 돌아갑니다.”', ['발령 상태 서버 저장', '도우미별 서명 링크', '미배정자 소방 지원 요청 단계'], '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”'],
  ['av-official', '망상동 행정복지센터', '배종수 주무관', '지적 11건', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”', ['대체 도우미 없을 때 다음 할 일 선택', '명부 확인자에 통장과 반장 추가', '발령 판단 순서 명시'], '고친 화면으로 사용성 평가 과제 4개 완료'],
];
const CO_MORE = [
  ['av-prof', '한림대학교 방기석 교수', '도우미 수락 확정과 거절 불이익 없음 안내'],
  ['av-official', '동해시청 안전과 이주영 주무관', '요청 차량과 확정 차량 분리 계산'],
  ['av-elder', '한국척수장애인협회 임형빈 담당자', '휠체어 특장차 운전자 1명 조건'],
  ['av-elder', '사단법인 오픈넷', '3단 동의서와 민감정보 별도 동의'],
  ['av-dev', '경상국립대학교 문기준 개발자', '승하차 시간 3단계 비교'],
  ['av-dev', '김현규 개발자', '계산 기준일과 규칙 판 표시'],
  ['av-social', '동해시노인종합복지관 사회복지사', '수락 도우미 전용 탑승 메모'],
];
export const CoCreate = () => (
  <V id="v-cocreate">
    <Title eye="Co-Creation">화면을 본 10곳의 의견으로 고치고 다시 확인받았습니다.</Title>
    <div className="d-co2 b-in" data-noanim="">
      <div className="main">
        {CO_MAIN.map(([av, org, who, cnt, q, fixes, re]) => (
          <article key={who} className="d-card">
            <header><Ic n={av} c="s64" /><div><span>{org}</span><b>{who}</b></div><em>{cnt}</em></header>
            <p className="q">{q}</p>
            <ul>{fixes.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="re"><i>다시 확인</i>{re}</p>
          </article>
        ))}
      </div>
      <div className="more">
        {CO_MORE.map(([av, who, fix]) => (
          <div key={who} className="d-card"><Ic n={av} c="s40" /><div><span>{who}</span><b>{fix}</b></div></div>
        ))}
      </div>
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
    <Title eye="Contributors">자문과 검토 53곳</Title>
    <div className="d-contrib b-in">
      {[[0, 1], [3], [4, 2], [6, 5]].map((col, ci) => (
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

// ───── Prototype: 시스템 구성(쉬운 말) ─────
export const Arch = () => (
  <V id="v-arch">
    <Title eye="System Architecture">화면과 서버와 AI가 모두 네이버 클라우드 국내에서 돌아갑니다.</Title>
    <div className="d-arch b-in">
      <div className="side">
        <p className="cap">사용자</p>
        {[['av-official', '시와 동 담당자', '컴퓨터 화면'], ['av-social', '현장 담당자', '휴대폰 화면'], ['helper', '대피 도우미', '문자로 받은 링크'], ['av-care', '돌봄 인력', '글과 음성 보고']].map(([ic, k, s]) => (
          <div key={k} className="d-card"><Ic n={ic} c="s48" /><div><b>{k}</b><span>{s}</span></div></div>
        ))}
      </div>
      <span className="ar" aria-hidden="true" />
      <div className="core">
        <p className="cap">네이버 클라우드 한국 서버</p>
        <div className="vpc">
          <div className="grp"><b>미리 서버</b><ul><li>부족분 계산과 배정</li><li>담당자별 권한 검사</li><li>발령 상태와 도우미 보고 저장</li></ul></div>
          <div className="grp"><b>CLOVA AI</b><ul><li><em>CLOVA OCR</em>서류 글자 인식</li><li><em>HyperCLOVA X HCX-005</em>이송 등급 초안</li><li><em>CLOVA Speech</em>음성 받아쓰기</li></ul></div>
          <p className="note"><Ic n="shield" c="s40" />AI에는 이름과 주소를 지운 글만 보냅니다.</p>
        </div>
      </div>
      <span className="ar l" aria-hidden="true" />
      <div className="side">
        <p className="cap">공공 자료</p>
        {[['doc', '공공데이터포털 9종', '산불위험예보와 기상특보와 장기요양기관'], ['firetruck', '소방 기록', '119 신고접수와 구급현황'], ['car', '카카오모빌리티 길찾기', '마을과 대피소 214쌍 경로']].map(([ic, k, s]) => (
          <div key={k} className="d-card"><Ic n={ic} c="s48" /><div><b>{k}</b><span>{s}</span></div></div>
        ))}
      </div>
    </div>
  </V>
);

// ───── Evaluate: 임팩트 ─────
export const Impact = () => (
  <V id="v-impact">
    <Title eye="Impact">모자란 차와 사람을 평소에 알아 산불 전에 채웁니다.</Title>
    <div className="d-impact b-in">
      <div className="steps">
        <div className="d-card"><em>현재 차량 39대</em><b>이동 불가 291명</b></div>
        <span className="ar" aria-hidden="true" />
        <div className="d-card"><em>추천 배정만 적용</em><b>이동 불가 267명</b></div>
        <span className="ar" aria-hidden="true" />
        <div className="d-card on"><em>승용차 20대 사전 협약</em><b>이동 불가 0명</b></div>
      </div>
      <div className="who">
        {[['av-official', '동해시와 소방', ['협약할 차 대수를 평소에 결정', '소방은 구조 대상을 기한 전에 위치와 함께 받음']], ['av-elder', '주민과 도우미', ['설치와 조작 없이 이동 지원을 미리 확인', '도우미는 본인 배정만 보고 불이익 없이 수락 여부 결정']], ['av-taxi', '운수회사와 돌봄 기관', ['택시와 버스 회사와 요양시설이 필요 대수를 평시에 확인', '확인한 대수로 시와 사전 협약 협의']]].map(([ic, k, v]) => (
          <div key={k} className="d-card"><div className="hd"><Ic n={ic} c="s48" /><b>{k}</b></div><ul>{v.map((t) => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
      <p className="c-src">계산 기준: 동해 대피 구역 12개 마을 재가 요양 주민 848명 공개 통계 추정</p>
    </div>
  </V>
);

// ───── Lessons Learned: 수업 방법을 현장에 써 보며 배운 점 ─────
export const Lessons2 = () => (
  <V id="v-lessons">
    <Title eye="Lessons Learned">미리를 만들며 얻은 4가지</Title>
    <ol className="d-lessons b-in">
      {[
        ['Real Users', '실제 담당자가 쓰는 서비스까지 끌고 간 과제', '수업 과제로 시작했지만 자문과 검토 53곳을 거쳤고 동해시 공무원이 사용성 평가에 직접 참여했습니다. 실제로 쓸 사람의 업무 순서에 맞춰 고칠 때 화면이 달라진다는 점을 직접 겪었습니다.'],
        ['Reframing', '기관 사이의 약속까지 설계한 서비스', '처음에는 차와 사람이 모자란 문제라고 봤지만 사람과 차는 이미 정해져 있었고 실제로 올지 확인하는 약속이 없었습니다. 그래서 화면보다 산불 전 약속 4가지를 먼저 설계했고 서비스 디자인이 관계를 설계하는 일이라는 점을 알게 됐습니다.'],
        ['Responsible AI', 'AI가 결정하지 않게 만든 설계', 'AI는 서류와 보고를 읽고 근거 문구만 내며 계산과 확정은 규칙과 담당자가 맡도록 나눴습니다. 애매하면 무거운 등급으로 계산하게 해 실제보다 가볍게 판정한 사람이 두 시험 모두 0명이었습니다.'],
        ['Validation', '수업 밖에서 다시 검증받은 결과', '같은 서비스로 629팀이 참가한 대회에서 서비스 개발 부문 특별상을 받았습니다. 개발자에게서 짧은 시간에 이렇게 많이 반영했다니 놀랍다는 말을 들으며 반복해서 고친 과정이 결과로 이어졌다는 점을 확인했습니다.'],
      ].map(([eye, k, v]) => (
        <li key={k} className="d-card"><em>{eye}</em><b>{k}</b><p>{v}</p></li>
      ))}
    </ol>
  </V>
);

// ───── Evaluate: 사용성 평가 계획과 결과 ─────
const EV_TASKS = [['doc', '서류 확인', '확정 뒤 명부에서 대상자 찾기'], ['car', '차량 배정', '훈련 발령 뒤 차량별 배정 찾기'], ['helper', '현장 보고', '탑승 또는 이송 보고 1회 이상'], ['firetruck', '소방 인계', '인수 기관과 대상자 칸 찾기']];
export const EvalPR = () => (
  <V id="v-eval">
    <Title eye="Usability Test" sub="한림대학교 교수와 동해시 공무원 5명이 과제 문장만 듣고 혼자 진행했습니다. 한 과제가 4분을 넘기면 시간 초과로 기록했습니다.">처음 보는 5명이 핵심 과제 4개를 모두 끝까지 마쳤습니다.</Title>
    <div className="d-evpr b-in">
      <ol className="tasks">
        {EV_TASKS.map(([ic, k, ok], i) => <li key={k} className="d-card"><Ic n={ic} c="s48" /><div><em>과제 {i + 1}</em><b>{k}</b><span>{ok}</span></div></li>)}
      </ol>
      <div className="res">
        <div className="kpi d-card on"><p>과제 성공률</p><b>100%</b><span>5명 x 4과제 시간 초과 0건</span></div>
        <div className="kpi d-card"><p>만족도 5점 만점</p><b>4.4점</b><span>10문항 평균</span></div>
        <div className="bars d-card">
          {SCORES.map(([k, v]) => <div key={k} className={`r${v === 4.8 ? ' hi' : v === 3.6 ? ' lo' : ''}`}><span>{k}</span><i><i style={{ width: `${(v / 5) * 100}%` }} /></i><b>{v.toFixed(1)}</b></div>)}
        </div>
      </div>
    </div>
  </V>
);
