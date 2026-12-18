import React from 'react';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));
const view = new URLSearchParams(location.search).get('view');
// 기본: 케이스 스터디를 화살표로 넘기는 발표 화면. ?view=scroll 스크롤형, ?view=slides 표 위주 슬라이드형
if (view === 'slides') import('./Present.jsx').then(({ default: C }) => root.render(<C />));
else import('./CaseV3.jsx').then(({ default: C }) => root.render(<C deck={view !== 'scroll'} />));
