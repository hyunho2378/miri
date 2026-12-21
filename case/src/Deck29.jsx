// 예전 장(Deck25와 Deck26)을 Deck28과 같은 디자인 규칙으로 다시 그린 장.
// 회색 면과 글 카드 반복을 쓰지 않고 여백과 글자 위계와 열 맞춤으로 나눈다. 그림자는 사진과 화면 캡처에만 쓴다.
import { SiteLive } from './SiteLive.jsx';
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
        <dl>
          <div><dt>Policy</dt><dd><K t="동해시는 거동이 불편한 주민마다|1대1 도우미를 정해 두는 대피 정책 운영" /></dd></div>
          <div><dt>Who</dt><dd>거동이 불편해 혼자 대피하지 못하는 재난취약자</dd></div>
          <div><dt>How</dt><dd>통반장과 자율방재단원을 주민마다 1대1로 지정</dd></div>
          <div><dt>Service</dt><dd className="sv"><K t="도와줄 사람과 차를 산불 전에 약속받고|모자란 수를 미리 계산하는 서비스 미리" /></dd></div>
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
          <p className="pv"><K t="동 재난 담당자에게 필요한 일은|불이 나기 전 올 사람과 차를 약속받고|모자란 수를 미리 파악" /></p>
          <p className="why"><K t="사람도 차도 미리 약속하지 않아|산불이 난 뒤 부탁해 봐야 아는 구조" /></p>
        </div>
      </div>
      <ol className="hm">
        {['어떻게 하면 옮기지 못할 사람이|몇 명인지 미리 알 수 있을까?', '어떻게 하면 안 오는 사람이 있어도|다음 사람을 바로 찾을 수 있을까?', '어떻게 하면 사람과 기관이|미리 약속을 맺을 수 있을까?'].map((h, i) => (
          <li key={h}><p className="tg">HMW {nn(i)}</p><p className="q"><K t={h} /></p></li>
        ))}
      </ol>
    </div>
  </V>
);

// ───── 12. 21. What If: 공유회 슬라이드(발산 01, 02)의 산불 장면 8개와 거기서 나온 아이디어 ─────
const WIF = [
  ['밤이나 휴일에|불이 난다면?', '시간대별 다시 계산'],
  ['정해 둔 도우미가|답하지 않는다면?', '10분 무응답 시 다음 도우미 교체'],
  ['끝까지|차가 모자란다면?', '소방 지원 요청'],
  ['타고 내리는 데|더 오래 걸린다면?', '승하차 시간 비교'],
  ['휠체어에 앉은 채|타야 한다면?', '휠체어 특장차 조건'],
  ['보호자가 없거나|반려동물이 있다면?', '훈련 장면 추가'],
  ['몸 상태가|지난달과 달라졌다면?', '현장 소식 알림'],
  ['이동 중에|의식이 흐려진다면?', '긴급 119 신고 화면'],
];
export const WhatIf = () => (
  <V id="v-whatif">
    <Title eye="What If">산불 당일 벌어질 수 있는 상황에서 떠올린 기능 아이디어</Title>
    <div className="g-wif b-in">
      <ol>
        {WIF.map(([q, a], i) => (
          <li key={q}><p className="tg">What If {nn(i)}</p><p className="q"><K t={'만약 ' + q} /></p><p className="a">{a}</p></li>
        ))}
      </ol>
    </div>
  </V>
);

// ───── 수렴: 열마다 가운데 정렬, 위 아이디어와 아래 대체 방법을 원선으로 잇고 모든 열의 줄 높이를 맞춘다 ─────
export const Converge = () => (
  <V id="v-converge">
    <Title eye="Convergence">기준에 맞지 않은 아이디어와 대체 방법</Title>
    <div className="g-conv b-in">
      <p className="crit">바람직성과 실현 가능성과 지속 가능성 3가지 기준</p>
      <div className="cols">
        {[
          ['가명정보로 명부 계산', '지속 가능성', '가명정보 특례|적용이 어렵다는 안내', '본인 동의서로|정보 수집'],
          ['택시와 버스를|확정 차량으로 계산', '바람직성', '협약 없이 산불 뒤에야 요청해|도착 여부 불확실', '협약 차량만 확정|요청 차량은 따로 계산'],
          ['주민 개인 차량 등록', '실현 가능성', '산불 당일 운행 의무가 없어|계산 대상 제외', '운행을 약속한|협약 승용차로 계산'],
          ['AI가 차량과|도우미 직접 배정', '바람직성', '담당자가 원문 대조 뒤|확정 필요', 'AI는 서류 판독만 담당|배정은 계산 규칙으로'],
        ].map(([idea, c, why, to]) => (
          <section key={idea}>
            <em className="tg">{c}</em>
            <div className="cbox"><b className="idea"><K t={idea} /></b><p className="why"><K t={why} /></p></div>
            <span className="ld" />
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
    <Title eye="Solution">산불이 나기 전에 미리 맺어 두는 약속 4가지</Title>
    <div className="g-prom b-in">
      {[
        ['도우미', '도와줄 이웃에게 평소 동의를 받아|불이 나면 올 사람을 미리 확정', '지정된 도우미의 출동 여부를 산불 발생 뒤에 확인했습니다.', 'helper'],
        ['차량', '택시 운송조합과 평소 협약을 맺어|불이 나면 승용차 20대 지원', '교통 부서가 재난 발생 뒤에 요청해 도착 대수가 불확실했습니다.', 'taxi'],
        ['몸 상태', '요양보호사와 상태 변화 보고를 약속해|명부 이송 등급을 늘 최신으로 유지', '요양보호사와 생활지원사가 아는 변화가 명부에 반영되지 않았습니다.', 'pulse'],
        ['소방', '소방서와 사전 인계를 약속해|옮기지 못할 주민을 불이 닿기 전 전달', '옮기지 못한 주민을 발령 뒤에야 소방에 전달했습니다.', 'firetruck'],
      ].map(([k, to, , ic], i) => (
        <section key={k}>
          <Ic n={ic} c="s120" />
          <div>
            <p className="tg">{nn(i)} {k}</p>
            <b><K t={to} /></b>
          </div>
        </section>
      ))}
    </div>
  </V>
);

// ───── AI 전과 후 ─────
const BA = [
  ['요양보호사의 전화로 상태 변화 전달', '요양보호사와 생활지원사의 글이나 음성 보고'],
  ['담당자가 서류와 통화 내용을 1건씩 명부에 수기 입력', 'AI가 보고를 받아 적고 바뀐 이송 등급과 근거 문구 추출'],
  ['1년에 1번 문서가 내려올 때만 명단 보충', '담당자가 원문과 대조한 뒤 명부 반영'],
];
export const AIBefore = () => (
  <V id="v-ai-ba">
    <Title eye="Before & After">손으로 옮겨 적던 명부에서 AI 판독과 즉시 재계산 명부로 전환</Title>
    <div className="g-ba b-in">
      <div className="hd"><span /><p>Before<span>AI 없이 손으로 옮겨 적던 방식</span></p><span /><p className="af">After<span>보고가 올 때마다 AI가 읽는 방식</span></p></div>
      {BA.map(([a, b], i) => (
        <div key={a} className={`row${i === 1 ? ' ai' : ''}`}><em>{nn(i)}</em><p>{a}</p><Arrow len={64} /><p className="b">{b}</p></div>
      ))}
      <div className="row res"><em>결과</em><p className="bad"><K t="상태가 나빠진 분이 “보행 가능”으로 남아|부족한 차 사전 파악 불가" /></p><Arrow len={64} /><p className="good"><K t="명부에 반영하면|마을별 부족분 즉시 재계산" /></p></div>
    </div>
  </V>
);

// ───── AI 기능: 거동 변화 보고 ─────
export const AINotes = () => (
  <V id="v-ai-notes">
    <Title eye="AI Feature">요양보호사의 음성 보고로 바뀐 몸 상태를 명부에 바로 반영</Title>
    <div className="g-notes b-in">
      <figure className="shot"><img src="/v3/notes-ai2.jpg" alt="현장 소식 화면: 보고에서 AI가 찾은 근거 문구와 부축에서 휠체어로 바뀐 등급" /><SiteLive path="/console/notes" play="notes" crop={{ x: 668, y: 174, w: 712 }} title="현장 소식 화면" /><figcaption>현장 소식 화면: AI가 제안한 등급 변경</figcaption></figure>
      <ol>
        <li><p className="tg">음성 보고</p><p><K t="요양보호사가 현장에서 말로 보고|CLOVA Speech가 바로 받아 적음" /></p></li>
        <li className="ai"><p className="tg"><Ic n="sparkle" c="s40" />AI 판단</p><p><K t="“혼자 서지 못하세요”에서|부축을 휠체어로 바꾸자고 제안" /></p></li>
        <li><p className="tg">담당자 반영</p><p><K t="확인 뒤 명부 반영과 부족분 재계산|등급을 낮추는 보고는 직접 확인" /></p></li>
      </ol>
    </div>
  </V>
);

// ───── AI 역할 ─────
export const AIWhy = () => (
  <V id="v-ai-why">
    <Title eye="AI Role">개인정보를 가린 뒤 AI가 손글씨 서류의 이송 등급 판독</Title>
    <div className="g-why b-in">
      <figure className="shot"><img src="/v3/ai-intake2.jpg" alt="서류 읽기 화면: 서류 사진 속 근거 문구와 AI가 읽은 이송 등급 대조" /><SiteLive path="/console/intake" play="intake" crop={{ x: 236, y: 120, w: 1150 }} title="서류 읽기 화면" /><figcaption>서류 읽기 화면</figcaption></figure>
      <div className="roles">
        {[['개인정보 가림', 'shield', '이름과 주소, 연락처 삭제', '글자를 읽은 뒤 개인정보를 지우고|지운 글만 언어 모델에 전달'], ['AI 판독', 'sparkle', '손글씨 서류의 이송 등급', '네이버 CLOVA가 손글씨를 읽고|도보, 부축, 휠체어, 침상 중 등급 제시'], ['담당자 확정', 'approve', '원본 대조 뒤 명부 반영', '근거 문장을 원본과 맞춰 보고|확인하면 부족분 바로 재계산']].map(([t, ic, k, v], i) => (
          <section key={t} className={i === 1 ? 'ai' : ''}>
            <Ic n={ic} c="s96" />
            <div><p className="tg">{t}</p><b>{k}</b><p><K t={v} /></p></div>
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
      <Title eye="AI Pipeline">이름과 주소를 지운 글만 언어 모델로 보내는 서류 판독 순서</Title>
      <div className="g-pipe b-in">
        <ol>
          {AI2.steps.map((st, i) => (
            <li key={st.t} className={`z-${st.zone}`}>
              <div className="cd">
                <p className="stg">{i + 1}단계</p>
                <p className="zn">{zone[st.zone]}</p>
                <Ic n={['scan', 'mask', 'shield', 'split', 'sparkle', 'search', 'approve'][i]} c="s72" />
                <b>{st.t}</b>
                <p><K t={st.v} /></p>
              </div>
              {st.f ? <p className="stop"><em>멈춤 조건</em>{st.f}</p> : <span className="stop-none" />}
            </li>
          ))}
        </ol>
        <div className="facts">
          <p><Ic n="mask" c="s48" /><span><K t="판독한 서류 26장 중|언어 모델로 넘어간 개인정보 0건" /></span></p>
          <p><Ic n="search" c="s48" /><span><K t="원문에 없는 근거 문구는|등급을 비우고 담당자 확인으로 전달" /></span></p>
        </div>
      </div>
    </V>
  );
};

// ───── 사용성 평가 계획 ─────
export const EvalPlan = () => (
  <V id="v-eval-plan">
    <Title eye="Usability Test">처음 보는 사용자의 핵심 과제 4개 단독 수행 평가</Title>
    <div className="g-plan b-in">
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
    <Title eye="Results">참여자 5명 전원의 과제 4개 완료</Title>
    <div className="g-res b-in">
      <div className="facts">
        <section><Ic n="approve" c="s96" /><div><p className="tg">과제 성공률</p><p className="t"><K t="5명 전원 과제 4개 완료|시간 초과 0건" /></p></div></section>
        <section><Ic n="sparkle" c="s96" /><div><p className="tg">만족도</p><p className="t"><K t="10문항 평균|5점 만점에 4.4점" /></p></div></section>
        <p className="who"><K t="한림대학교 교수와 동해시 공무원|5명 참여" /></p>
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
  ['av-prof', '한림대학교', '유재용 교수', '', '“똑같은 인풋을 넣었으면은|똑같은 결과가 나와야 되잖아”', ['서류마다 맞는 이송 등급을 적은 예시 답안', '판정 기준표 6차원 도입', '같은 서류를 5번 읽혀 결과가 같은지 시험'], '고친 화면으로 사용성 평가 참여'],
  ['av-dev', 'SafetyNevi', '이상혁 개발자', '', '“발령 도중 새로고침하면|다시 평시로 돌아갑니다.”', ['발령 상태 서버 저장', '도우미별 서명 링크', '미배정자 소방 지원 요청 단계'], '고친 화면 검토'],
  ['av-official', '망상동 행정복지센터', '배종수 주무관', '', '“공무원들이 처음 사용하기 쉽게|설명할 수 있어야 해요”', ['화면별 코치마크 안내 추가', '대체 도우미 없을 때 다음 할 일 선택', '발령 판단 순서 명시'], '고친 화면으로 사용성 평가 과제 4개 완료'],
];
const CO_MORE = [
  ['한림대학교 방기석 교수', '도우미 수락 확정과 거절 불이익 없음 안내'],
  ['동해시청 안전과 이주영 주무관', '요청 차량과 확정 차량 분리 계산'],
  ['한국척수장애인협회 임형빈 담당자', '휠체어 특장차 운전자 1명 조건'],
  ['사단법인 오픈넷', '3단계 동의서와 건강 정보 별도 동의'],
  ['경상국립대학교 문기준 개발자', '승하차 시간 3단계 비교'],
  ['김현규 개발자', '계산 기준일과 규칙 판 표시'],
  ['동해시노인종합복지관 사회복지사', '수락 도우미 전용 탑승 메모'],
];
export const CoCreate = () => (
  <V id="v-cocreate">
    <Title eye="Co-Creation">공동창의로 현장과 전문가가 함께 다듬은 계산 규칙과 화면</Title>
    <div className="g-co b-in">
      <div className="main">
        {CO_MAIN.map(([av, org, who, cnt, q, fixes]) => (
          <section key={who}>
            <header><Ic n={av} c="s72" /><div><span>{org}</span><b>{who}</b></div></header>
            <p className="q"><K t={q} /></p>
            <ul>{fixes.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        ))}
      </div>
      <div className="more">
        <p className="tg">추가 자문 반영 기능</p>
        <ul>{CO_MORE.map(([who, fix]) => <li key={who}><span>{who}</span><b>{fix}</b></li>)}</ul>
      </div>
    </div>
  </V>
);

// ───── 의견 반영 ─────
const FEED = [
  ['한림대학교 유재용 교수', 'AI 판정이 맞는지 가릴 정답지 부재', '정답지와 판정 기준표 도입'],
  ['SafetyNevi 이상혁 개발자', '발령 도중 새로고침 시 평시 화면으로 복귀', '발령 상태 서버 저장'],
  ['망상동 행정복지센터 배종수 주무관', '도우미와 연락이 끊겼을 때의 대책 부재', '대체 도우미 없을 때 다음 할 일 선택'],
  ['동해시청 안전과 이주영 주무관', '요청한 차량과 실제 확보한 차량의 구분 부재', '요청 차량과 확정 차량 분리 계산'],
  ['한국척수장애인협회', '휠체어 특장차의 운전자 조건 누락', '휠체어 특장차 운전자 1명 조건'],
  ['디멘시아뉴스 황교진 기자', '환자를 직접 찾아가 대피를 도울 사람까지의 연결 필요', '평소 돌봄 담당자 동행 연락 표시'],
];
export const VoiceToDesign = () => (
  <V id="v-voice-design">
    <Title eye="Feedback Loop">전문가와 기관의 피드백을 계산 규칙과 화면에 반영</Title>
    <div className="g-feed b-in">
      <div className="hd"><span>피드백 내용</span><span /><span>반영한 개선</span></div>
      {FEED.map(([who, q, c]) => (
        <div key={who} className="row"><div className="v"><p>{q}</p><cite>{who}</cite></div><Arrow len={64} /><b>{c}</b></div>
      ))}
    </div>
  </V>
);

// ───── 실현 가능성 ─────
const FEAS = [
  ['한림대학교 데이터사이언스학부 유재용 교수', '정답지와 판정 기준표, 반복 판독으로|AI 판독 신뢰도 입증 가능'],
  ['김현규 개발자', '공공데이터 표 번호와 기준일까지 밝힌 출처|그대로 인용 가능한 수준'],
  ['경상국립대학교 문기준 개발자', '주행 시간과 승하차 시간 계산|일반적인 경우 문제없이 동작'],
  ['SafetyNevi 이상혁 개발자', '도우미 화면과 배정 문자,|미배정자 소방 지원 요청 단계의 완성도'],
  ['망상동 행정복지센터 배종수 주무관', '미리 자료와 공식 행정 명단의|상호 보완 가능'],
  ['카카오모빌리티', '예상 길찾기 호출량|무료 이용량 안에서 운영 가능'],
  ['한림대학교 이재화 교수', '학생 프로젝트 규모에서|정해 둔 규칙으로 배정하는 방식이 현실적'],
  ['한림대학교 최정원 교수', '현장 작동에 필요한 기본 항목|이미 갖춘 구성'],
  ['충북대학교 행정학과 이주호 교수', '취약계층 보호 목적의 시스템|개발 자체의 높은 유용성'],
  ['창신대학교 간호학과 김순희 교수', '실제 개발 시 높은 활용도|상태 악화 때 119 연계로 대응'],
  ['세명대학교 나영우 교수', '시나리오 장면 6개 모두|현장에서 타당한 상황'],
  ['사단법인 오픈넷', '도우미 화면에서 불필요한 개인정보 노출 없음|주소와 보조기구 정보만 제공'],
];
export const Feasibility = () => (
  <V id="v-feas">
    <Title eye="Feasibility">자문 전문가 평가로 본 미리의 실현 가능성</Title>
    <div className="g-feas2 b-in">
      {FEAS.map(([who, q]) => (
        <section key={who}><p><K t={q} /></p><cite>{who}</cite></section>
      ))}
    </div>
  </V>
);

// ───── 임팩트 ─────
const IMP = [
  ['기존 배정', '지정된 도우미와 현재 차량 39대 그대로', '이동 불가 291명', ''],
  ['추천 배정', '대피 기한 안에 닿는 도우미와 차로 다시 짝짓기', '이동 불가 267명', ''],
  ['사전 협약', '남은 인원 기준 승용차 20대 평시 협약', '이동 불가 0명', 'on'],
];
export const Impact = () => (
  <V id="v-impact">
    <Title eye="Impact">추천 배정 뒤 남는 부족분의 평시 협약 대수 전환</Title>
    <div className="g-imp2 b-in">
      <div className="st">
        {IMP.flatMap(([k, d, v, c], i) => [
          i ? <Arrow key={k + 'a'} len={120} /> : null,
          <section key={k} className={c}><p className="tg">{k}</p><p className="d">{d}</p><b>{v}</b></section>,
        ])}
      </div>
      <p className="band">추천 배정 뒤 남는 267명, 산불 전 협약 차량 대수의 근거</p>
      <p className="basis">계산 기준: 동해 대피 구역 12개 마을 재가 요양 주민 848명(공개 통계 추정)</p>
    </div>
  </V>
);

// ───── 확산 계획과 다음 확장 ─────
const SPREAD = [['동해시 탁상 훈련에서|훈련 발령 시범 운영', ''], ['공공기관용 클라우드 이전과|차량 사전 협약 체결', '보안인증 CSAP'], ['강원 동해안 산불|위험 시군으로 확대', '2027 한림 G-Lab@동해 연구과제와 연계'], ['강원 18개 시군에|같은 방식 적용', '']];
const EXT = [['doc', '명부 연계', '개인정보 영향 검토 뒤|읍면동 명부 연계', '동해시'], ['car', '차량 협약', '공용차량과 기관 차량의|약속 여부와 협약 규모', '동해시 교통 담당'], ['shield', '정원 설정값', '소방과 요양시설 협의로|정원과 탑승 시간 갱신', '동해소방서와 요양시설'], ['sparkle', 'AI 판독', '전문가 라벨 정답 확대와|판정 기준표 고도화', '개발팀과 자문 전문가']];
const GAIN = [
  ['av-official', '동해시', ['산불 전 마을별 이동 불가 인원과 부족 차량 파악', '이송 기록 기반 다음 해 협약 대수 산정']],
  ['av-fire', '소방', ['옮기지 못할 주민의 위치와 이송 등급 사전 인수', '침상과 휠체어 등 필요 장비 출동 전 준비']],
  ['av-elder', '주민과 도우미', ['앱 설치 없이 문자로 데리러 올 사람과 차 확인', '도우미의 불이익 없는 수락과 거절']],
  ['av-taxi', '운수회사와 돌봄 기관', ['필요 차량 대수 평시 확인과 사전 협약', '돌봄 기관 보고의 명부 등급 즉시 반영']],
];
export const Scale = () => (
  <V id="v-scale">
    <Title eye="Next Steps">동해시 훈련에서 시작해 강원 18개 시군으로 확산</Title>
    <div className="g-scale2 b-in">
      <section>
        <p className="cap">이해관계자별 기대 효과</p>
        <ol className="cards">{GAIN.map(([ic, k, v]) => <li key={k}><Ic n={ic} c="s48" /><div><b>{k}</b>{v.map((x) => <p key={x}>{x}</p>)}</div></li>)}</ol>
      </section>
      <section>
        <p className="cap">확산 계획</p>
        <ol>{SPREAD.map(([k, v], i) => <li key={k}><em>{String(i + 1).padStart(2, '0')}</em><div><b><K t={k} /></b>{v ? <span>{v}</span> : null}</div></li>)}</ol>
      </section>
      <section>
        <p className="cap">확장</p>
        <ol>{EXT.map(([ic, k, v, who]) => <li key={k}><Ic n={ic} c="s48" /><div><b>{k}</b><p><K t={v} /></p><span>협의 기관: {who}</span></div></li>)}</ol>
      </section>
    </div>
  </V>
);

// ───── 배운 점 ─────
export const Lessons2 = () => (
  <V id="v-lessons">
    <Title eye="Lessons Learned">미리를 만들며 배운 점</Title>
    <ol className="g-les2 b-in">
      {[
        ['Field', '현장에서 찾은 진짜 문제', '차와 사람 부족이라는 처음 가설과 달리|도우미가 오지 않을 때의 대책 부재 확인'],
        ['Public-Private', '민관협력의 어려움', '기관마다 다른 업무 절차와 자료 공개 범위|명부 같은 개인정보 접근의 제약'],
        ['Real Needs', '담당자가 진짜 원하는 것', '새 화면보다 기존 업무 순서에 맞는 도구|연락이 끊겼을 때 바로 할 수 있는 다음 행동'],
        ['Domain', '도메인 지식의 학습', '장기요양 등급과 대피 기한, 특장차 조건 같은|재난과 돌봄 지식 없이는 완성도 확보 불가'],
      ].map(([eye, k, v]) => (
        <li key={k}><div className="in"><p className="tg">{eye}</p><b>{k}</b><p className="d"><K t={v} /></p></div></li>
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

// ───── 실제 화면(피그마 담당자 화면 장 형식) ─────
const SCRS = [
  ['scr-dash', 'Dashboard', '현황판의 이동 불가 인원과 오늘 할 일', [['/v3/live/d1.jpg', '시 담당자 컴퓨터 현황판', '맨 위 이동 불가 인원과 마을별 그래프, 처리할 일', 0, ['/console', 'dash']], ['/v3/phone-dong.webp', '동 담당자 휴대폰', '담당 동 대상자와 오늘 할 일', 1, ['/m/f', 'dong']]]],
  ['scr-intake', 'AI Reading', 'AI가 읽은 이송 등급을 담당자가 원본과 맞춰 보고 확정', [['/v3/live/i2.jpg', '서류 읽기 화면', 'AI가 찾은 근거 문장을 서류 원본과 비교', 0, ['/console/intake', 'intake']], ['/v3/live/i2-ai.jpg', 'AI 판독 결과', '읽지 못한 글씨는 휠체어로 계산하고 담당자가 확인', 2, ['/console/intake', 'intake-ai', { x: 942, y: 212, w: 436 }]]]],
  ['scr-dispatch', 'Dispatch to Handover', '훈련 발령 뒤 배정표 발송과 차를 구하지 못한 주민 소방 인계', [['/v3/live/p2.jpg', '발령 운영 화면', '기존 배정 대비 추천 배정 확인', 0, ['/console/dispatch', 'dispatch']], ['/v3/phone-assign.webp', '도우미 배정 알림', '만날 곳과 기한 확인', 1, ['/m/h/demo', 'assign', null, 1800]]]],
  ['scr-helper', 'Helper Mobile', '문자 링크 기반 도우미 배정 수락과 이송 보고', [['/v3/phone-consent.webp', '참여 동의', '거절해도 불이익 없음 안내', 1, ['/m/h/demo', 'consent']], ['/v3/phone-helper.webp', '배정 확인', '만날 곳과 기한, 대상자 정보', 1, ['/m/h/demo', 'assign', null, 1800]], ['/v3/phone-accepted.webp', '이송 보고', '출발과 도착, 인계 버튼', 1, ['/m/h/demo', 'report', null, 3600]]]],
];
export const Screens = () => SCRS.map(([id, eye, t, shots]) => (
  <V key={id} id={id}>
    <Title eye={eye}>{t}</Title>
    <div className={`g-scr b-in n${shots.length}`}>
      {shots.map(([src, k, v, ph, lv]) => (
        <figure key={src} className={ph === 1 ? 'ph' : ph === 2 ? 'pc ai' : 'pc'}>
          {ph === 1
            ? <div className="im"><div className="iphone"><div className="ip-scr"><img src={src} alt={k} />{lv ? <SiteLive path={lv[0]} play={lv[1]} kind="phone" title={k} delay={lv[3] || 0} /> : null}</div><img className="ip-bz" src="/v3/ip18pro_black.webp" alt="" width="900" height="1840" /></div></div>
            : <div className="im"><img src={src} alt={k} />{lv ? <SiteLive path={lv[0]} play={lv[1]} crop={lv[2]} title={k} /> : null}</div>}
          <figcaption><b>{k}</b><span>{v}</span></figcaption>
        </figure>
      ))}
    </div>
  </V>
));

// ───── 12. 21. 시연 장: Deliver 간지 바로 앞. 이 장에서 실제 서비스를 열어 시연한다 ─────
export const Demo = () => (
  <V id="v-demo2">
    <Title eye="Demo">담당자 컴퓨터와 도우미 휴대폰 실제 화면 시연</Title>
    <div className="g-demo b-in">
      <a className="dm-mock" href="https://miri-indol.vercel.app/demo" target="_blank" rel="noreferrer">
        <div className="dk"><img src="/v3/live/d1.jpg" alt="시 담당자 컴퓨터 현황판" /></div>
        <div className="iphone ph"><div className="ip-scr"><img src="/v3/phone-assign.webp" alt="도우미 배정 알림" /></div><img className="ip-bz" src="/v3/ip18pro_black.webp" alt="" width="900" height="1840" /></div>
      </a>
      <div className="dm-order">
        {[['평시', '부족분 계산과 서류 읽기'], ['현장', '현장 소식과 상황판'], ['발령', '추천 배정과 소방 인계'], ['문서와 휴대폰', '한글 공문과 도우미 수락']].map(([k, v], i) => (
          <p key={k}><em>{String(i + 1).padStart(2, '0')}</em><b>{k}</b><span>{v}</span></p>
        ))}
      </div>
    </div>
  </V>
);
