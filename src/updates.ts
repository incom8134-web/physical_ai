/**
 * Site news — one entry per post, newest first.
 *
 * The site is a single-page app, so a post is not a file of its own: it is an
 * entry in this list, shown on the `#/updates` page and (the newest one) in a
 * band on the home page. Both languages sit side by side, as in data.ts, so the
 * page can switch language without a second lookup.
 */
type UpdateImage = {
  src: string;
  alt: string;
  altEn: string;
  caption: string;
  captionEn: string;
};

export type UpdateEntry = {
  slug: string;
  /** ISO date — printed as 2026.11.22 in Korean and 2026-11-22 in English. */
  date: string;
  tag: string;
  tagEn: string;
  title: string;
  titleEn: string;
  /** Paragraphs, printed one under another. */
  body: string[];
  bodyEn: string[];
  images: UpdateImage[];
};

export const updates: UpdateEntry[] = [
  {
    slug: 'pipa-newyear-2027-01-01',
    date: '2027-01-01',
    tag: '협회 활동',
    tagEn: 'Association',
    title: '2027년 새해 인사드립니다 — (사)부산정보기술협회',
    titleEn: '2027 New Year Greetings from the Pusan IT Partners Association (PIPA)',
    body: [
      '존경하는 협회 회원사 여러분께, 그리고 부산 IT산업을 함께 만들어 가시는 모든 분들께 2027년 새해 인사드립니다.',
      '지난 한 해 동안 (사)부산정보기술협회와 함께 부산 정보기술산업의 발전을 위해 보내주신 관심과 성원에 깊이 감사드립니다.',
      '새해에도 협회와 회원사가 더욱 긴밀히 협력하며,',
      '- 회원사 상생협력 강화',
      '- IT산업 경쟁력 제고',
      '- 부산지역 산업 발전 기여',
      '를 함께 이루어 나가겠습니다.',
      '회원사 여러분의 사업이 더욱 번창하고, 소망하시는 모든 일들이 풍성한 결실로 이어지기를 기원합니다.',
      '2027년 새해, 가정에 건강과 행복이 가득하시길 바랍니다. 새해 복 많이 받으세요!',
      '(사)부산정보기술협회 회장 이성웅',
      '#부산정보기술협회 #PIPA #2027년새해 #새해인사 #부산IT',
    ],
    bodyEn: [
      "To the respected member company representatives of the association, and to everyone building Busan's IT industry together, I send you 2027 New Year greetings.",
      "I deeply appreciate the interest and support you have given throughout the past year for the development of Busan's information technology industry together with the Pusan IT Partners Association (PIPA).",
      'In the new year, the association and its member companies will work even more closely together,',
      '- Strengthening win-win cooperation among member companies',
      '- Enhancing the competitiveness of the IT industry',
      "- Contributing to the development of Busan's regional industry",
      'and we will achieve these together.',
      'I hope your businesses will flourish even further and that everything you wish for will lead to an abundant harvest.',
      'In the new year of 2027, I wish you health and happiness at home. Happy New Year!',
      'Lee Seong-ung, Chairman of the Pusan IT Partners Association (PIPA)',
      '#PIPA #BusanITPartnersAssociation #NewYear2027 #NewYearGreetings #BusanIT',
    ],
    images: [
      {
        src: '/images/updates/pipa-newyear-20270101-1.jpg',
        alt: '(사)부산정보기술협회(PIPA) 2027년 새해 인사 카드 — 부산 앞바다의 일출과 광안대교를 배경으로 회원사 여러분께 새해 인사를 전하는 이미지',
        altEn:
          'PIPA 2027 New Year greeting card — a New Year message to member companies over a sunrise on Busan Bay and Gwangan Bridge',
        caption: '(사)부산정보기술협회 2027년 새해 인사 카드.',
        captionEn: 'The PIPA 2027 New Year greeting card.',
      },
    ],
  },
  {
    slug: 'uzbekistan-newyear-2027-01-01',
    date: '2027-01-01',
    tag: '신사업',
    tagEn: 'New Business',
    title: '부산에서 타슈켄트까지, 2026년을 보내며',
    titleEn: 'From Busan to Tashkent: Looking Back on 2026',
    body: [
      '2026년, 좋은 사람들과 좋은 기회들이 이어지며 한 걸음 더 단단해진 한 해였습니다.',
      '대학과 기업, 연구소 현장에서 함께 만들고 나눈 시간들이 하나씩 결과로 쌓였고,',
      '그 덕분에 지니에듀테크는 지금 국내를 넘어 우즈베키스탄 타슈켄트에서 새로운 사업을 진행하고 있습니다.',
      '거창한 신년사 대신 솔직하게 말씀드리면,',
      '올해도 결국 답은 현장에 있었습니다.',
      '타슈켄트의 밤거리와 공항 간판을 보며, 2027년에는 또 얼마나 재미있는 일들이 펼쳐질지 설렙니다.',
      '2026년 함께해 주신 모든 분들, 정말 고맙습니다.',
      '2027년에도 말보다 현장에서 먼저 보여드리겠습니다.',
      '올해도 기분 좋게 한 걸음 더 가 보시죠 ㅋ',
      '새해 복 많이 받으세요!',
      'MH정신 이성웅 010-4588-2794',
      '아무것도하지않으면아무일도일어나지않는다',
      '#지니에듀테크 #피지컬AI #우즈베키스탄 #타슈켄트 #지니자비스 #2027새해인사 #해봇AI',
    ],
    bodyEn: [
      '2026 was a year that became a little more solid as good people and good opportunities kept coming our way.',
      'The time we made and shared together at universities, companies and research sites piled up into results one by one,',
      'and thanks to that, Jini EduTech is now running a new project in Tashkent, Uzbekistan, beyond Korea.',
      "Rather than a grand New Year's address, I will say it honestly.",
      'This year too, the answer was out in the field.',
      'Looking at the night streets of Tashkent and the airport sign, I am excited about how many fun things 2027 will bring.',
      'Thank you to everyone who was with us in 2026.',
      'In 2027, too, we will show you in the field first, before words.',
      "Let's take a happy step forward again this year lol",
      'Happy New Year!',
      'MH Spirit, Lee Seong-ung +82 10-4588-2794',
      'If you do nothing, nothing happens.',
      '#JiniEduTech #PhysicalAI #Uzbekistan #Tashkent #JinieJarvis #NewYear2027 #HAEBOT',
    ],
    images: [
      {
        src: '/images/updates/uzbekistan-newyear-20270101-1.jpg',
        alt: '타슈켄트 호텔 우즈베키스탄 야경 — 밤하늘 아래 불빛으로 빛나는 호텔 간판과 도로',
        altEn: 'HOTEL UZBEKISTAN at night in Tashkent — the lit hotel sign above the road',
        caption: '타슈켄트의 밤, 호텔 우즈베키스탄의 불빛.',
        captionEn: 'A Tashkent night — the lights of Hotel Uzbekistan.',
      },
      {
        src: '/images/updates/uzbekistan-newyear-20270101-2.jpg',
        alt: '타슈켄트 국제공항 야경 — 터미널의 TOSHKENT XALQARO AEROPORTI 간판',
        altEn:
          'Tashkent International Airport at night — the TOSHKENT XALQARO AEROPORTI sign on the terminal',
        caption: '타슈켄트 국제공항 간판.',
        captionEn: 'The Tashkent International Airport sign.',
      },
    ],
  },
  {
    slug: 'jinie-jarvis-demo-2026-12-29',
    date: '2026-12-29',
    tag: '신사업',
    tagEn: 'New Business',
    title: '정말 필요해서 직접 만든 지니 자비스',
    titleEn: 'We Built JINIE JARVIS Because We Truly Needed It',
    body: [
      '작은 회사일수록 일은 많은데, 정작 제일 아까운 시간은 엉뚱한 데서 샙니다.',
      '“저번에 승인난 사업계획서 어디 있지?”',
      '“그 기안서랑 설계도면 최종본이 이거 맞나?”',
      '“오늘 한 일 정리해서 업무일지 써야 하는데…”',
      '정말 필요해서, 우리 회사 일에 딱 맞는 사내 비서 ‘지니 자비스’를 직접 만들어 써 보고 있습니다.',
      '영상처럼 복잡한 걸 시키려는 게 아닙니다.',
      '이전 승인난 사업계획서, 기안서, 설계도면 같은 문서를 물어보면 바로 찾아 주고,',
      '퇴근 전 짧게 적은 메모 한 줄이 업무일지 초안이 되어 결재자에게 넘어갑니다.',
      '그래도 마지막 확인과 결정은 결국 사람이 합니다.',
      'AI가 대단해서가 아니라, 대표님과 직원들이 진짜 자기 일에 시간을 쓰게 해 주는 도구가 필요했기 때문입니다.',
      '회사마다 찾는 서류도, 결재 흐름도 다 다릅니다.',
      '각자 회사에 꼭 맞는 ‘우리 회사만의 자비스’—요즘은 이런 걸 같이 고민하고 만들어 보고 있습니다.',
      '이제 대표님들도 하나 장만하세요 ㅋ',
      '아무것도 하지 않으면 아무 일도 일어나지 않는다.',
      'MH정신, 이성웅 010-4588-2794',
      '#중소기업AI #사내비서 #업무자동화 #지니자비스 #지니에듀테크',
    ],
    bodyEn: [
      'At a small company there is plenty of work, but the time that hurts most to lose leaks away in the wrong places.',
      '“Where is the business plan that got approved last time?”',
      '“Is this the final version of that memo and the drawings?”',
      "“I still have to write today's work log…”",
      "Because we truly needed it, we are building and trying out an in-house assistant that fits our company's work exactly — JINIE JARVIS.",
      'We are not asking it to do anything complicated like in the video.',
      'Ask it for an approved business plan, memo or drawing and it finds it right away,',
      'and a short memo jotted down before leaving becomes a draft work log passed to the approver.',
      'Still, the final check and decision remain with people.',
      'Not because AI is amazing, but because the CEO and the staff needed a tool that lets them spend their time on their real work.',
      'Every company keeps different documents and has different approval flows.',
      'A JARVIS that fits each company exactly — these days we are thinking this through and building it together.',
      "Now it's your turn, CEOs — go get one lol",
      'If you do nothing, nothing happens.',
      'MH Spirit, Lee Seong-ung +82 10-4588-2794',
      '#SMEAI #InHouseAssistant #WorkAutomation #JINIEJARVIS #JiniEduTech',
    ],
    images: [
      {
        src: '/images/updates/jinie-jarvis-demo-20261229-1.jpg',
        alt: '지니 자비스(JINIE JARVIS) 시연 화면 — 승인된 문서를 찾아 주고, 업무일지 초안과 결재자 안내로 이어지는 사내 비서의 예시 화면',
        altEn:
          'JINIE JARVIS demo screen — an in-house assistant that finds approved documents and leads on to a draft work log and the approver (sample data screen)',
        caption:
          '지니 자비스(JINIE JARVIS) — 문서 찾기부터 결재까지, 한곳에서. 화면은 예시 데이터입니다.',
        captionEn:
          'JINIE JARVIS — from finding documents to approval, all in one place. The screen shows sample data.',
      },
    ],
  },
  {
    slug: 'christmas-rnd-challenge-2026-12-24',
    date: '2026-12-24',
    tag: '연구개발',
    tagEn: 'R&D',
    title: '크리스마스에도 멈추지 않는 우리의 도전',
    titleEn: 'A Challenge That Does Not Stop Even at Christmas',
    body: [
      '🎄 크리스마스에도 멈추지 않는 우리의 도전',
      '모두가 설렘을 즐기는 밤, 지니에듀테크 연구실에는 여전히 불이 켜져 있습니다.',
      '모니터의 실시간 제어 화면 옆으로 해봇 시제품이 조용히 서 있네요.',
      '에이전트 AI에서 피지컬 AI까지.',
      '실패하고 오류에 부딪혀 처음부터 다시 시작할 때도 많지만,',
      '실패는 멈출 이유가 아니라 한 발 더 나아가기 위한 과정입니다.',
      '2027년, AI가 현실에서 움직이는 미래.',
      '기다리는 기업이 아니라 직접 만들어가는 기업이 되겠습니다.',
      '기술을 넘어 교육으로, 교육을 넘어 새로운 산업으로.',
      '함께해 주는 연구진과 임직원 여러분께 감사합니다.',
      'Merry Christmas & Happy New Year 2027!',
      'MH정신 이성웅 010-4588-2794',
      '아무것도하지않으면아무일도일어나지않는다',
      '#피지컬AI #에이전트AI #해봇 #지니에듀테크 #연구개발 #크리스마스',
    ],
    bodyEn: [
      '🎄 A challenge that does not stop even at Christmas',
      'On a night when everyone is enjoying the excitement, the lights are still on in the Jini EduTech lab.',
      'Beside the real-time control screen on the monitor, the HAEBOT prototype stands quietly.',
      'From agent AI to physical AI.',
      'We fail, hit errors and start over from the beginning more times than we can count,',
      'but failure is not a reason to stop — it is a step toward moving one step further.',
      '2027: a future where AI moves in the real world.',
      'We will not be a company that waits for it — we will build it ourselves.',
      'Beyond technology to education, beyond education to a new industry.',
      'Thank you to the researchers and team members who walk with us.',
      'Merry Christmas & Happy New Year 2027!',
      'MH Spirit, Lee Seong-ung +82 10-4588-2794',
      'If you do nothing, nothing happens.',
      '#PhysicalAI #AgentAI #HAEBOT #JiniEduTech #R&D #Christmas',
    ],
    images: [
      {
        src: '/images/updates/christmas-rnd-20261224-1.jpg',
        alt: 'DX-SPARK 2040 피지컬 AI 실무역량 강화교육 현장 — 수강생들 책상 사이로 양팔 이동 로봇 해봇(HAEBOT) 시제품이 서 있고 뒤쪽 벽면에 「DX-SPARK 2040 피지컬 AI 실무역량 강화교육」 현수막이 걸려 있다',
        altEn:
          'The DX-SPARK 2040 Physical AI Hands-On Competency Training — HAEBOT dual-arm mobile robot prototypes stand among the desks with the training banner on the back wall',
        caption:
          '「DX-SPARK 2040 피지컬 AI 실무역량 강화교육」 현장 — 직접 만든 해봇(HAEBOT) 시제품과 함께 진행하는 피지컬 AI 실무 교육.',
        captionEn:
          'Inside the DX-SPARK 2040 Physical AI Hands-On Competency Training — hands-on Physical AI training with our own HAEBOT prototypes.',
      },
    ],
  },
  {
    slug: 'jinie-jarvis-ai-agent-pickle-2026-12-23',
    date: '2026-12-23',
    tag: '신사업',
    tagEn: 'New Business',
    title: '중소기업 맞춤형 AI 에이전트·피클 연동, 지니 자비스',
    titleEn: 'Tailored AI Agents for SMEs, Linked with Pickle — JINIE JARVIS',
    body: [
      '중소기업 대표로 일해 보니 결국 이 고민입니다.',
      '사람을 더 뽑자니 부담이고, 대표가 다 챙기자니 하루가 모자랍니다.',
      '그래서 지니에듀테크가 직접 만들고 있습니다.',
      '지니 자비스(JINIE JARVIS).',
      '혼자 답만 하는 챗봇이 아닙니다.',
      '경영·재무·R&D·영업·현장 등 전문 AI 에이전트들이 팀처럼 일하고,',
      '피클(Pickle) 같은 개인 AI 비서와 연동해',
      '승인된 문서 찾기부터 다음 업무 정리, 결재 요청까지 이어지게 개발합니다.',
      '중소기업마다 폴더 구조도, 보고 양식도, 결재선도 다릅니다.',
      '남의 틀에 회사를 맞출 게 아니라, 우리 회사에 맞는 자비스가 필요합니다.',
      '지니에듀테크(주)는 중소기업 개별 회사에 맞춘',
      'AI 에이전트·피클 연동 사내 비서 시스템을 직접 설계·개발해 드립니다.',
      '작은 폴더 하나, 양식 하나부터 부담 없이 시작하실 수 있습니다.',
      '우리 회사에도 꼭 맞는 AI 팀이 필요하다면 편하게 연락 주세요.',
      'MH정신 이성웅 010-4588-2794',
      '아무것도하지않으면아무일도일어나지않는다',
      '#지니에듀테크 #지니자비스 #JINIEJARVIS #중소기업AI #AI에이전트 #피클연동 #맞춤형AI개발 #사내비서 #업무자동화 #대표고민',
    ],
    bodyEn: [
      'As a small-business CEO, this is the worry that always comes back.',
      'Hiring more people is a burden, and handling everything yourself leaves no hours in the day.',
      'So Jini EduTech is building it ourselves.',
      'JINIE JARVIS.',
      'It is not a chatbot that merely answers on its own.',
      'Specialist AI agents for management, finance, R&D, sales and the field work as a team,',
      'and by linking with a personal AI assistant such as Pickle,',
      'it carries through from finding approved documents to arranging the next tasks and requesting approvals.',
      'Every SME has its own folder structure, report formats and approval lines.',
      "Instead of forcing a company into someone else's mold, it needs a JARVIS that fits our company.",
      'Jini EduTech designs and builds, for each SME company,',
      'a tailored in-house AI agent and Pickle-linked assistant system.',
      'You can start light with one folder, one form.',
      'If your company needs an AI team that fits it exactly, feel free to reach out.',
      'MH Spirit, Lee Seong-ung +82 10-4588-2794',
      'If you do nothing, nothing happens.',
      '#JiniEduTech #JINIEJARVIS #SMEAI #AIAgent #PickleIntegration #CustomAI #InHouseAssistant #WorkAutomation',
    ],
    images: [
      {
        src: '/images/updates/jinie-jarvis-20261223-1.jpg',
        alt: '「지니 자비스(JINIE JARVIS)」 대표이사 검토용 시범 운영 제안서 표지 — 승인된 문서(사업자등록증 승인본) 찾기, 다음 업무(업무일지 초안 검토) 정리, 지정 결재자 안내 흐름을 보여주는 예시 화면',
        altEn:
          'Cover of the JINIE JARVIS pilot proposal for the CEO — an example screen showing the flow from finding an approved document to the next task and the designated approver',
        caption:
          '지니 자비스(JINIE JARVIS) — 승인된 문서를 찾고, 다음 업무와 결정할 사람을 알려 주는 사내 비서(대표이사 검토용 시범 운영 제안서 표지).',
        captionEn:
          'JINIE JARVIS — an in-house assistant that finds approved documents and points to the next task and the person who decides (cover of the pilot proposal for the CEO).',
      },
    ],
  },
  {
    slug: 'dx-spark-2040-weekend-training-2026-12-20',
    date: '2026-12-20',
    tag: '교육 현장',
    tagEn: 'Classroom',
    title: '주말에도 열공 중! DX-SPARK 2040 피지컬 AI 실무역량 강화교육 현장',
    titleEn: 'Hard at Work on the Weekend — Inside the DX-SPARK 2040 Physical AI Hands-On Training',
    body: [
      '주말에도 열공 중입니다!',
      '부산과학기술대학교 교육장에서 「DX-SPARK 2040 피지컬 AI 실무역량 강화교육」이 한창입니다.',
      'ACT·Diffusion Policy·VLA 등 피지컬 AI의 대표적인 로봇 학습 모델 이론부터, 교실 안 실제 로봇 플랫폼을 옆에 두고 진행하는 실습까지 열기가 뜨겁습니다.',
      '지니에듀테크(주)는 직접 만든 로봇·교재·소프트웨어로 현장에서 바로 쓰는 피지컬 AI 교육을 이어갑니다.',
      '#피지컬AI #DXSPARK2040 #부산과학기술대학교 #지니에듀테크 #해봇 #로봇교육 #AI실무교육',
      'MH정신 이성웅 010-4588-2794',
      '아무것도하지않으면아무일도일어나지않는다',
    ],
    bodyEn: [
      'Hard at work even on the weekend!',
      'The DX-SPARK 2040 Physical AI Hands-On Competency Training is in full swing at the Busan Institute of Science and Technology (BIST) training center.',
      'From the theory of leading Physical AI robot learning models — ACT, Diffusion Policy and VLA — to hands-on practice with real robot platforms right beside the classroom desks, the energy is high.',
      'Jini EduTech continues to deliver field-ready Physical AI training with robots, textbooks and software we build ourselves.',
      '#PhysicalAI #DXSPARK2040 #BIST #JiniEduTech #HAEBOT #RobotEducation #AIHandsOnTraining',
      'MH Spirit, Lee Seong-ung +82 10-4588-2794',
      'If you do nothing, nothing happens.',
    ],
    images: [
      {
        src: '/images/updates/dx-spark-2040-20261220-1.jpg',
        alt: 'DX-SPARK 2040 피지컬 AI 실무역량 강화교육 현장 — 수강생들 책상 앞에 놓인 양팔 이동 로봇 해봇(HAEBOT)과 뒤쪽 벽면에 걸린 「DX-SPARK 2040 피지컬 AI 실무역량 강화교육」 현수막',
        altEn:
          'The DX-SPARK 2040 Physical AI Hands-On Competency Training in session — HAEBOT dual-arm mobile robots among the classroom desks with the training banner on the back wall',
        caption:
          '「DX-SPARK 2040 피지컬 AI 실무역량 강화교육」 현장 — 수강생 책상 옆에 실제 로봇 플랫폼을 두고 주말 교육이 진행되고 있습니다.',
        captionEn:
          'Inside the DX-SPARK 2040 Physical AI Hands-On Competency Training — real robot platforms stand beside the classroom desks during the weekend session.',
      },
      {
        src: '/images/updates/dx-spark-2040-20261220-2.jpg',
        alt: '「피지컬 AI의 대표적인 로봇 학습 모델」 강의 화면 — ACT·Diffusion Policy·VLA 등 로봇 학습 모델을 소개하는 강사',
        altEn:
          'Lecture slide titled "Leading Robot Learning Models for Physical AI" — the instructor presenting robot learning models such as ACT, Diffusion Policy and VLA',
        caption:
          '「피지컬 AI의 대표적인 로봇 학습 모델」 이론 강의 — ACT·Diffusion Policy·VLA 등 로봇 학습 모델의 흐름을 짚어봅니다.',
        captionEn:
          'Theory lecture on leading robot learning models for Physical AI — covering ACT, Diffusion Policy and VLA, among others.',
      },
      {
        src: '/images/updates/dx-spark-2040-20261220-3.jpg',
        alt: '교육장 전경 — 화면 앞에서 설명하는 강사와 해봇(HAEBOT) 로봇을 옆에 두고 수업에 집중하는 수강생들',
        altEn:
          'View of the classroom — the instructor presenting at the screen while trainees follow the lesson with HAEBOT robots beside them',
        caption:
          '실습 로봇을 교실에 두고 이어가는 현장 교육 — 이론과 실습을 한 공간에서 진행합니다.',
        captionEn:
          'Classroom training with the practice robots in the room — theory and hands-on practice in one space.',
      },
    ],
  },
  {
    slug: 'dx-spark-2040-physical-ai-education-2026-12-18',
    date: '2026-12-18',
    tag: '교육',
    tagEn: 'Training',
    title: '로봇 부품·교재·SW 직접 제작부터 DX-SPARK 2040 피지컬 AI 교육까지',
    titleEn: 'From In-House Robot Parts, Textbooks & SW to DX-SPARK 2040 Physical AI Training',
    body: [
      '지니에듀테크는 해봇(HAEBOT)의 로봇 부품부터 소프트웨어, 『해봇 - 처음부터 작동까지』·『해봇 2권 - 피지컬 AI 기반 디지털트윈활용 실습』 교재까지 직접 설계·제작하며 현장에 맞는 실증과 교육을 준비하고 있습니다.',
      '2026년 12월 19일(토)부터 27일(일)까지(총 4일·20시간)는 부산과학기술대학교 교육장에서 부산과학기술대학교 ANCHOR 사업단과 함께 「DX-SPARK 2040 피지컬 AI 실무역량 강화 교육」을 진행합니다.',
      '직접 만들고 가르쳐 본 경험 그대로, 현장에 바로 적용되는 피지컬 AI 교육과 로봇 도입을 끝까지 책임지겠습니다.',
      '문의: 010-4588-2794 (이성웅 대표) / https://www.haebotai.com',
    ],
    bodyEn: [
      'Jini EduTech designs and builds HAEBOT in-house — from robot parts and software to the textbooks 『HAEBOT: From First Build to Working Robot』 and 『HAEBOT Volume 2: Physical AI Digital Twin Practice』 — preparing field-ready validation and training.',
      'From Saturday, December 19 to Sunday, December 27, 2026 (four days, 20 hours), we run the DX-SPARK 2040 Physical AI Hands-On Competency Training at the Busan Institute of Science and Technology (BIST) training center together with the BIST ANCHOR Project Group.',
      'Built on the experience of making and teaching HAEBOT ourselves, we see Physical AI training and robot adoption right through to the point where it works in the field.',
      'Inquiries: +82 10-4588-2794 (CEO Seongung Lee) / https://www.haebotai.com',
    ],
    images: [
      {
        src: '/images/updates/dx-spark-2040-20261218-1.jpg',
        alt: 'DX-SPARK 2040 피지컬 AI 실무역량 강화 교육 현수막 — 2026. 12. 19.(토)~12. 27.(일), 총 4일·20시간, 부산과학기술대학교 교육장, BIST·ANCHOR 사업단·지니에듀테크(주) 로고',
        altEn:
          'Banner for the DX-SPARK 2040 Physical AI Hands-On Competency Training — December 19 to 27, 2026, four days and 20 hours, at the BIST training center, with BIST, the ANCHOR Project Group and Jini EduTech logos',
        caption:
          '「DX-SPARK 2040 피지컬 AI 실무역량 강화 교육」 현수막 — 12월 19일(토)부터 27일(일)까지 총 4일·20시간, 부산과학기술대학교 교육장에서 진행합니다.',
        captionEn:
          'Banner for the DX-SPARK 2040 Physical AI Hands-On Competency Training — four days and 20 hours, December 19 to 27, at the BIST training center.',
      },
      {
        src: '/images/updates/dx-spark-2040-20261218-2.jpg',
        alt: '『해봇 - 처음부터 작동까지』와 『해봇 2권 - 피지컬 AI 기반 디지털트윈활용 실습』 교재 — 책상 위에 놓인 스프링 제본 교재',
        altEn:
          'The HAEBOT Volume 1 and Volume 2 textbooks — spiral-bound copies laid out on a desk',
        caption:
          '직접 설계·제작한 『해봇 - 처음부터 작동까지』와 『해봇 2권 - 피지컬 AI 기반 디지털트윈활용 실습』 교재.',
        captionEn:
          'The in-house HAEBOT textbooks — Volume 1: From First Build to Working Robot, and Volume 2: Physical AI Digital Twin Practice.',
      },
      {
        src: '/images/updates/dx-spark-2040-20261218-3.jpg',
        alt: '3D 프린터가 출력 중인 해봇 로봇 부품 — 베드 위에 흰색 부품 여러 개가 프린트되는 모습',
        altEn:
          'A 3D printer producing HAEBOT robot parts — several white parts taking shape on the bed',
        caption:
          '3D 프린터로 직접 뽑는 해봇 로봇 부품 — 부품부터 교재, 소프트웨어까지 직접 설계·제작합니다.',
        captionEn:
          'HAEBOT robot parts printed in-house — parts, textbooks and software are all designed and built by us.',
      },
    ],
  },
  {
    slug: 'hrd-expo-b13-2026-12-15',
    date: '2026-12-12',
    tag: '행사',
    tagEn: 'Event',
    title: '2026 HRD 미래산업 인재혁신 박람회 B13 부스, 해봇과 함께합니다',
    titleEn: '2026 HRD Future Industry Talent Innovation Expo — Meet HAEBOT at Booth B13',
    body: [
      '12월 15일 화요일, 부산 벡스코 제2전시장(4A~4C홀)에서 열리는 『2026 HRD 미래산업 인재혁신 박람회』에 지니에듀테크(주)의 피지컬 AI 양팔 이동 로봇 해봇(HAEBOT)이 참여합니다.',
      '지니에듀테크 부스는 B13입니다. 운영 시간은 10:00~17:00이며, 현장에서는 양팔 이동 로봇 해봇과 함께 휴머노이드 유지보수를 다룬 『해봇 1권』, 디지털트윈 기반 로봇 데이터 생성부터 하드웨어 실전 제어까지 담은 『해봇 2권』 교육·실습 가이드를 직접 만나보실 수 있습니다.',
      '대학과 산업 현장에 바로 적용할 수 있는 피지컬 AI 교육과 로봇 실증, 도입이 궁금하셨다면 화요일 B13 부스로 편하게 들러 주세요.',
      '문의: 010-4588-2794 (이성웅 대표) / https://www.haebotai.com',
    ],
    bodyEn: [
      'HAEBOT, the Physical AI dual-arm mobile robot from Jini EduTech, takes part in the 2026 HRD Future Industry Talent Innovation Expo on Tuesday, December 15, at BEXCO Exhibition Hall 2 (Halls 4A–4C) in Busan.',
      'Our booth is B13, open from 10:00 to 17:00. On site you can meet HAEBOT itself along with two training and practice guides: Volume 1 on humanoid maintenance, and Volume 2, which runs from generating robot data in a digital twin to hands-on hardware control.',
      'If you want to know how Physical AI training, robot validation and adoption can be applied directly at universities and industrial sites, come by Booth B13 on Tuesday.',
      'Inquiries: +82 10-4588-2794 (CEO Seongung Lee) / https://www.haebotai.com',
    ],
    images: [
      {
        src: '/images/updates/hrd-expo-20261215-1.jpg',
        alt: '2026 HRD 미래산업 인재혁신 박람회 행사배치도 — B13 지니에듀테크 부스가 표시된 전시장 도면',
        altEn:
          'Floor plan of the 2026 HRD Future Industry Talent Innovation Expo with the Jini EduTech booth B13 marked',
        caption:
          '2026 HRD 미래산업 인재혁신 박람회 행사배치도 — 오른쪽 B13이 지니에듀테크 부스입니다. (12월 15일, 부산 벡스코 제2전시장 4A~4C홀)',
        captionEn:
          'Floor plan of the expo — Booth B13 on the right is Jini EduTech. (December 15, BEXCO Exhibition Hall 2, Halls 4A–4C, Busan)',
      },
      {
        src: '/images/updates/hrd-expo-20261215-2.jpg',
        alt: '해봇 2권 표지 — 피지컬 AI 기반 디지털트윈활용 실습, ROS 2·Isaac Sim·Gazebo 기반 양팔 이동 로봇 교육·실습 가이드',
        altEn:
          'Cover of HAEBOT Volume 2 — a Physical AI digital-twin practice guide for the dual-arm mobile robot, built on ROS 2, Isaac Sim and Gazebo',
        caption:
          '『해봇 2권』 — 디지털트윈 기반 로봇 데이터 생성부터 하드웨어 실전 제어까지 담은 양팔 이동 로봇 교육·실습 가이드.',
        captionEn:
          'HAEBOT Volume 2 — the dual-arm mobile robot training guide, from generating robot data in a digital twin to hands-on hardware control.',
      },
    ],
  },
  {
    slug: 'haebot-build-workshop-2026-12-08',
    date: '2026-12-08',
    tag: '제작 현장',
    tagEn: 'Workshop',
    title: '3D 프린팅부터 배선 조립까지, 해봇(HAEBOT) 제작 현장',
    titleEn: 'From 3D Printing to Wiring — Inside the HAEBOT Build',
    body: [
      '대형 3D 프린터로 로봇 바디를 직접 출력하고, 메카넘 휠과 배선을 하나하나 손으로 맞춰 가며 해봇(HAEBOT)을 조립하고 있습니다.',
      '완제품을 사 오는 대신 설계부터 출력·가공·배선·테스트까지 연구실에서 직접 부딪힙니다. 출력된 하우징을 다듬고 구동부와 배선을 연결한 뒤, 현장에 바로 쓸 수 있는 상태까지 확인합니다.',
      '이렇게 만든 피지컬 AI 로봇이 교육과 산업 현장에서 바로 움직일 수 있도록, 지니에듀테크는 제작과 검증을 한 흐름으로 이어갑니다.',
      '문의: 010-4588-2794 (이성웅 대표) / https://www.haebotai.com',
    ],
    bodyEn: [
      'The robot body comes off our own large-format 3D printer, and the mecanum wheels and wiring are fitted by hand, one connection at a time, as we assemble HAEBOT.',
      'Instead of buying a finished product, we carry the whole line in the lab: design, printing, machining, wiring and testing. Printed housings are finished, drives and harnesses are connected, and each unit is checked to the point where it can go straight into the field.',
      'So that the Physical AI robots built this way can move as soon as they reach training and industrial sites, Jini EduTech keeps fabrication and verification in one flow.',
      'Inquiries: +82 10-4588-2794 (CEO Seongung Lee) / https://www.haebotai.com',
    ],
    images: [
      {
        src: '/images/updates/haebot-build-20261208-1.jpg',
        alt: '대형 3D 프린터 안에서 출력을 마친 해봇 몸체 하우징 — 회색 몸체가 베드 위에 놓여 있는 모습',
        altEn: 'The printed HAEBOT body housing sitting on the bed of the large-format 3D printer',
        caption:
          '대형 3D 프린터로 뽑아낸 해봇 몸체 — 출력이 끝난 하우징을 베드에서 꺼내 다듬고, 다음 공정으로 넘깁니다.',
        captionEn:
          'A HAEBOT body straight off the printer — the finished housing is taken off the bed, cleaned up and passed to the next step.',
      },
      {
        src: '/images/updates/haebot-build-20261208-2.jpg',
        alt: '연구실 책상 위에서 메카넘 휠과 배선을 맞추는 해봇 섀시 조립 현장 — 열린 섀시 내부의 배터리와 구동부, 옆에 놓인 휠 세트',
        altEn:
          'The HAEBOT chassis on a workbench with mecanum wheels and wiring being fitted — battery and drives inside the open chassis, wheel sets beside it',
        caption:
          '메카넘 휠과 배선 조립 — 섀시를 열고 배터리·구동부·배선을 하나씩 연결하며 손으로 맞춥니다.',
        captionEn:
          'Wheels and wiring — the chassis is opened and the battery, drives and harnesses are connected and aligned by hand, one at a time.',
      },
      {
        src: '/images/updates/haebot-build-20261208-3.jpg',
        alt: '부산 바다 위로 붉게 내려앉는 노을 — 수평선 위로 지는 해와 도시 스카이라인',
        altEn:
          'A red sunset over the sea in Busan — the setting sun and the city skyline on the horizon',
        caption: '작업을 마친 저녁, 부산 바다 위로 붉게 내려앉은 노을.',
        captionEn: 'After the work is done, the sunset settling red over the sea in Busan.',
      },
    ],
  },
  {
    slug: 'haebot-robot-hand-2026-12-02',
    date: '2026-12-02',
    tag: '연구개발',
    tagEn: 'R&D',
    title: '피지컬 AI 해봇과 로봇 손, 현장형 연구개발 계속됩니다',
    titleEn: 'Physical AI HAEBOT and the Robot Hand — Field-Driven R&D Continues',
    body: [
      "지니에듀테크(주)가 피지컬 AI 로봇 해봇(HAEBOT)에 이어 새로운 아이템인 '로봇 손(Robot Hand)'과 손 연동 피지컬 AI 교육 과정을 함께 개발하고 있습니다.",
      '현재 현장에서는 전완부 서보 배치와 5지 관절을 3D CAD로 설계한 Prototype C 모델을 제작하고 있습니다.',
      '전체 길이 450mm, 전완부와 손 사이를 부드럽게 잇는 손목 커프 구조로, 다섯 손가락을 각각 독립적으로 구동하는 서보를 전완부에 배치했습니다.',
      '제어 소프트웨어도 함께 완성되고 있습니다. 카메라가 사람의 손동작을 실시간으로 추적해 좌우 손과 각 손가락을 50Hz로 제어하는 라이브 제어판을 구현했고, 왼손·오른손의 관절 값과 구동 상태를 화면에서 바로 확인하고 조정할 수 있습니다.',
      '하드웨어 설계, 제어 소프트웨어, 그리고 이를 직접 다루는 피지컬 AI 교육 커리큘럼까지 — 지니에듀테크는 설계와 제작, 교육을 하나의 흐름으로 묶어 연구개발을 계속합니다.',
      '문의: 010-4588-2794 (이성웅 대표) / https://www.haebotai.com',
    ],
    bodyEn: [
      'Jini EduTech is developing a new item — the Robot Hand — together with a hand-linked Physical AI training course, following the Physical AI robot HAEBOT.',
      'In the workshop we are building Prototype C, designed in 3D CAD with the forearm servo layout and five-finger joints.',
      'It is 450 mm long overall, with a smooth wrist cuff between the forearm and the hand and a servo for each of the five fingers, so every finger moves on its own.',
      "The control software is coming together alongside it. A live control panel tracks a person's hand with a camera and drives the left and right hands and each finger at 50 Hz, so the joint values and running state of both hands can be checked and adjusted on screen.",
      "Hardware design, control software and a Physical AI curriculum that puts the two directly in students' hands — Jini EduTech keeps this research and development going as one line from design and fabrication to training.",
      'Inquiries: +82 10-4588-2794 (CEO Seongung Lee) / https://www.haebotai.com',
    ],
    images: [
      {
        src: '/images/updates/robot-hand-20261202-01.jpg',
        alt: 'HAEBOT 로봇 손 Prototype C 3면도 — 손등·손바닥·측면에서 본 450mm 전체 구조와 전완부와 손을 잇는 노란 손목 커프',
        altEn:
          'Three-view drawing of the HAEBOT Robot Hand Prototype C — the 450 mm structure seen from the back of the hand, the palm side and the side, with a yellow wrist cuff joining the forearm and the hand',
        caption:
          'Prototype C 3면도 — 전체 길이 450mm. 전완부와 손 사이를 부드럽게 잇는 손목 커프(노란색)를 넣어 손목 움직임을 자연스럽게 만들었습니다.',
        captionEn:
          'Prototype C, three views — 450 mm overall. A smooth wrist cuff (yellow) between the forearm and the hand keeps the wrist movement natural.',
      },
      {
        src: '/images/updates/robot-hand-20261202-02.jpg',
        alt: '3D CAD로 설계한 로봇 손 어셈블리 — 다섯 손가락 관절과 전완부 서보 배치를 한 화면에서 확인하는 설계 화면',
        altEn:
          'The robot hand assembly designed in 3D CAD — a design session showing the five finger joints and the forearm servo layout in one view',
        caption:
          '3D CAD 설계 화면 — 다섯 손가락 관절과 전완부 서보 배치를 하나의 어셈블리로 모델링하고, 조립 간섭과 구동 범위를 미리 검토합니다.',
        captionEn:
          'The 3D CAD session — the five finger joints and the forearm servo layout are modelled as one assembly, so fit and range of motion can be checked before anything is printed.',
      },
      {
        src: '/images/updates/robot-hand-20261202-03.jpg',
        alt: 'Robot Hand 라이브 제어판 — 카메라로 추적한 손동작을 좌우 손 각 손가락에 50Hz로 반영하고 관절 값과 전류·온도를 실시간 표시',
        altEn:
          'The Robot Hand live control panel — hand movements tracked by camera are applied to each finger of both hands at 50 Hz, with joint values, current and temperature shown in real time',
        caption:
          '라이브 제어판 — 카메라가 사람의 손동작을 따라가면 왼손·오른손의 다섯 손가락이 50Hz로 함께 움직입니다. 관절 값과 전류·온도도 실시간으로 확인합니다.',
        captionEn:
          'The live control panel — as the camera follows a hand, the five fingers of the left and right hands move with it at 50 Hz, with joint values, current and temperature shown in real time.',
      },
    ],
  },
  {
    slug: 'dx-spark-2040-physical-ai-2026-11-27',
    date: '2026-11-27',
    tag: '교육·모집',
    tagEn: 'Training',
    title: '[전액 무료] DX-SPARK 2040 피지컬 AI 실무역량 강화 교육 (부산 재직자 20명 선착순)',
    titleEn:
      '[Free] DX-SPARK 2040 Physical AI Hands-On Training (20 Busan Employees, First Come, First Served)',
    body: [
      '화면 속 AI는 끝났습니다. 이제 로봇팔을 직접 움직이는 피지컬 AI 시대입니다.',
      '지니에듀테크(주)가 부산과학기술대학교(BIST)·ANCHOR 사업단·부산앵커센터와 함께 현장형 프로젝트 수업을 엽니다.',
      '로봇팔 제어부터 데이터 수집·모방학습·실제 물체 이송까지, 4일 만에 내 손으로 완성하세요.',
      '📅 12.19(토) ~ 12.27(일) (총 4일 · 20시간)',
      '📍 부산과학기술대학교 교육장',
      '👥 부산 기업 재직자·관계자 20명',
      '🎁 교육비·교재 전액 무료 · 유관 AI 자격증 · 유료 AI 계정 지원',
      '📝 신청: 포스터 QR 스캔 또는 incom2794@naver.com',
      '📞 문의: 010-4588-2794 (지니에듀테크 이성웅)',
      '아무것도 하지 않으면 아무 일도 일어나지 않는다.',
      'MH정신, 이성웅',
      '#피지컬AI #지니에듀테크 #해봇 #HAEBOT #부산과학기술대학교 #DXSPARK2040 #무료교육',
    ],
    bodyEn: [
      'AI on a screen is over. This is the era of physical AI, where you move a robot arm with your own hands.',
      'Jini EduTech is opening a hands-on project course together with Busan Institute of Science and Technology (BIST), the ANCHOR Project Group and the Busan Anchor Center.',
      'From controlling a robot arm to collecting data, imitation learning and moving real objects, you finish it by hand in four days.',
      '📅 Dec 19 (Sat) – Dec 27 (Sun), 2026 (4 days · 20 hours)',
      '📍 Training center, Busan Institute of Science and Technology',
      '👥 20 employees and related staff of Busan companies',
      '🎁 Tuition and materials free · related AI certificate · paid AI account provided',
      '📝 Apply: scan the QR code on the poster or email incom2794@naver.com',
      '📞 Inquiries: +82 10-4588-2794 (Lee Seong-ung, Jini EduTech)',
      'If you do nothing, nothing happens.',
      'MH Spirit, Lee Seong-ung',
      '#PhysicalAI #JiniEduTech #HAEBOT #BIST #DXSPARK2040 #FreeTraining',
    ],
    images: [
      {
        src: '/images/updates/dx-spark-2040-20261127-01.jpg',
        alt: 'DX-SPARK 2040 피지컬 AI 실무역량 강화 교육 포스터 — 2026. 12. 19.(토)~12. 27.(일), 총 4일·20시간, 부산과학기술대학교 교육장, 부산 기업 재직자 20명',
        altEn:
          'Poster for the DX-SPARK 2040 Physical AI Hands-On Training — December 19–27, 2026, four days and 20 hours, at the Busan Institute of Science and Technology training center, for 20 employees of Busan companies',
        caption:
          '포스터 — AI가 판단을 넘어 실제 동작으로. 로봇팔 조작과 데이터 수집·학습·적용을 다루는 현장 중심 피지컬 AI 프로젝트 수업입니다. 교육비·교재 전액 무료, 유관 AI 자격증과 유료 AI 계정을 지원합니다.',
        captionEn:
          'Poster — AI moving beyond judgement into real motion. A field-centered physical AI project course covering robot-arm operation and data collection, learning and deployment, with tuition and materials free of charge and a related AI certificate and paid AI account provided.',
      },
    ],
  },
  {
    slug: 'pipa-pukyong-forum-d1-2026-11-26',
    date: '2026-11-26',
    tag: '행사·포럼',
    tagEn: 'Forum',
    title: '[PIPA × 국립부경대학교] 2026 조선·해양·플랜트 피지컬 AI 테크 포럼 (D-1)',
    titleEn:
      '[PIPA × Pukyong National University] 2026 Shipbuilding · Offshore · Plant Physical AI Tech Forum (D-1)',
    body: [
      'AI와 로봇이 만들어가는 조선·해양·플랜트 산업의 안전·자동화·생산성 혁신!',
      '현장의 변화를 직접 확인하는 자리가 내일로 다가왔습니다.',
      '■ 일시 2026년 11월 27일(금) 10:00 ~ 14:30',
      '■ 장소 아쿠아팰리스호텔 3층 오리온홀(연회장)',
      '■ 주최·주관 국립부경대학교 공과대학 · (사)부산정보기술협회(PIPA)',
      '■ 주요 내용',
      '- 피지컬 AI 기반 산업 적용 사례',
      '- 실증(PoC) 및 현장도입 전략',
      '- 로봇 시연 (사족보행 로봇 등)',
      '이번 포럼을 시작으로 피지컬 AI 기반 초광역 산학협력을 확산해 인재양성·실증거점·지능형 자율공장 구축까지 현장에서 함께 뛰겠습니다.',
      '문의: 010-4588-2794',
      '아무것도 하지 않으면 아무 일도 일어나지 않는다.',
      'MH정신, 이성웅 (010-4588-2794)',
    ],
    bodyEn: [
      'AI and robots are reshaping safety, automation and productivity across the shipbuilding, offshore and plant industries.',
      'The day to see those changes on site is now one day away.',
      '■ Date Friday, November 27, 2026, 10:00–14:30',
      '■ Venue Orion Hall (banquet hall), 3F, Aqua Palace Hotel',
      '■ Hosts College of Engineering, Pukyong National University · Pusan IT Partners Association (PIPA)',
      '■ Program',
      '- Industrial applications of physical AI',
      '- Proof of concept (PoC) and on-site deployment strategies',
      '- Robot demonstrations, including quadruped robots',
      'Starting with this forum, we will spread cross-regional industry–academia cooperation built on physical AI and keep working in the field to train talent, establish proof-of-concept sites and build intelligent autonomous factories.',
      'Inquiries: 010-4588-2794',
      'If you do nothing, nothing happens.',
      'MH Spirit, Lee Seong-ung (010-4588-2794)',
    ],
    images: [
      {
        src: '/images/updates/pipa-pukyong-forum-d1-20261126-01.jpg',
        alt: "'2026 조선·해양·플랜트 피지컬 AI 테크 포럼' 포스터 — 2026. 11. 27.(금) 10:00~14:30, 아쿠아팰리스호텔 연회장",
        altEn:
          'Poster for the 2026 Shipbuilding · Offshore · Plant Physical AI Tech Forum — Friday, November 27, 2026, 10:00–14:30, Aqua Palace Hotel banquet hall',
        caption:
          '포스터 — AI와 로봇이 만드는 조선·해양·플랜트의 안전·자동화·생산성 혁신. 피지컬 AI 기반 산업 적용 사례, 실증(PoC) 및 현장도입 전략, 사족보행 로봇 등 로봇 시연이 함께 다뤄집니다.',
        captionEn:
          'Poster — safety, automation and productivity innovation in shipbuilding, offshore and plant industries. The forum covers industrial applications of physical AI, proof-of-concept and on-site deployment strategies, and robot demonstrations including quadruped robots.',
      },
      {
        src: '/images/updates/pipa-pukyong-forum-d1-20261126-02.jpg',
        alt: '행사장 현수막 시안 — 2026 조선·해양·플랜트 피지컬 AI 테크 포럼, 2026. 11. 27.(금) 10:00~14:30 아쿠아팰리스 호텔 3층 오리온홀',
        altEn:
          'Banner design for the 2026 Shipbuilding · Offshore · Plant Physical AI Tech Forum — November 27, 2026, 10:00–14:30, Orion Hall 3F, Aqua Palace Hotel',
        caption:
          '행사장 현수막 시안 — 국립부경대학교 공과대학과 (사)부산정보기술협회(PIPA)가 함께 여는 포럼, 11월 27일(금) 10:00~14:30 아쿠아팰리스 호텔 3층 오리온홀.',
        captionEn:
          'Banner design for the forum — opened together by the College of Engineering at Pukyong National University and PIPA, Friday, November 27, 10:00–14:30, Orion Hall 3F, Aqua Palace Hotel.',
      },
    ],
  },
  {
    slug: 'pipa-busan-innovation-forum-2026-11-24',
    date: '2026-11-24',
    tag: '협회 활동',
    tagEn: 'Association',
    title: '[PIPA] 글로컬 기업 협의체 자문단 출범식 및 제2회 부산 기업 혁신 포럼 참석',
    titleEn:
      '[PIPA] Attending the Glocal Corporate Council Advisory Board Launch and the 2nd Busan Corporate Innovation Forum',
    body: [
      '어제 하루는 (사)부산정보기술협회(PIPA) 회장으로서 부산 산학협력과 AI·제조 혁신 현장을 바쁘게 오갔습니다.',
      "오전에는 부산 코모도호텔에서 열린 '글로컬 기업 협의체 자문단 출범식'(동아대·동서대·부산라이즈혁신원 등)에 참석해 기업과 대학이 함께 만드는 지속가능한 산학협력 생태계를 논의했습니다. 코모도호텔의 정겨운 호작도도 오랜만에 담아 보았습니다.",
      '오후에는 아스티호텔 부산 그랜드볼룸에서 열린 \'2026 제2회 부산 기업 혁신 포럼\'(부산경제진흥원 주최·주관, PIPA 후원)으로 이어졌습니다. "AI와 제조업을 잇다, 부산의 새로운 미래를 열다"라는 주제처럼, 지역 기업들이 AI 전환의 해법을 찾고 서로 연결될 수 있도록 협회도 현장에서 발로 뛰며 힘을 보태겠습니다.',
      '아무것도 하지 않으면 아무 일도 일어나지 않는다.',
      'MH정신, 이성웅',
      '문의: 010-4588-2794',
    ],
    bodyEn: [
      "Yesterday was a full day moving between Busan's industry–academia sites and the front lines of AI and manufacturing innovation as chairman of the Pusan IT Partners Association (PIPA).",
      "In the morning I attended the launch of the Glocal Corporate Council Advisory Board at the Busan Commodore Hotel (with Dong-A University, Dongseo University, the Busan Rise Innovation Center and others), where we discussed a sustainable industry–academia ecosystem that companies and universities build together. I also took a moment to photograph the hotel's warm-hearted tiger-and-magpie folk painting, something I had not seen in a long while.",
      'In the afternoon the day continued at the 2026 2nd Busan Corporate Innovation Forum in the Grand Ballroom of Asti Hotel Busan (hosted by the Busan Economic Promotion Agency, sponsored by PIPA). Under the theme "Connecting AI and Manufacturing, Opening Busan\'s New Future," PIPA will keep working on the ground so that local companies can find their way to AI transformation and connect with one another.',
      'If you do nothing, nothing happens.',
      'MH Spirit, Lee Seong-ung',
      'Inquiries: 010-4588-2794',
    ],
    images: [
      {
        src: '/images/updates/pipa-busan-innovation-forum-20261124-01.jpg',
        alt: "'글로컬 기업 협의체 자문단 출범식' 현장 — 부산 코모도호텔, 2026. 11. 23.(월) 10:00",
        altEn:
          'The Glocal Corporate Council Advisory Board launch at the Busan Commodore Hotel, November 23, 2026, 10:00',
        caption:
          '기업과 대학이 함께 만드는 지속가능한 산학협력 생태계 — 동아대·동서대·부산라이즈혁신원 등과 함께한 글로컬 기업 협의체 자문단 출범식.',
        captionEn:
          'A sustainable industry–academia ecosystem built by companies and universities — the Glocal Corporate Council Advisory Board launch with Dong-A University, Dongseo University, the Busan Rise Innovation Center and others.',
      },
      {
        src: '/images/updates/pipa-busan-innovation-forum-20261124-02.jpg',
        alt: "'2026 제2회 부산 기업 혁신 포럼' 무대 — 아스티호텔 부산 그랜드볼룸",
        altEn:
          'The stage of the 2026 2nd Busan Corporate Innovation Forum at the Grand Ballroom of Asti Hotel Busan',
        caption:
          "'AI와 제조업을 잇다, 부산의 새로운 미래를 열다' — 부산경제진흥원 주최·주관, PIPA 후원으로 2026. 11. 23.(월) 14:00~17:00 열린 포럼.",
        captionEn:
          '"Connecting AI and Manufacturing, Opening Busan\'s New Future" — hosted by the Busan Economic Promotion Agency and sponsored by PIPA, November 23, 2026, 14:00–17:00.',
      },
      {
        src: '/images/updates/pipa-busan-innovation-forum-20261124-03.jpg',
        alt: '부산 코모도호텔에 걸린 호작도 부조 — 까치와 호랑이를 새긴 전통 문양',
        altEn:
          'A Hojakdo relief at the Busan Commodore Hotel — the traditional magpie-and-tiger motif',
        caption: '코모도호텔의 정겨운 호작도 — 바쁜 하루 사이 오랜만에 담아 본 부산의 얼굴입니다.',
        captionEn:
          'The warm-hearted Hojakdo at the Commodore Hotel — a face of Busan I had not photographed in a long while.',
      },
    ],
  },
  {
    slug: 'pipa-pukyong-forum-2026-11-27',
    date: '2026-11-23',
    tag: '행사·포럼',
    tagEn: 'Forum',
    title: '[PIPA×부경대] 조선·해양·플랜트 피지컬 AI 테크 포럼',
    titleEn:
      '[PIPA × Pukyong National University] Shipbuilding · Offshore · Plant Physical AI Tech Forum',
    body: [
      "AI가 화면을 넘어 스스로 보고 판단하고 움직이는 '피지컬 AI' 시대, 부산 지역 산업과 대학이 현장에서 답을 찾습니다.",
      "오는 11월 27일(금) 오전 10시, 광안리 아쿠아팰리스호텔 3층 오리온홀에서 국립부경대학교 공과대학과 (사)부산정보기술협회(PIPA)가 함께 '2026 조선·해양·플랜트 피지컬 AI 테크 포럼'을 엽니다.",
      '(사)부산정보기술협회 회장으로서 지역 IT·제조 기업과 대학을 잇는 초광역 산학협력, 실증(PoC) 거점 구축, 그리고 현장형 인재 양성의 방향을 함께 나누려 합니다.',
      '부산에서 시작하는 피지컬 AI 실증과 인재 양성, 말보다 현장의 결과로 보여드리겠습니다.',
      'https://www.haebotai.com',
      '아무것도 하지 않으면 아무 일도 일어나지 않는다.',
      'MH정신, 이성웅 · 행사 문의 010-4588-2794',
    ],
    bodyEn: [
      "In the era of 'Physical AI' that sees, judges and moves on its own beyond the screen, Busan's industries and universities are looking for answers in the field.",
      'On Friday, November 27 at 10 a.m., the College of Engineering at Pukyong National University and the Pusan IT Partners Association (PIPA) will open the 2026 Shipbuilding · Offshore · Plant Physical AI Tech Forum at the Orion Hall on the 3rd floor of the Aqua Palace Hotel in Gwangalli.',
      'As chairman of PIPA, I look forward to sharing the direction of cross-regional industry–academia cooperation that connects local IT and manufacturing companies with universities, the building of proof-of-concept (PoC) sites, and the training of talent for the field.',
      'The physical AI deployment and talent development that begin in Busan — we will show them through results in the field rather than in words.',
      'https://www.haebotai.com',
      'If you do nothing, nothing happens.',
      'MH Spirit, Lee Seong-ung · Forum inquiries 010-4588-2794',
    ],
    images: [
      {
        src: '/images/updates/pipa-pukyong-forum-20261123-01.jpg',
        alt: "'2026 조선·해양·플랜트 피지컬 AI 테크 포럼' 포스터 — 국립부경대학교와 부산정보기술협회(PIPA) 공동 주최",
        altEn:
          'Poster for the 2026 Shipbuilding · Offshore · Plant Physical AI Tech Forum, co-hosted by Pukyong National University and PIPA',
        caption:
          '2026. 11. 27.(금) 10:00~13:00, 광안리 아쿠아팰리스호텔 3층 오리온홀 — 피지컬 AI 기반 산업 적용 사례, 실증(PoC) 및 현장 도입 전략, 사족보행 로봇 등 로봇 시연이 함께 다뤄집니다.',
        captionEn:
          'Friday, November 27, 2026, 10:00–13:00, Orion Hall (3F), Aqua Palace Hotel, Gwangalli — the forum covers industrial applications of physical AI, proof-of-concept and on-site deployment strategies, and robot demonstrations including quadruped robots.',
      },
    ],
  },
  {
    slug: 'weekend-production-2026-11-22',
    date: '2026-11-22',
    tag: '제작 현장',
    tagEn: 'Workshop',
    title: '주말에도 돌아가는 지니에듀테크 제작 현장',
    titleEn: 'The Jinie EduTech production line keeps running through the weekend',
    body: [
      '남들 쉬는 일요일에도 지니에듀테크의 제작 라인은 멈추지 않습니다.',
      '피지컬 AI 로봇 해봇(HAEBOT)의 외장 하우징부터 경량 격자 브래킷·연결 파츠까지, 대형 3D 프린터들이 주말에도 쉬지 않고 부품을 찍어내고 있습니다.',
      '설계에 머무르지 않고 직접 출력하고 조립해 현장에 맞춰 고쳐 나가는 것 — 이것이 지니에듀테크가 로봇을 만드는 방식입니다.',
      '단기 대여부터 맞춤형 시제품·교육·현장 실증(PoC)까지 바로 대응할 수 있도록 제작 라인을 가동 중입니다.',
    ],
    bodyEn: [
      'Even on a Sunday, when everyone else is resting, the Jinie EduTech production line does not stop.',
      'From the outer housing of our Physical AI robot HAEBOT to lightweight lattice brackets and connector parts, our large-format 3D printers keep turning out parts through the weekend.',
      'We do not stop at the drawing: we print and assemble the parts ourselves and keep adjusting them to fit the field — that is how Jinie EduTech builds robots.',
      'The line is running so we can respond right away — from short-term rental to custom prototypes, training and on-site proof of concept (PoC).',
    ],
    images: [
      {
        src: '/images/updates/weekend-production-20261122-01.jpg',
        alt: '대형 3D 프린터 베드 위에 출력된 경량 격자 브래킷과 연결 파츠',
        altEn:
          'Lightweight lattice brackets and connector parts printed on a large-format 3D printer bed',
        caption:
          '한 판씩 출력된 경량 격자 브래킷과 연결 파츠 — 무게를 덜면서 필요한 강도를 지키도록 형상을 다듬었습니다.',
        captionEn:
          'Lightweight lattice brackets and connector parts, one plate at a time — shaped to shed weight while keeping the strength they need.',
      },
      {
        src: '/images/updates/weekend-production-20261122-02.jpg',
        alt: '해봇 외장 하우징을 출력 중인 대형 3D 프린터 내부',
        altEn: 'Inside a large-format 3D printer producing the HAEBOT outer housing',
        caption: '외장 하우징 출력 — 큰 형상도 한 번에 뽑을 수 있도록 대형 프린터를 돌립니다.',
        captionEn:
          'Printing the outer housing — a large-format machine runs so even big shapes come out in one piece.',
      },
      {
        src: '/images/updates/weekend-production-20261122-03.jpg',
        alt: '작업대에서 출력이 끝난 해봇 하우징과 부품을 맞춰 보는 모습',
        altEn: 'Finished housing and printed parts checked on the workbench',
        caption:
          '출력이 끝난 하우징과 부품을 작업대에서 바로 맞춰 봅니다. 설계도에서 끝내지 않고 현장에 맞춰 고쳐 나갑니다.',
        captionEn:
          'The finished housing and its parts are checked together on the bench. We do not stop at the drawing — we keep adjusting to the field.',
      },
    ],
  },
];

/** The newest entry, shown on the home page. */
export const latestUpdate: UpdateEntry = updates[0];
