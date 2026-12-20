// 자동 시연 순서. 장면마다 첫 화면(go)과 누를 대상(t), 누른 뒤 머무는 시간(ms)을 적는다. 현황판에서 시작해 메뉴를 눌러 넘어간다. 전체 3분 안쪽.
// t.text: 버튼이나 항목 글자(aria-label 포함), t.in: 찾을 범위, t.exact: 글자 전체 일치, t.sel: CSS 선택자
const P = '[data-tour="dispatch-primary"]'
const noDialog = () => !document.querySelector('[role="dialog"]')

export const DEMO_SCENES = [
  {
    name: '현황판', go: '/console', settle: 2500,
    steps: [
      { t: { text: '부축 291', in: '[role="radio"]' }, do: 'click', ms: 2500 },
      { t: { text: '전체 291', in: '[role="radio"]' }, do: 'click', ms: 1500 },
      { t: { text: '부족분 계산', exact: true, in: 'main a' }, do: 'click', ms: 800 }
    ]
  },
  {
    name: '부족분 계산', link: '부족분 계산', go: '/console/shortage', settle: 3000,
    steps: [
      { t: { text: '승용차 1대 추가', in: '[role="option"]' }, do: 'click', ms: 4000 },
      { t: { text: '미확정 차량 11대 제외', in: '[role="option"]' }, do: 'click', ms: 4000 },
      { t: { text: '현재 차량 기준', in: '[role="option"]' }, do: 'click', ms: 3500 }
    ]
  },
  {
    name: '서류 읽기', link: '서류 읽기', go: '/console/intake', settle: 2000,
    steps: [
      { t: { text: '서류 올리기', exact: true, in: 'main button' }, do: 'click', ms: 1200 },
      { t: { text: '개인정보 가림 후 AI 읽기에 동의', in: 'label' }, do: 'click', ms: 900 },
      { t: { text: '예시 서류 읽기', in: '[role="dialog"] button' }, do: 'click', ms: 400 },
      { until: noDialog, max: 15000, ms: 1200 },
      { t: { text: 'AI가 읽은 결과', in: 'main p, main span, main h2, main h3' }, do: 'point', ms: 5000 },
      { t: { text: '확인', exact: true, in: 'main button' }, do: 'click', ms: 2500 }
    ]
  },
  {
    name: '현장 소식', link: '현장 소식', go: '/console/notes', settle: 2000,
    steps: [
      { t: { text: '천곡동 002', in: '[role="option"]' }, do: 'point', ms: 3500 },
      { t: { text: '명부에 반영', exact: true, in: 'main button' }, do: 'click', ms: 2500 }
    ]
  },
  {
    name: '상황판', link: '상황판', go: '/console/map', settle: 4000,
    steps: [
      { t: { text: '천곡동, 대상자', in: 'button, [role="button"]' }, do: 'click', max: 8000, ms: 4500 },
      { t: { text: '부곡동, 대상자', in: 'button, [role="button"]' }, do: 'click', ms: 4500 }
    ]
  },
  {
    name: '발령 운영', go: '/console/dispatch', settle: 1800,
    steps: [
      { t: { text: '1시간을 15초로', in: '[role="radio"], label' }, do: 'click', ms: 800 },
      { t: { sel: P }, do: 'click', ms: 3000 },
      { t: { sel: P }, do: 'click', ms: 3500 },
      { t: { sel: P }, do: 'click', ms: 3000 },
      { t: { text: '이송 진행 상황', in: 'main h2, main h3' }, do: 'point', ms: 9000 },
      { t: { text: '소방 지원', in: 'main button' }, do: 'click', max: 4000, ms: 2500 },
      { go: '/console/handover', ms: 4500 }
    ]
  },
  {
    name: '문서 센터', link: '문서 센터', go: '/console/workspace', settle: 2000,
    steps: [
      { t: { text: '협조 요청 공문', in: 'main button' }, do: 'click', ms: 3000 },
      { t: { text: '한글 미리보기', in: 'button' }, do: 'click', ms: 7000 },
      { t: { text: '한글로 저장', in: 'button' }, do: 'click', ms: 3000 }
    ]
  },
  {
    name: '도우미 휴대폰', go: '/m/h/demo', settle: 3500,
    steps: [
      { t: { text: '참여 동의하기' }, do: 'click', ms: 1200 },
      { t: { text: '도보 지원' }, do: 'click', ms: 800 },
      { t: { text: '동의하고 시작' }, do: 'click', ms: 1200 },
      { t: { text: '훈련 배정 받기' }, do: 'click', ms: 2200 },
      { t: { text: '수락', exact: true }, do: 'click', ms: 1800 },
      { t: { text: '출발 완료' }, do: 'click', ms: 1200 },
      { t: { text: '확인 후 출발' }, do: 'click', ms: 1400 },
      { t: { text: '도착 완료' }, do: 'click', max: 3000, ms: 1200 },
      { t: { text: '탑승 완료' }, do: 'click', max: 3000, ms: 1200 },
      { t: { text: '인계 완료' }, do: 'click', max: 3000, ms: 3000 }
    ]
  }
]
