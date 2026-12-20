// 예전 장(Deck25와 Deck26)을 Deck28과 같은 디자인 규칙으로 다시 그린 장.
// 회색 면과 글 카드 반복을 쓰지 않고 여백과 글자 위계와 열 맞춤으로 나눈다. 그림자는 사진과 화면 캡처에만 쓴다.
import { V, Title, Ic, SCORES } from './Deck25.jsx';
import { REAL, AI2 } from './caseCopy4.js';
import { Arrow, K } from './Deck28.jsx';
import './deck29.css';

const nn = (i) => String(i + 1).padStart(2, '0');

// ───── 주제 요약 ─────
export const Topic = () => (
  <V id="v-overview">
    <Title eye="Topic">동해시 재난취약자 사전 이송 배정</Title>
    <div className="g-topic b-in">
      <div className="tx">
        <p className="lead"><K t="산불이 마을에 닿기 전에|혼자 대피하지 못하는 주민을 옮길|사람과 차를 미리 정해 두는|동해시의 대피 정책입니다." /></p>
        <dl>
          <div><dt>Who</dt><dd>거동이 불편해 혼자 대피하지 못하는 재난취약자</dd></div>
          <div><dt>How</dt><dd>통반장과 자율방재단원을 주민마다 1대1로 지정</dd></div>
          <div><dt>Service</dt><dd className="sv"><K t="지정한 도우미와 차량이 실제로 올 수 있는지|산불 전에 확인하는 서비스 미리" /></dd></div>
        </dl>
      </div>
      <figure className="ph"><img src="/v3/topic-scene.webp" alt="도우미가 휠체어에 앉은 어르신을 차량으로 모시는 장면" /></figure>
    </div>
  </V>
);

// ───── POV와 HMW ─────
export const Hmw = () => (
  <V id="v-hmw">
    <Title eye="POV & HMW">동 재난 담당자의 관점과 HMW</Title>
    <div className="g-hmw b-in">
      <div className="pov">
        <Ic n="av-official" c="s120" />
        <div>
          <p className="tg">POV</p>
          <p className="pv"><K t="동 재난 담당자는 불이 나기 전에|도와줄 사람과 차가 실제로 올 수 있는지|확인해야 합니다." /></p>
          <p className="why"><K t="사람도 차도 미리 약속하지 않고|산불이 난 뒤에 부탁해 봐야 알기 때문입니다." /></p>
        </div>
      </div>
      <ol className="hm">
        {['불이 나기 전에 옮기지 못할|사람이 몇 명인지 알 수 있을까?', '안 오는 사람이 있어도|다음 사람을 바로 찾을 수 있을까?', '사람과 기관이|미리 약속을 맺을 수 있을까?'].map((h, i) => (
          <li key={h}><p className="tg">HMW {nn(i)}</p><p className="lead">어떻게 하면</p><p className="q"><K t={h} /></p></li>
        ))}
      </ol>
    </div>
  </V>
);

// ───── 수렴: 열마다 가운데 정렬, 위 아이디어와 아래 대체 방법을 원선으로 잇고 모든 열의 줄 높이를 맞춘다 ─────
export const Converge = () => (
  <V id="v-converge">
    <Title eye="Convergence">기준에 맞지 않은 아이디어 4개와 대체 방법</Title>
    <div className="g-conv b-in">
      <p className="crit">바람직성과 실현 가능성과 지속 가능성 3가지 기준</p>
      <div className="cols">
        {[
          ['가명정보로|명부 계산', '지속 가능성', '가명정보 특례|적용이 어렵다는 안내', '본인 동의서로|정보 수집'],
          ['택시와 버스를|확정 차량으로 계산', '바람직성', '산불 뒤 요청하는 차라|도착 여부 불확실', '미확정 차량으로|따로 계산'],
          ['주민 개인|차량 등록', '실현 가능성', '기술고문 자문으로|계산 대상 제외', '협약 승용차로|계산'],
          ['AI가 차량과|도우미 직접 배정', '바람직성', '담당자가 원문 대조 뒤|확정 필요', 'AI는 판독만|배정은 계산 규칙'],
        ].map(([idea, c, why, to]) => (
          <section key={idea}>
            <em className="tg">{c}</em>
            <b className="idea"><K t={idea} /></b>
            <p className="why"><K t={why} /></p>
            <span className="ld"><i>대체</i></span>
            <b className="to"><K t={to} /></b>
          </section>
        ))}
      </div>
    </div>
  </V>
);

// ───── 사전 약속 4가지 ─────
export const Promise4 = () => (
  <V id="v-promise">
    <Title eye="Solution">산불 전에 맺어 두는 사전 약속 4가지</Title>
    <div className="g-prom b-in">
      {[
        ['도우미', '도우미 사전 동의와 발령 시 수락 확인', '지정된 도우미의 출동 여부를 산불 발생 뒤에 확인했습니다.', 'helper'],
        ['차량', '택시 운송조합과 승용차 사전 협약', '교통 부서가 재난 발생 뒤에 요청해 도착 대수가 불확실했습니다.', 'taxi'],
        ['몸 상태', '돌봄 인력 현장 소식과 동 담당자 승인', '요양보호사와 생활지원사가 아는 변화가 명부에 반영되지 않았습니다.', 'pulse'],
        ['소방', '이송이 어려운 주민 위치의 소방 사전 인계', '옮기지 못한 주민을 발령 뒤에야 소방에 전달했습니다.', 'firetruck'],
      ].map(([k, to, as, ic], i) => (
        <section key={k}>
          <Ic n={ic} c="s120" />
          <div>
            <p className="tg">{nn(i)} {k}</p>
            <b>{to}</b>
            <p className="asis"><em>기존</em>{as}</p>
          </div>
        </section>
      ))}
    </div>
  </V>
);

// ───── AI 전과 후 ─────
const BA = [
  ['요양보호사가 상태 변화를 담당자에게 전화로 알립니다.', '요양보호사와 생활지원사가 글이나 음성으로 소식을 보냅니다.'],
  ['담당자가 서류와 통화 내용을 1건씩 읽고 명부에 옮겨 적습니다.', 'AI가 소식을 받아 적고 바뀐 이송 등급과 근거 문구를 찾습니다.'],
  ['명단 보충은 1년에 1번 문서가 내려올 때 합니다.', '담당자는 원문과 대조한 뒤 반영 단추만 누릅니다.'],
];
export const AIBefore = () => (
  <V id="v-ai-ba">
    <Title eye="Before & After">몸 상태가 바뀌어도 명부는 1년에 1번만 고쳐졌습니다.</Title>
    <div className="g-ba b-in">
      <div className="hd"><span /><p>Before<span>AI 없이 손으로 옮겨 적던 방식</span></p><span /><p className="af">After<span>소식이 올 때마다 AI가 읽는 방식</span></p></div>
      {BA.map(([a, b], i) => (
        <div key={a} className={`row${i === 1 ? ' ai' : ''}`}><em>{nn(i)}</em><p>{a}</p><Arrow len={64} /><p className="b">{i === 1 ? <><span className="ai-tag"><Ic n="sparkle" c="s40" />AI</span>{b}</> : b}</p></div>
      ))}
      <div className="row res"><em>결과</em><p className="bad"><K t="상태가 나빠진 분이 “보행 가능”으로 남아|부족한 차를 미리 알 수 없었습니다." /></p><Arrow len={64} /><p className="good"><K t="반영을 누르면 마을별 부족분을|그 자리에서 다시 계산합니다." /></p></div>
    </div>
  </V>
);

// ───── AI 기능: 현장 소식 ─────
export const AINotes = () => (
  <V id="v-ai-notes">
    <Title eye="AI Feature">요양보호사가 보낸 소식으로 명부의 이송 등급이 바뀝니다.</Title>
    <div className="g-notes b-in">
      <figure className="shot"><img src="/v3/notes-ai.jpg" alt="현장 소식 화면: 소식 원문에서 AI가 찾은 근거 문구와 부축에서 휠체어로 바뀐 등급" /><figcaption>현장 소식 화면의 AI 변경 후보</figcaption></figure>
      <ol>
        <li><p className="tg">01 받은 소식</p><p className="q"><K t="“지난주 화장실에서 넘어지신 뒤로는|혼자 서지 못하세요.|이제 휠체어를 타고 이동하시고”" /></p><cite>요양보호사</cite></li>
        <li className="ai"><p className="tg"><Ic n="sparkle" c="s40" />02 AI 변경 후보</p><p><K t="부축에서 휠체어로 등급을 올리고|근거 문구가 소식 원문에 있는지 확인합니다." /></p></li>
        <li><p className="tg">03 담당자 반영</p><p><K t="등급을 낮추는 소식은 일치도를 1단계 내려|담당자가 반드시 직접 확인합니다." /></p></li>
      </ol>
    </div>
  </V>
);

// ───── AI 역할 ─────
export const AIWhy = () => (
  <V id="v-ai-why">
    <Title eye="AI Role">AI는 서류와 소식을 읽고 계산과 결정은 규칙과 담당자가 맡습니다.</Title>
    <div className="g-why b-in">
      <figure className="shot"><img src="/v3/ai-intake.jpg" alt="서류 읽기 화면: 서류 사진 속 근거 문구와 AI가 읽은 이송 등급 대조" /><figcaption>서류 읽기 화면</figcaption></figure>
      <div className="roles">
        {[['AI', 'sparkle', '서류와 현장 소식 읽기', 'CLOVA OCR과 CLOVA Speech와 HyperCLOVA X가 서식이 제각각인 서류와 음성 소식을 읽어 이송 등급 초안을 냅니다.'], ['규칙', 'shield', '부족분 계산과 배정', '같은 입력에 같은 결과가 나와야 하므로 AI에 맡기지 않습니다.'], ['사람', 'approve', '등급 확정과 발령', '책임을 지고 결정하는 일은 담당자가 합니다.']].map(([t, ic, k, v], i) => (
          <section key={t} className={i === 0 ? 'ai' : ''}>
            <Ic n={ic} c="s96" />
            <div><p className="tg">{t}</p><b>{k}</b><p>{v}</p></div>
          </section>
        ))}
      </div>
    </div>
  </V>
);

// ───── AI 처리 순서 ─────
export const AI = () => {
  const zone = { img: '서류 이미지', srv: '서버 규칙', llm: '언어 모델', hum: '담당자' };
  return (
    <V id="v-ai">
      <Title eye="AI Pipeline">서류 사진은 글자 인식에만 보내고 언어 모델에는 이름과 주소를 지운 글만 보냅니다.</Title>
      <div className="g-pipe b-in">
        <ol>
          {AI2.steps.map((st, i) => (
            <li key={st.t} className={`z-${st.zone}`}>
              <p className="zn">{zone[st.zone]}</p>
              <Ic n={['scan', 'mask', 'shield', 'split', 'sparkle', 'search', 'approve'][i]} c="s72" />
              <b>{nn(i)} {st.t}</b>
              <p>{st.v}</p>
              {st.f ? <p className="stop"><em>멈춤 조건</em>{st.f}</p> : null}
            </li>
          ))}
        </ol>
        <div className="facts">
          <p><Ic n="mask" c="s48" /><span><K t="판독한 서류 26장에서 언어 모델로 넘어간|개인정보 문자열은 0건입니다." /></span></p>
          <p><Ic n="search" c="s48" /><span><K t="AI가 낸 근거 문구가 원문에 그대로 없으면|등급을 비우고 담당자 확인으로 넘깁니다." /></span></p>
        </div>
      </div>
    </V>
  );
};

// ───── 사용성 평가 계획 ─────
export const EvalPlan = () => (
  <V id="v-eval-plan">
    <Title eye="Usability Test">처음 보는 사람이 혼자서 핵심 과제 4개를 끝낼 수 있는지 봤습니다.</Title>
    <div className="g-plan b-in">
      <p className="rule"><K t="진행자는 과제 문장만 읽고 누를 곳을 알려 주지 않습니다.|한 과제가 4분을 넘기면 시간 초과로 기록합니다." /></p>
      <div className="hd"><span>과제</span><span>하는 일</span><span>성공 기준</span></div>
      {[['서류 확인', 'AI가 읽은 서류를 원문과 비교해 등급 확정', '확정 뒤 명부에서 대상자 찾기', 'doc'], ['차량 배정', '부족한 마을 확인과 승용차 1대 추가 효과 확인', '훈련 발령 뒤 차량별 배정 찾기', 'car'], ['현장 보고', '도우미 휴대폰으로 배정 수락', '탑승 또는 이송 보고 1회 이상', 'helper'], ['소방 인계', '기한 안에 옮기지 못한 분의 인계 문서 열기', '인수 기관과 대상자 칸 찾기', 'firetruck']].map(([k, v, ok, ic], i) => (
        <div key={k} className="row"><div className="k"><Ic n={ic} c="s72" /><div><em>과제 {i + 1}</em><b>{k}</b></div></div><p>{v}</p><p className="ok">{ok}</p></div>
      ))}
    </div>
  </V>
);

// ───── 사용성 평가 결과 ─────
export const EvalResult = () => (
  <V id="v-eval-result">
    <Title eye="Results">5명 모두 과제 4개를 끝까지 마쳤습니다.</Title>
    <div className="g-res b-in">
      <div className="facts">
        <section><Ic n="approve" c="s96" /><div><p className="tg">과제 성공률</p><p className="t"><K t="5명이 과제 4개를 모두 마쳤고|시간 초과는 0건이었습니다." /></p></div></section>
        <section><Ic n="sparkle" c="s96" /><div><p className="tg">만족도</p><p className="t"><K t="10문항 평균은|5점 만점에 4.4점입니다." /></p></div></section>
        <p className="who"><K t="한림대학교 교수와 동해시 공무원|5명이 참여했습니다." /></p>
      </div>
      <div className="bars">
        <p className="tg">문항별 점수</p>
        {SCORES.map(([k, v]) => <div key={k} className={`r${v === 4.8 ? ' hi' : v === 3.6 ? ' lo' : ''}`}><span>{k}</span><i><i style={{ width: `${(v / 5) * 100}%` }} /></i><b>{v.toFixed(1)}</b></div>)}
      </div>
    </div>
  </V>
);

// ───── 공동창의 ─────
const CO_MAIN = [
  ['av-prof', '한림대학교', '유재용 교수', '지적 14건', '“정답지가 있어야지 사실 우리가 학습이 되는 거잖아요.”', ['라벨링 지침과 정답지 제작', '판정 기준표 6차원 도입', '같은 서류 5회 반복 판독 시험'], '고친 화면으로 사용성 평가 참여'],
  ['av-dev', 'SafetyNevi', '이상혁 개발자', '지적 22건', '“발령 도중 새로고침하면 다시 평시로 돌아갑니다.”', ['발령 상태 서버 저장', '도우미별 서명 링크', '미배정자 소방 지원 요청 단계'], '“짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.”'],
  ['av-official', '망상동 행정복지센터', '배종수 주무관', '지적 11건', '“만약에 연락이 안되면 더 이상 할 방도가 없죠”', ['대체 도우미 없을 때 다음 할 일 선택', '명부 확인자에 통장과 반장 추가', '발령 판단 순서 명시'], '고친 화면으로 사용성 평가 과제 4개 완료'],
];
const CO_MORE = [
  ['한림대학교 방기석 교수', '도우미 수락 확정과 거절 불이익 없음 안내'],
  ['동해시청 안전과 이주영 주무관', '요청 차량과 확정 차량 분리 계산'],
  ['한국척수장애인협회 임형빈 담당자', '휠체어 특장차 운전자 1명 조건'],
  ['사단법인 오픈넷', '3단 동의서와 민감정보 별도 동의'],
  ['경상국립대학교 문기준 개발자', '승하차 시간 3단계 비교'],
  ['김현규 개발자', '계산 기준일과 규칙 판 표시'],
  ['동해시노인종합복지관 사회복지사', '수락 도우미 전용 탑승 메모'],
];
export const CoCreate = () => (
  <V id="v-cocreate">
    <Title eye="Co-Creation">화면을 본 10곳의 의견으로 고치고 다시 확인받았습니다.</Title>
    <div className="g-co b-in">
      <div className="main">
        {CO_MAIN.map(([av, org, who, cnt, q, fixes, re]) => (
          <section key={who}>
            <header><Ic n={av} c="s72" /><div><span>{org}</span><b>{who}</b></div><em>{cnt}</em></header>
            <p className="q">{q}</p>
            <ul>{fixes.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="re"><em>다시 확인</em>{re}</p>
          </section>
        ))}
      </div>
      <div className="more">
        <p className="tg">함께 고친 7곳</p>
        <ul>{CO_MORE.map(([who, fix]) => <li key={who}><span>{who}</span><b>{fix}</b></li>)}</ul>
      </div>
    </div>
  </V>
);

// ───── 의견 반영 ─────
const FEED = [
  ['한림대학교 유재용 교수', '3학년에 이 정도 수준이면 아주 훌륭한 겁니다. (중략) 이거를 알려면은 정답지가 있어야 돼요.', '정답지와 판정 기준표 도입'],
  ['SafetyNevi 이상혁 개발자', '짧은 시간에 이렇게 많이 반영하셨다니 놀랍습니다.', '미배정자 소방 지원 요청 단계'],
  ['충북대학교 행정학과 이주호 교수', '본 시스템 개발 자체는 매우 유용하다고 생각합니다.', '취약계층 보호 중심 첫 화면 문장'],
  ['김현규 개발자', '미리의 출처 표는 제가 본 학생 기획서 가운데 가장 꼼꼼합니다.', '계산 기준일과 규칙 판 표시'],
  ['디멘시아뉴스 황교진 기자', '누가 환자를 직접 찾아가 대피를 도울 것인지까지 연결되는 시스템이 필요합니다.', '평소 돌봄 담당자 동행 연락 표시'],
  ['창신대학교 간호학과 김순희 교수', '실제 개발이 잘 되면 활용도가 매우 높다고 생각합니다.', '도우미 이동 중단과 119 연결 화면'],
];
export const VoiceToDesign = () => (
  <V id="v-voice-design">
    <Title eye="Feedback Loop">전문가와 기관의 의견을 계산 규칙과 화면에 반영했습니다.</Title>
    <div className="g-feed b-in">
      <div className="hd"><span>들은 의견</span><span /><span>반영한 개선</span></div>
      {FEED.map(([who, q, c]) => (
        <div key={who} className="row"><div className="v"><p>“{q}”</p><cite>{who}</cite></div><Arrow len={64} /><b>{c}</b></div>
      ))}
    </div>
  </V>
);

// ───── 임팩트 ─────
export const Impact = () => (
  <V id="v-impact">
    <Title eye="Impact">모자란 차와 사람을 평소에 알아 산불 전에 채웁니다.</Title>
    <div className="g-imp b-in">
      <div className="steps">
        {[['현재 차량 39대', '이동 불가 291명'], ['추천 배정만 적용', '이동 불가 267명'], ['승용차 20대 사전 협약', '이동 불가 0명']].flatMap(([k, v], i) => [
          ...(i ? [<Arrow key={`a${i}`} len={80} />] : []),
          <div key={k} className={`st${i === 2 ? ' on' : ''}`}><p className="tg">{k}</p><b>{v}</b></div>,
        ])}
      </div>
      <p className="basis">동해 대피 구역 12개 마을 재가 요양 주민 848명을 공개 통계로 추정해 계산했습니다.</p>
      <div className="who">
        {[['av-official', '동해시와 소방', ['협약할 차 대수를 평소에 정합니다.', '소방은 구조 대상을 기한 전에 위치와 함께 받습니다.']], ['av-elder', '주민과 도우미', ['설치와 조작 없이 이동 지원을 미리 확인합니다.', '도우미는 본인 배정만 보고 불이익 없이 수락 여부를 정합니다.']], ['av-taxi', '운수회사와 돌봄 기관', ['택시와 버스 회사와 요양시설이 필요 대수를 평시에 확인합니다.', '확인한 대수로 시와 사전 협약을 협의합니다.']]].map(([ic, k, v]) => (
          <section key={k}><h3><Ic n={ic} c="s56" />{k}</h3>{v.map((t) => <p key={t}>{t}</p>)}</section>
        ))}
      </div>
    </div>
  </V>
);

// ───── 확산 계획과 다음 확장 ─────
export const Scale = () => (
  <V id="v-scale">
    <Title eye="Next Steps">동해시 훈련에서 시작해 강원 18개 시군으로 넓힙니다.</Title>
    <div className="g-scale b-in">
      <div className="road">
        <p className="cap">확산 계획</p>
        <ol>
          {[['동해시 탁상 훈련에서|훈련 발령 시범 운영', ''], ['공공기관용 클라우드로 옮기고|차량 사전 협약 체결', '보안인증 CSAP'], ['강원 동해안|산불 위험 시군으로 확대', '2027 한림 G-Lab@동해 연구과제와 연계'], ['강원 18개 시군에|같은 방식 적용', '']].flatMap(([k, v], i) => [
            ...(i ? [<Arrow key={`a${i}`} len={48} />] : []),
            <li key={k}><em>{String(i + 1).padStart(2, '0')}</em><b><K t={k} /></b>{v ? <span>{v}</span> : null}</li>,
          ])}
        </ol>
      </div>
      <div className="next">
        <p className="cap">다음 확장</p>
        <div className="cols">
          {[['doc', '명부 연계', '개인정보 영향 검토 뒤|읍면동 명부 연계', '동해시'], ['car', '차량 협약', '공용차량과 기관 차량과|교통 부서 요청 차량의|약속 여부와 협약 규모', '동해시 교통 담당'], ['shield', '정원 설정값', '소방과 요양시설 협의로|정원과 탑승 시간 갱신', '동해소방서와 요양시설'], ['sparkle', 'AI 판독', '전문가 라벨을 더한 정답 확대와|판정 기준표 고도화', '개발팀과 자문 전문가']].map(([ic, k, v, who]) => (
            <section key={k}><Ic n={ic} c="s72" /><b>{k}</b><p><K t={v} /></p><em><span>협의할 곳</span>{who}</em></section>
          ))}
        </div>
      </div>
    </div>
  </V>
);

// ───── 배운 점 ─────
export const Lessons2 = () => (
  <V id="v-lessons">
    <Title eye="Lessons Learned">미리를 만들며 얻은 4가지</Title>
    <ol className="g-les b-in">
      {[
        ['Real Users', '실제 담당자가 쓰는 서비스까지 끌고 간 과제', '수업 과제로 시작했지만 자문과 검토 53곳을 거쳤고 동해시 공무원이 사용성 평가에 직접 참여했습니다. 실제로 쓸 사람의 업무 순서에 맞춰 고칠 때 화면이 달라진다는 점을 직접 겪었습니다.'],
        ['Reframing', '기관 사이의 약속까지 설계한 서비스', '처음에는 차와 사람이 모자란 문제라고 봤지만 사람과 차는 이미 정해져 있었고 실제로 올지 확인하는 약속이 없었습니다. 그래서 화면보다 산불 전 약속 4가지를 먼저 설계했습니다.'],
        ['Responsible AI', 'AI가 결정하지 않게 만든 설계', 'AI는 서류와 소식을 읽고 근거 문구만 내며 계산과 확정은 규칙과 담당자가 맡도록 나눴습니다. 애매하면 무거운 등급으로 계산하게 해 실제보다 가볍게 판정한 사람이 두 시험 모두 0명이었습니다.'],
        ['Validation', '수업 밖에서 다시 검증받은 결과', '같은 서비스로 629팀이 참가한 대회에서 서비스 개발 부문 특별상을 받았습니다. 반복해서 고친 과정이 결과로 이어졌다는 점을 확인했습니다.'],
      ].map(([eye, k, v]) => (
        <li key={k}><div><p className="tg">{eye}</p><b>{k}</b></div><p>{v}</p></li>
      ))}
    </ol>
  </V>
);

// ───── 자문과 검토 ─────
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
    <div className="g-con b-in">
      {[[3], [0, 1], [4, 2], [6, 5]].map((col, ci) => (
        <div key={ci} className={`col c${ci}`}>
          {col.map((gi) => {
            const [g, av, items] = CONTRIB[gi];
            return (
              <section key={g}>
                <h3><Ic n={av} c="s48" />{g}<span>{items.length}</span></h3>
                <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            );
          })}
        </div>
      ))}
    </div>
  </V>
);
