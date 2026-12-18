import React from 'react';
import { createRoot } from 'react-dom/client';

// 기본은 최종 발표용 넘김 화면. 스크롤형 케이스 스터디는 ?view=scroll 로 그대로 남긴다.
const root = createRoot(document.getElementById('root'));
const scroll = new URLSearchParams(location.search).get('view') === 'scroll';
(scroll ? import('./CaseV3.jsx') : import('./Present.jsx')).then(({ default: C }) => root.render(<C />));
