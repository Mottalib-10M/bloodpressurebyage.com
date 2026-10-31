import { defineHome } from '../../lib/page-types';
export default defineHome({
  title: 'STUB de title 2026 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  description: 'Blood pressure chart by age and sex for 2026, with one reading classified under ESC, ESH, ACC/AHA, NICE, China, Japan and WHO thresholds, side by side, free.',
  h1: 'Blood pressure chart by age',
  intro: 'Enter your two numbers, your age and your sex.',
  trust: 'Computed in your browser',
  resume: (h) => `STUB ${h.num(1)}`,
  ageTitle: 'Average blood pressure by age and sex', ageIntro: () => '<p>stub</p>',
  glTitle: 'Seven guidelines side by side', glIntro: () => '<p>stub</p>',
  body: (h) => `<h2>Stub</h2><p>stub</p>${h.mini('pulse')}`,
  pagesTitle: 'Every page',
  faqs: [],
  sources: ['esh2023', 'esc2024', 'accaha2017'],
});
