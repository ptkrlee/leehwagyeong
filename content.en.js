/* 영문 페이지(en.html)의 글입니다. 고치는 규칙은 content.js와 같습니다.
   content.js에 새 항목을 넣으면 여기에도 영어로 한 줄 넣어 주세요. */
const CONTENT = {
  draft: false,
  email: "ptkrlee@gmail.com",
  photo: "images/hero.webp",

  // 첫 화면 오른쪽에 보이는 대표 직함
  roles: [
    { title: "Director of R&D, PTBRO", short: "R&D Director" },
    { title: "Executive Director and CMO, |Doctor Therapy Inc.", short: "CMO" },
    { title: "Adjunct Lecturer, Physical Therapy", short: "Lecturer" },
    { title: "Medical Correspondent, GlobalHumanTimes", short: "Journalist" },
  ],

  identity: [
    { title: "Researcher", color: "#008765", photo: "images/researcher.webp", alt: "Hwa Gyeong Lee in a white coat with arms crossed",
      text: "As a physical therapist, |I take questions from the clinic |into research and technology." },
    { title: "Educator", color: "#0047C7", photo: "images/speaker.webp", alt: "Hwa Gyeong Lee smiling, chin resting on one hand",
      text: "I teach healthy movement |in university classrooms |and in the community." },
    { title: "Musician", color: "#E5162B", photo: "images/musician.webp", alt: "Hwa Gyeong Lee playing the violin on stage",
      text: "I play the violin, |and I study how musicians |can keep playing for a lifetime." },
  ],

  about: `Getting out of bed |on your own in the morning.
Walking to the market nearby |and back.
Sitting down at the table |with someone you love.
And playing again |the instrument |you have loved for years.

An ordinary day, |the kind we pass through without noticing, |is made of countless |physical abilities and movements.

The people I met in the clinic |as a physical therapist, |the data I worked through as a researcher, |and the questions I shared with students |as an educator |all led me to one subject.

How can we go on living as ourselves |as we grow older, |and after illness or disability?

I study human movement and everyday life, |from geriatric rehabilitation, sarcopenia |and integrated community care |to performing arts medicine |and digital health.

There is one reason |I keep researching, teaching |and taking on new challenges.
So that everyone can live |their own life, |on their own terms.`,

  expertise: [
    { title: "Healthy Aging", color: "#008765",
      text: "Geriatric rehabilitation, sarcopenia, |integrated community care\nI help people stay on their feet |and keep living in the place |they call home." },
    { title: "Digital Health", color: "#0047C7",
      text: "AI-based care, motion analysis, |technology commercialization\nI connect technology and rehabilitation |so that daily life does not |break down without warning." },
    { title: "Performing Arts Medicine", color: "#E5162B",
      text: "Musicians' health, playing-related |musculoskeletal disorders\nI study the body that lets people |keep making the music they love." },
  ],

  career: [
    { when: "2026.06 – present", title: "PTBRO, Corporate R&D Center", text: "Director" },
    { when: "2025.07 – present", title: "Doctor Therapy Inc.", text: "Executive director, |Chief Medical Officer (CMO)\nCo-founder and former co-CEO" },
    { when: "2023.09 – present", title: "Re-Fit Therapy, |Home-Visit Exercise Service Center", text: "Founder and director" },
    { when: "2024.03 – present", title: "Research Institute for Convergence of |Biomedical Science and Technology, |Pusan National University Yangsan Hospital", text: "Researcher\nDepartment of Rehabilitation Medicine" },
    { when: "2023.03 – present", title: "Kyungnam College of Information & Technology, |Department of Physical Therapy", text: "Adjunct lecturer\nIntegumentary physical therapy, |activities of daily living, |hydrotherapy, |medical law, |pathology, |pediatric physical therapy" },
    { when: "Present", title: "GlobalHumanTimes", text: "Medical Correspondent" },
  ],

  societies: [
    { when: "Present", title: "Korean Sarcopenia Physical Therapy |Subcommittee Society", text: "Director of Education" },
    { when: "2023.10 – 2026.05", title: "Korean Sarcopenia Physical Therapy |Research Group |(now the Subcommittee Society)", text: "Chair, Special Committee on Exercise" },
    { when: "2024.03 – present", title: "Korean Arts Medicine Association (KAMA)", text: "Secretary" },
    { when: "2024.03 – present", title: "Korean Council of Physical Therapists |in Elderly Care Facilities", text: "Head of the Gyeongsang branch" },
    { when: "2024.03 – present", title: "Busan Therapy Association", text: "Secretary General" },
    { when: "2024.01 – present", title: "Korea Physical Therapy Association, |Gyeongnam Branch", text: "Director of Academic Affairs" },
  ],

  past: [
    { when: "2023.03 – |2026 fall semester", title: "Kyungnam University, |Department of Physical Therapy", text: "Lecturer\nIntegumentary physical therapy, |rehabilitation medicine, |evidence-based physical therapy, |medical law, |diagnostic imaging, |clinical documentation" },
    { when: "2025.12 – 2026.02", title: "Smart Gym-Based Active Senior |Healthcare Research Center, |Pukyong National University", text: "Postdoctoral researcher" },
    { when: "2025.01 – 2025.12", title: "Dankook University Hospital", text: "Researcher\nAI-based automated toileting care robot" },
    { when: "2024.03 – 2025.02", title: "Gagopa Integrated Senior Welfare Center", text: "Physical therapist" },
    { when: "2021.03 – 2023.02", title: "Severance Rehabilitation Hospital, |Yonsei University Health System", text: "Physical therapist, Rehabilitation Team 1\nRotations: |adult inpatient physical therapy, |robotic rehabilitation center, |bedside physical therapy, |pain clinic" },
  ],

  education: [
    { when: "Enrolled", title: "Bachelor of Music program, |Dong-Eui University, |continuing education institute", text: "" },
    { when: "2024.08", title: "Ph.D. in Physical Therapy, |Kyungnam University", text: "Doctoral dissertation\nEffects of an 8-week dual-task |fall prevention exercise program |on body composition, physical function, |balance, cognition and |psychosocial characteristics in older adults" },
    { when: "2021.02", title: "M.S. in Physical Therapy, |Kyungnam University", text: "Master's thesis\nScalp myofascial release |for pain and quality of life |in patients with tension-type headache, |with a 6-month follow-up" },
    { when: "2019.02", title: "B.S. in Physical Therapy, |Kyungnam University", text: "" },
  ],

  licenses: [
    { when: "2019", title: "Licensed Physical Therapist, Republic of Korea", text: "Ministry of Health and Welfare" },
    { when: "2021", title: "Orthopedic Manual Physical Therapist", text: "Korean Academy of Orthopedic Manual Physical Therapy" },
    { when: "2021", title: "Integrated Neuro-Developmental |Treatment (INDT)", text: "Korean integrative physical therapy society" },
    { when: "2019", title: "Lymphedema Therapist (MLD, CDT, CLT)", text: "Norton School of Lymphatic Therapy, USA" },
    { when: "2016, 2020", title: "Sports Instructor for All, Level 2 |(Bodybuilding, Taekwondo)", text: "Korea Sports Promotion Foundation" },
    { when: "2022", title: "Adult and Child First Aid, |Bloodborne Pathogens, |Oxygen Administration, |Workplace CPR/AED", text: "First Response Training International" },
    { when: "2022", title: "Youth Sports Instructor (Bodybuilding)", text: "Korea Sports Promotion Foundation" },
    { when: "2020", title: "Taekwondo, 5th Dan Black Belt", text: "Kukkiwon" },
    { when: "2020", title: "International Taekwondo Master, 3rd Class", text: "Kukkiwon" },
    { when: "2020", title: "Brain Yoga Instructor, Level 1", text: "Korea Therapy Association" },
    { when: "2020", title: "Physio Pilates Instructor, Level 2", text: "Korea Anti-Aging Association" },
    { when: "2015", title: "Gymstick Muscle Instructor's Trainer", text: "Gymstick Korea" },
  ],

  awards: [
    { when: "2026.08", title: "Grand Prize, International Conference", text: "ITC 2026, Korea Therapy Association" },
    { when: "2026", title: "Commendation from the Governor |of Gyeongsangnam-do", text: "For contributions to public health |and health care services" },
    { when: "2024", title: "Top Prize, International Conference", text: "2024 BUSAN International Conference" },
    { when: "2024", title: "Best Paper Award, International Conference", text: "Korea Society for Neuromuscular Physical Therapy |and Japan Society for Physical Therapy |International Conference" },
    { when: "2020", title: "Grand Prize, International Conference", text: "KSIM & ICSPTS International Conference" },
    { when: "2020", title: "Commendation, 215th International |Taekwondo Master Course", text: "Kukkiwon World Taekwondo Academy" },
    { when: "2019", title: "Commendation from the Minister |of Culture, Sports and Tourism", text: "For contributions to the PyeongChang 2018 |Olympic and Paralympic Winter Games" },
    { when: "2017", title: "Encouragement Prize, 2nd Marine Leisure |Youth Job Creation Idea Contest", text: "Ministry of Oceans and Fisheries" },
    { when: "2016", title: "Excellence Prize, 1st Marine Leisure |Youth Job Creation Idea Contest", text: "Ministry of Oceans and Fisheries" },
  ],

  papers: [
    { when: "2026.12", title: "Biomechanical Characteristics |and Practice-Related Factors |Associated with Shoulder Pain |in Violinists |with Perceived Fifth Finger Shortness:\nAn Exploratory Cross-Sectional Study", text: "Journal of Clinical Medicine, |16(1), 307 (2027)", link: "https://doi.org/10.3390/jcm0004768029" },
    { when: "2026.12", title: "Effectiveness of Lordotic Curve-Controlled Traction |with or without Rotational Technique |on Lumbar Intervertebral Disc Disease:\nA Randomized Controlled Trial", text: "Medicine, 105(51), e51800", link: "https://doi.org/10.1097/MD.0000000000051800" },
    { when: "2026.11", title: "Resolving Fifth-Digit Discomfort in Violinists:\nAn Ergonomic Approach to Anatomical Limitations", text: "Journal of Hand Therapy, |published online ahead of print, SCI", link: "https://doi.org/10.1016/j.jht.2026.06.012" },
    { when: "2026.06", title: "Effects of 12-Week |Blood Flow Restriction Exercise Program |on Body Composition, |Physical Function, and Balance |in Sarcopenic Older Women", text: "Journal of Therapy, |2(1), 75–81", link: "https://jtw.kr/journal/" },
    { when: "2026.06", title: "A Study on the Correlation Between |Academic Achievements and CoFit |in College Students:\nComparison with Wechsler Indices", text: "Journal of Therapy, |2(1), 135–144", link: "https://jtw.kr/journal/" },
    { when: "2025.12", title: "The Concurrent Validity of CoFit Test:\nA Comparative Analysis |with the Wechsler Digit Span Subtest", text: "Journal of Therapy, |1(2), 103–111", link: "https://jtw.kr/journal/" },
    { when: "2025.06", title: "Effects of Combined Exercise |on Cardiovascular Disease Factors |and Insulin Resistance |in Obese Adolescents", text: "Journal of Therapy, |1(1), 85–94", link: "https://jtw.kr/journal/" },
    { when: "2024", title: "Development and Validation of |the Korean Physical Therapy |Work Environment Scale (K-PTWES)", text: "Journal of The Korean Society of |Integrative Medicine, |12(2), 65–76, in Korean" },
    { when: "2024", title: "Effects of Draw-In Bridge Exercise |with Taping or Visual Feedback |on Abdominal Muscle Activity", text: "Journal of The Korean Society of |Integrative Medicine, |12(2), 177–186" },
    { when: "2023", title: "Association of Hemodialysis and Sarcopenia:\nA Systematic Review", text: "Journal of The Korean Society of |Integrative Medicine, |11(3), 185–194, in Korean" },
    { when: "2022", title: "Effects of a Scalp Myofascial Release Technique |on Pain and Quality of Life |for Patients with Tension-Type Headache", text: "Journal of International Academy of |Physical Therapy Research, |13(2), 2628–2634" },
    { when: "2022", title: "Effect of Oyster Shell Thermal Therapy |on Metabolic Disease Risk Factors, |Respiratory Health |and Immune-Related Variables |in Patients with Metabolic Diseases", text: "Journal of The Korean Society of |Integrative Medicine, |10(4), 229–240, in Korean" },
    { when: "2022", title: "Physical Therapy Approach |and Management for Lymphedema:\nExpert Opinion", text: "Journal of The Korean Society of |Integrative Medicine, |10(3), 73–84, in Korean" },
    { when: "2021", title: "Effects of a Single Session of Brain Yoga |on Brain-Derived Neurotrophic Factor |and Cognitive Short-Term Memory |in Men Aged 20-29 Years", text: "Journal of The Korean Society of |Integrative Medicine, |9(4), 91–103" },
    { when: "2021", title: "Effects of Scalp Myofascial Technique |and Manual Therapy |on Pain and Quality of Life |in Tension Type Headache Patients:\nSix Month Follow-up Results", text: "Journal of The Korean Society of |Integrative Medicine, |9(2), 119–130, KCI" },
    { when: "2019", title: "Effects of a Smart Phone-Based Game |on Balance Ability and Dizziness |in Healthy Adult Individuals", text: "Journal of Human Sport and Exercise, |14(4), 793–801, SCOPUS" },
    { when: "2018", title: "Effects of a Single-Session |Cognitive Enhancement Fitness Program |on Serum Brain-Derived |Neurotrophic Factor Levels |and Cognitive Function |in Middle Aged Women", text: "Journal of Sports Science and Medicine, |17(1), 110–116, SCI" },
  ],

  // Research projects
  research: [
    { when: "2024.03 – present", title: "Three clinical studies, |Department of Rehabilitation Medicine, |Pusan National University Yangsan Hospital", text: "Researcher\n- Validity of camera-based assessment |of scapular dyskinesis\n- Physician-led rehabilitation |for return to daily life after knee surgery\n- Multicenter randomized trial of traction |for lumbar disc herniation" },
    { when: "2024.03 – present", title: "Development and Operation of |the Oryukdo Safe Walking Road, |Korea Dulle Trail", text: "Co-researcher\nMinistry of Culture, Sports and Tourism; |Nam-gu, Busan" },
    { when: "2022 – 2024", title: "Standardizing the Efficacy of |Marine Healing Resources and Developing |Safety Management Technology", text: "Research participant\nKorea Institute of Marine Science |& Technology Promotion" },
    { when: "2023", title: "“Maengmo Ride”, |an exercise program |for children's cognitive function", text: "Consultant\nCommissioned by Amway Korea, |carried out by Dr.EXSol" },
    { when: "2020.09 – 2021.02", title: "Exercise solution |for children's healthy growth", text: "Researcher\nCommissioned by Amway Korea, |carried out by Kyungnam University" },
    { when: "2020 – 2021", title: "Gyeongnam Wellness Tourism |Development Plan", text: "Research participant\nGyeongnam Tourism Organization" },
    { when: "2020.07 – 08", title: "Materials Development for |“Pain Clinic with a Physical Therapist”", text: "Research participant\nGyeongsangnam-do Office of Education" },
    { when: "2019", title: "Development of a Home CKC Exercise Device |for Scoliosis Rehabilitation", text: "Research participant\nKyungnam University" },
    { when: "2016", title: "Design and Development of |a 3D Spinal Correction Exercise Device", text: "Research participant\nKyungnam University" },
    { when: "2015", title: "Tailored Workforce Training |for Anti-Aging Services", text: "Research participant\nRegional job creation project, |Ministry of Employment and Labor" },
    { when: "2014.09 – 12", title: "“Brain Fitness”, |an exercise program for cognitive function |in middle-aged women", text: "Research participant\nAmway Korea" },
  ],

  talks: [
    { when: "2025.10", title: "Left Arm Ergonomic Strategy |in Violin Players |with 5th Finger Shortness", text: "Korean Academy of Rehabilitation Medicine" },
    { when: "2024.07", title: "Measurement of Violinist's Performance |Relating Scapular Dyskinesis |and Trunk Asymmetry |using 3D Scanner", text: "Performing Arts Medicine Association" },
    { when: "2023.11", title: "Effects of Rib Cage Mobilization |with Pectoralis Major Stretching |on Vital Capacity |for Rounded Shoulder Patients", text: "International Conference of KSIM" },
  ],

  books: [
    { when: "2026.09", title: "Healthy Exercise Guidebook |for Frailty Prevention", text: "Co-author, in Korean" },
    { when: "2025", title: "Medical Law for Physical Therapists:\nA Metacognitive Study Guide", text: "Co-author, in Korean" },
    { when: "2023", title: "Aqua Therapy", text: "Co-author, in Korean\nKorea Therapy Association" },
    { when: "2023", title: "Brain Yoga", text: "Co-author, in Korean\nKorea Therapy Association" },
  ],

  patents: [
    { when: "2026.06", title: "Method and Apparatus for |Predicting Worker Fatigue and Fall Risk |Based on Artificial Intelligence |Video Analysis", text: "Co-inventor, allowed 2026.12\nKorean application no. 10-2026-0110544" },
    { when: "2025.11", title: "Method and Apparatus for |Providing Elderly Monitoring |and Chart Generation Service |Using AI Model-Based Video Analysis", text: "Co-inventor, allowed 2026.12\nKorean application no. 10-2025-0176711" },
  ],

  lectures: [
    { when: "2025 – present", title: "Rehabilitation and Disability |Awareness Training", text: "Masan Medical Center\nfor staff of local partner organizations" },
    { when: "2023.01 – present", title: "Career Exploration Program: |Physical Therapy", text: "Tedu Education\nfor students at Yanggok, Dongjin, Busan, |Haedong and Bugok middle schools |and Busan Nam High School" },
    { when: "2026.12.17", title: "Presentation at the 2026 Gyeongnam |Integrated Care Results Conference", text: "Changwon City" },
    { when: "2026.11.19", title: "Physical Assessment for Sarcopenia |and Cognitive Assessment", text: "Gyeongnam Central Care Workers Support Center" },
    { when: "2026.10.15", title: "Sports Taping", text: "Gyeongnam Central Care Workers Support Center\nfor care workers" },
    { when: "2026.07.14", title: "Exercise Management |for People with Disabilities", text: "Gyeongnam Regional Health and Medical Center |for People with Disabilities\nfor people with disabilities, families and staff" },
    { when: "2026.06.25", title: "Dementia Risk Education |and Sports Taping", text: "Changwon Dounuri\nfor home care workers and others" },
    { when: "2026.06.16", title: "Taping and Hands-On Cognitive Assessment", text: "Gyeongnam Eastern Veterans Affairs Office" },
    { when: "2026.05.31", title: "Evidence-Based Assessment of Sarcopenia: |Theory and Practice", text: "Korea Physical Therapy Association, Gyeongnam Branch" },
    { when: "2026.03.20", title: "Multidisciplinary Approaches |to Joint Health in Pianists", text: "Korean Arts Medicine Association (KAMA), |6th Spring Conference\nYonsei University College of Music" },
    { when: "2025.12.16", title: "Safe Care for Everyone", text: "Jinhae Center for Independent Living" },
    { when: "2025.06.30", title: "Wheelchair Transfer Skills and Taping", text: "Changwon City Home Care Center\nfor care workers and social workers" },
    { when: "2025.06.15", title: "Community-Based Exercise Strategies |for Preventing Sarcopenia", text: "Korea Physical Therapy Association, Gangwon Branch" },
    { when: "2024.11.11", title: "Using Tape and Exercise Bands", text: "Masan Medical Center" },
    { when: "2024.11.10", title: "Sarcopenia in the Community |and Exercise Programs for Older Adults", text: "Korea Physical Therapy Association, Gyeonggi Branch" },
    { when: "2024.10.30", title: "Taping for Patients and for Myself", text: "Gyeongnam Central Care Workers Support Center\nfor care workers" },
    { when: "2024.07 – 08", title: "Re-Fit Exercise for Preventing Sarcopenia", text: "Jindong Welfare Center" },
    { when: "2024.04.28", title: "Understanding Sarcopenia |and Current Trends", text: "Korea Physical Therapy Association, Gyeonggi Branch" },
    { when: "2023.01 – 12", title: "Visiting Health Care Program", text: "Korea Spinal Cord Injury Association, Gyeongnam Branch" },
  ],

  lecturesEarly: [
    { when: "2019 – 2021", title: "Physio Pilates Instructor Training: |Mat and Equipment", text: "Korea Anti-Aging Association" },
    { when: "2019 – 2021", title: "Brain Yoga Instructor Training", text: "Korea Therapy Association" },
    { when: "2020.10.24", title: "Marine Healing Specialist Training: |Brain Yoga", text: "Goseong County" },
    { when: "2020.09.21 – 12.18", title: "Pain Clinic with a Physical Therapist", text: "Gyeongsangnam-do Office of Education" },
    { when: "2019.09", title: "Marine Healing Pilot Program", text: "Uljin County" },
    { when: "2019.03 – 12", title: "Medical Rehabilitation Pilates |Instructor Training", text: "Kyungnam University, College of Health Sciences" },
    { when: "2017.04.08", title: "Life Is Like a Journey: |Taking a Pause", text: "" },
    { when: "2016.08", title: "Anti-Aging Lifestyle Specialist Training: |Brain Fitness and Yoga", text: "Regional job creation project, |Ministry of Employment and Labor\ncourse for cancer survivors" },
    { when: "2014 – 2016", title: "Anti-Aging Camp: |Brain Fitness and Yoga", text: "Yangsan City Public Health Center" },
    { when: "2014 – 2015", title: "Diabetes Camp: |Brain Fitness", text: "Busan-Ulsan-Gyeongnam society of |endocrinology and metabolism" },
  ],

  programs: [
    { when: "2026", title: "Rehabilitation exercise videos |for the Tongyeong region", text: "Tongyeong Red Cross Hospital\nExercise program design, scriptwriting |and on-set direction" },
    { when: "2024", title: "“Million Dollar Legs” |exercise program for older adults", text: "Changwon Facilities Corporation" },
    { when: "2022", title: "Video content on exercises |for dementia prevention", text: "Severance Hospital YouTube channel" },
    { when: "2019 – 2023", title: "Marine healing programs |(walking, breathing, |meditation, heat therapy)", text: "Ministry of Oceans and Fisheries" },
    { when: "2015", title: "Brain Yoga program", text: "Kyungnam University anti-aging center" },
  ],

  volunteer: [
    { when: "2019.08", title: "Overseas volunteer, Nepal", text: "Hetauda" },
    { when: "2019.01", title: "Overseas medical volunteer, Nepal", text: "Hetauda\nKyungnam University Hanma medical volunteer team, |physical therapy" },
    { when: "2018.07", title: "Overseas medical volunteer, Sri Lanka", text: "Demodara\nKyungnam University Hanma medical volunteer team, |physical therapy" },
    { when: "2018.01", title: "Overseas medical volunteer, Nepal", text: "Hetauda\nKyungnam University Hanma medical volunteer team, |physical therapy" },
    { when: "2018.01 – 03", title: "Volunteer, PyeongChang 2018 |Olympic and Paralympic Winter Games", text: "Team support for Finland and Germany" },
    { when: "2017.06", title: "Overseas training, |University of Melbourne, Australia", text: "Kyungnam University health and welfare program, |physical therapy" },
    { when: "2017.01", title: "Overseas medical volunteer, Nepal", text: "Hetauda\nKyungnam University Hanma medical volunteer team, |physical therapy" },
    { when: "2016.10", title: "English interpreter, |Tongyeong ITU Triathlon World Cup", text: "" },
    { when: "2011.10 – 11", title: "Overseas volunteer, Vietnam", text: "Bac Giang" },
  ],

  videos: [
    { when: "2026.03", title: "Multidisciplinary Approaches |to Joint Health in Pianists", text: "Talk at the KAMA 6th Spring Conference, |in Korean", link: "https://youtu.be/8FeUpZrij3s",
      photo: "images/video-pianists.webp", alt: "Hwa Gyeong Lee giving a talk on joint health in pianists" },
    { when: "2025", title: "Rehabilitation Program |for Dancers", text: "Talk at the KAMA 4th Winter Conference, |in Korean", link: "https://youtu.be/4lrF9f-2gDQ",
      photo: "images/video-dancers.webp", alt: "Hwa Gyeong Lee giving a talk on rehabilitation for dancers" },
    { when: "2025", title: "Interview with |Hwa Gyeong Lee", text: "YouTube channel of |Kyungnam University Physical Therapy, |in Korean", link: "https://youtu.be/BWjb-YobCYo",
      photo: "images/video-interview.webp", alt: "Hwa Gyeong Lee seated between two interviewers" },
  ],

  projects: [
    { title: "PTcare", text: "A platform for managing home-visit exercise |assessments and records in one place\nIt tracks BBS, MBI, MoCA and physical function tests |by client and session. In Korean.", link: "https://www.ptcarenote.kr/",
      photo: "images/service-ptcare.webp", alt: "PTcare start page" },
    { title: "Oryukdo Safe Walking Road", text: "Information and sign-up site for coastal walking |sessions run by the Busan Therapy Association\nIt covers taping, posture and walking, |and self-recovery. In Korean.", link: "https://safetyroad.vercel.app/",
      photo: "images/service-safetyroad.webp", alt: "Oryukdo Safe Walking Road start page" },
  ],

  stats: {
    career: [
      { n: 1049, unit: "hours", label: "Certified volunteering" },
      { n: 208, label: "Volunteer activities" },
      { count: ["licenses"], label: "Licenses and certifications" },
      { count: ["awards"], label: "Awards and honors" },
    ],
    papers: [
      { count: ["papers"], label: "Selected papers" },
      { count: ["research"], label: "Research projects" },
      { count: ["books"], label: "Books (co-author)" },
      { count: ["patents"], label: "Patent applications" },
    ],
    lectures: [
      { n: 2014, year: true, before: "Since", label: "Giving talks and courses" },
      { count: ["programs"], label: "Programs and content" },
    ],
  },
  journal: [
    { no: "1", when: "2026.12.31", title: "Why Does the Same Ten Metres |Feel Longer After |Leaving the Hospital?",
      text: "Staying home today because you want to, |and staying home because you want to go out |but are worried about making it back, |are two entirely different days.",
      photo: "images/journal-hospital-home.webp", alt: "Illustration of walking in a hospital corridor beside walking near home", link: "journal/10-meters-en.html" },
  ],

  services: [
    { title: "Lectures", text: "Talks on healthy aging, sarcopenia, |integrated care and musicians' health" },
    { title: "Consulting", text: "Advice on rehabilitation and care programs |and digital health technology" },
    { title: "Research collaboration", text: "Joint work in geriatric rehabilitation, |performing arts medicine |and rehabilitation science" },
    { title: "Columns and articles", text: "Writing on movement, aging and care" },
  ],
};
