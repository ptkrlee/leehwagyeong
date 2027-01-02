/* ============================================================
   홈페이지의 글은 거의 모두 이 파일에 있습니다. 글을 바꿀 때는 이 파일만 고치세요.
   영문 페이지(en.html)의 글은 content.en.js에 있으니 함께 고치세요.

   규칙 1) 따옴표 " " 또는 ` ` 안의 글자만 바꾸기
   규칙 2) 줄 끝의 쉼표 , 는 지우지 않기
   규칙 3) [대괄호] 로 된 글은 아직 채우지 않은 빈칸
   규칙 4) \n 은 줄 바꿈, | 는 "자리가 모자라면 여기서 줄을 바꾸라"는 표시, \n- 은 점 목록.
           셋 다 화면에는 보이지 않습니다. 5th 같은 서수는 저절로 위첨자가 됩니다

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
  photo: "images/hero.webp",

  // 첫 화면 오른쪽에 보이는 대표 직함. short는 휴대폰에서 얼굴 옆에 보이는 짧은 말
  roles: [
    { title: "㈜피티브로 기업부설연구소장", short: "연구소장" },
    { title: "㈜닥터치유 사내이사, |최고의료책임자(CMO)", short: "CMO" },
    { title: "경남정보대학교 외래교수", short: "외래교수" },
    { title: "글로벌휴먼타임즈 의료전문기자", short: "의료전문기자" },
  ],

  // 소개 아래의 세 가지 모습. photo는 images 폴더의 사진 이름
  identity: [
    { title: "연구하는 사람", color: "#008765", photo: "images/researcher.webp", alt: "흰 가운을 입고 팔짱을 낀 이화경",
      text: "물리치료사로 임상에서 만난 질문을 |연구와 기술로 풀어갑니다." },
    { title: "나누는 사람", color: "#0047C7", photo: "images/speaker.webp", alt: "턱을 괴고 미소 짓는 이화경",
      text: "대학 강의실과 지역사회에서 |건강한 움직임을 이야기합니다." },
    { title: "연주하는 사람", color: "#E5162B", photo: "images/musician.webp", alt: "무대에서 바이올린을 연주하는 이화경",
      text: "바이올린을 연주하며, |연주자가 오래 연주할 수 있는 |몸을 연구합니다." },
  ],

  // 인사말. 빈 줄을 넣으면 문단이 나뉩니다. 첫 문단은 한 줄마다 색이 다릅니다
  about: `아침에 스스로 |침대에서 일어나는 일.
두 발로 걸어 |가까운 시장에 다녀오는 일.
사랑하는 사람과 |식탁에 마주 앉는 일.
그리고 오랫동안 좋아해 온 |악기를 다시 연주하는 일.

우리가 무심코 지나치는 |평범한 하루에는 |수많은 신체적 기능과 |움직임이 담겨 있습니다.

물리치료사로서 임상에서 만난 사람들, |연구자로서 마주한 수많은 데이터, |그리고 교육자로서 |학생들과 나눈 질문들은 |저를 하나의 주제로 이끌었습니다.

우리는 어떻게 나이가 들어서도, |질병과 장애를 경험한 이후에도 |자신다운 삶을 이어갈 수 있을까.

저는 노인재활과 근감소증, |지역사회 통합돌봄을 비롯해 |예술의학과 디지털 헬스케어에 |이르기까지 |인간의 움직임과 일상을 |연구하고 있습니다.

제가 연구하고, 가르치고, |새로운 도전을 이어가는 이유는 하나입니다.
누구나 자신의 삶을 |스스로 살아갈 수 있도록.`,

  // 전문 분야
  expertise: [
    { title: "건강한 노화", en: "Healthy Aging", color: "#008765",
      text: "노인재활, 근감소증, |지역사회 통합돌봄\n나이가 들어도 살던 곳에서 |자신의 발로 걸으며 |생활을 이어가도록 돕습니다." },
    { title: "디지털 헬스케어", en: "Digital Health", color: "#0047C7",
      text: "AI 기반 돌봄, |동작 분석, |기술사업화\n일상이 예기치 않게 |무너지지 않도록 |기술과 재활을 연결합니다." },
    { title: "예술의학", en: "Performing Arts Medicine", color: "#E5162B",
      text: "연주자의 건강, |연주 관련 근골격계 질환\n사랑하는 음악을 |오래 계속할 수 있는 |몸을 연구합니다." },
  ],

  // 현재 하는 일. { } 한 묶음이 한 칸
  career: [
    { when: "2026.06 ~ 현재", title: "㈜피티브로 기업부설연구소", text: "소장" },
    { when: "2025.07 ~ 현재", title: "㈜닥터치유", text: "사내이사, 최고의료책임자(CMO)\n창업, 공동대표 역임" },
    { when: "2023.09 ~ 현재", title: "리핏테라피 방문운동서비스센터", text: "대표" },
    { when: "2024.03 ~ 현재", title: "양산부산대학교병원 의생명융합연구원", text: "재활의학과 연구원" },
    { when: "2023.03 ~ 현재", title: "경남정보대학교 물리치료과", text: "외래교수\n피부물리치료, |일상생활활동, |수치료, |의료법규, |병리학, |아동물리치료" },
    { when: "현재", title: "글로벌휴먼타임즈", text: "의료전문기자" },
  ],

  // 학회와 협회 활동
  societies: [
    { when: "현재", title: "대한근감소증물리치료분과학회", text: "교육이사" },
    { when: "2023.10 ~ 2026.05", title: "대한근감소증물리치료연구회 |(현 분과학회)", text: "운동특별위원장" },
    { when: "2024.03 ~ 현재", title: "대한예술의학회", text: "사무국 간사" },
    { when: "2024.03 ~ 현재", title: "한국노인시설물리치료사협의회", text: "경상지부장" },
    { when: "2024.03 ~ 현재", title: "부산치유협회", text: "사무국장" },
    { when: "2024.01 ~ 현재", title: "대한물리치료사협회 경남지부", text: "학술이사" },
  ],

  // 왼쪽 여백에서 0부터 올라가는 숫자. n에 숫자를 직접 적거나, count에 목록 이름을 적으면 그 목록의 개수를 셈. 연도는 year: true
  stats: {
    career: [
      { n: 1049, unit: "시간", label: "인증받은 봉사시간" },
      { n: 208, unit: "건", label: "자원봉사 참여" },
      { count: ["licenses"], unit: "개", label: "면허와 자격" },
      { count: ["awards"], unit: "건", label: "수상과 표창" },
    ],
    papers: [
      { count: ["papers"], unit: "편", label: "주요 논문" },
      { count: ["research"], unit: "건", label: "연구사업 참여" },
      { count: ["books"], unit: "권", label: "저서(공저)" },
      { count: ["patents"], unit: "건", label: "특허 출원" },
    ],
    lectures: [
      { n: 2014, year: true, unit: "년부터", label: "이어온 강연과 교육" },
      { count: ["programs"], unit: "건", label: "프로그램 개발과 콘텐츠" },
    ],
  },

  // 지난 경력
  past: [
    { when: "2023.03 ~ |2026년 2학기", title: "경남대학교 물리치료학과", text: "강사\n피부물리치료, |재활의학, |근거중심물리치료, |의료법규, |영상진단학, |임상기록" },
    { when: "2025.12 ~ 2026.02", title: "국립부경대학교 액티브 시니어 |헬스케어중개연구센터", text: "박사후연구원" },
    { when: "2025.01 ~ 2025.12", title: "단국대학교병원", text: "AI 기반 자동배설 관리로봇 연구원" },
    { when: "2024.03 ~ 2025.02", title: "가고파통합노인복지센터", text: "물리치료사" },
    { when: "2021.03 ~ 2023.02", title: "연세대학교의료원 |신촌세브란스 재활병원", text: "재활1팀 물리치료사\n성인입원물리치료실, |로봇재활센터, |병상물리치료(Bedside PT), |통증치료실 순환근무" },
  ],

  // 학력
  education: [
    { when: "재학 중", title: "동의대학교 미래교육원 음악학사 과정", text: "" },
    { when: "2024.08", title: "경남대학교 일반대학원 물리치료학 박사", text: "박사학위논문\n8주 간의 이중과제 낙상예방 운동프로그램이 |노인의 신체조성과 기능, 균형, 인지기능 |그리고 심리사회적 특성에 미치는 효과" },
    { when: "2021.02", title: "경남대학교 일반대학원 물리치료학 석사", text: "석사학위논문\n두피근막이완기법 적용이 |긴장성두통 환자의 통증과 삶의 질에 대한 |6개월 추적관찰 연구" },
    { when: "2019.02", title: "경남대학교 물리치료학 학사", text: "" },
  ],

  // 자격
  licenses: [
    { when: "2019", title: "물리치료사 면허", text: "보건복지부" },
    { when: "2021", title: "정형도수전문물리치료사", text: "대한정형도수물리치료학회" },
    { when: "2021", title: "통합 신경발달치료 INDT", text: "대한통합물리치료과학회" },
    { when: "2019", title: "Lymphedema Therapist", text: "Norton School of Lymphatic Therapy, USA" },
    { when: "2016, 2020", title: "2급 생활스포츠지도사 |(보디빌딩, 태권도)", text: "국민체육진흥공단" },
    { when: "2022", title: "성인 및 아동 응급처치, |혈액매개감염관리, |산소처치, |업무현장 CPR/AED", text: "First Response Training International" },
    { when: "2022", title: "유소년스포츠지도사 (보디빌딩)", text: "국민체육진흥공단" },
    { when: "2020", title: "태권도 5단", text: "국기원" },
    { when: "2020", title: "국제 태권도 사범 3급", text: "국기원" },
    { when: "2020", title: "브레인요가 지도사 1급", text: "한국치유협회" },
    { when: "2020", title: "피지오필라테스 지도사 2급", text: "한국항노화협회" },
    { when: "2015", title: "Gymstick Muscle Instructor's Trainer", text: "Gymstick Korea" },
  ],

  // 수상
  awards: [
    { when: "2026.08", title: "국제학술대회 대상", text: "ITC 2026, Korea Therapy Association" },
    { when: "2026", title: "경상남도지사 표창", text: "도민건강과 보건의료서비스 향상 기여" },
    { when: "2024", title: "국제학술대회 최우수상", text: "2024 BUSAN International Conference" },
    { when: "2024", title: "국제학술대회 최우수논문상", text: "Korea Society for Neuromuscular Physical Therapy |and Japan Society for Physical Therapy |International Conference" },
    { when: "2020", title: "국제학술대회 대상", text: "KSIM & ICSPTS International Conference" },
    { when: "2020", title: "제215기 국제 태권도 사범 |연수 표창", text: "국기원 세계태권도연수원" },
    { when: "2019", title: "문화체육관광부 장관 표창", text: "2018 평창 동계올림픽대회 및 |동계패럴림픽대회 개최 유공" },
    { when: "2017", title: "제2회 해양레저 청년 일자리창출 |아이디어 공모전 장려상", text: "해양수산부" },
    { when: "2016", title: "제1회 해양레저 청년 일자리창출 |아이디어 공모전 우수상", text: "해양수산부" },
  ],

  // 주요 논문
  papers: [
    { when: "2026.12", title: "Biomechanical Characteristics |and Practice-Related Factors |Associated with Shoulder Pain |in Violinists |with Perceived Fifth Finger Shortness:\nAn Exploratory Cross-Sectional Study", text: "Journal of Clinical Medicine, |16(1), 307 (2027)", link: "https://doi.org/10.3390/jcm0004768029" },
    { when: "2026.12", title: "Effectiveness of Lordotic Curve-Controlled Traction |with or without Rotational Technique |on Lumbar Intervertebral Disc Disease:\nA Randomized Controlled Trial", text: "Medicine, 105(51), e51800", link: "https://doi.org/10.1097/MD.0000000000051800" },
    { when: "2026.11", title: "Resolving Fifth-Digit Discomfort in Violinists:\nAn Ergonomic Approach to Anatomical Limitations", text: "Journal of Hand Therapy, 온라인 선공개, SCI", link: "https://doi.org/10.1016/j.jht.2026.06.012" },
    { when: "2026.06", title: "Effects of 12-Week |Blood Flow Restriction Exercise Program |on Body Composition, |Physical Function, and Balance |in Sarcopenic Older Women", text: "Journal of Therapy, |2(1), 75–81", link: "https://jtw.kr/journal/" },
    { when: "2026.06", title: "A Study on the Correlation Between |Academic Achievements and CoFit |in College Students:\nComparison with Wechsler Indices", text: "Journal of Therapy, |2(1), 135–144", link: "https://jtw.kr/journal/" },
    { when: "2025.12", title: "The Concurrent Validity of CoFit Test:\nA Comparative Analysis |with the Wechsler Digit Span Subtest", text: "Journal of Therapy, |1(2), 103–111", link: "https://jtw.kr/journal/" },
    { when: "2025.06", title: "Effects of Combined Exercise |on Cardiovascular Disease Factors |and Insulin Resistance |in Obese Adolescents", text: "Journal of Therapy, |1(1), 85–94", link: "https://jtw.kr/journal/" },
    { when: "2024", title: "한국형 물리치료근무환경 측정도구 |개발 및 평가", text: "대한통합의학회지, |12(2), 65–76" },
    { when: "2024", title: "Effects of Draw-In Bridge Exercise |with Taping or Visual Feedback |on Abdominal Muscle Activity", text: "대한통합의학회지, |12(2), 177–186" },
    { when: "2023", title: "혈액투석과 근감소증의 연관성에 관한 문헌고찰", text: "대한통합의학회지, |11(3), 185–194" },
    { when: "2022", title: "Effects of a Scalp Myofascial Release Technique |on Pain and Quality of Life |for Patients with Tension-Type Headache", text: "Journal of International Academy of |Physical Therapy Research, |13(2), 2628–2634" },
    { when: "2022", title: "대사질환자의 모려 온열요법이 |대사질환 관련 변인과 |면역 및 호흡건강 관련 변인에 미치는 영향", text: "대한통합의학회지, |10(4), 229–240" },
    { when: "2022", title: "림프부종의 물리치료적 접근과 관리: |전문가 견해", text: "대한통합의학회지, |10(3), 73–84" },
    { when: "2021", title: "Effects of a Single Session of Brain Yoga |on Brain-Derived Neurotrophic Factor |and Cognitive Short-Term Memory |in Men Aged 20-29 Years", text: "대한통합의학회지, |9(4), 91–103" },
    { when: "2021", title: "Effects of Scalp Myofascial Technique |and Manual Therapy |on Pain and Quality of Life |in Tension Type Headache Patients:\nSix Month Follow-up Results", text: "대한통합의학회지, |9(2), 119–130, KCI" },
    { when: "2019", title: "Effects of a Smart Phone-Based Game |on Balance Ability and Dizziness |in Healthy Adult Individuals", text: "Journal of Human Sport and Exercise, |14(4), 793–801, SCOPUS" },
    { when: "2018", title: "Effects of a Single-Session |Cognitive Enhancement Fitness Program |on Serum Brain-Derived |Neurotrophic Factor Levels |and Cognitive Function |in Middle Aged Women", text: "Journal of Sports Science and Medicine, |17(1), 110–116, SCI" },
  ],

  // 연구사업 참여
  research: [
    { when: "2024.03 ~ 현재", title: "양산부산대학교병원 재활의학과 |임상연구 3건", text: "연구원\n- 카메라를 이용한 견갑골이상증 |진단방식의 유효성 검증\n- 슬관절 수술 후 일상생활 복귀를 위한 |의사주도형 재활치료전략\n- 요추 추간판 탈출증 견인치료의 |다기관 무작위배정 임상시험" },
    { when: "2024.03 ~ 현재", title: "코리아둘레길 오륙도 안전걷기로드 |개발 및 운영", text: "공동연구원\n문화체육관광부, 부산광역시 남구" },
    { when: "2022 ~ 2024", title: "해양치유자원 효능 표준화 및 |안전관리 기술 개발", text: "연구 참여\n해양수산과학기술진흥원" },
    { when: "2023", title: "어린이 인지기능 개선 운동프로그램 |‘맹모라이드’ 개발", text: "자문\n한국암웨이 의뢰, 닥터엑솔 수행" },
    { when: "2020.09 ~ 2021.02", title: "어린이 건강성장 운동솔루션 개발", text: "참여연구원\n한국암웨이 의뢰, 경남대학교 수행" },
    { when: "2020 ~ 2021", title: "경남 웰니스 관광 육성계획 수립", text: "연구 참여\n경상남도관광재단" },
    { when: "2020.07 ~ 08", title: "‘물리치료사와 함께하는 통증클리닉’ |자료개발", text: "연구 참여\n경상남도교육청" },
    { when: "2019", title: "가정용 CKC 척추측만 |재활운동 기구 개발", text: "연구 참여\n경남대학교" },
    { when: "2016", title: "3차원 척추교정 재활운동기구 |디자인 및 개발", text: "연구 참여\n경남대학교" },
    { when: "2015", title: "항노화서비스 맞춤형 인력양성", text: "연구 참여\n고용노동부 지역일자리창출사업" },
    { when: "2014.09 ~ 12", title: "중년여성 인지기능 개선 운동프로그램 |‘Brain Fitness’ 개발", text: "연구 참여\n한국암웨이" },
  ],

  // 국제학술대회 구두 발표
  talks: [
    { when: "2025.10", title: "Left Arm Ergonomic Strategy |in Violin Players |with 5th Finger Shortness", text: "대한재활의학회" },
    { when: "2024.07", title: "Measurement of Violinist's Performance |Relating Scapular Dyskinesis |and Trunk Asymmetry |using 3D Scanner", text: "Performing Arts Medicine Association" },
    { when: "2023.11", title: "Effects of Rib Cage Mobilization |with Pectoralis Major Stretching |on Vital Capacity |for Rounded Shoulder Patients", text: "International Conference of KSIM" },
  ],

  // 저서(모두 공저)
  books: [
    { when: "2026.09", title: "노쇠 예방을 위한 건강 운동 가이드북", text: "공저, 도서출판 의학서원\n수원특례시 권선구보건소, |대한물리치료사협회, |대한근감소증물리치료분과학회" },
    { when: "2025", title: "한 권으로 완성되는 메타인지 학습서 |물리치료사 의료관계법규", text: "공저, 수인메디컬" },
    { when: "2023", title: "아쿠아테라피", text: "공저, 한국치유협회" },
    { when: "2023", title: "브레인요가:\n스스로 회복하는 힘을 기르는 뇌건강, |나에게 주는 이완과 휴식", text: "공저, 한국치유협회" },
  ],

  // 특허(발명자로 참여). when은 출원한 달. 등록번호가 나오면 text를 "공동 발명, 2027.01 등록\n특허 제10-0000000호"로 바꿈
  patents: [
    { when: "2026.06", title: "인공지능 영상분석 기반 |작업자 피로도 및 낙상위험 예측 |방법 및 장치", text: "공동 발명, 2026.12 등록 결정\n출원번호 10-2026-0110544" },
    { when: "2025.11", title: "인공지능 모델 기반 영상 분석을 이용한 |노인 모니터링 및 차트 생성 |서비스 제공 방법 및 장치", text: "공동 발명, 2026.12 등록 결정\n출원번호 10-2025-0176711" },
  ],

  // 강연과 교육: 새 강연은 맨 위에 한 줄 추가
  lectures: [
    { when: "2025 ~ 현재", title: "재활과 장애인식 개선교육", text: "마산의료원\n지역 유관기관 종사자 대상" },
    { when: "2023.01 ~ 현재", title: "진로체험행사 물리치료 분야 교육", text: "테듀교육\n양곡중, 동진중, 부산남고, |부산중, 해동중, 부곡중 학생 대상" },
    { when: "2026.12.17", title: "2026년 경남형 통합돌봄 |성과보고회 발표", text: "창원시" },
    { when: "2026.11.19", title: "근감소증 신체평가와 인지기능평가", text: "경상남도 중부권 돌봄노동자 지원센터" },
    { when: "2026.10.15", title: "스포츠테이핑", text: "경상남도 중부권 돌봄노동자 지원센터\n요양보호사 대상" },
    { when: "2026.07.14", title: "장애인 운동관리 교육", text: "경상남도 지역장애인보건의료센터\n장애인, 가족, 종사자 대상" },
    { when: "2026.06.25", title: "치매 위험도 교육과 스포츠테이핑", text: "창원도우누리\n재가활동사 등 대상" },
    { when: "2026.06.16", title: "테이핑 교육과 인지기능평가 실습", text: "경남동부보훈지청" },
    { when: "2026.05.31", title: "근거기반 근감소증 평가 및 실습", text: "대한물리치료사협회 경남지부" },
    { when: "2026.03.20", title: "피아노 연주자의 관절 건강 관리를 위한 |다학제적 치료 접근", text: "대한예술의학회 제6회 춘계학술대회\n연세대학교 음악대학" },
    { when: "2025.12.16", title: "모두를 위한 안전한 돌봄", text: "진해장애인자립생활센터" },
    { when: "2025.06.30", title: "환자 이동(휠체어) 기술과 |테이핑 교육", text: "창원시재가센터\n요양보호사, 사회복지사 대상" },
    { when: "2025.06.15", title: "지역사회 기반 근감소증 예방 |운동프로그램 중재 전략", text: "대한물리치료사협회 강원지부" },
    { when: "2024.11.11", title: "테이프와 밴드 활용 교육", text: "마산의료원" },
    { when: "2024.11.10", title: "지역사회 근감소증 및 노인들을 위한 |운동프로그램 적용 방법", text: "대한물리치료사협회 경기지부" },
    { when: "2024.10.30", title: "환자와 나를 위한 테이핑", text: "경상남도 중부권 돌봄노동자 지원센터\n요양보호사 대상" },
    { when: "2024.07 ~ 08", title: "청춘리핏체조: |근감소증 예방 운동프로그램", text: "진동종합복지관" },
    { when: "2024.04.28", title: "근감소증의 이해와 최신 동향", text: "대한물리치료사협회 경기지부" },
    { when: "2023.01 ~ 12", title: "찾아가는 헬스케어", text: "한국척수장애인협회 경상남도협회" },
  ],

  // 2022년 이전 강연
  lecturesEarly: [
    { when: "2019 ~ 2021", title: "피지오필라테스 지도자과정: |매트, 기구", text: "한국항노화협회" },
    { when: "2019 ~ 2021", title: "브레인요가 지도자과정", text: "한국치유협회" },
    { when: "2020.10.24", title: "고성군민 해양치유 전문가 양성과정: |브레인요가", text: "고성군" },
    { when: "2020.09.21 ~ 12.18", title: "물리치료사와 함께하는 통증클리닉", text: "경상남도교육청" },
    { when: "2019.09", title: "해양치유 프로그램 시범운영", text: "울진군" },
    { when: "2019.03 ~ 12", title: "메디컬재활 필라테스 지도자 양성과정", text: "경남대학교 건강과학대학" },
    { when: "2017.04.08", title: "여행을 닮은 인생, 쉼표", text: "" },
    { when: "2016.08", title: "항노화생활습관 관리전문가 인력양성: |브레인피트니스와 요가", text: "고용노동부 지역일자리창출사업\n암경험자를 위한 과정" },
    { when: "2014 ~ 2016", title: "항노화캠프: |브레인피트니스와 요가", text: "양산시보건소" },
    { when: "2014 ~ 2015", title: "당뇨캠프: |브레인피트니스", text: "부울경 내분비대사학회" },
  ],

  // 프로그램 개발과 콘텐츠
  programs: [
    { when: "2026", title: "통영권 맞춤형 |재활운동 교육영상 제작", text: "통영적십자병원\n운동 프로그램 구성, 시나리오 작성, |촬영 디렉팅" },
    { when: "2024", title: "‘백만불짜리다리’ 청춘체조 |프로그램 운영", text: "창원시설공단" },
    { when: "2022", title: "‘의사가 알려주는 치매예방운동’ |콘텐츠 제작", text: "세브란스 유튜브" },
    { when: "2019 ~ 2023", title: "해양치유 프로그램|(걷기, 호흡, 명상, 온열) 개발", text: "해양수산부" },
    { when: "2015", title: "브레인요가 프로그램 개발", text: "경남대학교 건강항노화센터" },
  ],

  // 봉사와 국제 활동
  volunteer: [
    { when: "2019.08", title: "네팔 해외봉사", text: "헤타우다 지역" },
    { when: "2019.01", title: "네팔 해외의료봉사", text: "헤타우다 지역\n경남대학교 한마의료봉사단, 물리치료" },
    { when: "2018.07", title: "스리랑카 해외의료봉사", text: "데모다라 지역\n경남대학교 한마의료봉사단, 물리치료" },
    { when: "2018.01", title: "네팔 해외의료봉사", text: "헤타우다 지역\n경남대학교 한마의료봉사단, 물리치료" },
    { when: "2018.01 ~ 03", title: "2018 평창 동계올림픽 및 패럴림픽 |자원봉사", text: "핀란드, 독일 선수단 지원" },
    { when: "2017.06", title: "호주 멜버른 대학교 |해외의료연수 수료", text: "경남대학교 보건복지특성화 사업, 물리치료" },
    { when: "2017.01", title: "네팔 해외의료봉사", text: "헤타우다 지역\n경남대학교 한마의료봉사단, 물리치료" },
    { when: "2016.10", title: "통영 ITU 트라이애슬론 월드컵 |영어 통역", text: "" },
    { when: "2011.10 ~ 11", title: "베트남 해외봉사", text: "박장 지역" },
  ],

  // 발표하거나 출연한 영상: 누르면 유튜브가 열림
  videos: [
    { when: "2026.03", title: "피아니스트의 관절 건강 관리를 위한 |다학제적 치료접근", text: "대한예술의학회 |제6회 춘계학술대회 발표", link: "https://youtu.be/8FeUpZrij3s",
      photo: "images/video-pianists.webp", alt: "연세대학교에서 피아니스트의 관절 건강을 발표하는 이화경" },
    { when: "2025", title: "무용가를 위한 |손상 후 재활 프로그램", text: "대한예술의학회 |제4회 동계학술대회 발표", link: "https://youtu.be/4lrF9f-2gDQ",
      photo: "images/video-dancers.webp", alt: "무용가의 손상 후 재활을 발표하는 이화경" },
    { when: "2025", title: "물치즈 온더 블럭, |이화경 편", text: "경남대학교 물리치료학과 |유튜브 인터뷰 출연", link: "https://youtu.be/BWjb-YobCYo",
      photo: "images/video-interview.webp", alt: "두 진행자 사이에 앉아 인터뷰하는 이화경" },
  ],

  // 직접 만든 서비스. link는 바로가기 주소, photo는 첫 화면 캡처
  projects: [
    { title: "PTcare", text: "방문운동 평가와 기록을 |한곳에서 관리하는 플랫폼\nBBS, MBI, MoCA와 신체기능 평가를 |대상자와 회차별로 이어서 기록합니다.", link: "https://www.ptcarenote.kr/",
      photo: "images/service-ptcare.webp", alt: "PTcare 첫 화면" },
    { title: "오륙도 안전걷기로드", text: "부산치유협회가 운영하는 해안길 걷기 체험의 |안내와 신청 사이트\n테이핑, 바른자세 걷기, 자가회복 |프로그램을 소개합니다.", link: "https://safetyroad.vercel.app/",
      photo: "images/service-safetyroad.webp", alt: "오륙도 안전걷기로드 첫 화면" },
  ],

  // 보통의 일상 시리즈: 새 회차는 맨 위에 한 묶음 추가. 글은 journal 폴더에 페이지로 둡니다
  journal: [
    { no: "1", when: "2026.12.31", title: "병원에서 걸은 10미터는 |왜 퇴원하고 나서 |더 멀게 느껴질까",
      text: "오늘은 집에 있고 싶어 머무르는 것과, |나가고 싶지만 돌아올 길이 걱정되어 머무르는 것은 |전혀 다른 하루다.",
      photo: "images/journal-hospital-home.webp", alt: "병원 복도와 집 앞에서 걷는 모습을 나란히 그린 그림", link: "journal/10-meters.html" },
  ],

  // 함께할 수 있는 일
  services: [
    { title: "강연", text: "건강한 노화, 근감소증, 통합돌봄, |연주자 건강을 주제로 한 강연" },
    { title: "자문", text: "재활, 돌봄 사업과 |디지털 헬스케어 기술에 대한 자문" },
    { title: "공동 연구", text: "노인재활, 예술의학, 재활과학 |분야의 연구 협력" },
    { title: "칼럼과 기고", text: "움직임과 노화, 돌봄을 다루는 글" },
  ],
};
