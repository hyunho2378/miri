// 12. 20. 다시 그린 장. 사진과 도식이 장을 이끌고 글자는 절제한다.
// 도식은 미리 상세기획서와 개발보고서 그림을 우리 디자인 시스템(파랑 #1E6EF4, 빨강 #E5484D, 먹 #111214, 흰 면, 3D 아이콘)으로 다시 그렸다.
// 투명도만 낮춘 틴트, 새 색, 큰 숫자 강조, 1칸만 칠하는 강조를 쓰지 않는다.
import { V, Title, Ic, SCORES } from './Deck25.jsx';
import { AI2 } from './caseCopy4.js';
import './deck28.css';

// 도식 화살표: 실선 3px과 삼각 머리
// 절 덩어리: '|'로 나눈 절을 줄 안에서 끊기지 않게 묶는다
export const K = ({ t }) => t.split('|').flatMap((c, i) => (i ? [' ', <span key={i} className="kc">{c}</span>] : [<span key={i} className="kc">{c}</span>]));

export const Arrow = ({ d = 'r', len = 64 }) => (
  <span className={`f-arw ${d}`} style={d === 'r' || d === 'l' ? { width: len } : { height: len }} aria-hidden="true"><i /></span>
);

// ───── 주제 선정: 그래프 카드 3장과 핵심 문장 ─────
const ChartCard = ({ t, unit, src, children }) => (
  <section className="cc">
    <div className="cc-hd"><h3>{t}</h3><span>[단위: {unit}]</span></div>
    <div className="cc-body">{children}</div>
    <p className="cc-src">출처: {src}</p>
  </section>
);
const TopicBars = () => {
  const rows = [['서울', 21.3], ['전국', 22.3], ['동해시', 27.7]];
  const H = 300, max = 30;
  return (
    <svg viewBox="0 0 480 400" className="cc-svg">
      {rows.map(([k, v], i) => {
        const x = 48 + i * 160, h = (v / max) * H, y = 340 - h, on = i === 2;
        return (
          <g key={k}>
            <path d={`M${x} 340 V${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + 56} Q${x + 64} ${y} ${x + 64} ${y + 8} V340 Z`} fill={on ? '#1E6EF4' : '#D4D6DB'} />
            <text x={x + 32} y={y - (on ? 18 : 14)} textAnchor="middle" className={on ? 'v on' : 'v'}>{v}%</text>
            <text x={x + 32} y="380" textAnchor="middle" className="k">{k}</text>
          </g>
        );
      })}
      <line x1="0" x2="480" y1="340" y2="340" stroke="#111214" strokeWidth="2" />
    </svg>
  );
};
const TopicLine = () => {
  const pts = [['2020', 20.2], ['2022', 22.3], ['2024', 25.0], ['2026', 27.7]];
  const X = (i) => 60 + i * 120, Y = (v) => 340 - ((v - 16) / 14) * 280;
  return (
    <svg viewBox="0 0 480 400" className="cc-svg">
      <line x1="30" x2="460" y1="340" y2="340" stroke="#111214" strokeWidth="2" />
      <polyline points={pts.map(([, v], i) => `${X(i)},${Y(v)}`).join(' ')} fill="none" stroke="#1E6EF4" strokeWidth="4" strokeLinejoin="round" />
      {pts.map(([k, v], i) => {
        const on = i === pts.length - 1;
        return (
          <g key={k}>
            {on && <circle cx={X(i)} cy={Y(v)} r="22" fill="#FFFFFF" stroke="#1E6EF4" strokeWidth="2" />}
            <circle cx={X(i)} cy={Y(v)} r="9" fill="#1E6EF4" />
            <text x={X(i)} y={Y(v) - (on ? 38 : 22)} textAnchor="middle" className={on ? 'v on' : 'v'}>{v.toFixed(1)}%</text>
            <text x={X(i)} y="380" textAnchor="middle" className="k">{on ? '2026. 11.' : k}</text>
          </g>
        );
      })}
    </svg>
  );
};
const TopicDonut = () => {
  const r = 120, c = 2 * Math.PI * r, p = 0.903;
  return (
    <div className="cc-donut">
      <svg viewBox="0 0 320 320" className="cc-svg dn">
        <circle cx="160" cy="160" r={r} fill="none" stroke="#D4D6DB" strokeWidth="60" />
        <circle cx="160" cy="160" r={r} fill="none" stroke="#1E6EF4" strokeWidth="60" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 160 160)" />
        <text x="160" y="160" textAnchor="middle" className="v on">90.3%</text>
        <text x="160" y="200" textAnchor="middle" className="k">60대 이상</text>
      </svg>
      <ul className="cc-lg"><li><i className="f" />60대 이상 28명</li><li><i />그 외 3명</li></ul>
    </div>
  );
};

const TopicCars = () => (
  <div className="cc-cars">
    <div className="fleet">{Array.from({ length: 6 }, (_, i) => <img key={i} src="/v3/ic/firetruck.png" alt="" />)}</div>
    <div className="bar">{Array.from({ length: 6 }, (_, i) => <span key={i}>520</span>)}</div>
    <div className="scale"><span>0</span><span>3,120명</span></div>
    <p className="cap">노인장기요양 인정자 3,120명을 119 구급차 6대가 나누면 1대가 520명을 맡습니다.</p>
  </div>
);

export const DeskTopic = () => (
  <V id="v-desk">
    <Title eye="Topic Selection">동해는 고령자가 많지만 거동이 불편한 주민을 옮길 차는 모자랍니다.</Title>
    <div className="f-desk2 b-in">
      <div className="cards">
        <ChartCard t="65세 이상 인구 비율" unit="%" src="행정안전부, 주민등록 인구통계(2026. 11.)"><TopicBars /></ChartCard>
        <ChartCard t="영남 산불 사망자 연령" unit="명" src="중앙재난안전대책본부(2025. 3.)"><TopicDonut /></ChartCard>
        <ChartCard t="동해시 이송 수요와 구급차" unit="명, 대" src="국민건강보험공단(2023. 12.), 강원소방본부(2025. 1.)"><TopicCars /></ChartCard>
      </div>
      <div className="ins">
        <p className="en">Key Insight</p>
        <p className="tx">재난 알림 체계는 갖춰졌지만 거동이 불편한 주민을 옮기는 이송 체계는 비어 있었습니다.</p>
      </div>
    </div>
  </V>
);

// ───── 왜 동해인가 ─────
export const WhyDonghae = () => (
  <V id="v-why">
    <Title eye="Why Donghae">동해는 산불 피해를 겪었고 이송 자원이 모자란 도시입니다.</Title>
    <div className="f-why b-in">
      <figure className="ph"><img src="/v3/real/fire22-mukho.webp" alt="동해 묵호동 산불" /><figcaption>동해 묵호동 산불</figcaption></figure>
      <div className="cols">
        {[
          ['Real Damage', '실제 피해 이력', ['강릉에서 난 산불이 동해 시가지까지 번졌습니다.']],
          ['Resource Gap', '이송 자원 결핍', ['119 구급차는 6대입니다.', '산림과 맞닿은 마을은 18곳입니다.', '장기요양 인정자는 3,120명입니다.']],
          ['Right Timing', '위기 확정 전 단계', ['인구감소관심지역으로 새로 지정됐습니다.', '인구감소지역 바로 전 단계입니다.']],
        ].map(([en, k, rows]) => (
          <section key={en}>
            <p className="en">{en}</p>
            <h3>{k}</h3>
            {rows.map((r) => <p key={r} className="r">{r}</p>)}
          </section>
        ))}
      </div>
    </div>
  </V>
);

// ───── 강릉 산불 ─────
export const Fire = () => (
  <V id="v-context">
    <Title eye="Background">강릉 산불은 4시간 만에 동해 망상동 마을을 덮쳤습니다.</Title>
    <div className="f-fire2 b-in">
      <div className="phs">
        <figure><img src="/v3/real/nasa.webp" alt="2022년 3월 동해안 산불 연기 위성 영상" /><figcaption>2022년 3월 동해안 산불 연기(NASA 위성 영상)</figcaption></figure>
        <figure><img src="/v3/real/fire22-house.webp" alt="불이 옮겨붙은 동해 망상동 주택" /><figcaption>불이 옮겨붙은 동해 망상동 주택(연합뉴스)</figcaption></figure>
      </div>
      <div className="tl">
        {[
          ['01:08', '강릉 옥계면 남양리 발화', '발화', ''],
          ['02:40', '망상동 만우마을 대피 문자', '발화 1시간 32분 뒤', ''],
          ['05:10', '망상동 마을까지 번짐', '발화 4시간 2분 뒤', 'hot'],
          ['당일', '주민 228명 대피', '망상동 일대', ''],
        ].map(([t, k, e, c], i) => [
          i ? <Arrow key={t + 'a'} len={40} /> : null,
          <div key={t} className={`cd ${c}`}><b>{t}</b><p className="k">{k}</p><p className="e">{e}</p></div>,
        ])}
      </div>
      <p className="ins">문자를 받고 불이 닿기까지 2시간 30분이 있었지만 혼자 걷지 못하는 주민을 누가 어떤 차로 옮길지는 정해지지 않았습니다.</p>
      <p className="src">출처: 연합뉴스와 뉴스핌(2022. 3. 5.)</p>
    </div>
  </V>
);

// ───── 처음 세운 가설 ─────
export const Hypo = () => (
  <V id="v-situation">
    <Title eye="Initial Hypothesis">처음에는 차와 사람이 모자라 옮기지 못한다고 가설을 세웠습니다.</Title>
    <div className="f-hypo b-in">
      <div className="obs">
        <p className="lb">Observation</p>
        <div className="o"><Ic n="pulse" c="s72" /><div><b>재난문자</b><p>대피 명령은 휴대폰으로 바로 전해지지만 혼자 걷지 못하는 주민은 문자를 받아도 움직이지 못합니다.</p></div></div>
        <div className="o"><Ic n="car" c="s72" /><div><b>이송 자원 부족</b><p>울진 삼척 산불 때 요양시설 이송 차량과 담당자가 모자랐습니다.</p></div></div>
      </div>
      <Arrow len={96} />
      <div className="hy">
        <p className="lb">Hypothesis</p>
        <b>계산 도구 부재</b>
        <p>재난 때 필요한 차와 담당자를 미리 계산해 주는 서비스가 없다고 봤습니다.</p>
      </div>
    </div>
  </V>
);

// ───── 사용자 조사 ─────
const PEOPLE = [
  ['av-official', '공무원과 공공기관', ['동해시청 안전과 이주영 주무관', '망상동 행정복지센터 배종수 주무관', '한림봉사센터 박영란 담당자', '공공데이터활용지원센터 민원관리자', '가명정보 지원 플랫폼 담당자']],
  ['av-social', '돌봄과 복지 현장', ['동해시노인종합복지관 사회복지사', '동해시 유케어센터 담당자']],
  ['av-fire', '소방', ['경기 파주소방서 박○찬 소방관', '소방안전 빅데이터 플랫폼 운영담당자']],
  ['av-elder', '장애인과 시민단체', ['한국척수장애인협회 임형빈 담당자', '사단법인 오픈넷 윤홍기 연구원']],
  ['doc', '언론', ['디멘시아뉴스 황교진 기자', '뉴스타파 김강민 기자']],
  ['av-dev', '기업과 개발자', ['SafetyNevi 이상혁 개발자', '경상국립대학교 문기준 개발자', '김현규 개발자']],
];
const PROF = ['한림대학교 방기석 교수', '한림대학교 유재용 교수', '한림대학교 이아영 조교수', '한림대학교 김수희 부교수', '한림대학교 최정원 조교수', '강원대학교 최충익 교수', '충북대학교 이주호 교수', '창신대학교 김순희 교수', '세명대학교 나영우 교수', '호남대학교 문현철 교수'];
export const Research = () => (
  <V id="v-research">
    <Title eye="User Research">공무원과 소방관 돌봄 종사자와 교수에게 직접 물었습니다.</Title>
    <div className="f-res b-in">
      <div className="photos">
        {[['/v3/photo-mangsang.webp', '망상동 행정복지센터 배종수 주무관'], ['/v3/photo-welfare.webp', '동해시노인종합복지관 사회복지사'], ['/v3/photo-yoo.webp', '한림대학교 유재용 교수'], ['/v3/photo-bang.webp', '한림대학교 방기석 교수']].map(([src, cap]) => (
          <figure key={src}><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
      <div className="grp">
        <section className="prof">
          <h3><Ic n="av-prof" c="s40" />대학 교수와 연구자<span>{PROF.length}명</span></h3>
          <ul>{PROF.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        {PEOPLE.map(([av, g, list]) => (
          <section key={g}>
            <h3><Ic n={av} c="s40" />{g}<span>{list.length}명</span></h3>
            <ul>{list.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        ))}
      </div>
    </div>
  </V>
);

// ───── 인터뷰 인사이트 ─────
export const Voices = () => (
  <V id="v-voices">
    <Title eye="Interview Insight">동해시의 1대1 도우미 지정 체계에는 도우미가 오지 않을 때의 대책이 없었습니다.</Title>
    <div className="f-voice b-in">
      <section className="big">
        <Ic n="av-official" c="s96" />
        <p className="q"><K t="“각 마을마다 방송 시스템이 다 돼 있어요.|근데 이제 만약에 [통장, 반장과]|연락이 안되면 더 이상 할 방도가 없죠”" /></p>
        <p className="who"><b>배종수</b>망상동 행정복지센터 주무관</p>
      </section>
      <div className="side">
        <section>
          <Ic n="av-official" c="s64" />
          <div><p className="q"><K t="“[1대1 도우미 지정] 구성은 되어있지만|[도우미와 연락이 안 되는] 그런 경우는|생각을 안 해봤어요”" /></p><p className="who"><b>배종수</b>망상동 행정복지센터 주무관</p></div>
        </section>
        <section>
          <Ic n="av-social" c="s64" />
          <div><p className="q"><K t="“그 집에 [누워 지내는] 와상 환자 있다.|그럼 [대피] 차량에 한 명밖에|탈 수 없어요.”" /></p><p className="who">동해시노인종합복지관 사회복지사</p></div>
        </section>
      </div>
    </div>
  </V>
);

// ───── 말과 행동 ─────
// 양쪽 칸 모두 같은 순서: 사실(개조식), 맥락(굵게), 원문(작게, 녹취에서 이어진 구간만), 출처
const SAYDO = [
  [['평소 1대1 대피 도우미 지정', '통장과 반장과 동네 활동가를|거동 불편 주민 도우미로 지정', '', '망상동 배종수 주무관'],
   ['산불 당일 담당 공무원이 직접 대피', '연락과 지휘 담당 공무원이|집집마다 뛰어다니며 대피', '', '망상동 배종수 주무관, 2022년 옥계 산불'],],
  [['시 차원의 1대1 매칭 계획', '통반장과 자율방재단 인력을|거동불편자와 1대1로 연결', '', '동해시청 안전과 이주영 주무관'],
   ['1대1 매칭 실제 운용 사례 없음', '지정한 사람이 산불 당일|실제로 올지 시도 장담 불가', '', '동해시청 안전과 이주영 주무관']],
  [['명단이 바뀌면 보충', '시 문서가 내려오면|바뀐 명단 보충', '', '망상동 배종수 주무관'],
   ['명부 수정은 1년에 1번', '몸이 나빠진 어르신도|혼자 걷는 사람으로 기록', '', '파주소방서 소방관']],
];
const SDCell = ({ c, d }) => (
  <div className={c}><em>{d[0]}</em><p className="ctx"><K t={d[1]} /></p>{d[2] ? <p className="qt">{d[2]}</p> : null}<cite>{d[3]}</cite></div>
);
export const SayDo = () => (
  <V id="v-saydo">
    <Title eye="Say vs Do">도와줄 사람을 지정해 두었지만 실제로 올 수 있는지는 확인하지 않았습니다.</Title>
    <div className="f-saydo2 b-in">
      <p className="h say">Say<span>담당자 답변</span></p><span /><p className="h do">Do<span>실제 기록</span></p>
      {SAYDO.map(([a, b]) => (
        <div key={a[0]} className="rw">
          <SDCell c="say" d={a} />
          <span className="ln" aria-hidden="true" />
          <SDCell c="do" d={b} />
        </div>
      ))}
    </div>
  </V>
);

// ───── 5 Whys ─────
const WHY5 = [
  ['거동이 불편한 어르신은 왜 남겨지나', '데리러 올 사람이 오지 않거나 늦습니다.'],
  ['도와줄 사람은 왜 오지 않나', '정해 둔 사람과 연락이 끊기거나 다른 곳에 있습니다.'],
  ['왜 미리 알지 못했나', '지정만 하고 올 수 있는지는 확인하지 않았습니다.'],
  ['사람은 왜 산불이 난 뒤에야 부탁하나', '시가 일방적으로 지정했고 지정된 사람은 생업 때문에 훈련에도 나오지 않습니다.'],
  ['차는 왜 산불이 난 뒤에야 부탁하나', '택시와 버스와 맺은 약속이 없어 산불이 난 뒤 교통 부서가 요청합니다.'],
];
export const Whys = () => (
  <V id="v-whys">
    <Title eye="5 Whys">어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <div className="f-whys b-in">
      <div className="hd"><span>Why</span><span>질문</span><span>현장에서 들은 답</span></div>
      {WHY5.map(([q, a], i) => (
        <div key={q} className="row"><span className="n">Why {i + 1}</span><b>{q}</b><p>{a}</p></div>
      ))}
      <p className="end">사람과 차 모두 산불이 나기 전에 올 수 있는지 확인하는 절차가 없었습니다.</p>
    </div>
  </V>
);

// ───── 진짜 문제(화살표 3번) ─────
export const Real = () => (
  <V id="v-problem" steps={3}>
    <Title eye="Problem Definition">진짜 문제 정의</Title>
    <div className="f-real" data-noanim="">
      <section className="s1"><p className="lb">처음 생각한 문제</p><div><p className="t"><K t="차와 사람이 모자라서|거동이 불편한 주민을|대피 기한 안에 옮기지 못한다." /></p>
        <ul className="dt"><li>울진 삼척 산불 때 요양시설 이송 차량과 담당자 부족</li><li>필요한 차와 담당자를 미리 계산하는 도구 부재로 판단</li></ul></div></section>
      <section className="s2"><p className="lb">현장에서 확인한 사실</p><div><p className="t">주민마다 도와줄 사람과 차를 정해 두는 체계가 이미 있었다.</p>
        <ul className="dt"><li><b>동</b>통장과 반장과 동네 활동가를 거동 불편 주민 도우미로 1대1 지정</li><li><b>시</b>통반장과 자율방재단 인력을 거동불편자와 1대1로 연결하는 계획</li><li><b>차</b>시 교통과를 거쳐 택시와 운송조합에 필요할 때 요청</li><li><b>명단</b>시 문서가 내려오면 바뀐 명단 보충</li></ul></div></section>
      <section className="s3"><p className="lb">진짜 문제</p><p className="t"><K t="동 재난 담당자는 주민을 옮겨 줄 사람과 차가|실제로 올지 불이 난 뒤에야 알게 된다." /></p></section>
    </div>
  </V>
);

// ───── 발상 과정 ─────
const METHOD = [
  ['search', 'HMW', 'HMW 질문|3개'],
  ['fire', 'What If', '산불 장면|8개 상상'],
  ['sparkle', 'Mandal-Art', '기능 아이디어|24개 전개'],
  ['shield', '수렴 기준', '기준 3가지로|아이디어 선별'],
  ['split', '통합', '사전 약속|4가지로 통합'],
  ['doc', '서비스 청사진', '단계 7개|서비스 청사진'],
  ['tong', '공동창의', '협력 기관 10곳|재검토'],
];
export const Method = () => (
  <V id="v-method">
    <Title eye="Ideation Process">HMW에서 사전 약속 4가지까지의 발산과 수렴</Title>
    <div className="f-method b-in" data-noanim="">
      {METHOD.map(([ic, k, s], i) => (
        <section key={k}>
          {i ? <span className="mln" aria-hidden="true" /> : null}
          <Ic n={ic} c="s96" /><b>{k}</b><p><K t={s} /></p>
        </section>
      ))}
    </div>
  </V>
);

// ───── 서비스 한눈에(상세기획서 그림 2) ─────
const PHASE = [
  ['평시', '시 담당자', 'av-official', [['doc', '대상자 명부'], ['sparkle', '서류 읽기 AI'], ['split', '부족분 계산']], '명부 서류 AI 판독과 등급 수정|모자란 차와 사람 계산'],
  ['발령', '동 담당자와 도우미', 'av-social', [['tong', '추천 배정'], ['helper', '도우미 휴대폰'], ['approve', '현장 담당자 보고']], '추천 배정 발송|도우미 휴대폰 수락과 보고'],
  ['마무리', '소방', 'av-fire', [['firetruck', '소방 인계'], ['shield', '발령 종료']], '옮기지 못한 주민|위치와 함께 소방 인계'],
];
export const Service = () => (
  <V id="v-service">
    <Title eye="Service Overview">평시에 계산하고 발령 때 배정한 뒤 옮기지 못한 주민을 소방에 넘깁니다.</Title>
    <div className="f-svc b-in">
      {PHASE.flatMap(([ph, who, av, items, desc], i) => [
        i ? <div key={ph + '-a'} className="ga"><Arrow len={64} /></div> : null,
        <section key={ph}>
          <div className="hd"><b>{ph}</b><span><Ic n={av} c="s48" />{who}</span></div>
          <p className="ds"><K t={desc} /></p>
          <div className="it">{items.map(([ic, k]) => <div key={k}><Ic n={ic} c="s96" /><p>{k}</p></div>)}</div>
        </section>,
      ])}
    </div>
  </V>
);

// ───── 기존 방식과 미리(상세기획서 그림 19) ─────
export const Different = () => (
  <V id="v-different">
    <Title eye="As-Is / To-Be">산불 발생 뒤의 확인을 평소 준비로 전환</Title>
    <div className="f-diff2 b-in">
      <h3 className="o">기존 방식</h3><span /><h3 className="n">미리</h3>
      {[
        ['doc', '1대1 지정만 있고|대피 기한 안 이송 가능 여부 미계산', 'split', '평시에 모자란 차와 사람 계산'],
        ['car', '발령 뒤에야 차량 수배', 'tong', '발령 때 추천 배정으로|도우미와 차 확정'],
        ['firetruck', '옮기지 못할 주민을|발령 뒤에 파악', 'firetruck', '옮기지 못할 주민을|소방에 먼저 인계'],
      ].map(([ia, ta, ib, tb]) => (
        <div key={ta} className="rw">
          <div className="c o"><Ic n={ia} c="s72" /><p><K t={ta} /></p></div>
          <span className="ln" aria-hidden="true" />
          <div className="c n"><Ic n={ib} c="s72" /><p><K t={tb} /></p></div>
        </div>
      ))}
    </div>
  </V>
);

// ───── 판정 기준과 안전 규칙 ─────
const RULES = [
  ['등급이 없거나 판독할 수 없을 때', '휠체어로 계산하고 침상일 수 있는지 담당자가 확인합니다.'],
  ['도보 판정인데 지팡이나 보행기나 부축 같은 단서가 있을 때', '휠체어로 계산하고 담당자가 등급을 확인합니다.'],
  ['도보와 부축 판정의 확신이 낮을 때', '휠체어로 계산하고 담당자가 등급을 확인합니다.'],
  ['휠체어와 침상 판정일 때', '더 가벼운 등급으로 낮추지 않고 그대로 둡니다.'],
];
export const AIRule = () => (
  <V id="v-ai-rule">
    <Title eye="Rubric & Guardrails">AI는 6가지 기준의 점수와 근거만 내고 애매하면 무거운 등급으로 계산합니다.</Title>
    <div className="f-rule b-in">
      <div className="prompt">
        <p className="tg">Prompt</p>
        <p className="pl"><em>작업 목적</em>대피 지원 서류에서 이동 능력 6가지 점수와 근거 문구를 뽑아 주세요. 등급은 정하지 않습니다.</p>
        <p className="pl"><em>생성 규칙</em>근거 문구는 원문에서 그대로 옮기고 원문에 없으면 빈칸으로 둡니다.</p>
        <p className="tg">6가지 기준</p>
        <div className="dims">{AI2.rubric.map((r) => <span key={r.k}><em>{r.k}</em>{r.t}</span>)}</div>
      </div>
      <div className="rules">
        <div className="hd"><span>AI 판정</span><span>미리가 계산하는 방법</span></div>
        {RULES.map(([k, s]) => <div key={k} className="rr"><b>{k}</b><p>{s}</p></div>)}
      </div>
    </div>
  </V>
);

// ───── 시스템 구성(상세기획서 그림 9) ─────
const Box = ({ ic, k, s, x, y, w, h }) => (
  <div className="bx" style={{ left: x, top: y, width: w, height: h }}><Ic n={ic} c="s56" /><div><b>{k}</b>{s ? <span>{s}</span> : null}</div></div>
);
const AIROW = [['scan', 'CLOVA OCR', '서류 사진 글자 인식'], ['sparkle', 'HyperCLOVA X', '이송 등급과 근거 판독'], ['pulse', 'CLOVA Speech', '현장 녹음 글자 변환'], ['doc', 'Object Storage', '공개 화면 사본 보관']];
export const Arch = () => (
  <V id="v-arch">
    <Title eye="System Architecture">화면과 서버와 AI가 모두 네이버 클라우드 국내에서 돌아갑니다.</Title>
    <div className="f-arch b-in">
      <div className="cv">
        <svg viewBox="0 0 1728 700" aria-hidden="true">
          <defs><marker id="ah28" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1E6EF4" /></marker></defs>
          <g stroke="#1E6EF4" strokeWidth="3" fill="none">
            <path d="M330 225 L562 300" markerEnd="url(#ah28)" />
            <path d="M330 475 L562 400" markerEnd="url(#ah28)" />
            <path d="M723 474 L723 548" markerEnd="url(#ah28)" markerStart="url(#ah28)" />
            {[118, 206, 294, 382].map((y) => <path key={y} d={`M884 350 L1146 ${y}`} markerEnd="url(#ah28)" />)}
            <path d="M884 350 L1146 548" markerEnd="url(#ah28)" />
            <path d="M884 350 L1146 652" markerEnd="url(#ah28)" />
          </g>
          <g className="lb"><text x="420" y="240">https</text><text x="420" y="472">https</text></g>
        </svg>
        <Box ic="av-official" k="담당자 콘솔" s="시와 동 담당자 컴퓨터" x={0} y={160} w={330} h={130} />
        <Box ic="av-social" k="휴대폰 화면" s="현장 담당자와 도우미" x={0} y={410} w={330} h={130} />
        <div className="srv" style={{ left: 566, top: 226, width: 314, height: 248 }}>
          <p className="t"><svg className="nv" viewBox="0 0 40 40" aria-label="NAVER"><rect width="40" height="40" rx="9" fill="#FFFFFF" /><path d="M23.3 20.7 16.3 10.5H10.5v19h6.2V19.3l7 10.2h5.8v-19h-6.2z" fill="#1E6EF4" /></svg>네이버 클라우드 서버</p>
          <div className="in"><div><Ic n="doc" c="s56" /><b>화면 배포</b></div><div><Ic n="split" c="s56" /><b>서버 함수</b></div></div>
        </div>
        <Box ic="safe" k="서버 저장소" s="Redis 발령 상태와 보고" x={566} y={552} w={314} h={120} />
        <div className="ncp" style={{ left: 1150, top: 0, width: 578, height: 470 }}>
          <p className="t">네이버 클라우드 AI</p>
          {AIROW.map(([ic, k, s]) => <div key={k} className="row"><Ic n={ic} c="s48" /><b>{k}</b><span>{s}</span></div>)}
        </div>
        <Box ic="welf" k="공공데이터 API" s="산불위험예보와 장기요양기관 등 9종" x={1150} y={500} w={578} h={96} />
        <Box ic="car" k="카카오 길찾기 API" s="마을과 대피소 사이 도로 경로" x={1150} y={604} w={578} h={96} />
        <p className="note"><Ic n="mask" c="s40" />AI에는 이름과 주소를 지운 글만 보냅니다.</p>
      </div>
    </div>
  </V>
);

// ───── 공공데이터 연결(상세기획서 표 7) ─────
const DATA = [
  ['fire', '산불위험예보와 기상특보와 단기예보', '현황판과 상황판에 산불 위험과 날씨를 띄웁니다.'],
  ['pulse', '응급실 가용병상', '현황판과 소방 인계 화면에 병원 빈 병상을 띄웁니다.'],
  ['safe', '장애인편의시설과 산불통계', '현황판 카드로 띄웁니다.'],
  ['welf', '장기요양기관', '상황판에 요양시설과 주야간보호기관을 띄웁니다.'],
  ['traf', '민방위대피시설과 응급환자이송업', '대피시설과 이송 자원 목록을 띄웁니다.'],
  ['firetruck', '소방 구급 자료 3종', '소방 인계 화면에 읍면동별 소방 도착 시간을 띄웁니다.'],
  ['car', '카카오모빌리티 길찾기', '도우미 화면에서 대피 경로가 산불 영향 범위를 지나는지 봅니다.'],
];
const DATA2 = [
  ['fire', '산불위험예보와 기상특보와 단기예보', '산불 여건과 확산 방향', '현황판과 상황판'],
  ['pulse', '응급실 가용병상', '병원 빈 병상', '현황판과 소방 인계 화면'],
  ['resi', '장애인편의시설과 산불통계', '현황판 카드', '오늘 여건 확인'],
  ['welf', '장기요양기관', '요양시설과 주야간보호기관', '상황판 지도'],
  ['safe', '민방위대피시설과 응급환자이송업', '대피시설과 이송 자원', '서버 조회 목록'],
  ['firetruck', '소방 구급 자료 3종', '평시 구급 수요와 소방 도착 시간', '소방 인계 화면'],
  ['car', '카카오모빌리티 길찾기', '대피 경로 확인', '산불 범위 통과 여부'],
];
export const Data = () => (
  <V id="v-data">
    <Title eye="Data Integration">공공데이터 9종과 소방 자료를 화면마다 판단 근거로 씁니다.</Title>
    <div className="f-data2 b-in">
      <div className="pn">
        <div><b>공공데이터 9종</b><p>공공데이터포털과 기관 공개 API</p></div>
        <div><b>소방 구급 자료 3종</b><p>소방청 구급통계<br />소방안전 빅데이터 플랫폼</p></div>
        <div><b>서버에서 실시간 조회</b><p>네이버 클라우드 서버<br />조회 결과를 화면마다 전달</p></div>
      </div>
      <div className="gd">
        {DATA2.map(([ic, src, k, use]) => (
          <div key={k} className="cd"><Ic n={ic} c="s56" /><div><p className="sr">{src}</p><b>{k}</b><p className="us">{use}</p></div></div>
        ))}
        <p className="cs">출처: 공공데이터포털, 소방청<br />소방안전 빅데이터 플랫폼, 카카오모빌리티</p>
      </div>
    </div>
  </V>
);

// ───── AI 검증(개발보고서 표 17과 그림 9) ─────
const T17 = [
  ['A 기존 지시문', '29', '23', '0', '26'],
  ['B 기존 지시문과 seed 고정', '30', '24', '0', '25'],
  ['A 개선 뒤', '35', '31', '0', '30'],
  ['평가 서류 24명', '20', '18', '0', '19'],
];
export const AICheck = () => (
  <V id="v-ai-check">
    <Title eye="AI Validation" sub="판독 모델은 HyperCLOVA X HCX-005입니다. 같은 서류를 5번씩 읽혀 정답지와 대조했습니다.">실제보다 가볍게 판정한 사람은 두 시험 모두 0명이었습니다.</Title>
    <div className="f-check b-in">
      <div className="sets">
        <div className="s-top">
          {[['scan', '개발용', '가상 서류 15장 40명'], ['search', '검증용', '경계 사례 20명'], ['shield', '평가용', '봉인한 서류 11장 24명']].map(([ic, k, s]) => (
            <div key={k} className="set"><Ic n={ic} c="s56" /><b>{k}</b><span>{s}</span></div>
          ))}
        </div>
        <div className="s-ups"><Arrow d="u" len={56} /><Arrow d="u" len={56} /><Arrow d="u" len={56} /></div>
        <div className="s-base"><Ic n="doc" c="s56" /><div><b>정답지 60명</b><span>교수 자문 라벨링 지침 기준</span></div></div>
      </div>
      <div className="tb">
        <div className="hd"><span>조건</span><span>찾은 사람</span><span>등급 일치</span><span>실제보다 가볍게</span><span>5번 모두 같은 등급</span></div>
        {T17.map((r) => <div key={r[0]} className="row">{r.map((c, j) => (j ? <p key={j}>{c}명</p> : <b key={j}>{c}</b>))}</div>)}
        <p className="end">시험 서류 40명과 평가 서류 24명 기준입니다. 개인정보 문자열이 남은 경우는 0건이고 서류 1장을 평균 5.4초에 읽습니다.</p>
      </div>
    </div>
  </V>
);

// ───── 결과 분석 ─────
export const EvalAnalysis = () => {
  const sorted = [...SCORES].sort((a, b) => b[1] - a[1]);
  return (
    <V id="v-eval-analysis">
      <Title eye="Analysis">가장 높은 점수와 가장 낮은 점수에서 다음에 고칠 곳을 찾았습니다.</Title>
      <div className="f-ana b-in">
        <div className="list">
          <p className="tg">문항 10개 점수</p>
          {sorted.map(([k, v]) => <div key={k} className={`li${v === 4.8 ? ' hi' : v === 3.6 ? ' lo' : ''}`}><span>{k}</span><b>{v.toFixed(1)}점</b></div>)}
        </div>
        <section className="hi">
          <figure><img src="/v3/ai-evidence2.jpg" alt="서류 읽기 화면: 서류 사진 속 근거 문구와 AI가 읽은 결과 대조" /><figcaption>AI가 읽은 근거 문구와 서류 원문</figcaption></figure>
          <div className="tx">
            <p className="tg">가장 높은 문항 4.8점</p>
            <b>AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다</b>
            <p>AI가 등급 초안과 근거 문구를 내면 담당자가 원문 위에서 확인합니다.</p>
          </div>
        </section>
        <section className="lo">
          <figure><img src="/v3/guide-panel.jpg" alt="화면 안내 패널: 이 화면에서 하는 일과 다음에 갈 곳" /><figcaption>화면 안내의 다음에 갈 곳</figcaption></figure>
          <div className="tx">
            <p className="tg">가장 낮은 문항 3.6점</p>
            <b>처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다</b>
            <p>점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.</p>
          </div>
        </section>
      </div>
    </V>
  );
};
