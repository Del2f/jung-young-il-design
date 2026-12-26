// The captions describe the original output, even when the portfolio serves a smaller review copy.
export const character = [
  {
    short:'쇼핑몰 아이콘',title:'100픽셀 안에 남긴 두 귀',
    body:'마빗의 몸을 다 그리면 작은 아이콘에서 기능이 잘 보이지 않았습니다. 집은 지붕에, 장바구니는 손잡이에 두 귀를 남겼습니다. 검색은 돋보기, 메뉴는 세 줄이라는 익숙한 형태를 유지했습니다.',
    type:'icon-strip',art:[['mabit-home','홈'],['mabit-shop','스토어'],['mabit-bag','장바구니'],['mabit-find','검색'],['mabit-me','내 정보'],['mabit-menu','메뉴 시안']]
  },
  {
    short:'영상',title:'치약을 잡아당기는 10초',
    body:'튜브보다 작은 마빗이 온몸으로 뚜껑을 당기는 장면을 영상으로 옮겼습니다. 치약 숏폼은 제품을 가까이 보여 준 뒤 양치하는 마빗으로 이어집니다. 같은 장면에 한국어와 일본어로 각각 다른 엔딩을 붙였습니다.',
    type:'mabit-films',video:true,art:[['mabit-pull','치약 당기기 · 10초'],['mabit-ko','1450 치약 · 한국어'],['mabit-ja','1450 치약 · 일본어'],['mabit-wash','바디워시 · 한국어']]
  }
];
export const retail = [
  {
    short:'제품 촬영',title:'제품을 옮기지 않고 제목의 자리를 바꾸다',
    body:'하얀 튜브가 배경에 묻히지 않도록 그림자를 살렸습니다. 가로 배너에서는 제품 오른쪽에, 세로 배너에서는 제품 위에 이름을 두었습니다. 같은 사진을 쓰더라도 제품과 글자가 서로 가리지 않는 자리는 달랐습니다.',
    type:'campaign',art:[['set-pc','PC 배너 · 2560 × 1440'],['set-mobile','모바일 배너 · 1200 × 1920'],['set-camera','제품 촬영 현장'],['set-tubes','튜브와 단상자 보정 컷']]
  },
  {
    short:'상품 목록',title:'작은 섬네일에서 2+2를 읽는 법',
    body:'치약 두 개와 칫솔 두 개가 한 세트입니다. 제품만 보이는 컷은 네 개의 윤곽을 분리했습니다. 배지가 필요한 컷은 왼쪽에 여백을 만들고, 일본어로 바꿀 때도 배지가 수량을 가리지 않도록 했습니다.',
    type:'triptych',art:[['bundle-plain','쿠팡용 제품 단독 컷'],['bundle-ko','한국어 배지'],['bundle-ja','일본어 배지']]
  },
  {
    short:'카드뉴스',title:'칫솔모 굵기를 숫자와 그림으로',
    body:'AI로 피드 초안을 만들기 전 제품 정보와 편집 기준을 정리했습니다. 첫 장에는 0.01mm만 크게 쓰고, 다음 장의 단면도로 그 크기를 설명했습니다. 마지막에는 제품 형태와 글자, 한일 표기를 다시 대조했습니다.',
    type:'cards-six',art:[['card-front','한국어판 표지'],['card-ko','칫솔모 단면 · 한국어'],['card-ja','칫솔모 단면 · 일본어'],['card-brush','질감 확대'],['card-diagram','각 부분의 명칭'],['card-end','제품 연출 · 1080 × 1350']]
  }
];
export const campaign = [
  {
    short:'행사 현장',title:'나란히 놓인 두 배너의 역할',
    body:'뉴코아 부천점의 ‘만원의 행복’ 행사에서는 하나의 배너에 모든 혜택을 넣지 않았습니다. 왼쪽에는 가격을 크게, 오른쪽에는 크리스마스 사은품과 매장 위치를 담았습니다. 계산대 앞에서도 같은 가격 문구를 한 번 더 만날 수 있습니다.',
    type:'banners',art:[['pb-price','가격 안내 · 600 × 1800 mm'],['pb-gift','사은품과 위치 안내'],['pb-pair','부천점 X배너 설치 현장'],['pb-counter','매장 안의 행사 포스터']]
  },
  {
    short:'매장 보정',title:'조명 아래에서 달라진 핑크',
    body:'매장 조명의 노란 기운 때문에 선반과 화장품이 함께 주황빛을 띠었습니다. 제품의 흰 부분을 기준으로 색을 맞추고, 로고와 선반에서 쁘띠박스의 핑크가 보이도록 보정했습니다. 같은 촬영 컷의 두 JPG를 겹쳐 비교할 수 있습니다.',
    type:'compare',art:[['pb-reference','비교용 JPG'],['pb-pink','색 보정본']]
  }
];

export const serum = {
  slug:'my-labs', name:'MY, Labs',category:'Product Design · Localization',
  title:'흰 배경에서도 읽히는 세럼 이름',
  intro:'유리병과 물방울의 투명한 느낌은 유지하면서, 처음 본 사람이 제품 이름을 바로 읽을 수 있게 NMN 세럼 상세페이지를 다시 디자인했습니다. 패키지와 사용법도 같은 흐름에서 다뤘습니다.',
  cover:'serum-glass',alt:'두 개의 스포이드 용기로 연출한 마이랩스 세럼',companion:'serum-drop',sideAlt:'스포이드 끝의 제형',theme:'product',
  parts:[
    {short:'첫 화면',title:'같은 사진, 더 또렷한 제목',body:'5월 시안의 흰 제목은 하이라이트가 강한 부분에서 잘 읽히지 않았습니다. 6월에는 제품명과 로고를 검게 바꾸고 본문과 크기 차이를 키웠습니다. 7월 일본어판에서도 이 대비를 유지했습니다.',type:'triptych',art:[['serum-may','5월 · 첫 시안'],['serum-june','6월 · 제목과 로고 수정'],['serum-ja','7월 · 일본어판']]},
    {short:'제형 연출',title:'스포이드 끝에서 한 방울이 떨어질 때',body:'제형의 점도는 문장 한 줄로 전달하기 어려웠습니다. 스포이드에서 액체가 길게 늘어지는 순간을 반복해 볼 수 있게 상세페이지에 3초 분량의 움직임을 넣었습니다.',type:'single-film',video:true,art:[['serum-drop','제형 상세 · 원본 GIF의 무음 영상 변환본']]},
    {short:'패키지',title:'상자의 앞면이 작아져도',body:'단상자를 펼쳐 놓고 앞면에서 보일 제품명과 용량을 먼저 확인했습니다. 실물 사진에서는 유리병의 곡면을 따라 흐려지는 글자를 살피고, 판매용 이미지에서는 병과 상자의 이름이 한 번에 보이게 정렬했습니다.',type:'triptych',art:[['serum-label','단상자 그래픽 전개'],['serum-bottle','정면 사진 보정'],['serum-box','제품과 단상자 섬네일']]},
    {short:'한일 사용법',title:'세 단계의 순서를 유지한 일본어판',body:'사용법을 세 장의 그림으로 나눠 같은 위치에 두었습니다. 번역 뒤 문장 길이가 달라지는 곳에서는 줄을 다시 나눠 설명이 해당 그림과 가까이 있도록 했습니다.',type:'results',art:[['serum-use','한국어 사용 가이드'],['serum-use-ja','일본어 사용 가이드']]}
  ]
};
export const wash = {
  slug:'body-wash',name:'Body Wash',category:'E-commerce · Motion · Packaging',
  title:'4.72초의 움직임을 더 가볍게',
  intro:'바디워시의 첫 장면은 메마른 표면으로 물이 스며드는 모습입니다. 작은 화면에서 기다리는 시간을 고려해, 장면의 길이를 유지한 채 GIF의 프레임 수를 조정했습니다.',
  cover:'wash-hero',alt:'거품 사이로 보이는 마이베스룸 바디워시',companion:'wash-lavender',sideAlt:'물속 빛과 라벤더 이미지',theme:'product',
  parts:[
    {short:'모션 비교',title:'같은 크기, 같은 길이, 절반의 프레임',body:'1000 × 600 픽셀과 재생 시간은 유지하고 118프레임을 59프레임으로 줄였습니다. 두 GIF의 실제 파일 크기는 각각 18.91 MB와 10.10 MB로, 두 번째 파일이 46.6% 작습니다. 아래 비교 영상은 웹 재생용 MP4입니다.',type:'two',video:true,sync:true,art:[['wash-full','기존 GIF · 118프레임 / 18.91 MB'],['wash-light','저용량 GIF · 59프레임 / 10.10 MB']]},
    {short:'패키지',title:'펌프의 실루엣까지 맞춘 상품 이미지',body:'상자 목업에서는 앞면과 옆면의 글자가 어떻게 이어지는지 확인했습니다. 용기는 검은 펌프가 배경에서 분명하게 보이도록 하고, 세트 컷에서는 상자와 용기의 바닥선을 맞췄습니다.',type:'triptych',art:[['wash-side','단상자 목업'],['wash-dark','펌프와 흰색 용기'],['wash-pack','판매용 섬네일']]},
    {short:'상품 비교',title:'비슷한 흰 병을 구별하는 순서',body:'상세페이지에서는 구성과 차이를 한 화면에서 확인할 수 있도록 병의 높이와 이름을 맞췄습니다. 일본어판에서도 같은 순서로 항목을 읽을 수 있도록 문장의 길이와 행간을 조정했습니다.',type:'results',art:[['wash-ko','상품 비교 · 한국어'],['wash-ja','상품 비교 · 일본어']]}
  ]
};
export const hakata = {
  slug:'hakata',name:'Hakata Pop-up',category:'MY, BATHROOM · Retail Graphics',
  title:'작은 진열대 안에 만든 마빗의 욕실',
  intro:'일본 하카타 팝업을 위해 마빗을 크게 보여 주는 배경과 제품 옆에서 읽을 안내물을 나눠 디자인했습니다. 매대 위 제품을 가리지 않도록 배치 가이드에 높이와 간격을 표시했습니다.',
  cover:'pop-wide',alt:'일본어 인쇄물과 제품, 태블릿이 놓인 하카타 팝업 현장',
  parts:[
    {short:'배치 가이드',title:'그래픽보다 먼저 정한 제품의 위치',body:'가운데에는 치약과 칫솔, 세럼과 바디워시를 배치하고, 뒤에는 마빗을 보여 줄 면을 확보했습니다. 현장에서 인쇄물과 받침대를 구분할 수 있게 도안과 위치를 한 장에 정리했습니다.',type:'drawing',art:[['pop-plan','배경 · 전시 · 소품 영역별 VMD 가이드']]},
    {short:'뒤쪽 배경',title:'멀리서 먼저 보이는 A4 네 장',body:'매대 가장 뒤에 나란히 세운 배경입니다. 치약과 마빗을 크게 넣은 장면 사이에 제품 네 가지를 설명하는 포스터를 두고, 마지막은 글 없이 욕조에 앉은 마빗으로 마무리했습니다.',type:'backdrop',art:[['pop-paste','차콜 치약 패키지'],['pop-rabbit','마빗과 치약 · 일본어 포스터'],['pop-ritual','제품 네 가지를 소개하는 포스터'],['pop-bath','욕조에 앉은 마빗']]},
    {short:'제품 옆',title:'흰 바탕에 제품과 글자만',body:'왼쪽 치약과 바디워시 옆, 오른쪽 세럼 옆에 놓도록 만든 A5 포스터입니다. 첫 장은 손글씨로 쓴 숫자와 성분을 따라 제품 세 가지를 차례로 보여 주고, 다음 장은 세로로 쌓은 문장 아래에 세럼 병을 반복했습니다.',type:'results',art:[['pop-daily','치약 · 칫솔 · 바디워시 포스터'],['pop-products','세럼 포스터']]},
    {short:'성분 카드',title:'제품명 다음에 성분, 마지막에 QR 코드',body:'매대 앞 작은 아크릴에 넣는 카드입니다. 제품마다 성분의 양이 달라도 제품명과 설명, 성분표, QR 코드의 자리는 같게 맞췄습니다.',type:'two',art:[['pop-card-paste','치약 · 칫솔 안내 카드'],['pop-card-serum','세럼 안내 카드']]},
    {short:'현장',title:'손을 뻗는 거리에서 보는 카드',body:'작은 카드는 제품 바로 아래, 큰 포스터는 뒤쪽에 놓였습니다. 완성된 현장에서는 중앙 아크릴 너머의 제품과 마빗이 사진 한 장 안에 겹쳐 보입니다.',type:'drawing',art:[['pop-near','하카타 매대 · 제품과 안내 카드의 실제 배치']]}
  ]
};
export const beauty = {
  slug:'beautyora-brand',name:'BEAUTYORA',category:'B2B · Editorial · Motion · Retail',
  title:'약국, 파트너, 매장에서 만나는 뷰티오라',
  intro:'입점을 검토하는 약국에는 실제 매대가, 브랜드와 유통 파트너에게는 어떤 일을 함께 하는지가 중요합니다. 소개서와 웹 화면에서 먼저 보일 내용을 독자에 맞춰 나누고, 같은 브랜드를 팝업 그래픽으로 확장했습니다.',
  cover:'key-start',alt:'뷰티오라 브랜드 필름의 오프닝 로고',
  parts:[
    {short:'소개서',title:'독자에 따라 달라진 첫 장',body:'약국용 8쪽 제안서는 매대 사진으로 시작합니다. 유통 파트너용은 12쪽으로 압축하고, 오프라인용 21쪽과 통합본 25쪽은 노란 바탕과 로고를 공통으로 사용했습니다.',type:'book-grid',art:[['book-pharmacy','약국 입점 제안서 · 8쪽'],['book-partner','유통 파트너 소개서 · 12쪽'],['book-offline','오프라인 소개서 · 21쪽'],['book-group','통합 소개서 · 25쪽']],link:['editorial','소개서 내지 보기'],extra:['beautyora','입점 랜딩페이지 보기']},
    {short:'브랜드 필름',title:'한 장의 메시지를 시간 순서로 나누다',body:'HTML로 만든 브랜드 필름에서는 검은 배경 위에 한 문장을 먼저 띄운 뒤, 밝은 정보 화면으로 전환했습니다. 아래 시간 표시를 누르면 실제 작업에서 저장한 다섯 장면을 비교할 수 있습니다.',type:'sequence',art:[['key-start','02.6초 · 로고'],['key-type','06.5초 · 메시지'],['key-diagram','10.2초 · 운영 구조'],['key-loop','14.0초 · 채널'],['key-final','28.5초 · 엔딩']]},
    {short:'비클린 팝업',title:'모서리에서도 이어지는 어닝',body:'현대백화점 비클린 팝업 매대를 정면 두 장과 측면 두 장으로 나눴습니다. 1450 mm 폭의 앞면은 영문과 국문으로 나누고 750 mm 측면까지 분홍색 어닝의 간격을 이어 갔습니다.',type:'exhibit',art:[['bc-strip','포맥스 네 면의 펼침 도안'],['bc-en','정면 왼쪽 · 영문'],['bc-kr','정면 오른쪽 · 국문']]},
    {short:'설치 현장',title:'매대 앞과 옆에서 본 행사명',body:'앞에서는 두 언어를 한눈에 읽을 수 있고, 옆으로 돌아가면 좁은 면에 맞춰 두 줄로 나눈 제목이 보입니다. 제품을 가리지 않도록 행사 그래픽은 상판 아래로 내렸습니다.',type:'exhibit-real',art:[['bc-corner','코너에서 본 비클린 매대'],['bc-front','한글과 영문이 나란히 놓인 정면']]}
  ]
};
export const hiring = {
  slug:'recruitment',name:'Recruitment',category:'Digital Editorial · Job Listings',
  title:'지원자가 찾는 순서로 만든 채용 공고',
  intro:'어떤 곳에서 일하는지, 하루에 어떤 일을 맡는지, 어떻게 지원하는지. 지원자가 궁금해할 질문에 맞춰 뷰티오라와 픽오라, 쁘띠박스의 채용 상세페이지를 구성했습니다.',
  cover:'hire-brand',alt:'뷰티오라 뷰티 어드바이저 채용 첫 화면',companion:'hire-pink',sideAlt:'쁘띠박스 매장 판매직 모집',theme:'hiring',
  parts:[
    {short:'규격',title:'1024픽셀과 860픽셀에서 유지할 것',body:'잡코리아용은 폭 1024px, 사람인용은 860 × 9000px에 맞춰 제작했습니다. 두 규격에서 영문 헤드라인 다음으로 직무명이 보이고, 주요 조건을 바로 훑어볼 수 있도록 정리했습니다.',type:'book-grid',art:[['hire-brand','뷰티 어드바이저 · 잡코리아'],['hire-small','뷰티 어드바이저 · 사람인'],['hire-large','약국 영업 · 잡코리아'],['hire-sales','약국 영업 · 사람인']]},
    {short:'직무별 구성',title:'세 가지 역할과 여섯 가지 매장 업무',body:'뷰티 어드바이저와 약국 영업은 담당 업무를 세 묶음으로 나누고 번호를 붙였습니다. 매장에서 여러 일을 병행하는 쁘띠박스 판매직은 여섯 개의 아이콘과 짧은 문장으로 하루의 업무를 보여 줬습니다.',type:'triptych',art:[['tasks-brand','뷰티 어드바이저 · 업무 발췌'],['tasks-sales','약국 영업 관리 · 업무 발췌'],['tasks-pink','쁘띠박스 판매직 · 업무 발췌']]}
  ]
};
export const desk = {
  slug:'frame-desk',name:'Frame Desk',category:'AI · Video Automation · Web Tool',
  title:'인터뷰에서 쇼츠 초안까지 자동으로',
  intro:'매장에서 촬영한 인터뷰를 짧은 세로 영상으로 편집할 때마다 대사를 다시 듣고 자막의 시작점을 찍었습니다. 이 반복 작업을 줄이려고 AI 음성 인식과 컷 편집, 자막 조절, 영상 출력을 한곳에 모은 로컬 웹 도구 Frame Desk를 만들었습니다.',
  cover:'fd-hinoa',alt:'Frame Desk에서 출력한 히노아 쇼츠의 제품 장면',theme:'desk',
  parts:[
    {short:'초안 생성',title:'AI가 찾은 구간을 편집의 출발점으로',body:'한국어 음성을 인식해 단어별 시간을 기록하고, 무음이나 반복 발화가 있는 구간을 찾습니다. 화면 변화와 소리 크기도 함께 분석해 러프컷을 만듭니다. 현장 소음 때문에 잘못 인식한 브랜드명은 원음을 듣고 고칩니다.',type:'triptych',art:[['fd-touch','닥터스터치 · 도입부 제목'],['fd-deep','바로딥 · 자막과 강조 영역'],['fd-idea','아이오디아 × 뷰티 · 세로 구도']]},
    {short:'컷과 자막',title:'말은 이어 가고 화면은 제품으로',body:'히노아 영상의 12.73초부터는 제품을 비춥니다. 원본 영상의 99.88초 장면과 49.62초에 시작한 대사를 따로 선택했습니다. 다음 컷에서는 말하는 시점에 맞춰 핵심 단어의 색을 바꿨습니다.',type:'timing',art:[['fd-hinoa','히노아 V7 · 15초대의 제품 컷과 강조 자막']]},
    {short:'검수',title:'자동 배치 뒤에 남는 세 구간',body:'로고는 화면 상단 중앙에 두되 닥터스터치 편집본에서는 인터뷰이의 얼굴과 겹치는 세 구간만 왼쪽으로 옮겼습니다. 컷별 설정을 저장하고 출력한 뒤 검은 프레임, 음성과 영상 길이 차이를 검사했습니다.',type:'quality',art:[['fd-touch','닥터스터치 V3 · 기본 위치가 적용된 제품 컷']]},
  ]
};

// Frame counts reflect the edit lists and the encoded file, including the outro transition.
export const cuts = [
  {name:'히노아',key:'fd-hinoa',rev:'V7',frames:857,from:12.9,spans:[75,27,65,77,71,67,69,79,61,72,61,71,62]},
  {name:'닥터스터치',key:'fd-touch',rev:'V3',frames:737,from:0,spans:[33,61,42,44,59,41,17,35,44,45,32,65,42,36,39,40,62]},
  {name:'바로딥',key:'fd-deep',rev:'V3',frames:560,from:1.46,spans:[35,48,64,69,56,43,44,74,65,62]},
  {name:'아이오디아 × 뷰티',key:'fd-idea',rev:'V3',frames:1166,from:.1,spans:[63,35,40,49,45,78,70,68,52,83,66,45,63,66,84,81,53,63,62]}
];
