/* english-news 주제 01 'AI in Space' 임시 보관 파일
   ------------------------------------------------------------
   2026-12-16 주희님 요청으로 라이브 화면에서 내리고, 12/23(다음 주)에
   주제 02로 다시 올리려고 그대로 보관해 둔 파일입니다.
   · 원래 english-news/index.html 의 defaultArticles 배열 첫 번째 요소였던 객체를
     글자 그대로 옮겨 둔 것입니다(데이터·문장·문법·한자어·요약·디베이트 전부 포함).
   · 지금은 어떤 스크립트도 이 파일을 불러오지 않으므로 화면에는 나오지 않습니다.
   · 음원 week1.mp3 과 그림 images/ai-in-space.svg 는 저장소에 그대로 남아 있습니다.
   ------------------------------------------------------------ */
window.TOPIC_01_AI_SPACE_BACKUP = {
  id: 'topic1',
  badge: '주제 01 · 우주/기술',
  titleEn: 'AI in Space: A Battle for the Future',
  titleKo: '우주 속의 인공지능: 미래를 향한 경쟁',
  image: 'images/ai-in-space.svg?v=20261216l',
  imageAlt: '지구 위 우주 궤도를 도는 인공지능 인공위성과 지구로 흐르는 데이터 빛줄기',
  audioUrl: './week1.mp3',
  sentences: [
    {
      en: 'An American startup called Starcloud has successfully trained an AI, artificial intelligence, model in space.',
      ko: '스타클라우드라는 미국의 한 신생 기업이 우주 공간에서 인공지능(AI) 모델을 성공적으로 학습시켰다.',
      chunks: [
        { t: 'An American startup called Starcloud', r: 's' },
        { t: 'has successfully trained', r: 'v' },
        { t: 'an AI, artificial intelligence, model', r: 'o' },
        { t: 'in space.', r: 'm' }
      ],
      grammar: [
        { term: '과거분사 꾸밈', en: 'called Starcloud', desc: '"~라고 불리는"이라는 뜻으로 앞에 있는 명사 startup(신생 기업)을 뒤에서 꾸며 줘요.' },
        { term: '현재완료 (has + p.p.)', en: 'has trained', desc: '과거에 시작한 일이 지금까지 이어지거나 막 끝났다는 뜻이에요. "우주에서 AI 모델을 학습시키는 데 성공했다(그 성과가 지금도 남아 있다)"처럼 읽어요.' }
      ]
    },
    {
      en: 'SpaceX and Google are also developing computers for AI use in space.',
      ko: '스페이스X와 구글 역시 우주에서 인공지능을 활용하기 위한 전용 컴퓨터를 개발하고 있다.',
      chunks: [
        { t: 'SpaceX and Google', r: 's' },
        { t: 'are also developing', r: 'v' },
        { t: 'computers', r: 'o' },
        { t: 'for AI use in space.', r: 'm' }
      ],
      grammar: [
        { term: '현재진행형 (be + ~ing)', en: 'are developing', desc: '지금 하고 있는 일을 말해요. developing은 "개발하는 중"이라는 뜻이에요.' },
        { term: '전치사구 꾸밈', en: 'for AI use in space', desc: '"무엇을 위한, 어디에서 쓰는" 컴퓨터인지 뒤에서 알려주는 꾸밈말(M)이에요.' }
      ]
    },
    {
      en: 'China plans to launch 2,800 AI satellites that can process data directly in space.',
      ko: '중국은 우주에서 직접 데이터를 처리할 수 있는 인공지능 인공위성 2,800기를 발사할 계획이다.',
      chunks: [
        { t: 'China', r: 's' },
        { t: 'plans', r: 'v' },
        { t: 'to launch 2,800 AI satellites', r: 'o' },
        { t: 'that can process data', r: 'm' },
        { t: 'directly in space.', r: 'm' }
      ],
      grammar: [
        { term: 'to부정사 목적어', en: 'plans to launch', desc: 'plans(계획하다) 뒤에 to + 동사원형이 와서 "~할 계획이다"라는 뜻을 만들어요.' },
        { term: '관계대명사 that', en: 'that can process data', desc: '앞에 있는 2,800 AI satellites를 "우주에서 데이터를 처리할 수 있는"이라고 자세히 설명해 줘요.' }
      ]
    },
    {
      en: 'The space AI race between the United States and China is heating up.',
      ko: '미국과 중국 사이의 우주 인공지능 주도권 경쟁이 점점 치열해지고 있다.',
      chunks: [
        { t: 'The space AI race', r: 's' },
        { t: 'between the United States and China', r: 'm' },
        { t: 'is heating up.', r: 'v' }
      ],
      grammar: [
        { term: '현재진행형 (be + ~ing)', en: 'is heating up', desc: '"점점 뜨거워지고(치열해지고) 있다"처럼 지금 계속되는 변화를 나타내요.' },
        { term: 'between A and B', en: 'between the United States and China', desc: '"A와 B 사이의"라는 뜻으로 앞에 있는 race(경쟁)를 뒤에서 꾸며 줘요(M).' }
      ]
    }
  ],
  // 한글 지문 (문해력 학습용 풍부한 한국어 기사)
  koreanArticle: [
    '최근 세계적인 기술 기업과 강대국들이 지구를 넘어 광활한 우주 공간에서 인공지능(AI) 기술을 선점하기 위한 치열한 경쟁에 돌입했습니다. 미국의 신생 혁신 기업(스타트업)인 스타클라우드는 우주 궤도 위에서 인공지능 모델을 성공적으로 학습시키는 데 세계 최초로 성공했습니다.',
    '일론 머스크의 스페이스X와 거대 기술 기업 구글 또한 우주 환경에서도 안정적으로 작동하는 인공지능 전용 컴퓨터 개발에 박차를 가하고 있습니다. 한편 중국은 관측한 방대한 정보를 지구로 보내지 않고 우주에서 직접 연산하고 처리할 수 있는 인공지능 인공위성 2,800기를 쏘아 올릴 계획을 발표했습니다.',
    '이처럼 우주에서 데이터를 즉시 처리하면 통신 지연을 획기적으로 줄일 수 있어, 미래 우주 산업과 첨단 과학의 주도권을 둘러싼 미국과 중국의 우주 인공지능 경쟁은 더욱 뜨거워질 전망입니다.'
  ],
  // 문해력점프: 한글 지문 속 핵심 한자어 단어장
  hanjaVocab: [
    {
      word: '인공지능',
      hanja: '人工知能 (사람 인 · 만들 공 · 알 지 · 능할 능)',
      meaning: '사람이 만든 지능이라는 뜻으로, 컴퓨터가 인간처럼 생각하고 학습하며 판단하도록 만든 기술',
      example: '인공지능 로봇이 바둑 기사와 대결을 펼쳤다.'
    },
    {
      word: '광활한',
      hanja: '廣闊 (넓을 광 · 트일 활)',
      meaning: '끝이 보이지 않을 정도로 매우 넓고 탁 트인 모습',
      example: '끝없이 펼쳐진 광활한 우주에는 수많은 별이 있다.'
    },
    {
      word: '선점',
      hanja: '先占 (먼저 선 · 차지할 점)',
      meaning: '남보다 앞서서 먼저 자리나 유리한 위치를 차지함',
      example: '미래 시장을 선점하기 위해 기업들이 새로운 기술을 개발한다.'
    },
    {
      word: '궤도',
      hanja: '軌道 (바퀴 궤 · 길 도)',
      meaning: '인공위성이나 행성이 중력의 영향을 받아 규칙적으로 도는 정해진 길',
      example: '인공위성이 지구 주변의 궤도를 따라 일정한 속도로 돌고 있다.'
    },
    {
      word: '방대한',
      hanja: '尨大 (클 방 · 큰 대)',
      meaning: '양이나 규모가 엄청나게 크고 넓음',
      example: '도서관에는 방대한 양의 역사와 과학 자료가 보관되어 있다.'
    },
    {
      word: '연산',
      hanja: '演算 (펼 연 · 셈 산)',
      meaning: '일정한 규칙에 따라 수나 데이터를 계산하여 결과를 얻어냄',
      example: '최신 컴퓨터는 복잡한 수학 문제를 순식간에 연산한다.'
    },
    {
      word: '획기적',
      hanja: '劃期的 (그을 획 · 기약할 기)',
      meaning: '이전과는 완전히 다르게 새로운 시대를 열 만큼 놀랍고 뚜렷한 변화',
      example: '전기의 발명은 인류의 생활을 획기적으로 바꾸어 놓았다.'
    },
    {
      word: '주도권',
      hanja: '主導權 (주인 주 · 이끌 도 · 권리 권)',
      meaning: '어떤 일이나 경쟁에서 앞장서서 전체 흐름을 이끌어 가는 힘이나 권리',
      example: '두 팀은 경기 초반부터 주도권을 잡기 위해 치열하게 맞붙었다.'
    }
  ],
  vocab: [
    { word: 'artificial intelligence', ipa: '/ˌɑːrtɪˈfɪʃl ɪnˈtelɪdʒəns/', meaning: '인공지능 (AI)' },
    { word: 'startup', ipa: '/ˈstɑːrtʌp/', meaning: '스타트업 (신생 혁신 기업)' },
    { word: 'successfully', ipa: '/səkˈsesfəli/', meaning: '성공적으로' },
    { word: 'train', ipa: '/treɪn/', meaning: '훈련시키다, 학습시키다' },
    { word: 'develop', ipa: '/dɪˈveləp/', meaning: '개발하다, 발전시키다' },
    { word: 'launch', ipa: '/lɔːntʃ/', meaning: '발사하다, 출시하다' },
    { word: 'satellite', ipa: '/ˈsætəlaɪt/', meaning: '인공위성' },
    { word: 'process', ipa: '/ˈprɑːses/', meaning: '처리하다, 가공하다' },
    { word: 'directly', ipa: '/dəˈrektli/', meaning: '직접, 곧바로' },
    { word: 'race', ipa: '/reɪs/', meaning: '경쟁, 경주' },
    { word: 'heat up', ipa: '/hiːt ʌp/', meaning: '뜨거워지다, 치열해지다' }
  ],
  // 버전 1: 영어 요약
  summaryEnTemplate: 'An American [startup] trained an AI [model] in space, and big companies like Google are developing space [computers]. Meanwhile, China plans to [launch] 2,800 AI [satellites]. The space AI [race] between the U.S. and China is [heating] up.',
  summaryEnAnswers: ['startup', 'model', 'computers', 'launch', 'satellites', 'race', 'heating'],
  // 버전 2: 한글 요약
  summaryKoTemplate: '미국의 신생 기업 스타클라우드는 우주 [궤도]에서 [인공지능] 모델을 학습시키는 데 성공했습니다. 중국은 우주에서 직접 데이터를 [연산]하고 처리할 수 있는 [인공위성] 2,800기를 발사할 계획이며, 미래 우주 산업의 [주도권]을 잡기 위한 경쟁이 치열해지고 있습니다.',
  summaryKoAnswers: ['궤도', '인공지능', '연산', '인공위성', '주도권'],
  debate: {
    topic: '지구가 아닌 우주 공간에 수많은 AI 인공위성을 띄워 개발하는 것에 찬성하나요?',
    agree: '찬성합니다. 우주에서 데이터를 바로 처리하면 지구로 보내는 시간을 줄일 수 있고, 더 빠르고 똑똑한 인공지능 기술을 발전시킬 수 있습니다.',
    disagree: '반대합니다. 인공위성이 너무 많아지면 우주 쓰레기가 늘어나고, 위성끼리 충돌하거나 밤하늘 관측을 방해할 위험이 커집니다.'
  }
};
