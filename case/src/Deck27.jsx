// 12. 20. 재설계 장. 비핸스 사례 조사(MaternLink, BVR, ReGuard, HYDRA, arca, Tandem, HeyLark)에서 가져온 배치를 우리 색으로 다시 그렸다.
// 연결 표시는 포트폴리오 피그마의 그라데이션 선 끝 원(굵기 5, 원 지름 26, 흰색에서 26% 지점 연한 색, 끝 진한 색)만 쓴다.
import { V, Title, Ic, SCORES } from './Deck25.jsx';
import { AI2 } from './caseCopy4.js';
import './deck27.css';

const nn = (i) => String(i + 1).padStart(2, '0');
export const GA = ({ d = 'r', tone = 'b', len, label }) => (
  <span className={`e-ga ${d} t-${tone}`} style={len ? (d === 'r' || d === 'l' ? { width: len } : { height: len }) : undefined} aria-hidden={label ? undefined : 'true'}>
    {label ? <em>{label}</em> : null}
  </span>
);

// ───── Empathize: 주제 선정(데스크 리서치) ─────
export const DeskTopic = () => (
  <V id="v-desk">
    <Title eye="Topic Selection">재난 알림은 닿지만 스스로 나갈 수 없는 고령자는 남겨집니다.</Title>
    <div className="e-desk b-in">
      <div className="ph" style={{ backgroundImage: 'url(/v3/real/fire-sancheong.webp)' }}>
        {[
          ['23.6%', '동해시 65세 이상 인구 비율', '전국 20.0%'],
          ['90.3%', '영남 산불 사망자 31명 중 60대 이상', ''],
          ['57.7%', '스스로 대피를 포기한 비율', ''],
        ].map(([v, k, s], i) => (
          <div key={v} className={`st s${i}`}><b>{v}</b><p>{k}</p>{s ? <span>{s}</span> : null}</div>
        ))}
      </div>
      <p className="two"><span>재난 알림 체계는 갖춰졌지만</span> 거동이 불편한 주민을 옮기는 <b>이송 체계는 비어 있었습니다.</b></p>
    </div>
  </V>
);

// ───── Empathize: 왜 동해인가 ─────
export const WhyDonghae = () => (
  <V id="v-why">
    <Title eye="Why Donghae">동해는 산불 피해를 겪었고 이송 자원이 모자란 도시입니다.</Title>
    <div className="e-why b-in">
      {[
        ['Real Damage', '실제 피해 이력', [['강릉 동해 산불', ''], ['동해 시가지까지', '불길 확산']], '가정이 아닌 실제 피해'],
        ['Resource Gap', '이송 자원 결핍', [['119 구급차', '6대'], ['산림 연접 마을', '18곳'], ['장기요양 인정자', '3,120명']], '동시 이송 불가'],
        ['Right Timing', '위기 확정 전 단계', [['인구감소관심지역', '신규 지정'], ['인구감소지역', '한 단계 전']], '선제 대응 시점'],
      ].map(([en, k, rows, tag], i) => (
        <div key={en} className="wrap">
          {i ? <GA len={84} /> : null}
          <div className={`col${i === 1 ? ' on' : ''}`}>
            <p className="n">{nn(i)}</p>
            <p className="en">{en}</p>
            <h3>{k}</h3>
            <ul>{rows.map(([a, b]) => <li key={a}><span>{a}</span>{b ? <b>{b}</b> : null}</li>)}</ul>
            <p className="tag">{tag}</p>
          </div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Empathize: 강릉 산불(시간 레일) ─────
export const Fire = () => (
  <V id="v-context">
    <Title eye="Background" sub="강릉 옥계에서 난 불이 동해 망상동 마을까지 번져 주민 228명이 대피했습니다.">강릉 산불은 4시간 만에 동해 망상동 마을을 덮쳤습니다.</Title>
    <div className="e-fire b-in">
      <figure className="ph"><img src="/v3/real/fire22-house.webp" alt="불이 옮겨붙은 동해 망상동 주택" /><figcaption>불이 옮겨붙은 동해 망상동 주택</figcaption></figure>
      <div className="r">
        <p className="k">불이 마을에 닿기까지 걸린 시간</p>
        <div className="rail">
          {[['01:08', '강릉 옥계면 남양리 발화', 0, 'a'], ['02:40', '망상동 만우마을 대피 문자', 38, 'b'], ['05:10', '망상동 마을까지 불이 번짐', 100, 'c']].map(([t, k, x, c]) => (
            <div key={t} className={`pt ${c}`} style={{ left: `${x}%` }}><b>{t}</b><i /><p>{k}</p></div>
          ))}
          <div className="track"><span className="a" style={{ width: '38%' }}>1시간 32분</span><span className="b" style={{ width: '62%' }}>문자 수신 뒤 2시간 30분</span></div>
        </div>
        <p className="two"><span>문자는 닿았지만</span> 혼자 걷지 못하는 주민을 <b>누가 어떤 차로</b> 옮길지는 정해지지 않았습니다.</p>
      </div>
    </div>
    <p className="c-src b-in">출처: 연합뉴스와 뉴스핌</p>
  </V>
);

// ───── Empathize: 처음 세운 가설 ─────
export const Hypo = () => (
  <V id="v-situation">
    <Title eye="Initial Hypothesis">처음에는 차와 사람이 모자라 옮기지 못한다고 가설을 세웠습니다.</Title>
    <div className="e-hypo b-in">
      <div className="c"><Ic n="pulse" c="s72" /><b>재난문자</b><p>대피 명령은 휴대폰으로 바로 전해지지만 혼자 걷지 못하는 주민은 문자를 받아도 움직이지 못합니다.</p></div>
      <GA len={110} />
      <div className="c"><Ic n="car" c="s72" /><b>이송 자원 부족</b><p>울진 삼척 산불 때 요양시설 이송 차량과 담당자가 모자랐습니다.</p></div>
      <GA len={110} />
      <div className="c on"><em>Hypothesis</em><b>계산 도구 부재</b><p>재난 때 필요한 차와 담당자를 미리 계산해 주는 서비스가 없다고 봤습니다.</p></div>
    </div>
  </V>
);

// ───── Empathize: 사용자 조사(사진 벤토와 집단) ─────
const PEOPLE = [
  ['av-official', '공무원과 공공기관', ['동해시청 안전과 이주영 주무관', '망상동 행정복지센터 배종수 주무관', '한림봉사센터 박영란 담당자', '공공데이터활용지원센터 민원관리자', '가명정보 지원 플랫폼 담당자']],
  ['av-social', '돌봄과 복지 현장', ['동해시노인종합복지관 사회복지사', '동해시 유케어센터 담당자']],
  ['av-fire', '소방', ['경기 파주소방서 박○찬 소방관', '소방안전 빅데이터 플랫폼 운영담당자']],
  ['av-prof', '대학 교수와 연구자', ['한림대학교 방기석 교수', '한림대학교 유재용 교수', '한림대학교 이아영 조교수', '한림대학교 김수희 부교수', '한림대학교 최정원 조교수', '강원대학교 최충익 교수', '충북대학교 이주호 교수', '창신대학교 김순희 교수', '세명대학교 나영우 교수', '호남대학교 문현철 교수']],
  ['av-elder', '장애인과 시민단체', ['한국척수장애인협회 임형빈 담당자', '사단법인 오픈넷 윤홍기 연구원']],
  ['doc', '언론', ['디멘시아뉴스 황교진 기자', '뉴스타파 김강민 기자']],
  ['av-dev', '기업과 개발자', ['SafetyNevi 이상혁 개발자', '경상국립대학교 문기준 개발자', '김현규 개발자']],
];
export const Research = () => (
  <V id="v-research">
    <Title eye="User Research">공무원과 소방관 돌봄 종사자와 교수에게 직접 물었습니다.</Title>
    <div className="e-res b-in">
      <div className="bento">
        {[['/v3/photo-mangsang.webp', '망상동 행정복지센터 배종수 주무관', 'big'], ['/v3/photo-welfare.webp', '동해시노인종합복지관 사회복지사', ''], ['/v3/photo-yoo.webp', '한림대학교 유재용 교수', ''], ['/v3/photo-bang.webp', '한림대학교 방기석 교수', '']].map(([src, cap, c]) => (
          <figure key={src} className={c}><img src={src} alt={cap} /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
      <div className="grp">
        {PEOPLE.map(([av, g, list], i) => (
          <section key={g} className={`${i === 0 ? 'on' : ''}${g === '대학 교수와 연구자' ? ' tall' : ''}`}>
            <h3><Ic n={av} c="s40" />{g}<span>{list.length}</span></h3>
            <ul>{list.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        ))}
      </div>
    </div>
  </V>
);

// ───── Empathize: 인터뷰 인사이트(녹음 파형) ─────
const WAVE = [6, 10, 18, 26, 14, 30, 22, 38, 28, 16, 34, 44, 26, 18, 30, 40, 22, 12, 28, 36, 20, 14, 24, 32, 18, 10, 22, 30, 16, 26, 38, 20, 12, 18, 28, 14, 8, 16, 24, 12, 20, 30, 18, 10, 14, 22, 12, 8];
export const Voices = () => (
  <V id="v-voices">
    <Title eye="Interview Insight">동해시의 1대1 도우미 지정 체계에는 도우미가 오지 않을 때의 대책이 없었습니다.</Title>
    <div className="e-voice b-in">
      {[
        ['av-official', '김정훈', '동 행정복지센터 재난 담당', '만약에 연락이 안되면 더 이상 할 방도가 없죠', '지정 도우미 연락 두절 시 대책 없음', 0.72],
        ['av-official', '김정훈', '동 행정복지센터 재난 담당', '체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.', '지정 도우미 불참 대비 없음', 0.48],
        ['av-social', '이수진', '주간보호센터 사회복지사', '누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.', '와상 환자 차량 1대에 1명 탑승', 0.6],
      ].map(([av, nm, role, q, p, played], i) => (
        <div key={q} className="row">
          <div className="who"><Ic n={av} c="s96" /><b>{nm}</b><span>{role}</span></div>
          <div className="body">
            <div className="clip"><em>Clip {nn(i)}</em><div className="wave">{WAVE.map((h, j) => <i key={j} className={j / WAVE.length < played ? 'on' : ''} style={{ height: h + 8 }} />)}</div></div>
            <p className="q">“{q}”</p>
            <p className="p">{p}</p>
          </div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Empathize: 말과 행동(마찰에서 기록으로) ─────
export const SayDo = () => (
  <V id="v-saydo">
    <Title eye="Say vs Do">도와줄 사람을 지정해 두었지만 실제로 올 수 있는지는 확인하지 않았습니다.</Title>
    <div className="e-saydo b-in">
      <div className="hd"><p className="say">Say<span>담당자 답변</span></p><span /><p className="do">Do<span>실제 기록</span></p></div>
      {[
        ['지정을 해서 그분들 대피하게끔 (중략) 구조를 만들어 놨어요', '망상동 배종수 주무관', '지정만 있고 출동 확인 없음', '막 발로 뛰면서 대피 먼저 시켰으니까', '옥계 산불 당시 망상동 배종수 주무관'],
        ['통반장과 자율방재단 인력의 거동불편자 1대1 매칭', '동해시청 안전과', '실제 운용 사례 없음', '실제 사례는 없으나 대피지원단 인원이 실제 상황 발생 시 상이할 것으로 판단됨', '동해시청 안전과'],
        ['명단이 바뀌면 명단을 추가로 보충을 하고 하라고 문서가 내려오니까', '망상동 배종수 주무관', '명부 갱신 1년 1번', '이사 간 사람과 “보행 가능”으로 남은 어르신이 그대로인 명부', '파주소방서 소방관'],
      ].map(([a, aw, gap, b, bw]) => (
        <div key={a} className="row">
          <div className="say"><p>“{a}”</p><cite>{aw}</cite></div>
          <div className="gap"><b>{gap}</b><GA tone="r" /></div>
          <div className="do"><p>{b}</p><cite>{bw}</cite></div>
        </div>
      ))}
    </div>
  </V>
);

// ───── Define: 5 Whys(내려가는 계단) ─────
const WHY5 = [
  ['왜 거동이 불편한 어르신이 남겨지나?', '데리러 올 사람이 오지 않거나 늦음'],
  ['왜 오지 않나?', '정해 둔 사람과 연락이 끊기거나 다른 곳에 있음'],
  ['왜 미리 몰랐나?', '지정만 하고 올 수 있는지는 확인하지 않음'],
  ['왜 사람에게 산불이 난 뒤에야 부탁하나?', '시가 일방적으로 지정했고 지정된 사람은 생업으로 훈련에도 불참'],
  ['왜 차도 산불이 난 뒤에야 부탁하나?', '택시와 버스와 맺은 약속 없이 산불이 난 뒤 교통 부서가 요청'],
];
export const Whys = () => (
  <V id="v-whys">
    <Title eye="5 Whys">어르신이 남겨지는 원인을 5번 물어 찾았습니다.</Title>
    <ol className="e-whys b-in">
      {WHY5.map(([q, a], i) => (
        <li key={q} className={i === 4 ? 'root' : ''} style={{ marginLeft: i * 112 }}>
          <span className="n">Why {i + 1}</span>
          <b>{q}</b>
          <p>{a}</p>
        </li>
      ))}
    </ol>
  </V>
);

// ───── Define: 문제 재정의(원 2개와 2색 문장) ─────
export const Real = () => (
  <V id="v-problem" steps={3}>
    <Title eye="Problem Reframing">진짜 문제</Title>
    <div className="e-real" data-noanim="">
      <div className="circ c1"><em>처음 생각한 문제</em><p>차와 사람이 모자라서 거동이 불편한 주민을 대피 기한 안에 옮기지 못한다.</p></div>
      <GA len={96} />
      <div className="circ c2"><em>현장에서 확인한 사실</em><p>도와줄 사람과 차는 이미 정해져 있었다.</p></div>
      <div className="stmt"><em>진짜 문제</em><p><span>동 재난 담당자는 주민을 옮겨 줄 사람과 차가</span> <b>실제로 올지</b> 불이 난 뒤에야 알게 된다.</p></div>
    </div>
  </V>
);

// ───── Ideate: 발상 과정(아이디어 수 막대) ─────
const METHOD = [
  ['HMW', 3, '질문 3개', 'd'], ['What If', 8, '산불 장면 8개', 'd'], ['Mandal-Art', 24, '기능 아이디어 24개', 'd'],
  ['수렴 기준', 3, '기준 3가지', 'c'], ['통합', 4, '사전 약속 4가지', 'k'], ['서비스 청사진', 7, '단계 7개', 'c'], ['공동창의', 10, '의견 10곳', 'c'],
];
export const Method = () => (
  <V id="v-method">
    <Title eye="Ideation Process">HMW에서 사전 약속 4가지까지의 발산과 수렴</Title>
    <div className="e-method b-in" data-noanim="">
      <div className="gh"><p className="d">Diverge</p><GA len={300} /><p className="c">Converge</p><GA len={700} /></div>
      <div className="bars">
        {METHOD.map(([k, v, s, t]) => (
          <div key={k} className={`b ${t}`}>
            <b className="v">{v}</b>
            <i style={{ height: 60 + v * 17 }} />
            <p className="k">{k}</p>
            <p className="s">{s}</p>
          </div>
        ))}
      </div>
    </div>
  </V>
);

// ───── Prototype: 판정 기준과 안전 규칙 ─────
export const AIRule = () => (
  <V id="v-ai-rule">
    <Title eye="Rubric & Guardrails">AI는 6가지 기준의 점수와 근거만 내고 애매하면 무거운 등급으로 계산합니다.</Title>
    <div className="e-rule b-in">
      <div className="prompt">
        <div className="l">
          <p className="tg">Prompt</p>
          <p><em>작업 목적</em><b>대피 지원 서류에서 이동 능력 6가지 점수와 근거 문구를 뽑아</b> 주세요. 등급은 정하지 않습니다.</p>
          <p><em>생성 규칙</em><b>근거 문구는 원문에서 그대로 옮기고</b> 원문에 없으면 빈칸으로 둡니다.</p>
        </div>
        <div className="dims">{AI2.rubric.map((r) => <span key={r.k}><em>{r.k}</em>{r.t}</span>)}</div>
      </div>
      <div className="rules">
        {AI2.rules.map((r, i) => (
          <div key={r.k} className="rc"><p className="n">{nn(i)}</p><b>{r.k}</b><p className="s">{r.s}</p></div>
        ))}
        <p className="band up">휠체어로 계산</p>
        <p className="band keep">등급 유지</p>
      </div>
    </div>
  </V>
);

// ───── Prototype: 시스템 구성(네이버 클라우드 VPC) ─────
const NODE = ({ ic, k, s, dark }) => <div className={`nd${dark ? ' dk' : ''}`}><Ic n={ic} c="s48" /><div><b>{k}</b><span>{s}</span></div></div>;
export const Arch = () => (
  <V id="v-arch">
    <Title eye="System Architecture">화면과 서버와 AI가 모두 네이버 클라우드 국내에서 돌아갑니다.</Title>
    <div className="e-arch b-in">
      <div className="side">
        <p className="cap">사용자</p>
        <NODE ic="av-official" k="시와 동 담당자" s="컴퓨터 화면" />
        <NODE ic="av-social" k="현장 담당자" s="휴대폰 화면" />
        <NODE ic="helper" k="대피 도우미" s="문자로 받은 서명 링크" />
        <NODE ic="av-care" k="돌봄 인력" s="글과 음성 소식" />
      </div>
      <GA len={96} label="https" />
      <div className="vpc">
        <p className="vh"><span className="nv">N</span>NAVER CLOUD 한국 VPC</p>
        <div className="in">
          <div className="grp">
            <p className="gt">Server miri-api-1<span>Ubuntu 24.04 vCPU 2 메모리 4GB</span></p>
            <NODE ic="shield" k="Caddy" s="https 인증서 자동 발급과 갱신" />
            <GA d="d" len={34} />
            <NODE ic="split" k="Node 22 서버" s="부족분 계산과 권한 검사" />
            <GA d="d" len={34} />
            <NODE ic="doc" k="Redis" s="발령 상태와 도우미 보고 보관" />
          </div>
          <div className="mid">
            <GA len={150} label="서류 사진" />
            <GA len={150} label="개인정보 제거 글" />
            <GA len={150} label="음성" />
          </div>
          <div className="grp">
            <p className="gt">CLOVA AI</p>
            <NODE ic="scan" k="CLOVA OCR" s="서류 글자 인식" />
            <NODE ic="sparkle" k="HyperCLOVA X" s="HCX-005 등급 초안" />
            <NODE ic="pulse" k="CLOVA Speech" s="음성 받아쓰기" />
            <NODE ic="approve" k="Object Storage" s="화면 사본과 배포 기록" />
          </div>
        </div>
        <p className="note"><Ic n="mask" c="s40" />AI에는 이름과 주소를 지운 글만 보냅니다.</p>
      </div>
      <GA d="l" len={96} />
      <div className="side">
        <p className="cap">바깥 자료</p>
        <NODE ic="doc" k="공공데이터포털 9종" s="산불위험예보와 기상특보와 장기요양기관" />
        <NODE ic="firetruck" k="소방 기록" s="소방청 구급통계와 119 신고접수" />
        <NODE ic="car" k="카카오모빌리티 길찾기" s="마을과 대피소 214쌍 경로" />
      </div>
    </div>
  </V>
);

// ───── Prototype: AI 검증(큰 숫자와 비교 막대) ─────
const pct = (s) => { const m = s.match(/(\d+)명 중 (\d+)명/); return m ? Math.round((+m[2] / +m[1]) * 1000) / 10 : 0; };
export const AICheck = () => {
  const rows = AI2.test.rows.slice(0, 3);
  return (
    <V id="v-ai-check">
      <Title eye="AI Validation" sub="판독 모델은 HyperCLOVA X HCX-005입니다. 교수 자문 라벨링 지침으로 정답지 60명을 만들고 내용을 보지 않고 봉인한 서류로 1번 더 시험했습니다.">실제보다 가볍게 판정한 사람은 두 시험 모두 0명이었습니다.</Title>
      <div className="e-check b-in">
        <div className="zero">
          <p className="k">실제보다 가볍게 판정</p>
          <p className="v">0<span>명</span></p>
          <p className="s">시험 서류 40명과 봉인 서류 24명 모두</p>
          <p className="t">서류 1장 처리 평균 <b>5.4초</b></p>
        </div>
        <div className="bars">
          <div className="lg"><span className="a">시험 서류 40명</span><span className="b">봉인 서류 24명</span></div>
          {rows.map((r) => (
            <div key={r.k} className="m">
              <p className="k">{r.k}</p>
              {[['a', r.a], ['b', r.b]].map(([c, v]) => (
                <div key={c} className={`br ${c}`}><i><i style={{ width: `${pct(v)}%` }} /></i><b>{v}</b></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </V>
  );
};

// ───── Evaluate: 결과 분석(점수 레일) ─────
export const EvalAnalysis = () => {
  const lo = 3.4; const hi = 5.0; const x = (v) => `${((v - lo) / (hi - lo)) * 100}%`;
  const byV = {}; SCORES.forEach(([k, v]) => { (byV[v] = byV[v] || []).push(k); });
  return (
    <V id="v-eval-analysis">
      <Title eye="Analysis">가장 높은 점수와 가장 낮은 점수에서 다음에 고칠 곳을 찾았습니다.</Title>
      <div className="e-ana b-in">
        <div className="scale">
          <div className="tr" />
          {[3.5, 4.0, 4.5, 5.0].map((t) => <span key={t} className="tk" style={{ left: x(t) }}>{t.toFixed(1)}</span>)}
          {Object.entries(byV).map(([v, ks]) => ks.map((k, j) => {
            const hiK = +v === 4.8; const loK = +v === 3.6;
            return <i key={k} className={`dot${hiK ? ' hi' : ''}${loK ? ' lo' : ''}`} style={{ left: x(+v), bottom: 22 + j * 22 }} title={k} />;
          }))}
          <p className="lab lo" style={{ left: x(3.6) }}><b>3.6점</b>다음에 누를 곳 찾기</p>
          <p className="lab hi" style={{ left: x(4.8) }}><b>4.8점</b>AI 결과를 원문과 대조</p>
        </div>
        <div className="pair">
          <div className="p hi"><b>AI가 읽은 결과를 서류 원문과 맞대어 확인할 수 있었다</b><p>AI가 초안을 만들고 담당자가 근거 문구를 원문 위에서 확인하는 구조를 믿었습니다.</p><div className="shot"><img src="/v3/scr-03.webp" alt="AI 판독 결과와 원문 대조 화면" /></div></div>
          <div className="p lo"><b>처음 보는 화면에서 다음에 누를 곳을 찾을 수 있었다</b><p>점수 50개 중 3점 3개가 모두 이 문항입니다. 화면마다 쓰는 법을 알려 주는 안내 단추를 훈련 발령에서 함께 확인합니다.</p><div className="shot"><img src="/v3/scr-07.webp" alt="훈련 발령 화면" /></div></div>
        </div>
      </div>
    </V>
  );
};
