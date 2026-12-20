// 케이스 스터디 장 안 자동 재생 장면(?play=이름). 장이 보이는 동안 이 순서를 되풀이한다.
// 글자 찾기 규칙은 demoSteps.js와 같다. t.text: 버튼이나 항목 글자, t.in: 찾을 범위, t.exact: 전체 일치, t.sel: CSS 선택자
const P = '[data-tour="dispatch-primary"]'
const noDialog = () => !document.querySelector('[role="dialog"]')
const toNow = [
  { t: { text: '참여 동의하기' }, do: 'click', ms: 500 },
  { t: { text: '도보 지원' }, do: 'click', ms: 400 },
  { t: { text: '동의하고 시작' }, do: 'click', ms: 700 },
  { t: { text: '훈련 배정 받기' }, do: 'click', ms: 1200 }
]

export const EMBED_SCENES = {
  dash: { settle: 2200, hold: 2500, steps: [
    { t: { text: '부축 291', in: '[role="radio"]' }, do: 'click', ms: 2600 },
    { t: { text: '전체 291', in: '[role="radio"]' }, do: 'click', ms: 1600 },
    { t: { text: '처리할 일', in: 'main h2, main h3' }, do: 'point', ms: 2000 },
    { t: { text: '서류 확인 대기', in: 'main a, main button' }, do: 'point', ms: 1800 }
  ] },
  intake: { settle: 1800, hold: 3000, steps: [
    { t: { text: '서류 올리기', exact: true, in: 'main button' }, do: 'click', ms: 1200 },
    { t: { text: '개인정보 가림 후 AI 읽기에 동의', in: 'label' }, do: 'click', ms: 900 },
    { t: { text: '예시 서류 읽기', in: '[role="dialog"] button' }, do: 'click', ms: 400 },
    { until: noDialog, max: 15000, ms: 1200 },
    { t: { text: 'AI가 읽은 결과', in: 'main p, main span, main h2, main h3' }, do: 'point', ms: 3500 },
    { t: { text: '확인', exact: true, in: 'main button' }, do: 'click', ms: 2200 }
  ] },
  'intake-ai': { settle: 1800, hold: 2500, steps: [
    { t: { text: 'AI가 읽은 결과', in: 'main p, main span, main h2, main h3' }, do: 'point', ms: 2500 },
    { t: { text: '근거 문구', in: 'main p, main span, main div' }, do: 'point', ms: 2500 },
    { t: { text: '이송 등급', in: 'main label, main p, main span' }, do: 'point', ms: 2200 }
  ] },
  notes: { settle: 1200, hold: 3000, steps: [
    { t: { text: '천곡동 001', in: '[role="option"]' }, silent: true, ms: 1500 },
    { t: { text: 'AI가 읽은 결과', in: 'main p, main span, main h2, main h3' }, do: 'point', ms: 2500 },
    { t: { text: '근거 문구', in: 'main p, main span, main div' }, do: 'point', ms: 2200 },
    { t: { text: '명부에 반영', exact: true, in: 'main button' }, do: 'click', ms: 2600 }
  ] },
  dispatch: { settle: 1600, hold: 3000, clearServer: true, steps: [
    { t: { text: '1시간을 15초로', in: '[role="radio"], label' }, do: 'click', ms: 800 },
    { t: { sel: P }, do: 'click', ms: 2800 },
    { t: { sel: P }, do: 'click', ms: 3200 },
    { t: { sel: P }, do: 'click', ms: 2800 },
    { t: { text: '이송 진행 상황', in: 'main h2, main h3' }, do: 'point', ms: 7000 },
    { t: { text: '소방 지원', in: 'main button' }, do: 'click', max: 4000, ms: 2500 },
    { go: '/console/handover', ms: 4000 }
  ] },
  dong: { settle: 1500, hold: 2500, steps: [
    { t: { text: '동 담당자' }, do: 'click', ms: 2200 },
    { t: { text: '서류 확인' }, do: 'click', ms: 2400 },
    { back: true, ms: 1200 },
    { t: { text: '마을', exact: true }, do: 'click', ms: 2400 },
    { t: { text: '홈', exact: true }, do: 'click', ms: 1500 }
  ] },
  consent: { settle: 1500, hold: 2500, steps: [
    { t: { text: '참여 동의하기' }, do: 'click', ms: 1500 },
    { t: { text: '도보 지원' }, do: 'click', ms: 900 },
    { t: { text: '차량 지원' }, do: 'click', max: 1500, ms: 1500 },
    { t: { text: '동의하고 시작' }, do: 'point', ms: 1500 }
  ] },
  assign: { settle: 1500, hold: 2500, steps: [
    ...toNow.slice(0, 3),
    { t: { text: '훈련 배정 받기' }, do: 'click', ms: 2600 },
    { t: { text: '수락', exact: true }, do: 'click', ms: 2500 }
  ] },
  report: { settle: 1500, hold: 2500, steps: [
    ...toNow,
    { t: { text: '수락', exact: true }, do: 'click', ms: 1200 },
    { t: { text: '출발 완료' }, do: 'click', ms: 1200 },
    { t: { text: '확인 후 출발' }, do: 'click', ms: 1400 },
    { t: { text: '도착 완료' }, do: 'click', max: 3000, ms: 1300 },
    { t: { text: '탑승 완료' }, do: 'click', max: 3000, ms: 1300 },
    { t: { text: '인계 완료' }, do: 'click', max: 3000, ms: 2500 }
  ] }
}
