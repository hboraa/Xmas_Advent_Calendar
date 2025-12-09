import { MBTIResult, Product } from './types';

export const MBTI_QUESTIONS = [
  // E vs I
  {
    id: 1,
    text: "크리스마스 파티, 당신의 스타일은?",
    options: [
      { text: "친구의 친구까지 다 불러! 시끌벅적한 파티가 최고야.", type: "E" },
      { text: "내가 바로 이 구역의 분위기 메이커! 무대를 뒤집어 놓으셨다.", type: "E" },
      { text: "정말 친한 친구 2-3명과 오붓하고 깊은 대화를 나누고 싶어.", type: "I" },
      { text: "집이 최고야... 전기장판 위에서 귤 까먹으며 넷플릭스 볼래.", type: "I" }
    ]
  },
  // S vs N
  {
    id: 2,
    text: "크리스마스 선물을 고를 때 나는?",
    options: [
      { text: "무조건 실용성! 상품권이나 현금이 최고 아닐까?", type: "S" },
      { text: "평소에 걔가 필요하다고 지나가듯 말했던 거 기억해둔다.", type: "S" },
      { text: "이 선물을 보면 내 생각이 나겠지? 의미가 담긴 특별한 선물.", type: "N" },
      { text: "포장지를 뜯었을 때 친구의 감동적인 표정을 상상하며 고른다.", type: "N" }
    ]
  },
  // T vs F
  {
    id: 3,
    text: "친구가 우울해서 크리스마스에 혼자래.",
    options: [
      { text: "왜? 무슨 일 있어? 해결 방법을 찾아보자.", type: "T" },
      { text: "그랬구나.. 많이 힘들었겠다. 마음이 안 좋네.", type: "F" },
      { text: "나랑 놀자! 기분 전환하러 갈래?", type: "T" },
      { text: "따뜻한 거라도 사서 갈까? 내가 갈게.", type: "F" }
    ]
  },
  // J vs P
  {
    id: 4,
    text: "크리스마스 데이트 계획은?",
    options: [
      { text: "식당 예약부터 이동 동선까지 완벽하게!", type: "J" },
      { text: "일단 만나서 그날 기분 따라 결정!", type: "P" },
      { text: "혹시 몰라서 플랜 B까지 준비함", type: "J" },
      { text: "큰 틀만 정하고 세부사항은 즉흥적으로", type: "P" }
    ]
  },
  // E vs I
  {
    id: 5,
    text: "연말 모임이 끝난 후 나는?",
    options: [
      { text: "아쉬워! 2차 갈 사람 여기 붙어!", type: "E" },
      { text: "즐거웠지만 기 빨려... 얼른 집 가야지.", type: "I" },
      { text: "오늘 찍은 사진 인스타에 올리고 친구들과 댓글 놀이!", type: "E" },
      { text: "침대와 한 몸이 되어 조용히 휴식하며 충전.", type: "I" }
    ]
  },
  // S vs N
  {
    id: 6,
    text: "산타클로스를 믿나요?",
    options: [
      { text: "부모님이 산타지 뭐. 선물은 택배로 오고.", type: "S" },
      { text: "어딘가에 있을지도 몰라! 마법은 존재해.", type: "N" },
      { text: "선물 주는 사람이 산타 아닐까? 물질적인 게 최고야.", type: "S" },
      { text: "굴뚝 없는 집엔 어떻게 들어오지? 마법 가루라도 쓰나?", type: "N" }
    ]
  },
  // T vs F
  {
    id: 7,
    text: "친구가 맛없는 쿠키를 만들어 줬다.",
    options: [
      { text: "음.. 좀 탔네? 다음엔 온도 낮춰서 구워봐.", type: "T" },
      { text: "직접 만든 거야? 세상에 하나뿐인 쿠키네! 완전 감동이야.", type: "F" },
      { text: "맛은 좀 특이하지만 노력 점수 100점 줄게.", type: "T" },
      { text: "아까워서 어떻게 먹어~ 사진 찍어서 평생 소장할래.", type: "F" }
    ]
  },
  // J vs P
  {
    id: 8,
    text: "12월 25일 아침에 눈을 떴을 때",
    options: [
      { text: "계획대로 9시에 기상해서 아침 먹고 준비 시작.", type: "J" },
      { text: "오 늦잠 잤네? 뭐 하지? 침대에서 뒹굴뒹굴.", type: "P" },
      { text: "어제 정리해둔 스케줄 체크하고 바로 움직인다.", type: "J" },
      { text: "창밖 눈 오는 거 보면서 멍 때리다가 삘 꽂히는 대로.", type: "P" }
    ]
  },
];

export const MBTI_RESULTS: Record<string, MBTIResult> = {
  'ISTJ': {
    type: 'ISTJ',
    name: '꼼꼼한 루돌프',
    description: '빈틈없는 계획으로 완벽한 크리스마스를 준비하는 당신! \n실수란 용납하지 않는 철두철미함 뒤에, 내 사람들을 챙기는 깊은 책임감이 숨어 있어요. \n예상치 못한 변수보다는 안정적인 행복을 선호하는 당신의 크리스마스는 언제나 평화롭습니다.',
    compatibleGift: '고급 다이어리 세트'
  },
  'ISFJ': {
    type: 'ISFJ',
    name: '다정한 눈사람',
    description: '주변 사람들을 세심하게 챙기는 따뜻한 마음씨의 소유자예요. \n내가 받은 선물보다 내가 준 선물을 받고 기뻐하는 친구의 모습을 볼 때 더 큰 행복을 느낍니다. \n조용하지만 그 누구보다 따스한 온기로 겨울을 녹이는 난로 같은 존재입니다.',
    compatibleGift: '포근한 목도리'
  },
  'INFJ': {
    type: 'INFJ',
    name: '신비로운 산타',
    description: '겉으로는 조용해 보이지만 속은 깊은 통찰력과 따뜻한 감성으로 가득 차 있어요. \n시끌벅적한 파티보다는 소중한 사람과 나누는 깊은 대화에서 진정한 크리스마스의 의미를 찾습니다. \n당신의 신비로운 매력은 촛불처럼 은은하게 빛나요.',
    compatibleGift: '아로마 캔들 워머'
  },
  'INTJ': {
    type: 'INTJ',
    name: '전략가 엘프',
    description: '남들과는 다른 독창적이고 효율적인 방법으로 최고의 파티를 기획합니다. \n감정에 휩쓸리기보다는 이성적인 판단으로 모두가 만족할 만한 결과를 만들어내죠. \n당신이 준비한 크리스마스는 세련되고 지적인 매력이 넘칠 거예요.',
    compatibleGift: '스마트 워치 스트랩'
  },
  'ISTP': {
    type: 'ISTP',
    name: '시크한 트리',
    description: '무심한 듯 보이지만 뒤에서 묵묵히 상황을 해결해주는 만능 재주꾼! \n복잡하고 귀찮은 건 딱 질색, 효율적이고 미니멀한 크리스마스를 선호합니다. \n하지만 필요한 순간에는 누구보다 빠르고 정확하게 센스를 발휘하죠.',
    compatibleGift: '멀티툴 키트'
  },
  'ISFP': {
    type: 'ISFP',
    name: '감성적인 리스',
    description: '예술적인 감각으로 분위기를 아름답게 꾸미는 장인이에요. \n소소한 일상 속의 행복을 소중히 여기며, 평화롭고 아늑한 크리스마스를 즐깁니다. \n당신의 섬세한 배려는 주변 사람들의 마음을 편안하게 만들어줍니다.',
    compatibleGift: '무드등 블루투스 스피커'
  },
  'INFP': {
    type: 'INFP',
    name: '몽상가 양말',
    description: '로맨틱하고 따뜻한 크리스마스를 꿈꾸는 순수함을 간직하고 있어요. \n영화 같은 사랑이나 기적을 꿈꾸며, 작은 선물에도 큰 의미를 부여하고 감동받습니다. \n당신의 따뜻한 마음씨는 차가운 겨울바람도 훈훈하게 만드네요.',
    compatibleGift: '감성 필름 카메라'
  },
  'INTP': {
    type: 'INTP',
    name: '분석적인 쿠키',
    description: '남들은 파티할 때 크리스마스의 기원과 역사를 탐구하는 지적 호기심 대마왕! \n뻔한 건 싫어하고 독특하고 기발한 아이디어로 사람들을 놀라게 합니다. \n혼자만의 시간도 즐길 줄 아는 당신은 진정한 사색가입니다.',
    compatibleGift: '과학 DIY 키트'
  },
  'ESTP': {
    type: 'ESTP',
    name: '활동적인 썰매',
    description: '스릴 넘치고 에너지 넘치는 파티의 중심! 가만히 있는 건 못 참아요. \n즉흥적인 번개 모임을 주도하고, 어디서든 주인공이 되어 분위기를 띄웁니다. \n당신과 함께라면 지루할 틈 없는 익사이팅한 크리스마스가 보장됩니다.',
    compatibleGift: '액션캠'
  },
  'ESFP': {
    type: 'ESFP',
    name: '화려한 오너먼트',
    description: '어디서나 반짝반짝 빛나는 분위기 메이커! 끼와 흥이 넘쳐흐릅니다. \n사람들과 어울리는 것을 세상에서 제일 좋아하며, 웃음이 끊이지 않는 파티를 만듭니다. \n당신의 긍정적인 에너지는 크리스마스 트리의 전구처럼 주변을 밝혀줘요.',
    compatibleGift: '파티용 미러볼'
  },
  'ENFP': {
    type: 'ENFP',
    name: '열정적인 캐럴',
    description: '긍정적인 에너지로 모두를 즐겁게 하는 인간 비타민, 해피 바이러스! \n새로운 사람을 만나는 걸 좋아하고, 상상력이 풍부해서 엉뚱한 이벤트를 벌이기도 합니다. \n당신의 뜨거운 열정은 한겨울 추위도 녹일 만큼 강렬해요.',
    compatibleGift: '즉석 카메라'
  },
  'ENTP': {
    type: 'ENTP',
    name: '개구쟁이 선물상자',
    description: '예상치 못한 아이디어와 재치 있는 입담으로 모두를 빵 터지게 만드는 장난꾸러기. \n평범한 크리스마스는 거부한다! 남들과는 다른 특별하고 자극적인 재미를 추구합니다. \n당신의 톡톡 튀는 매력은 파티의 하이라이트가 될 거예요.',
    compatibleGift: '보드게임'
  },
  'ESTJ': {
    type: 'ESTJ',
    name: '엄격한 감독관',
    description: '파티 준비 과정부터 진행까지 완벽하게 진두지휘하는 카리스마 리더. \n체계적이고 효율적인 것을 좋아하며, 약속 시간 준수는 필수입니다. \n당신의 든든한 리드 덕분에 모두가 편안하고 완벽한 크리스마스를 보낼 수 있어요.',
    compatibleGift: '고급 데스크 오거나이저'
  },
  'ESFJ': {
    type: 'ESFJ',
    name: '친절한 호스트',
    description: '모두가 즐겁고 편안한지 끊임없이 확인하고 챙기는 다정한 엄마 같은 존재. \n사람들 간의 화합을 중요시하며, 정성스럽게 준비한 음식과 선물로 감동을 줍니다. \n당신의 배려심 넘치는 파티는 잊지 못할 추억이 될 거예요.',
    compatibleGift: '티 세트'
  },
  'ENFJ': {
    type: 'ENFJ',
    name: '카리스마 산타',
    description: '모두를 아우르는 따뜻한 리더십으로 사람들의 마음을 움직입니다. \n주변 사람들의 성장을 돕고 격려하며, 함께하는 가치를 소중히 여깁니다. \n당신의 진심 어린 말 한마디는 최고의 크리스마스 선물이 됩니다.',
    compatibleGift: '와인잔 세트'
  },
  'ENTJ': {
    type: 'ENTJ',
    name: '대담한 지휘자',
    description: '크고 화려한 파티를 기획하고 완벽하게 성공시키는 야심가이자 전략가. \n어려운 상황도 시원시원하게 해결하며, 사람들을 이끄는 타고난 리더십이 있습니다. \n당신의 클래스가 다른 크리스마스 파티는 모두의 부러움을 살 거예요.',
    compatibleGift: '고급 만년필'
  },
};

export const GIFT_KEYWORDS = {
  Mood: ['오로라 무드등', '미니 크리스마스 트리'],
  Food: ['슈톨렌', '뱅쇼 키트', '루돌프 쿠키'],
  Beauty: ['퍼퓸 핸드크림', '입욕제'],
  Living: ['털 실내화', '인센스 스틱', '크리스마스 양말', '파자마', '홀리데이 와인잔', '스노우볼', '머플러'],
  Tech: ['눈오리 집게', '블루투스 스피커'],
  Fun: ['어드벤트 캘린더'],
  Health: ['온열 안대'],
  Stationery: ['2025 다이어리'],
  Luxury: ['호텔 케이크'],
};

export const ALL_GIFT_KEYWORDS = [
  ...GIFT_KEYWORDS.Mood,
  ...GIFT_KEYWORDS.Food,
  ...GIFT_KEYWORDS.Beauty,
  ...GIFT_KEYWORDS.Living,
  ...GIFT_KEYWORDS.Tech,
  ...GIFT_KEYWORDS.Fun,
  ...GIFT_KEYWORDS.Health,
  ...GIFT_KEYWORDS.Stationery,
  ...GIFT_KEYWORDS.Luxury,
];

export const SANTA_MESSAGES = [
  "호호호! 12월의 첫 날이네. 설레는 시작이야!",
  "캐럴을 들으며 따뜻한 코코아 한 잔 어때?",
  "네가 올해 얼마나 멋지게 보냈는지 산타는 다알아.",
  "오늘은 하늘을 봐. 눈이 올지도 몰라!",
  "귤 까먹으면서 영화 보는 게 최고의 행복이지.",
  "루돌프가 코가 빨개졌어. 너무 춥대! 감기 조심해.",
  "선물 포장하는 소리가 들리니? 두근두근!",
  "트리에 장식 하나 더 달아볼까?",
  "붕어빵이 생각나는 날씨야. 슈크림? 팥?",
  "이제 크리스마스가 보름 남았어! 카운트다운 시작!",
  "따뜻한 이불 속이 제일 안전해. 푹 쉬렴.",
  "산타는 네 웃는 모습이 제일 좋단다.",
  "오늘은 누군가에게 따뜻한 말을 건네보자.",
  "화이트 크리스마스가 될까? 내기를 해볼까?",
  "벌써 12월의 절반이라니! 시간 참 빠르지?",
  "종소리가 딸랑딸랑~ 행복이 다가오고 있어.",
  "맛있는 거 많이 먹고 행복하면 그게 0칼로리!",
  "너를 위해 특별한 선물을 준비하고 있단다.",
  "조금 지쳐도 괜찮아. 곧 즐거운 성탄절이니까!",
  "양말은 걸어뒀니? 큰 걸로 준비해둬!",
  "루돌프 썰매 점검 중이야. 금방 갈게!",
  "굴뚝 청소 좀 부탁해~ 농담이야 호호!",
  "두근두근! D-2! 즐길 준비 됐지?",
  "오늘 밤, 산타 할아버지가 찾아갈 거야. 일찍 자!",
  "메리 크리스마스! 세상에서 가장 행복한 하루 보내길!"
];

export const DAILY_IMAGES = [
  'https://images.unsplash.com/photo-1544979590-77e8a93e5066?w=800&q=80', // 1: Ornaments/Toy
  'https://images.unsplash.com/photo-1607519962512-32a76f235540?w=800&q=80', // 2: Toy Car with Tree
  'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80', // 3: Santa Figure
  'https://images.unsplash.com/photo-1543598012-1f480373df89?w=800&q=80', // 4: Countdown Cube
  'https://images.unsplash.com/photo-1606830733747-0e629a7c333a?w=800&q=80', // 5: Gingerbread
  'https://images.unsplash.com/photo-1576426863848-c2185fc6e818?w=800&q=80', // 6: Cozy Mug
  'https://images.unsplash.com/photo-1512474932049-78ea796bfae4?w=800&q=80', // 7: Felt Heart/Decoration
  'https://images.unsplash.com/photo-1577457718041-38520286b774?w=800&q=80', // 8: Socks
  'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80', // 9: Wreath
  'https://images.unsplash.com/photo-1481391319762-47d936624b36?w=800&q=80', // 10: Cookies
  'https://images.unsplash.com/photo-1511268011861-691ed6d995aa?w=800&q=80', // 11: Ornaments/Gold
  'https://images.unsplash.com/photo-1544979590-77e8a93e5066?w=800&q=80', // 12: Ornaments (Repeat)
  'https://images.unsplash.com/photo-1607519962512-32a76f235540?w=800&q=80', // 13: Toy Car (Repeat)
  'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80', // 14: Santa (Repeat)
  'https://images.unsplash.com/photo-1543598012-1f480373df89?w=800&q=80', // 15: Countdown (Repeat)
  'https://images.unsplash.com/photo-1606830733747-0e629a7c333a?w=800&q=80', // 16: Gingerbread (Repeat)
  'https://images.unsplash.com/photo-1576426863848-c2185fc6e818?w=800&q=80', // 17: Cozy Mug (Repeat)
  'https://images.unsplash.com/photo-1512474932049-78ea796bfae4?w=800&q=80', // 18: Felt Heart (Repeat)
  'https://images.unsplash.com/photo-1577457718041-38520286b774?w=800&q=80', // 19: Socks (Repeat)
  'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80', // 20: Wreath (Repeat)
  'https://images.unsplash.com/photo-1481391319762-47d936624b36?w=800&q=80', // 21: Cookies (Repeat)
  'https://images.unsplash.com/photo-1511268011861-691ed6d995aa?w=800&q=80', // 22: Ornaments (Repeat)
  'https://images.unsplash.com/photo-1544979590-77e8a93e5066?w=800&q=80', // 23: Ornaments (Repeat)
  'https://images.unsplash.com/photo-1607519962512-32a76f235540?w=800&q=80', // 24: Toy Car (Repeat)
  'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80', // 25: Santa (Repeat)
];

export const GIFT_CATEGORY_IMAGES: Record<string, string> = {
  Mood: 'https://images.unsplash.com/photo-1541447237128-f4cac6138fbe?w=800&q=80', // Mood/Light (Clearer bulb/light)
  Food: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&q=80', // Cookies/Food (Clean shot)
  Beauty: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?w=800&q=80', // Cosmetics (Minimal)
  Living: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80', // Cozy/Home (Clean)
  Tech: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&q=80', // Tech/Electronics (Minimal)
  Fun: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80', // Toy/Fun (Lego/Object)
  Health: 'https://images.unsplash.com/photo-1576426863848-c2185fc6e818?w=800&q=80', // Health/Tea (Clean)
  Stationery: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?w=800&q=80', // Stationery (Clean notebook)
  Luxury: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80', // Luxury/Gold (Abstraction)
};

// Configuration for Calendar Styling
export const DAY_STYLES = [
  { day: 1, color: 'bg-[#8E1616]', icon: '' },
  { day: 2, color: 'bg-[#8E1616]', icon: '' },
  { day: 3, color: 'bg-[#8E1616]', icon: '' },
  { day: 4, color: 'bg-[#8E1616]', icon: '' },
  { day: 5, color: 'bg-[#8E1616]', icon: '' },
  { day: 6, color: 'bg-[#8E1616]', icon: '' },
  { day: 7, color: 'bg-[#8E1616]', icon: '' },
  { day: 8, color: 'bg-[#8E1616]', icon: '' },
  { day: 9, color: 'bg-[#8E1616]', icon: '✉️' },
  { day: 10, color: 'bg-[#8E1616]', icon: '⛄' },
  { day: 11, color: 'bg-[#8E1616]', icon: '🕯️' },
  { day: 12, color: 'bg-[#8E1616]', icon: '' },
  { day: 13, color: 'bg-[#8E1616]', icon: '🎄' },
  { day: 14, color: 'bg-[#8E1616]', icon: '🎂' },
  { day: 15, color: 'bg-[#8E1616]', icon: '' },
  { day: 16, color: 'bg-[#8E1616]', icon: '🏠' },
  { day: 17, color: 'bg-[#8E1616]', icon: '🎁' },
  { day: 18, color: 'bg-[#8E1616]', icon: '' },
  { day: 19, color: 'bg-[#8E1616]', icon: '' },
  { day: 20, color: 'bg-[#8E1616]', icon: '' },
  { day: 21, color: 'bg-[#8E1616]', icon: '' },
  { day: 22, color: 'bg-[#8E1616]', icon: '' },
  { day: 23, color: 'bg-[#8E1616]', icon: '' },
  { day: 24, color: 'bg-[#8E1616]', icon: '⛪' },
  { day: 25, color: 'bg-[#D32F2F]', icon: '🌟' },
];