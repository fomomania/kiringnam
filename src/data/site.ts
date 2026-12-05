/** 사이트 공통 정보 · 인트로 · 내비게이션 */
export const site = {
  title: '내가 작아서 남자로 안 보이냐?',
  description:
    '유치원때부터 곁에 있던 소꿉친구. 이번 크리스마스에 너에게 한발 더 다가서려 한다. 청춘 로맨스 「내가 작아서 남자로 안 보이냐?」 캐릭터와 세계관 안내.',
  ogImage: 'og.png',
};

export const nav = [
  { id: 'intro', label: 'INTRO' },
  { id: 'character', label: 'CHARACTER' },
  { id: 'relationship', label: 'RELATIONSHIP' },
  { id: 'school', label: 'SCHOOL' },
  { id: 'guide', label: 'GUIDE' },
];

export const intro = {
  /** 제목은 줄 단위로 표시됩니다. hand 항목은 손글씨 포인트 */
  titleLines: [
    [{ text: '내가 작아서' }],
    [{ text: '남자로', hand: true }, { text: ' 안 보이냐?' }],
  ],
  /** 바깥 배열 = 문단, 안쪽 배열 = 줄 */
  paragraphs: [
    [
      '유치원때부터 곁에 있던 소꿉친구.',
      '가장 편한 사이였는데, 어느 순간부터 네 앞에서만 평소처럼 굴기가 어려워졌다.',
    ],
    ['그리고 이번 크리스마스에 너에게 한발 더 다가서려 한다.'],
  ],
  scrollLabel: '아래로 스크롤',
};
