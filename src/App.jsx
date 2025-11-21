import React, { useState } from 'react';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

import { Play, Loader2, TrendingUp, MessageCircle, Share2, AlertCircle, Zap, Users } from 'lucide-react';

const INTERVIEW_QUESTIONS = [

  {

    id: 1,

    question: "요즘 하루를 어떻게 보내세요?",

    detail: "아침부터 밤까지, 주로 어디에 시간을 쓰시는지, 누구와 함께 보내는지 이야기를 들려주세요."

  },

  {

    id: 2,

    question: "최근 1년 동안 '가장 마음에 남았던 일'이 있다면 어떤 일이었나요?",

    detail: "그때 느꼈던 감정(기쁨, 서운함, 후회, 안도감 등)을 조금 더 자세히 말씀해 주실 수 있을까요?"

  },

  {

    id: 3,

    question: "부모님(또는 자녀, 배우자, 형제자매)과의 관계에서 최근에 가장 크게 느끼는 고민이나 감정은 무엇인가요?",

    detail: "'이 부분만은 정말 말하기 어렵다'고 느끼는 지점이 있다면 어디인지도 궁금합니다."

  },

  {

    id: 4,

    question: "유튜브나 TV에서 '내 얘기 같다'고 느끼면서 끝까지 보게 된 콘텐츠가 있다면, 어떤 내용이었나요?",

    detail: "그 영상에서 특히 기억에 남는 장면이나 대사가 있었다면 어떤 것이었나요?"

  },

  {

    id: 5,

    question: "사연·드라마 형식의 영상을 보실 때, 초반 1~2분 동안 무엇이 마음에 안 들면 '그냥 끄고 넘어가야겠다'고 느끼시나요?",

    detail: "반대로, 어떤 요소가 있으면 '그래, 이건 끝까지 봐야겠다'는 마음이 드나요?"

  },

  {

    id: 6,

    question: "썸네일(그림)과 제목을 보셨을 때, '이건 꼭 보고 싶다'는 생각이 들게 하는 요소는 무엇인가요?",

    detail: "글자(단어), 인물 표정, 배경(집·병원·바다 등) 중에서 특히 본인의 클릭을 좌우하는 요소를 말씀해 주세요."

  },

  {

    id: 7,

    question: "노후, 가족, 관계(황혼 이혼, 재혼, 요양, 상속 등)와 관련된 이야기를 볼 때, '이 주제는 솔직히 다뤄줬으면 좋겠다' 혹은 '이 선은 넘지 않았으면 좋겠다'라고 느끼는 기준이 있으신가요?",

    detail: "예를 들어, 너무 막장스럽게 가는 전개나, 한쪽만 악인으로 만드는 방식에 대해 어떻게 느끼시는지 궁금합니다."

  },

  {

    id: 8,

    question: "영상 시청 후에 댓글을 남기거나, 가족·지인에게 공유(카톡, 링크 보내기 등)를 하게 되는 경우는 보통 어떤 때인가요?",

    detail: "실제로 최근에 공유해 보신 영상이 있다면, 왜 그 영상을 다른 사람에게 보여주고 싶으셨는지 이야기해 주세요."

  },

  {

    id: 9,

    question: "'시니어 세대의 이야기를 다루는 드라마/사연 채널'이 있다면, 꼭 있었으면 하는 에피소드나 인물 설정이 있을까요?",

    detail: "예를 들면, '치매 부모를 돌보는 며느리', '홀로 남은 독거 노인', '비혼으로 살아가는 중년 여성' 등 본인 경험이나 주변 사례를 떠올려 자유롭게 말씀해 주세요."

  },

  {

    id: 10,

    question: "앞으로 이런 채널을 꾸준히 보게 되려면, 어떤 점이 가장 중요할까요?",

    detail: "예: 이야기의 현실감, 자극성의 정도, 결말의 분위기(해피엔딩/열린 결말), 자막·속도·길이, 업로드 주기 등 중에서 본인에게 특히 중요하다고 느끼는 기준을 알려주세요."

  }

];

const NEW_PERSONAS = [

  {

    id: 'P21',

    name: '김미화',

    age: 60,

    summary: '부산 해운대, 상위소득 주부, 자녀 독립 후 바다 도시 라이프 즐기는 황혼 부부',

    lifestyle: '바닷가 산책, 시장·카페, 남편과 외식 자주. 오전 집안일, 오후 친구 모임·취미, 저녁 남편과 TV·와인',

    keywords: ['부산', '바다', '지방', '황혼', '여유', '부부', '해운대', '자녀독립'],

    baseAnswers: {

      1: "바닷가 산책하고, 시장·카페 가고, 남편과 외식 자주 해요. 오전엔 집안일, 오후엔 친구 모임이나 독서, 저녁엔 남편과 TV 보면서 와인 한 잔이죠.",

      5: "서울 강남·대기업 배경 젊은 커플은 내 얘기 같지 않아서 안 봐요. 끝까지 보게 되는 건, 지방 도시·바다 배경이 나오고, 우리 또래 부부 얘기 나올 때요.",

      6: "'부산', '바다', '황혼 부부', '지방' 키워드요. 바다·항구 배경 사진이 나오면 눈길 가요.",

      7: "너무 막장은 싫어요. 노년의 삶을 존중하면서도 따뜻하게 다뤄줬으면 해요.",

      8: "괜찮다 싶으면 동네 친구들한테 '유튜브에 이런 드라마 있더라' 입소문 내요.",

      10: "따뜻함이요. TV로 보니까 30~40분 정도가 좋고, 주 1~2회면 충분해요."

    }

  },

  {

    id: 'P36',

    name: '김영희',

    age: 64,

    summary: '부산, 은퇴한 은행원, 경제적 여유 있지만 정체성·무료감 큰 전형적 은퇴 시니어',

    lifestyle: '규칙적 생활: 아침 운동, 낮 독서·동호회, 저녁 TV·유튜브',

    keywords: ['은퇴', '회고', '정체성', '무료함', '노년', '여유', '은행원', '부산'],

    baseAnswers: {

      1: "규칙적으로 살아요. 아침 운동하고, 낮엔 독서 모임이나 동호회 가고, 저녁엔 TV나 유튜브 봐요. 경제적으론 여유롭지만... 뭔가 허전해요.",

      5: "과도한 막장이나 젊은이 유행어는 싫어요. 끝까지 보게 되는 건, 은퇴·회고 주제를 깊이 있게 다룰 때요.",

      6: "'은퇴', '정체성', '이제야 나를' 같은 키워드요. 고급스럽되 너무 화려하지 않은 배경이 좋아요.",

      7: "노인네들 추한 모습만 보여주는 건 불쾌해요. 우아하게 늙어가는 모습도 보여줬으면.",

      8: "잘 만들었다 싶으면 독서 모임 친구들한테 오프라인으로 추천해요.",

      10: "품격과 깊이요. 30~40분 정도가 적당하고, 주 1회 정도면 좋겠어요."

    }

  },

  {

    id: 'P37',

    name: '이금자',

    age: 68,

    summary: '대전, 은퇴 전업주부, 손주 돌봄 부담과 고부·사위 관계 사이에서 흔들리는 할머니',

    lifestyle: '아침 손주 등원 준비, 낮 손주 픽업·돌봄, 저녁 며느리·사위 눈치',

    keywords: ['손주', '돌봄', '며느리', '사위', '고부갈등', '할머니', '대전', '은퇴주부'],

    baseAnswers: {

      1: "아침 일찍 일어나서 손주 유치원 보낼 준비해요. 며느리는 일 나가니까 제가 다 해야죠. 낮엔 손주 픽업하고 저녁까지 봐줘요.",

      5: "며느리만 나쁘게 그리는 건 싫어요. 끝까지 보게 되는 건, 할머니의 고충을 진짜로 이해해줄 때요.",

      6: "'손주 돌봄', '할머니', '며느리' 같은 키워드요. 유치원·놀이터 배경이 나오면 내 얘기 같아요.",

      7: "한쪽만 피해자로 만들지 말고, 각자의 입장을 다 보여줬으면 좋겠어요.",

      8: "정말 공감될 때 댓글 달아요. 같은 처지 친구들한테 전화로 '이거 한번 봐' 하고 말해요.",

      10: "현실감이요. 20~30분 정도가 좋고, 자막이 크고 또렷했으면 해요."

    }

  },

  {

    id: 'P40',

    name: '윤미자',

    age: 63,

    summary: '강원 춘천, 식당 은퇴 후 월세살이·자녀와 소원, 경제·건강 모두 불안한 노후',

    lifestyle: '아침 단순 집안일, 낮 시장·병원·복지관, 오후 집에서 쉬며 TV',

    keywords: ['월세', '노후', '가난', '건강', '식당', '은퇴', '자녀소원', '불안'],

    baseAnswers: {

      1: "아침엔 간단히 집안일하고, 낮엔 시장 가거나 병원 가거나 복지관 가요. 오후엔 집에서 쉬면서 TV 봐요.",

      5: "너무 희망적으로 포장하는 건 싫어요. 끝까지 보게 되는 건, 가난한 노후를 솔직하게 다룰 때요.",

      6: "'월세', '노후', '가난', '건강불안' 같은 키워드요. 좁은 집이나 시장 배경이 나오면 내 얘기 같아요.",

      7: "너무 성공 스토리만 다루지 말고, 힘든 노후도 보여줬으면.",

      8: "복지관 친구들한테 '유튜브에 이런 이야기 있더라'고 말로 전해요.",

      10: "현실감이요. 20~30분 정도, 자막 크게, 말 속도는 천천히."

    }

  },

  {

    id: 'P42',

    name: '김옥자',

    age: 66,

    summary: '전남 순천, 미망인·독거, 자식에게 짐이 되고 싶지 않은 마음이 큰 여성',

    lifestyle: '아침 혼자 식사, 낮 텃밭 일, 오후 동네 경로당, 저녁 혼자 TV',

    keywords: ['독거', '미망인', '혼자', '외로움', '자식', '짐', '순천', '경로당'],

    baseAnswers: {

      1: "아침엔 혼자 밥 먹고, 낮엔 텃밭 일 조금 하고, 오후엔 경로당 가요. 남편 없으니 하루가 너무 길어요.",

      5: "너무 비참하게만 그리는 것도 싫고, 너무 행복하게만 그리는 것도 싫어요. 외로움을 있는 그대로 다룰 때 끝까지 봐요.",

      6: "'독거', '혼자', '미망인', '외로움' 같은 키워드요. 빈 집이나 혼자 밥상 차리는 장면 나오면 눈물 나요.",

      7: "자식만 나쁘게 만들지 말고, 노인도 자식한테 미안해하는 마음 있다는 걸 보여줬으면.",

      8: "잘 댓글 못 달아요. 그냥 조용히 봐요.",

      10: "진정성이요. 20분 정도로 짧게, 자막 크게."

    }

  },

  {

    id: 'P46',

    name: '조순자',

    age: 62,

    summary: '경남 창원, 공장 노동자 출신 은퇴자, 노동자 정체성과 노후 자부심이 중요한 캐릭터',

    lifestyle: '아침 가벼운 운동, 낮 노인일자리 센터, 오후 동네 산책',

    keywords: ['공장', '노동자', '은퇴', '자부심', '창원', '일자리', '정체성'],

    baseAnswers: {

      1: "아침에 가볍게 운동하고, 낮엔 노인일자리 센터 가서 간단한 일 해요. 평생 일했는데, 쉬니까 답답해요.",

      5: "노동자를 무시하거나 불쌍하게만 그리는 건 싫어요. 끝까지 보게 되는 건, 노동자의 자부심을 존중해줄 때요.",

      6: "'공장', '노동자', '은퇴', '자부심' 같은 키워드요. 공장이나 일터 배경 나오면 내 얘기 같아요.",

      7: "노동자를 가난하고 불쌍한 사람으로만 그리지 말고, 자부심 있는 사람으로 그려줬으면.",

      8: "공감되면 '맞아요' 댓글 달아요. 공장 동료들한테 카톡으로 보내요.",

      10: "존중이요. 노동자를 존중하는 시각. 20~30분 정도가 좋아요."

    }

  },

  {

    id: 'P47',

    name: '윤정숙',

    age: 67,

    summary: '강원 원주, 만성질환 관리 중인 은퇴자, 부부 상호 돌봄과 건강 이슈가 핵심',

    lifestyle: '아침 약 복용, 낮 병원·검진, 오후 남편과 산책',

    keywords: ['만성질환', '건강', '병원', '약', '부부돌봄', '노인', '원주'],

    baseAnswers: {

      1: "아침에 일어나자마자 약부터 먹어요. 낮엔 병원 가거나 검진 받고, 오후엔 남편이랑 가볍게 산책해요.",

      5: "병을 너무 비극적으로만 그리는 건 싫어요. 끝까지 보게 되는 건, 건강 문제를 현실적이면서도 희망 있게 다룰 때요.",

      6: "'만성질환', '건강', '노부부', '병원' 같은 키워드요. 병원이나 약국 배경 나오면 내 얘기 같아요.",

      7: "노인을 무기력하게만 그리지 말고, 건강 관리하며 서로 돕는 모습도 보여줬으면.",

      8: "공감되면 댓글 달아요. 남편한테 '이거 우리 얘기네' 하면서 보여줘요.",

      10: "현실감과 희망. 20~30분, 자막 크게, 말 천천히."

    }

  },

  {

    id: 'P23',

    name: '박선미',

    age: 58,

    summary: '인천, 중위소득 주부, 부모 요양+취준생 아들 사이에 낀 전형적인 샌드위치 세대',

    lifestyle: '아침 남편 출근·아들 취업준비 챙김, 낮 집안일+부모님 병원',

    keywords: ['취준생', '샌드위치세대', '부모돌봄', '자녀취업', '세대갈등', '아들', '인천'],

    baseAnswers: {

      1: "아침엔 남편 출근시키고 아들 취업준비 챙겨요. 낮에는 집안일하고 부모님 병원 모시고 가요. 제 시간은 없어요.",

      5: "젊은이들 연애나 불륜만 강조된 건 싫어요. 끝까지 보게 되는 건, 샌드위치 세대의 고민을 진짜로 다룰 때요.",

      6: "'취준생 아들', '부모 돌봄', '샌드위치 세대' 이런 키워드요.",

      7: "한쪽만 나쁘게 만들지 말고, 각자의 입장을 이해하려는 노력이 보였으면.",

      8: "'이거 딱 우리 세대 이야기'라고 느끼면 친구 단톡방·가족 단톡방에 적극 공유해요.",

      10: "현실감이 중요해요. 20~40분 정도가 적당하고, 주 2~3회 올라오면 챙겨볼게요."

    }

  },

  {

    id: 'P30',

    name: '최미정',

    age: 58,

    summary: '광주, 장애 성인 아들 돌보는 엄마, 평생 돌봄·사후 돌봄이 핵심 고민',

    lifestyle: '하루 대부분 아들 케어: 식사·위생·병원·센터',

    keywords: ['장애', '돌봄', '평생', '부모', '미래불안', '진정성', '아들', '광주'],

    baseAnswers: {

      1: "하루 대부분을 아들 케어에 사용해요. 식사 챙기고, 위생 관리하고, 병원·센터 데려다주고. 자신을 위한 시간은 거의 없어요.",

      5: "장애를 자극적으로 소비하거나 '천사 엄마' 클리셰는 싫어요. 끝까지 보게 되는 건, 진정성 있게 돌봄의 현실을 다룰 때요.",

      6: "'장애', '돌봄', '평생', '부모', '미래불안' 같은 단어요.",

      7: "장애를 존중 있게 다뤄줬으면 좋겠어요. 동정이나 감동 포르노가 아니라, 진짜 현실을요.",

      8: "본인을 진심으로 이해받는다고 느끼면, 관련 커뮤니티·단체·지인에게 강력 추천해요.",

      10: "진정성이요. 장애·돌봄을 존중 있게 다룰수록 끝까지 볼게요."

    }

  },

  {

    id: 'P33',

    name: '장윤선',

    age: 56,

    summary: '부산, 비혼 수공예 프리랜서, 반려견과 1인 가구·디지털 친숙한 크리에이터형 시니어',

    lifestyle: '집에서 하루 대부분 작업, 중간중간 반려견과 산책·카페',

    keywords: ['비혼', '혼자', '반려견', '작업', '독립', '자유', '미혼', '프리랜서', '디지털'],

    baseAnswers: {

      1: "집에서 하루 대부분 작업하고, 중간중간 반려견과 산책하거나 카페 가요. 일과 삶의 경계가 흐릿하지만 자유로워요.",

      5: "'결혼이 답이다', 비혼을 불쌍하게만 다루는 건 싫어요. 끝까지 보게 되는 건, 혼자 사는 삶을 존중해줄 때요.",

      6: "'혼자 사는 50대 여자', '반려견과', '비혼' 같은 키워드요. 작업실이나 카페 배경 좋아요.",

      7: "비혼을 조롱하거나 불쌍하게만 그리는 건 싫어요. 다양한 삶의 방식을 존중해줬으면.",

      8: "마음에 드는 채널 발견하면 인스타·카톡·커뮤니티에 능동적으로 홍보해요.",

      10: "존중이요. 비혼 삶을 불쌍하게 그리지 않고, 하나의 선택으로 존중해주는 시각이 중요해요."

    }

  }

];

const generateInterviewAnswers = (story, persona) => {

  const storyLower = story.toLowerCase();

  const matchedKeywords = persona.keywords.filter(k => storyLower.includes(k.toLowerCase()));

  const isRelevant = matchedKeywords.length > 0;

  

  const answers = {};

  

  // Q1: 하루 일과

  answers[1] = persona.baseAnswers[1];

  

  // Q2: 최근 마음에 남았던 일 (사연 기반)

  if (isRelevant) {

    const emotions = ['공감', '슬픔', '안도', '분노', '서운함'];

    const emotion = emotions[Math.floor(Math.random() * emotions.length)];

    answers[2] = `이 사연 읽고 나니까 생각나는 게 있어요. 저도 비슷한 경험이 있었거든요. 그때 ${emotion}이 밀려왔어요. 지금도 그 기억이 생생해요.`;

  } else {

    answers[2] = `요즘은 특별한 일이 없어요. 그냥 하루하루 평범하게 살고 있죠. 가끔 외로울 때도 있고, 기쁠 때도 있고 그래요.`;

  }

  

  // Q3: 가족 관계 고민 (사연 기반)

  if (storyLower.includes('자녀') || storyLower.includes('아들') || storyLower.includes('딸')) {

    answers[3] = `자식들 때문에 고민이 많아요. 이 사연처럼 저도 비슷한 상황이거든요. 말하기 어려운 건... 자식이 잘됐으면 하는데 제가 해줄 수 있는 게 없다는 거예요.`;

  } else if (storyLower.includes('남편') || storyLower.includes('부부') || storyLower.includes('배우자')) {

    answers[3] = `남편이요. 오래 살다 보니 할 얘기도 없어지고... 이 사연 보니까 남의 일 같지 않네요. 말하기 어려운 건 외롭다는 거예요.`;

  } else {

    answers[3] = `가족 관계가 제일 고민이에요. 서로 바쁘다 보니 연락도 뜸하고. 말하기 어려운 건... 외롭다는 거, 짐이 되는 건 아닌가 하는 두려움이요.`;

  }

  

  // Q4: 내 얘기 같았던 콘텐츠 (사연 기반)

  if (isRelevant) {

    answers[4] = `이 사연이랑 비슷한 영상 본 적 있어요. ${matchedKeywords[0]} 관련된 내용이었는데, 그 장면에서 주인공이 울면서 "나만 이런 게 아니구나" 하더라고요. 딱 제 심정이었어요.`;

  } else {

    answers[4] = `시니어 이야기 다루는 다큐 본 적 있어요. 나이 들어가는 게 이렇게 외롭고 힘든 거구나 싶더라고요. 그 영상 보면서 많이 울었어요.`;

  }

  

  // Q5: 초반에 끄게 되는 이유 / 끝까지 보게 되는 요소

  answers[5] = persona.baseAnswers[5];

  

  // Q6: 썸네일/제목 클릭 요소

  answers[6] = persona.baseAnswers[6];

  

  // Q7: 노후/가족 관련 이야기 기준

  answers[7] = persona.baseAnswers[7];

  

  // Q8: 댓글/공유하게 되는 경우

  answers[8] = persona.baseAnswers[8];

  

  // Q9: 있었으면 하는 에피소드 (사연 기반)

  if (isRelevant) {

    answers[9] = `이 사연 같은 이야기요. ${matchedKeywords.slice(0, 2).join('과 ')}에 대한 진짜 현실을 보여줬으면 좋겠어요. 겉으로만 포장하지 말고, 있는 그대로 솔직하게요.`;

  } else {

    answers[9] = `시니어의 진짜 삶을 다룬 이야기요. 행복한 노후만 보여주지 말고, 힘들고 외롭고 불안한 모습도 솔직하게 다뤄줬으면 해요.`;

  }

  

  // Q10: 꾸준히 보게 되려면

  answers[10] = persona.baseAnswers[10];

  

  return answers;

};

const analyzeStory = (story, persona) => {

  const storyLower = story.toLowerCase();

  

  const matchedKeywords = persona.keywords.filter(k => 

    storyLower.includes(k.toLowerCase())

  );

  const keywordScore = (matchedKeywords.length / persona.keywords.length) * 100;

  

  let viewingRate = 50 + (keywordScore * 0.3);

  let commentDensity = 5;

  let recommendScore = 5;

  

  // 페르소나별 특성 반영

  if (persona.id === 'P21' && (storyLower.includes('부산') || storyLower.includes('바다') || storyLower.includes('황혼'))) {

    viewingRate += 20;

    commentDensity += 2;

    recommendScore += 2;

  }

  

  if (persona.id === 'P36' && (storyLower.includes('은퇴') || storyLower.includes('정체성') || storyLower.includes('회고'))) {

    viewingRate += 25;

    commentDensity += 2;

    recommendScore += 2;

  }

  

  if (persona.id === 'P37' && (storyLower.includes('손주') || storyLower.includes('며느리') || storyLower.includes('돌봄'))) {

    viewingRate += 25;

    commentDensity += 3;

    recommendScore += 3;

  }

  

  if (persona.id === 'P40' && (storyLower.includes('월세') || storyLower.includes('가난') || storyLower.includes('건강'))) {

    viewingRate += 30;

    commentDensity += 3;

    recommendScore += 3;

  }

  

  if (persona.id === 'P42' && (storyLower.includes('독거') || storyLower.includes('혼자') || storyLower.includes('외로움'))) {

    viewingRate += 30;

    commentDensity += 2;

    recommendScore += 2;

  }

  

  if (persona.id === 'P46' && (storyLower.includes('공장') || storyLower.includes('노동자') || storyLower.includes('자부심'))) {

    viewingRate += 25;

    commentDensity += 3;

    recommendScore += 3;

  }

  

  if (persona.id === 'P47' && (storyLower.includes('건강') || storyLower.includes('병원') || storyLower.includes('질환'))) {

    viewingRate += 25;

    commentDensity += 2;

    recommendScore += 2;

  }

  

  if (persona.id === 'P23' && (storyLower.includes('취준') || storyLower.includes('샌드위치') || storyLower.includes('자녀'))) {

    viewingRate += 25;

    commentDensity += 3;

    recommendScore += 3;

  }

  

  if (persona.id === 'P30' && (storyLower.includes('장애') || storyLower.includes('돌봄') || storyLower.includes('평생'))) {

    viewingRate += 40;

    commentDensity += 4;

    recommendScore += 4;

  }

  

  if (persona.id === 'P33' && (storyLower.includes('비혼') || storyLower.includes('혼자') || storyLower.includes('독립'))) {

    viewingRate += 30;

    commentDensity += 4;

    recommendScore += 4;

  }

  

  if (storyLower.includes('막장') || storyLower.includes('충격')) {

    if (['P21', 'P36'].includes(persona.id)) {

      viewingRate -= 20;

      recommendScore -= 2;

    }

  }

  

  viewingRate = Math.min(95, Math.max(30, viewingRate));

  commentDensity = Math.min(10, Math.max(1, commentDensity));

  recommendScore = Math.min(10, Math.max(1, recommendScore));

  

  const dropoffPoints = [

    '초반 배경 설명 부분',

    '중반 갈등이 심화되는 지점',

    '후반 해결 방향이 나올 때',

    '마지막까지 시청 가능'

  ];

  const dropoffIndex = viewingRate > 80 ? 3 : viewingRate > 60 ? 2 : viewingRate > 40 ? 1 : 0;

  

  const commentExamples = {

    high: ['정말 공감됩니다. 저도 비슷한 경험이 있어요.', '마음이 너무 아프네요. 응원합니다.', '제 이야기를 듣는 것 같아요.'],

    medium: ['힘내세요.', '잘 보고 갑니다.', '공감 가는 부분이 있네요.'],

    low: ['...', '흠', '그렇군요']

  };

  const commentLevel = commentDensity > 7 ? 'high' : commentDensity > 4 ? 'medium' : 'low';

  

  const oneLiners = {

    high: ['내 이야기 같아서 눈물이 납니다', '너무 공감돼서 끝까지 봤어요', '이런 이야기 기다렸어요'],

    medium: ['공감 가는 부분이 있네요', '나쁘지 않았어요', '볼만했습니다'],

    low: ['별로 와닿지 않네요', '좀 지루했어요', '내 상황과는 달라요']

  };

  const oneLinerLevel = viewingRate > 75 ? 'high' : viewingRate > 50 ? 'medium' : 'low';

  

  return {

    viewingRate: Math.round(viewingRate),

    commentDensity: Math.round(commentDensity),

    recommendScore: Math.round(recommendScore),

    dropoffPoint: dropoffPoints[dropoffIndex],

    commentExample: commentExamples[commentLevel][Math.floor(Math.random() * commentExamples[commentLevel].length)],

    oneLiner: oneLiners[oneLinerLevel][Math.floor(Math.random() * oneLiners[oneLinerLevel].length)],

    matchedKeywords,

    interviewAnswers: generateInterviewAnswers(story, persona)

  };

};

export default function SeniorStoryValidator() {

  const [story, setStory] = useState('');

  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState(null);

  const [activeTab, setActiveTab] = useState('scores');

  const [selectedPersona, setSelectedPersona] = useState(null);

  const validateStory = () => {

    if (!story.trim()) {

      alert('사연을 입력해주세요.');

      return;

    }

    setLoading(true);

    setResults(null);

    setTimeout(() => {

      const personaResults = NEW_PERSONAS.map(persona => {

        const analysis = analyzeStory(story, persona);

        return {

          persona,

          ...analysis

        };

      });

      

      setResults(personaResults);

      setLoading(false);

    }, 2000);

  };

  const calculateAverages = () => {

    if (!results) return null;

    const avgViewing = results.reduce((sum, r) => sum + r.viewingRate, 0) / results.length;

    const avgComment = results.reduce((sum, r) => sum + r.commentDensity, 0) / results.length;

    const avgRecommend = results.reduce((sum, r) => sum + r.recommendScore, 0) / results.length;

    const totalScore = (avgViewing * 0.4 + avgComment * 10 * 0.3 + avgRecommend * 10 * 0.3).toFixed(1);

    

    return { avgViewing, avgComment, avgRecommend, totalScore };

  };

  const getChartData = () => {

    if (!results) return [];

    return results.map((r) => ({

      name: r.persona.name,

      시청지속률: r.viewingRate,

      댓글밀도: r.commentDensity * 10,

      추천의향: r.recommendScore * 10,

    }));

  };

  const getRadarData = () => {

    if (!results) return [];

    const avgs = calculateAverages();

    return [

      { metric: '시청지속률', value: avgs.avgViewing },

      { metric: '댓글밀도', value: avgs.avgComment * 10 },

      { metric: '추천의향', value: avgs.avgRecommend * 10 },

    ];

  };

  const loadExample = () => {

    setStory(`부산 해운대에 사는 62세 할머니 이야기입니다.

손주 돌봄 때문에 매일 새벽 5시에 일어납니다. 며느리는 회사에 가고, 저는 손주 유치원 준비부터 저녁까지 혼자 돌봐요.

"내가 낳은 것도 아닌데..." 하는 생각이 들 때도 있지만, 며느리한테 미움받을까 봐 말도 못 하고 있습니다.

사랑하는 건 맞는데, 가끔은 제 인생은 언제 사나 싶어요.`);

  };

  const averages = calculateAverages();

  return (

    <div className="min-h-screen w-full bg-gradient-to-br from-pink-100 via-rose-100 to-fuchsia-100 py-8 px-4 sm:px-6 lg:px-8 flex justify-center">

      <div className="w-full max-w-7xl">

        <div className="text-center mb-10 px-4">

          <h1 className="text-4xl md:text-5xl font-bold text-pink-900 mb-3">🎬 시니어 사연 파일럿 검증</h1>

          <p className="text-pink-700 font-medium text-lg mb-3">10명의 핵심 페르소나가 사연을 보고 평가하며 심층 인터뷰에 답합니다</p>

          <div className="inline-flex items-center gap-2 bg-pink-200 text-pink-800 px-5 py-2.5 rounded-full text-sm font-semibold shadow-md">

            <Zap className="w-5 h-5" />

            <span>사연 기반 맞춤 인터뷰 생성</span>

          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            <div className="bg-white rounded-xl shadow-xl border-2 border-pink-200 p-6 h-full">

              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-3">

                <h2 className="text-xl md:text-2xl font-bold text-pink-900 text-center sm:text-left">📝 파일럿 사연 입력</h2>

              <button

                onClick={loadExample}

                className="text-sm bg-pink-100 hover:bg-pink-200 text-pink-800 px-4 py-2 rounded-lg transition font-semibold whitespace-nowrap"

              >

                예시 불러오기

              </button>

            </div>

            <textarea

              value={story}

              onChange={(e) => setStory(e.target.value)}

              placeholder="검증할 사연을 입력하세요...&#10;&#10;각 페르소나가 이 사연을 보고 10개 심층 인터뷰 질문에 답변합니다."

              className="w-full h-96 p-4 border-2 border-pink-300 rounded-lg resize-none focus:ring-4 focus:ring-pink-400 focus:border-pink-500 transition text-base"

            />

            <button

              onClick={validateStory}

              disabled={loading || !story.trim()}

              className="w-full mt-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:from-pink-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg hover:shadow-xl"

            >

              {loading ? (

                <>

                  <Loader2 className="w-5 h-5 animate-spin" />

                  페르소나 평가 중...

                </>

              ) : (

                <>

                  <Play className="w-5 h-5" />

                  검증 시작

                </>

              )}

            </button>

          </div>

          {averages && (

            <div className="bg-white rounded-xl shadow-xl border-2 border-pink-200 p-6 h-full">

              <h2 className="text-2xl md:text-3xl font-bold text-pink-900 mb-6 text-center">📊 종합 평가</h2>

              <div className="grid grid-cols-2 gap-4 mb-6 max-w-2xl mx-auto">

                <div className="bg-gradient-to-br from-pink-100 to-pink-200 p-5 rounded-xl border-2 border-pink-300 shadow-md text-center">

                  <div className="flex items-center justify-center gap-2 mb-3">

                    <TrendingUp className="w-6 h-6 text-pink-700" />

                    <span className="text-sm text-pink-800 font-bold">평균 시청지속률</span>

                  </div>

                  <div className="text-4xl font-bold text-pink-700">{averages.avgViewing.toFixed(1)}%</div>

                </div>

                <div className="bg-gradient-to-br from-rose-100 to-rose-200 p-5 rounded-xl border-2 border-rose-300 shadow-md text-center">

                  <div className="flex items-center justify-center gap-2 mb-3">

                    <MessageCircle className="w-6 h-6 text-rose-700" />

                    <span className="text-sm text-rose-800 font-bold">평균 댓글밀도</span>

                  </div>

                  <div className="text-4xl font-bold text-rose-700">{averages.avgComment.toFixed(1)}/10</div>

                </div>

                <div className="bg-gradient-to-br from-fuchsia-100 to-fuchsia-200 p-5 rounded-xl border-2 border-fuchsia-300 shadow-md text-center">

                  <div className="flex items-center justify-center gap-2 mb-3">

                    <Share2 className="w-6 h-6 text-fuchsia-700" />

                    <span className="text-sm text-fuchsia-800 font-bold">평균 추천의향</span>

                  </div>

                  <div className="text-4xl font-bold text-fuchsia-700">{averages.avgRecommend.toFixed(1)}/10</div>

                </div>

                <div className="bg-gradient-to-br from-pink-100 to-rose-200 p-5 rounded-xl border-2 border-pink-400 shadow-md text-center">

                  <div className="flex items-center justify-center gap-2 mb-3">

                    <AlertCircle className="w-6 h-6 text-pink-800" />

                    <span className="text-sm text-pink-900 font-bold">종합 점수</span>

                  </div>

                  <div className="text-4xl font-bold text-pink-800">{averages.totalScore}/100</div>

                </div>

              </div>

              <div style={{ width: '100%', height: '256px', maxWidth: '500px', margin: '0 auto' }}>

                <ResponsiveContainer width="100%" height="100%">

                  <RadarChart data={getRadarData()}>

                    <PolarGrid stroke="#fda4af" />

                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#9f1239', fontSize: 14, fontWeight: 600 }} />

                    <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#9f1239' }} />

                    <Radar name="평가" dataKey="value" stroke="#ec4899" fill="#f472b6" fillOpacity={0.7} strokeWidth={3} />

                  </RadarChart>

                </ResponsiveContainer>

              </div>

            </div>

          )}

        </div>

        {results && (

          <>

            <div className="bg-white rounded-xl shadow-xl border-2 border-pink-200 p-6 mb-6">

              <h2 className="text-2xl md:text-3xl font-bold text-pink-900 mb-6 text-center">📈 페르소나별 상세 점수</h2>

              <div style={{ width: '100%', height: '400px' }}>

                <ResponsiveContainer width="100%" height="100%">

                  <BarChart data={getChartData()} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>

                    <CartesianGrid strokeDasharray="3 3" stroke="#fda4af" />

                    <XAxis 

                      dataKey="name" 

                      angle={-15} 

                      textAnchor="end" 

                      height={80}

                      tick={{ fill: '#9f1239', fontSize: 12, fontWeight: 600 }}

                    />

                    <YAxis 

                      domain={[0, 100]} 

                      tick={{ fill: '#9f1239', fontSize: 12, fontWeight: 600 }}

                      label={{ value: '점수', angle: -90, position: 'insideLeft', fill: '#9f1239', fontWeight: 600 }}

                    />

                    <Tooltip 

                      contentStyle={{ 

                        backgroundColor: '#fce7f3', 

                        border: '2px solid #ec4899',

                        borderRadius: '8px',

                        fontWeight: 600

                      }}

                    />

                    <Legend 

                      wrapperStyle={{ fontWeight: 600, color: '#9f1239' }}

                    />

                    <Bar dataKey="시청지속률" fill="#ec4899" radius={[8, 8, 0, 0]} />

                    <Bar dataKey="댓글밀도" fill="#f472b6" radius={[8, 8, 0, 0]} />

                    <Bar dataKey="추천의향" fill="#fb7185" radius={[8, 8, 0, 0]} />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </div>

            <div className="bg-white rounded-xl shadow-xl border-2 border-pink-200 p-6 mb-6">

              <div className="flex items-center justify-center gap-4 mb-6 border-b pb-2">

                <button

                  onClick={() => setActiveTab('scores')}

                  className={`pb-3 px-4 font-bold transition ${

                    activeTab === 'scores'

                      ? 'border-b-4 border-pink-600 text-pink-700'

                      : 'text-pink-400 hover:text-pink-600'

                  }`}

                >

                  💬 사연 평가

                </button>

                <button

                  onClick={() => setActiveTab('interview')}

                  className={`pb-3 px-4 font-bold transition flex items-center gap-2 ${

                    activeTab === 'interview'

                      ? 'border-b-4 border-pink-600 text-pink-700'

                      : 'text-pink-400 hover:text-pink-600'

                  }`}

                >

                  <Users className="w-4 h-4" />

                  심층 인터뷰 (사연 기반)

                </button>

              </div>

              {activeTab === 'scores' && (

                <div className="space-y-4">

                  <h2 className="text-2xl md:text-3xl font-bold text-pink-900 mb-6 text-center">💬 페르소나별 사연 반응</h2>

                  <div className="overflow-x-auto">

                    <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-lg">

                      <thead>

                        <tr className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">

                          <th className="px-4 py-4 text-left font-bold text-sm border-r border-pink-400">페르소나</th>

                          <th className="px-4 py-4 text-center font-bold text-sm border-r border-pink-400">키워드</th>

                          <th className="px-4 py-4 text-center font-bold text-sm border-r border-pink-400">시청지속률</th>

                          <th className="px-4 py-4 text-center font-bold text-sm border-r border-pink-400">댓글밀도</th>

                          <th className="px-4 py-4 text-center font-bold text-sm border-r border-pink-400">추천의향</th>

                          <th className="px-4 py-4 text-left font-bold text-sm border-r border-pink-400">이탈 지점</th>

                          <th className="px-4 py-4 text-left font-bold text-sm border-r border-pink-400">예상 댓글</th>

                          <th className="px-4 py-4 text-left font-bold text-sm">한줄 평</th>

                        </tr>

                      </thead>

                      <tbody>

                        {results.map((result, idx) => (

                          <tr 

                            key={idx} 

                            className={`${idx % 2 === 0 ? 'bg-pink-50' : 'bg-white'} hover:bg-rose-100 transition`}

                          >

                            <td className="px-3 py-3 border-r border-pink-200">

                              <div className="bg-gradient-to-br from-pink-100 to-rose-100 p-3 rounded-lg border-2 border-pink-300 shadow-sm">

                                <div className="font-bold text-pink-900 text-base mb-2">

                                  {result.persona.name} ({result.persona.age}세)

                                </div>

                                <div className="text-xs text-pink-700 leading-relaxed">

                                  {result.persona.summary}

                                </div>

                              </div>

                            </td>

                            <td className="px-3 py-3 border-r border-pink-200">

                              {result.matchedKeywords.length > 0 ? (

                                <div className="flex flex-wrap gap-1 justify-center">

                                  {result.matchedKeywords.map((kw, i) => (

                                    <span key={i} className="px-2 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs font-bold whitespace-nowrap border-2 border-yellow-300">

                                      #{kw}

                                    </span>

                                  ))}

                                </div>

                              ) : (

                                <span className="text-gray-400 text-xs">-</span>

                              )}

                            </td>

                            <td className="px-3 py-3 text-center border-r border-pink-200">

                              <div className="bg-pink-200 p-3 rounded-lg border-2 border-pink-400 shadow-sm">

                                <div className="text-xs text-pink-700 font-semibold mb-1">시청률</div>

                                <div className="text-2xl font-bold text-pink-800">

                                  {result.viewingRate}%

                                </div>

                              </div>

                            </td>

                            <td className="px-3 py-3 text-center border-r border-pink-200">

                              <div className="bg-rose-200 p-3 rounded-lg border-2 border-rose-400 shadow-sm">

                                <div className="text-xs text-rose-700 font-semibold mb-1">댓글</div>

                                <div className="text-2xl font-bold text-rose-800">

                                  {result.commentDensity}/10

                                </div>

                              </div>

                            </td>

                            <td className="px-3 py-3 text-center border-r border-pink-200">

                              <div className="bg-fuchsia-200 p-3 rounded-lg border-2 border-fuchsia-400 shadow-sm">

                                <div className="text-xs text-fuchsia-700 font-semibold mb-1">추천</div>

                                <div className="text-2xl font-bold text-fuchsia-800">

                                  {result.recommendScore}/10

                                </div>

                              </div>

                            </td>

                            <td className="px-3 py-3 border-r border-pink-200">

                              <div className="bg-white p-3 rounded-lg border-2 border-pink-300 shadow-sm min-h-[80px] flex items-center">

                                <span className="text-sm text-pink-800 font-medium leading-relaxed">{result.dropoffPoint}</span>

                              </div>

                            </td>

                            <td className="px-3 py-3 border-r border-pink-200">

                              <div className="bg-white p-3 rounded-lg border-2 border-pink-300 shadow-sm min-h-[80px] flex items-center">

                                <span className="text-sm text-pink-800 italic leading-relaxed">"{result.commentExample}"</span>

                              </div>

                            </td>

                            <td className="px-3 py-3">

                              <div className="bg-white p-3 rounded-lg border-2 border-pink-300 shadow-sm min-h-[80px] flex items-center">

                                <span className="text-sm text-pink-800 font-semibold leading-relaxed">{result.oneLiner}</span>

                              </div>

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

      </div>

              )}

              {activeTab === 'interview' && (

                <div className="space-y-6">

                  <div className="mb-6">

                    <h2 className="text-2xl md:text-3xl font-bold text-pink-900 mb-4 text-center">🎤 페르소나 선택</h2>

                    <p className="text-base text-pink-700 font-medium mb-4 text-center">각 페르소나가 입력하신 사연을 바탕으로 10개 질문에 답변합니다</p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto">

                      {results.map((result, idx) => (

                        <button

                          key={idx}

                          onClick={() => setSelectedPersona(result)}

                          className={`p-3 rounded-xl text-sm font-bold transition shadow-md ${

                            selectedPersona?.persona.id === result.persona.id

                              ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white border-2 border-pink-700'

                              : 'bg-gradient-to-br from-pink-50 to-rose-50 text-pink-800 hover:from-pink-100 hover:to-rose-100 border-2 border-pink-200'

                          }`}

                        >

                          {result.persona.name}

                          <div className="text-xs opacity-75">{result.persona.age}세</div>

        </button>

                      ))}

                    </div>

                  </div>

                  {selectedPersona && (

                    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6">

                      <div className="mb-6 pb-4 border-b border-pink-200">

                        <h3 className="text-2xl font-bold text-gray-800 mb-2">

                          {selectedPersona.persona.name} ({selectedPersona.persona.age}세)

                        </h3>

                        <p className="text-gray-600">{selectedPersona.persona.summary}</p>

                        <p className="text-sm text-gray-500 mt-1">{selectedPersona.persona.lifestyle}</p>

                      </div>

                      <div className="space-y-6">

                        {INTERVIEW_QUESTIONS.map((q) => (

                          <div key={q.id} className="bg-white rounded-lg p-4 shadow-sm">

                            <div className="flex items-start gap-3 mb-3">

                              <span className="flex-shrink-0 w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold text-sm">

                                {q.id}

                              </span>

                              <div className="flex-1">

                                <h4 className="font-bold text-gray-800 mb-1">{q.question}</h4>

                                <p className="text-xs text-gray-500">{q.detail}</p>

                              </div>

                            </div>

                            <div className="ml-11 pl-4 border-l-2 border-pink-200">

                              <p className="text-gray-700 leading-relaxed">

                                "{selectedPersona.interviewAnswers[q.id]}"

                              </p>

                            </div>

                          </div>

                        ))}

                      </div>

                    </div>

                  )}

                  {!selectedPersona && (

                    <div className="text-center py-12 text-gray-500">

                      <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />

                      <p>위에서 페르소나를 선택하면 입력하신 사연을 바탕으로 한</p>

                      <p>10개 질문에 대한 맞춤 답변을 볼 수 있습니다</p>

                    </div>

                  )}

                </div>

              )}

            </div>

          </>

        )}

      </div>

    </div>

  );

}
