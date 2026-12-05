/** 학교 정보 */
export const school = {
  name: '고점고등학교',
  info: [
    { label: '학교명', value: '고점고등학교' },
    { label: '배경', value: '2026년 대한민국' },
    { label: '학교 유형', value: '일반적인 대한민국 고등학교' },
  ],
};

/** swatch: gray | black | navy | white | check | volley | pe */
export const uniforms = [
  {
    id: 'winter',
    label: '동계',
    title: '동계 교복',
    items: [
      { name: '회색 블레이저', swatch: 'gray' },
      { name: '검정 넥타이', swatch: 'black' },
      { name: '회색 바지', swatch: 'gray' },
      { name: '네이비색 양장 조끼', swatch: 'navy' },
      { name: '네이비색 체크무늬 플리츠치마', swatch: 'check' },
    ],
  },
  {
    id: 'summer',
    label: '하계',
    title: '하계 교복',
    items: [
      { name: '흰색 반팔 셔츠', swatch: 'white' },
      { name: '네이비색 짧은 바지', swatch: 'navy' },
      { name: '치마는 동계 교복과 동일', swatch: 'check' },
    ],
  },
];

export const sportswear = [
  { title: '배구 유니폼', swatch: 'volley', lines: ['남색 바탕', '옆구리에 빨간색 라인'] },
  {
    title: '체육복',
    swatch: 'pe',
    lines: ['네이비색 체육복', '왼쪽 가슴에 학교 마크', '하계와 동계는 길이만 다르고 디자인은 동일'],
  },
];

export const buildings = [
  { name: '본관', rooms: ['2학년 교실', '3학년 교실', '교무실', '보건실', '옥상'] },
  { name: '별관', rooms: ['1학년 교실', '미술실', '음악실', '댄스실'] },
];

/** icon: utensils | volleyball | sun | fish */
export const places = [
  { name: '급식실', icon: 'utensils', description: '급식실과 매점이 함께 있다.' },
  {
    name: '실내 체육관',
    icon: 'volleyball',
    description: '배구부의 훈련 시설. 점심시간에는 개방되지만, 그 외 시간에는 배구부 외 출입이 금지된다.',
  },
  { name: '운동장', icon: 'sun', description: '한쪽에 그늘막이 설치되어 있는 운동장.' },
  {
    name: '정원',
    icon: 'fish',
    description: "작은 연못과 금붕어 몇 마리가 있는 간단한 조경 공간. 커다란 돌에 '고점고등학교'라고 적혀 있다.",
  },
];

/** highlight: true 인 일정은 강조 표시됩니다 */
export const calendar: { month: number; events: { when?: string; name: string; highlight?: boolean }[] }[] = [
  { month: 1, events: [{ name: '겨울방학' }] },
  { month: 2, events: [{ name: '겨울방학' }] },
  { month: 3, events: [{ name: '새 학기' }, { when: '말일', name: '전국연합학력평가' }] },
  { month: 4, events: [{ when: '말일', name: '중간고사' }] },
  { month: 5, events: [{ when: '중순', name: '현장체험학습' }] },
  { month: 6, events: [{ when: '초', name: '대수능 모의평가' }] },
  { month: 7, events: [{ when: '초', name: '기말고사' }, { when: '말', name: '하계방학식' }] },
  { month: 8, events: [{ when: '중순', name: '개학식' }] },
  { month: 9, events: [{ when: '초', name: '전국연합학력평가 및 대수능 모의평가' }, { when: '말', name: '중간고사' }] },
  { month: 10, events: [{ when: '초', name: '수학여행' }, { when: '중간', name: '전국연합학력평가' }] },
  { month: 11, events: [{ when: '셋째 주 목요일', name: '대학수학능력시험' }] },
  {
    month: 12,
    events: [
      { when: '초', name: '기말고사' },
      { when: '24일', name: '고점축제', highlight: true },
      { when: '31일', name: '졸업식 및 종업식' },
    ],
  },
];
