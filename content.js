/* ============================================================
   홈페이지의 글은 거의 모두 이 파일에 있습니다. 글을 바꿀 때는 이 파일만 고치세요.

   규칙 1) 따옴표 " " 또는 ` ` 안의 글자만 바꾸기
   규칙 2) 줄 끝의 쉼표 , 는 지우지 않기
   규칙 3) [대괄호] 로 된 글은 아직 채우지 않은 빈칸

   이 홈페이지와 이 파일은 누구나 볼 수 있습니다.
   주민번호, 집 주소, 환자를 알아볼 수 있는 내용은 적지 마세요.
   ============================================================ */
const CONTENT = {
  // true  = 작업 중: 노란 빈칸이 보임
  // false = 공개용: 채우지 않은 빈칸과 빈 메뉴가 자동으로 숨겨짐
  draft: false,

  // 제안을 받을 이메일. 비워 두면 보내기 버튼이 꺼집니다
  email: "ptkrlee@gmail.com",

  // 사진 파일을 같은 폴더에 올리고 파일 이름을 적으세요. 예: "profile.jpg"
  photo: "",

  // 첫 화면 아래의 세 가지 모습. photo는 images 폴더의 사진 이름
  identity: [
    { title: "연구하는 사람", photo: "images/researcher.webp", alt: "검은 옷을 입고 정면을 바라보는 이화경",
      text: "물리치료사로 임상에서 만난 질문을 연구와 기술로 풀어갑니다." },
    { title: "나누는 사람", photo: "images/speaker.webp", alt: "턱을 괴고 미소 짓는 이화경",
      text: "대학 강의실과 지역사회에서 건강한 움직임을 이야기합니다." },
    { title: "연주하는 사람", photo: "images/musician.webp", alt: "무대에서 바이올린을 연주하는 이화경",
      text: "바이올린을 연주하며, 연주자가 오래 연주할 수 있는 몸을 연구합니다." },
  ],

  // 인사말. 빈 줄을 넣으면 문단이 나뉩니다
  about: `아침에 스스로 침대에서 일어나는 일.
두 발로 걸어 가까운 시장에 다녀오는 일.
사랑하는 사람과 식탁에 마주 앉는 일.
그리고 오랫동안 좋아해 온 악기를 다시 연주하는 일.

우리가 무심코 지나치는 평범한 하루에는 수많은 신체적 기능과 움직임이 담겨 있습니다.

물리치료사로서 임상에서 만난 사람들, 연구자로서 마주한 수많은 데이터, 그리고 교육자로서 학생들과 나눈 질문들은 저를 하나의 주제로 이끌었습니다.

우리는 어떻게 나이가 들어서도, 질병과 장애를 경험한 이후에도 자신다운 삶을 이어갈 수 있을까.

저는 노인재활과 근감소증, 지역사회 통합돌봄을 비롯해 예술의학과 디지털 헬스케어에 이르기까지 인간의 움직임과 일상을 연구하고 있습니다.

제가 연구하고, 가르치고, 새로운 도전을 이어가는 이유는 하나입니다.
누구나 자신의 삶을 스스로 살아갈 수 있도록.`,

  // 전문 분야
  expertise: [
    { title: "건강한 노화", en: "Healthy Aging", color: "#008765",
      text: "노인재활, 근감소증, 지역사회 통합돌봄. 나이가 들어도 살던 곳에서 자신의 발로 걸으며 생활을 이어가도록 돕습니다." },
    { title: "예술의학", en: "Performing Arts Medicine", color: "#E5162B",
      text: "연주자의 건강과 연주 관련 근골격계 질환. 사랑하는 음악을 오래 계속할 수 있는 몸을 연구합니다." },
    { title: "디지털 헬스케어", en: "Digital Health", color: "#0047C7",
      text: "AI 기반 돌봄, 동작 분석, 기술사업화. 일상이 예기치 않게 무너지지 않도록 기술과 재활을 연결합니다." },
  ],

  // 현재 하는 일. { } 한 묶음이 한 칸
  career: [
    { when: "2026.06 ~ 현재", title: "㈜피티브로 기업부설연구소", text: "소장" },
    { when: "2025.07 ~ 현재", title: "㈜닥터치유", text: "창업, 공동대표를 거쳐 사내이사" },
    { when: "2023.09 ~ 현재", title: "리핏테라피 방문운동서비스센터", text: "대표" },
    { when: "2024.03 ~ 현재", title: "양산부산대학교병원 의생명융합연구원", text: "재활의학과 연구원" },
    { when: "2023.03 ~ 현재", title: "경남정보대학교 물리치료과", text: "외래교수. 피부물리치료, 일상생활활동, 수치료, 의료법규, 병리학" },
  ],

  // 학회와 협회 활동
  societies: [
    { when: "현재", title: "대한근감소증물리치료분과학회", text: "교육이사" },
    { when: "2024.03 ~ 현재", title: "대한예술의학회", text: "사무국 간사" },
    { when: "2024.03 ~ 현재", title: "한국노인시설물리치료사협의회", text: "경상지부장" },
    { when: "2024.03 ~ 현재", title: "부산치유협회", text: "사무국장" },
    { when: "2024.01 ~ 현재", title: "대한물리치료사협회 경남지부", text: "학술이사" },
    { when: "2023.10 ~ 현재", title: "대한근감소증물리치료학회", text: "운동특별위원장" },
  ],

  // 지난 경력
  past: [
    { when: "2023.03 ~ 2026년 2학기", title: "경남대학교 물리치료학과", text: "외래교수. 피부물리치료, 재활의학, 근거중심물리치료, 의료법규, 영상진단학, 임상기록" },
    { when: "2025.12 ~ 2026.02", title: "국립부경대학교 액티브 시니어 헬스케어중개연구센터", text: "박사후연구원" },
    { when: "2025.01 ~ 2025.12", title: "단국대학교병원", text: "AI 기반 자동배설 관리로봇 연구원" },
    { when: "2024.03 ~ 2025.02", title: "가고파통합노인복지센터", text: "물리치료사" },
    { when: "2021.03 ~ 2023.02", title: "연세대학교의료원 신촌세브란스 재활병원", text: "물리치료사" },
  ],

  // 학력
  education: [
    { when: "2024.08", title: "경남대학교 일반대학원 물리치료학 박사", text: "8주 간의 이중과제 낙상예방 운동프로그램이 노인의 신체조성과 기능, 균형, 인지기능 그리고 심리사회적 특성에 미치는 효과" },
    { when: "2021.02", title: "경남대학교 일반대학원 물리치료학 석사", text: "두피근막이완기법 적용이 긴장성두통 환자의 통증과 삶의 질에 대한 6개월 추적관찰 연구" },
    { when: "2019.02", title: "경남대학교 물리치료학 학사", text: "" },
  ],

  // 자격
  licenses: [
    { when: "2019", title: "물리치료사 면허", text: "보건복지부" },
    { when: "2021", title: "정형도수전문물리치료사", text: "대한정형도수물리치료학회" },
    { when: "2021", title: "통합 신경발달치료 INDT", text: "대한통합물리치료과학회" },
    { when: "2019", title: "Lymphedema Therapist", text: "Norton School of Lymphatic Therapy, USA" },
    { when: "2016, 2020", title: "2급 생활스포츠지도사 (보디빌딩, 태권도)", text: "국민체육진흥공단" },
  ],

  // 수상
  awards: [
    { when: "2026", title: "경상남도지사 표창", text: "도민건강과 보건의료서비스 향상 기여" },
    { when: "2024", title: "국제학술대회 최우수상", text: "2024 BUSAN International Conference" },
    { when: "2024", title: "국제학술대회 최우수논문상", text: "Korea Society for Neuromuscular Physical Therapy and Japan Society for Physical Therapy International Conference" },
    { when: "2020", title: "국제학술대회 대상", text: "KSIM & ICSPTS International Conference" },
    { when: "2019", title: "문화체육관광부 장관 표창", text: "2018 평창 동계올림픽대회 및 동계패럴림픽대회 개최 유공" },
  ],

  // 주요 논문
  papers: [
    { when: "게재 예정", title: "Resolving Fifth-Digit Discomfort in Violinists: An Ergonomic Approach to Anatomical Limitations", text: "Journal of Hand Therapy, 39(3), SCI" },
    { when: "게재 예정", title: "Effects of 12-Week Blood Flow Restriction Exercise Program on Body Composition, Physical Function, and Balance in Sarcopenic Older Women", text: "Journal of Therapy, 2(1)" },
    { when: "2024", title: "한국형 물리치료근무환경 측정도구 개발 및 평가", text: "대한통합의학회지, 12(2), 65-76" },
    { when: "2023", title: "혈액투석과 근감소증의 연관성에 관한 문헌고찰", text: "대한통합의학회지, 11(3), 185-194" },
    { when: "2022", title: "Effects of a Scalp Myofascial Release Technique on Pain and Quality of Life for Patients with Tension-Type Headache", text: "Journal of International Academy of Physical Therapy Research, 13(2), 2628-2634" },
    { when: "2018", title: "Effects of a Single-Session Cognitive Enhancement Fitness Program on Serum Brain-Derived Neurotrophic Factor Levels and Cognitive Function in Middle Aged Women", text: "Journal of Sports Science and Medicine, 17(1), 110-116, SCI" },
  ],

  // 국제학술대회 구두 발표
  talks: [
    { when: "2025.10", title: "Left Arm Ergonomic Strategy in Violin Players with 5th Finger Shortness", text: "대한재활의학회" },
    { when: "2024.07", title: "Measurement of Violinist's Performance Relating Scapular Dyskinesis and Trunk Asymmetry using 3D Scanner", text: "Performing Arts Medicine Association" },
  ],

  // 저서(모두 공저)와 특허
  books: [
    { when: "2026.09", title: "노쇠 예방을 위한 건강 운동 가이드북", text: "공저, 도서출판 의학서원. 수원특례시 권선구보건소, 대한물리치료사협회, 대한근감소증물리치료분과학회" },
    { when: "2025", title: "한 권으로 완성되는 메타인지 학습서 물리치료사 의료관계법규", text: "공저, 수인메디컬" },
    { when: "2023", title: "아쿠아테라피", text: "공저, 한국치유협회" },
    { when: "2023", title: "브레인요가: 스스로 회복하는 힘을 기르는 뇌건강, 나에게 주는 이완과 휴식", text: "공저, 한국치유협회" },
    { when: "2025 ~ 2026", title: "특허 출원 3건", text: "공동 발명" },
  ],

  // 강연과 교육: 새 강연은 맨 위에 한 줄 추가
  lectures: [
    { when: "2026.12.17", title: "2026년 경남형 통합돌봄 성과보고회 발표", text: "창원시" },
    { when: "2026.11.19", title: "근감소증 신체평가와 인지기능평가", text: "경상남도 중부권 돌봄노동자 지원센터" },
    { when: "2026.10.15", title: "스포츠테이핑", text: "경상남도 중부권 돌봄노동자 지원센터, 요양보호사 대상" },
    { when: "2026.07.14", title: "장애인 운동관리 교육", text: "경상남도 지역장애인보건의료센터, 장애인과 가족, 종사자 약 20명" },
    { when: "2026.06.25", title: "치매 위험도 교육과 스포츠테이핑", text: "창원도우누리, 재가활동사 등 132명" },
    { when: "2026.06.16", title: "테이핑 교육과 인지기능평가 실습", text: "경남동부보훈지청, 약 40명" },
    { when: "2025.12.16", title: "모두를 위한 안전한 돌봄", text: "진해장애인자립생활센터, 10명" },
    { when: "2025.06.30", title: "환자 이동(휠체어) 기술과 테이핑 교육", text: "창원시재가센터, 요양보호사와 사회복지사 20명" },
    { when: "2024.11.11", title: "테이프와 밴드 활용 교육", text: "" },
    { when: "2024.10.30", title: "환자와 나를 위한 테이핑", text: "경상남도 중부권 돌봄노동자 지원센터, 요양보호사 약 40명" },
  ],

  // 직접 만든 서비스. link에 주소를 적으면 바로가기가 생깁니다
  projects: [
    { title: "PTcare", text: "방문운동 평가와 기록을 한곳에서 관리하는 플랫폼. BBS, MBI, MoCA와 신체기능 평가를 대상자와 회차별로 이어서 기록합니다.", link: "https://www.ptcarenote.kr/" },
    { title: "오륙도 안전걷기로드", text: "부산치유협회가 운영하는 해안길 걷기 체험의 안내와 신청 사이트. 테이핑, 바른자세 걷기, 자가회복 프로그램을 소개합니다.", link: "https://safetyroad.vercel.app/" },
  ],

  // 삶의 기록: 새 글은 맨 위에 한 묶음 추가. body에 쓴 글은 눌러서 펼쳐 읽습니다
  journal: [
    { when: "[날짜]", title: "[첫 번째 기록 제목]", text: "[한 줄 요약]",
      body: `[본문. 공연, 강의, 현장에서 느낀 점 등 자유롭게]` },
  ],

  // 함께할 수 있는 일
  services: [
    { title: "강연", text: "건강한 노화, 근감소증, 통합돌봄, 연주자 건강을 주제로 한 강연" },
    { title: "자문", text: "재활, 돌봄 사업과 디지털 헬스케어 기술에 대한 자문" },
    { title: "공동 연구", text: "노인재활, 예술의학, 재활과학 분야의 연구 협력" },
    { title: "칼럼과 기고", text: "움직임과 노화, 돌봄을 다루는 글" },
  ],
};
