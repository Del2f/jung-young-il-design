import { character, retail, campaign, desk, serum, wash, hakata, beauty, hiring } from './collections.mjs';
const [bathroom, fx, petite] = [
  {
    slug: 'my-bathroom', name: 'MY, BATHROOM', category: 'Cafe24 · E-commerce · Brand',
    title: '공식몰에서 제품을 발견하고 구입하기까지',
    intro: '처음 온 고객이 마이베스룸을 둘러보는 동안, 원하는 제품이 정해진 고객은 바로 구매할 수 있게 했습니다. 첫 화면에 섹션별 바로가기를 놓고 제품 배너에는 구매 버튼을 남겼습니다.',
    cover: 'shop', alt:'손글씨와 마빗이 있는 카페24 공식몰 첫 화면',companion:'shop-mobile',sideAlt:'공식몰 모바일 첫 화면',theme:'storefront',
    parts: [
      {short:'반응형 UI', title:'같은 제품, 다른 읽기 순서', body:'넓은 화면에서는 제품 옆에 이름과 구매 버튼을 놓았습니다. 모바일에서는 문구와 제품을 위아래로 나누고, 사진 아래에 바로 누를 수 있는 구입하기 버튼을 두었습니다.',
       type:'screens', art:[['shop-tube','PC · 제품과 문구를 좌우로 배치'],['shop-tube-mobile','모바일 · 제품 아래 구매 버튼']], link:['shop','공식몰 PC · 모바일 비교']},
      ...retail.slice(0,1),
      {short:'상세페이지', title:'어떤 치약인지 묻는 첫 문장', body:'제품 이름으로 시작한 초안을 고쳐서 숯 알갱이 치약을 써 봤는지 먼저 물었습니다. 제형에 관심이 생기면 사용법으로 이어집니다. 일본어판도 같은 순서로 읽을 수 있도록 제목 길이를 조정했습니다.',
       type:'posters', art:[['charcoal-before','초안'],['charcoal-after','개편안'],['charcoal-ja','일본어판']], link:['charcoal','한일 상세페이지 보기']},
      ...retail.slice(1),
      {short:'기본형', title:'마빗을 알아보는 단서', body:'가느다란 수염을 지워도, 눈을 감아도 마빗으로 보이게 하려면 무엇이 남아야 할까요? 길게 솟은 두 귀 안쪽을 검게 채우고 코를 얼굴 한가운데에 작게 놓았습니다. 선으로 그린 기본형에서 입체 시안까지 같은 인상이 이어집니다.',
       type:'faces', art:[['mabit-line','기본 선화'],['mabit-volume','입체 비주얼'],['mabit-stamp','원형 인장']]},
      {short:'일러스트', title:'한 컷으로 보여 주는 욕실의 일상', body:'마빗이 작은 앞발로 힘껏 잡아당기는 치약 뚜껑. 평범한 물건도 토끼 옆에 놓으면 커집니다. 이 크기 차이를 이용해 제품의 용도와 마빗의 성격을 한 장면에 담았습니다.',
       type:'drawing', art:[['mabit-tube','치약과 칫솔 · AI 활용 장면 시안']], link:['mabit','캐릭터 디자인 전체 보기']},
      ...character,
      {short:'매대·소개서', title:'진열대 위로 귀만 빼꼼', body:'매대 앞에서는 여러 제품을 동시에 봅니다. 캐릭터를 제품 뒤로 보내고 귀만 아치 위로 내밀었습니다. 소개서에서는 반대로 첫 장에서 마빗을 크게 보여 준 뒤 제품별 차이를 한 장에 모았습니다.',
       type:'two',art:[['vmd-arch','마이베스룸 종합 매대 시안'],['editorial-series','소개서의 제품 라인업']], link:['vmd','매대 시안 보기'], extra:['editorial','소개서 보기']}
    ]
  },
  {
    slug:'fx-atelier', name:'FX ATELIER', category:'AI · Web Development · Art Direction',
    title:'웹디자이너가 직접 만든 이미지 효과 사이트',
    intro:'한 장씩 효과를 바꾸다 보면 처음 봤던 질감이 잘 기억나지 않았습니다. 비교·레이어·저장을 먼저 설계하고, Claude와 대화하며 브라우저에서 작동하는 편집기를 구현했습니다. 쁘띠박스 포스터와 마이베스룸 피드에 직접 사용했습니다.',
    cover:'fx-screen', alt:'쁘띠박스 포스터에 여러 효과를 적용해 비교하는 실제 편집 화면',
    parts:[
      {short:'편집 기능', title:'비교하고, 겹치고, 저장하기', body:'작업 화면 아래에 48가지 프리셋을 나란히 놓고 효과의 차이를 바로 볼 수 있게 했습니다. 81가지 필터 중에서 레이어마다 필요한 효과를 겹치고 강도를 조절합니다. 자주 쓰는 조합은 이름을 붙여 다른 사진에 다시 적용합니다.',
       type:'two',art:[['fx-brush-ui','칫솔 · 효과 레이어 편집'],['fx-wash-ui','바디워시 · 전체 강도 조절']]},
      {short:'적용 결과', title:'흰 제품 두 가지, 서로 다른 질감', body:'칫솔은 가우시안 블러, RGB 시프트, 픽셀 스트레치와 필름 입자를 겹쳐 흑백의 경계를 흔들었습니다. 바디워시는 필름 톤에 블룸과 입자를 더한 뒤 타일의 반사광이 남도록 전체 강도를 50%로 낮췄습니다. 두 이미지 모두 같은 도구에서 4:5 비율로 내보냈습니다.',
       type:'results',art:[['fx-brush','칫솔 · 1080 × 1350'],['fx-wash','바디워시 · 1080 × 1350']], link:['fx-atelier','편집 화면과 비교 데모 열기']}
    ]
  },
  {
    slug:'petite-box', name:'Petite Box', category:'Mobile · Campaign · Print',
    title:'화면과 매장에서 읽는 거리를 디자인하다',
    intro:'휴대폰으로 소식을 접하고, 매장 앞에서 멈추고, 진열대에서 제품을 살펴보는 순간을 따라갔습니다. 핑크색과 광택은 이어 가고, 거리에 맞춰 글자 크기와 정보량을 바꿨습니다.',
    cover:'petite', alt:'라이트 패널과 제품이 진열된 쁘띠박스 매장',
    parts:[
      {short:'모바일', title:'손에 들고 읽는 모집 공고',body:'먼저 어떤 공간을 체험하게 되는지 보여 주고, 참여 브랜드와 만날 수 있는 제품군을 순서대로 소개했습니다. 오픈 전 매장 예시에는 AI로 제작한 이미지임을 표시했습니다.',
       type:'posters',art:[['petite-event','체험단 모집'],['petite-pick','참여 브랜드'],['petite-place','제품 카테고리']]},
      ...campaign,
      {short:'매장 그래픽', title:'멀리서 읽는 한 줄, 가까이서 보는 제품',body:'라이트 패널에서는 모델 아래로 제목과 로고가 모이도록 명암을 맞췄습니다. 매대에서는 클렌저가 원 밖으로 살짝 나오도록 해 실제 용기와 연결했습니다. 112mm 인쇄물의 제품 외곽에서 2mm 떨어진 칼선을 별도 레이어로 나눴습니다.',
       type:'production',art:[['petite-light','라이트 패널'],['pop-cleanser','클렌저 POP · 칼선 시안'],['petite-objects','GPT Image · 장식 그래픽 시안']], link:['petite','캠페인 제작물 전체 보기']}
    ]
  }
];

// Keep the next-project links in the same order as the home page.
export const stories = [bathroom, serum, fx, desk, petite, wash, beauty, hiring, hakata];
export const scope = {
  'my-bathroom':'카페24 반응형 UI · 촬영과 배너 · 상세페이지 · 마빗 캐릭터 디자인',
  'my-labs':'제품 연출 · 상세페이지 개편 · 패키지 · 일본어판 디자인',
  'fx-atelier':'기능 기획 · Claude를 활용한 웹 구현 · 제품 이미지 편집',
  'frame-desk':'로컬 웹 도구 설계와 구현 · 영상 편집 자동화 · 자막 및 출력 검수',
  'petite-box':'모바일 캠페인 · 라이트 패널과 POP 제작 · 매장 사진 보정',
  'body-wash':'상품 이미지 · 상세페이지 모션 · GIF 용량 최적화',
  'beautyora-brand':'소개서 구성과 편집 · 키노트 모션 · 팝업 그래픽',
  'recruitment':'직무별 정보 설계 · 채용 채널별 상세페이지 디자인',
  'hakata':'일본어 상품 안내물 · 매대 배치 가이드'
};
