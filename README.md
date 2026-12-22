# 미리

재난취약자 사전 이송 배정 서비스

2026 AI·디지털 기반 사회문제 해결 챌린지 서비스 개발 부문 특별상(한국클라우드컴퓨팅연구조합 이사장상) 수상작

## 풀려는 문제

- 산불 발령 뒤 혼자 대피하기 어려운 주민의 이송 지연
- 기한 안에 옮길 수 있는 인원을 평시에 알기 어려운 현장

## 핵심 기능

- 서류 읽기: 서식이 다른 서류 사진에서 개인정보 가림과 이송 등급 초안 추출과 담당자 확인
- 부족분 계산: 마을별 대피 기한 안에 옮기지 못하는 인원 산출
- 추천 배정: 규칙 기반 차량 배정과 도우미 배정
- 발령 운영: 도우미 휴대폰 화면의 수락과 이송 보고
- 문서 센터: 상황판 숫자를 채운 한글 문서 저장

부족분과 배정은 규칙 계산 결과

읽지 못한 서류는 휠체어 등급으로 계산 뒤 담당자 확인

## 체험 주소

| 구분 | 주소 |
| --- | --- |
| 담당자 화면 | https://miri-indol.vercel.app/console |
| 도우미 화면 | https://miri-indol.vercel.app/m/h/demo |
| 서비스 소개 | https://miri-case.vercel.app |

## 화면

화면 속 대상자는 모두 가상 데이터

### 오늘의 현황

![오늘의 현황 화면](docs/img/console.jpg)

### 서류 읽기

![서류 읽기 화면](docs/img/intake.jpg)

### 상황판

![3차원 상황판 화면](docs/img/map.jpg)

### 도우미 배정 알림

<img src="docs/img/helper.jpg" alt="도우미 배정 알림 화면" width="300">

## 구성도

```mermaid
flowchart TD
  A[담당자 화면] --> C[브라우저 계산 모듈]
  B[도우미 화면] --> D[서버 함수]
  A --> D
  C --> E[공개 데이터 정적 파일]
  D --> F[네이버 클라우드 AI]
  D --> G[발령 저장소]
```

## 개발 환경

| 영역 | 구성 |
| --- | --- |
| 화면 | React와 Vite |
| 지도 | three.js와 MapLibre |
| 공개 주소 서버 | Vercel 서버 함수와 Upstash |
| 국내 클라우드 서버 | 네이버 클라우드 서버와 Redis |
| AI | CLOVA OCR과 HyperCLOVA X |
| 음성 | CLOVA Speech Recognition |
| 한글 문서 | kordoc |

## 실행 방법

Node 20 이상 필요

```bash
git clone https://github.com/hyunho2378/miri.git
cd miri/client
npm install
npm run dev
```

- 접속 주소: http://localhost:5173
- 시험 실행: `npm test`
- 빌드: `npm run build`
- 키 없는 실행: 시연용 자료로 화면 확인

## 공개 데이터 출처

| 자료 | 출처 |
| --- | --- |
| 인구와 장기요양 통계 | KOSIS |
| 장기요양기관 | 국민건강보험공단 |
| 대피시설 | 행정안전부 국민재난안전포털 |
| 건물 | 국토교통부 GIS건물통합정보 |
| 지명과 도로 | OpenStreetMap |
| 지형 | Mapzen과 AWS Terrain Tiles |

## 문서

- [개발 안내](docs/DEVELOPMENT.md)
- [API 계약](docs/API_CONTRACT.md)
- [서비스 도식](docs/diagrams)
- [기여 안내](CONTRIBUTING.md)

## 팀

오아시스: 주현호와 송준하

## 라이선스

코드: [MIT](LICENSE)

공공 자료와 지도 자료: 각 출처의 이용 조건
