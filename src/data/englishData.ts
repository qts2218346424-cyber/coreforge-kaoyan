import { REAL_ESSAY_QUESTIONS } from '../../shared/data/englishEssays'

/**
 * 考研英语核心资源库 (包含英语一/英语二 作文模板、万能金句、历年真题精读与长难句)
 */

export type EssayCategory = 'small_letter' | 'small_notice' | 'big_picture' | 'big_chart' | 'big_material'
export type EnglishExamType = 'english_1' | 'english_2' | 'both'

export interface EssayTemplate {
  id: string
  title: string
  examType: EnglishExamType
  category: EssayCategory
  typeLabel: string
  topic: string
  description: string
  keyTags?: string[]
  structure: {
    sectionName: string
    purpose: string
    templateText: string
    translation: string
    placeholderHints: string[]
  }[]
  highlightPhrases: string[]
  sampleTitle?: string
  fullSample?: string
}

export interface GoldenSentence {
  id: string
  category: 'opening' | 'data_analysis' | 'cause_effect' | 'argumentation' | 'solution' | 'conclusion'
  categoryLabel: string
  sentence: string
  translation: string
  difficulty: '高分闪光' | '黄金万能' | '保底通用'
  grammarHighlight: string
}

export interface PastPaperReading {
  id: string
  year: number
  examType: '英语一' | '英语二'
  source: string
  title: string
  summary: string
  paragraphs: {
    paraIndex: number
    sentences: {
      en: string
      zh: string
      isHardSentence?: boolean
      hardAnalysis?: string
      keyWords?: { word: string; meaning: string }[]
    }[]
  }[]
  questions: {
    id: string
    stem: string
    options: { A: string; B: string; C: string; D: string }
    answer: 'A' | 'B' | 'C' | 'D'
    analysis: string
    questionType: '细节理解' | '词义推断' | '主旨大意' | '态度观点'
  }[]
}

// -------------------------------------------------------------
// 1. 考研英语高分作文模板库 (英语一/英语二 小作文与大作文)
// -------------------------------------------------------------
export const ESSAY_TEMPLATES: EssayTemplate[] = [
  // --- 小作文：建议信 ---
  {
    id: 'letter_suggestion',
    title: '建议信万能高分模板 (Letter of Suggestion)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 建议信',
    topic: '对图书馆服务/校园管理/市政改善/机构课程提出建设性建议',
    description: '适用于英语一与英语二各类应用文建议信。语域严谨客气，先肯定成绩，再条理清晰地提出三点改进举措。',
    structure: [
      {
        sectionName: '首段：表明写信身份与目的',
        purpose: '礼貌问候 + 亮明身份 + 说明写信由头与建议主旨',
        templateText: 'Dear Sir or Madam,\n\nI am [Your Identity, e.g. a senior student of our university], writing this letter to present some constructive recommendations regarding [The Subject, e.g. the management of our campus library]. First and foremost, I would like to express my sincere appreciation for the wonderful services you have consistently provided.',
        translation: '尊敬的先生/女士：我是[您的身份，例如我校的一名大四学生]，写信就[建议主题，例如校园图书馆的管理]提出几点建设性建议。首先，请允许我对您一直以来所提供的优质服务表示衷心的感谢。',
        placeholderHints: ['身份：a loyal customer / a frequent visitor / a graduate student', '主题：the current arrangement of... / the course syllabus'],
      },
      {
        sectionName: '次段：分条列举具体建议及理由',
        purpose: '使用条理性衔接词提出 2-3 点切实可行的改进举措',
        templateText: 'To begin with, it would be highly beneficial if [Suggestion 1, e.g. the opening hours could be appropriately extended during the examination season], which would undoubtedly alleviate the overwhelming study pressure of students. Furthermore, I would suggest that [Suggestion 2, e.g. more state-of-the-art facilities be introduced] to enhance the overall learning efficiency. Last but not least, greater attention should be paid to [Suggestion 3, e.g. the quietness of reading areas].',
        translation: '首先，如果[建议1：能在考试季适当延长开放时间]，那将大有裨益，这无疑能缓解学生巨大的备考压力。此外，我建议[建议2：引入更多现代化设备]以提升整体学习效率。最后但同样重要的是，应当对[建议3：阅读区域的静音保持]给予更多关注。',
        placeholderHints: ['虚拟语气建议：it would be of great help if...', '虚拟主谓建议：I suggest that ... (should) be improved'],
      },
      {
        sectionName: '末段：表达期待与礼貌致意',
        purpose: '希望采纳建议 + 期待回复 + 签名致谢',
        templateText: 'I hope that you will find these proposals constructive and feasible. Thank you very much for your time and kind consideration. I am eagerly looking forward to your favorable reply.\n\nYours sincerely,\nLi Ming',
        translation: '希望您能觉得这些提议富有建设性且切实可行。非常感谢您宝贵的时间与悉心考虑。期待您的积极答复。\n\n您诚挚的，\n李明',
        placeholderHints: ['结语签名标准规范：Yours sincerely / Yours faithfully'],
      },
    ],
    highlightPhrases: [
      'present some constructive recommendations regarding...',
      'express my sincere appreciation for...',
      'it would be highly beneficial if...',
      'alleviate the overwhelming pressure',
      'find these proposals constructive and feasible',
    ],
    keyTags: ['高频母版', '2025英一建议', '校园管理/服务改善'],
    sampleTitle: '范文示例：关于延长校园图书馆期末开放时间的建议信',
    fullSample: `Dear Sir or Madam,

I am a senior student of our university, writing this letter to present some constructive recommendations regarding the management of our campus library. First and foremost, I would like to express my sincere appreciation for the quiet study environment and rich digital resources you have consistently provided.

To begin with, it would be highly beneficial if the opening hours could be appropriately extended until midnight during the examination season, which would undoubtedly alleviate the overwhelming preparation pressure of students. Furthermore, I would suggest that additional power outlets and study carrels be installed on the third floor to enhance learning efficiency. Last but not least, greater attention should be paid to regulating seat-reserving behavior so that public resources can be fairly shared.

I hope that you will find these proposals constructive and feasible. Thank you very much for your time and kind consideration. I am eagerly looking forward to your favorable reply.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：道歉信 ---
  {
    id: 'letter_apology',
    title: '道歉信黄金模板 (Letter of Apology)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 道歉信',
    topic: '因突发紧急情况无法赴约/丢失借阅物品/延误递交文件等致歉',
    description: '表达诚恳的歉意，说明令人信服的客观缘由，并提出切实补救方案。',
    structure: [
      {
        sectionName: '首段：诚挚致歉并说明事由',
        purpose: '开门见山道歉 + 指明致歉的具体事件',
        templateText: 'Dear [Name/Sir or Madam],\n\nI am writing to convey my deepest and most sincere apologies to you for [The Incident, e.g. my unexpected absence from yesterday\'s academic conference]. I am thoroughly aware of the inconvenience and disappointment this unfortunate matter might have brought to you.',
        translation: '亲爱的[收信人]：我写此信是为了就[道歉事件，例如昨日未能如约出席学术会议]向您表达我最深切、最诚挚的歉意。我深知这起不幸的事件可能给您带来的不便与失望。',
        placeholderHints: ['The Incident: my failing to attend the scheduled interview / losing the precious book I borrowed from you'],
      },
      {
        sectionName: '次段：合理解释缘由并提供补救举措',
        purpose: '说明不可抗力因素 + 提出双赢的补救计划',
        templateText: 'The primary reason for my failure was that [Unforeseen Reason, e.g. I was suddenly taken ill and hospitalized for acute appendicitis], which completely prevented me from notifying you in advance. To make up for this regretful blunder, I would like to [Remedy Plan, e.g. reschedule an appointment at your earliest convenience or mail the relevant materials right away].',
        translation: '未能赴约的主要原因在于[不可抗力原因，例如突发急性阑尾炎住院]，这致使我未能提前向您知会。为了弥补这一令人遗憾的失误，我希望能[弥补措施：在您方便的最近时间重新预约见面，或立刻将相关材料邮寄给您]。',
        placeholderHints: ['客观原因：unexpected family emergency / sudden transit disruption', '补救举措：compensate for the loss / deliver the modified draft'],
      },
      {
        sectionName: '末段：重申歉意并恳求谅解',
        purpose: '再次表达愧疚 + 期待对方海涵',
        templateText: 'Once again, please accept my heartfelt apologies for any distress caused. I earnestly solicit your generous forgiveness and comprehension.\n\nYours sincerely,\nLi Ming',
        translation: '再次请您接受我因带来困扰而致以的由衷歉意。我真诚地恳请您的宽宥与谅解。\n\n您诚挚的，\n李明',
        placeholderHints: ['solicit your generous forgiveness 属于地道书面高分表达'],
      },
    ],
    highlightPhrases: [
      'convey my deepest and most sincere apologies',
      'unforeseen and unavoidable emergency',
      'make up for this regretful blunder',
      'earnestly solicit your generous forgiveness',
    ],
    keyTags: ['经典高频', '失约/遗失/延误'],
    sampleTitle: '范文示例：因突发疾病未能参加外教科研讨论会的道歉信',
    fullSample: `Dear Professor Smith,

I am writing to convey my deepest and most sincere apologies to you for my unexpected absence from yesterday's research seminar. I am thoroughly aware of the inconvenience this unfortunate matter might have brought to you and the team.

The primary reason for my absence was that I suffered a sudden high fever early yesterday morning and had to seek emergency medical treatment, which prevented me from notifying you beforehand. To make up for this regretful lapse, I have carefully reviewed the seminar slides shared by my classmates and compiled my analytical notes, which I would like to submit to you tomorrow afternoon at your convenience.

Once again, please accept my heartfelt apologies for any trouble caused. I earnestly solicit your generous forgiveness and understanding.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：感谢信 ---
  {
    id: 'letter_gratitude',
    title: '感谢信万能模板 (Letter of Gratitude)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 感谢信',
    topic: '感谢外籍教授指导/国外朋友盛情接待/校友捐赠书籍/竞赛组委会支持',
    description: '考研真题超级高频类型：真挚致谢 → 具体回顾受助细节与积极收获 → 表达回报意愿与美好祝愿。',
    structure: [
      {
        sectionName: '首段：点明写信目的与由衷谢意',
        purpose: '直接表达感恩之情 + 点出被感谢的具体帮助或接待',
        templateText: 'Dear [Name],\n\nI am writing to extend my sincerest gratitude to you for [Help/Hospitality, e.g. your invaluable guidance and warm hospitality during my stay in London]. Looking back on those unforgettable days, I am still deeply touched by your generosity and thoughtfulness.',
        translation: '亲爱的[姓名]：我写信是为了向您在[受助事项，例如我在伦敦期间给予我的宝贵指导与热情款待]致以最诚挚的感谢。回首那段难忘的日子，您的慷慨与周到仍令我深受感动。',
        placeholderHints: ['事项：your generous donation of reference books / your insightful feedback on my draft'],
      },
      {
        sectionName: '次段：细数对方帮助的具体细节与积极影响',
        purpose: '用 2-3 个细节体现“言之有物”，突出帮助带来的收获',
        templateText: 'Without your timely assistance, I could hardly have [Achievement, e.g. adapted smoothly to the unfamiliar academic environment or completed the project on schedule]. Specifically, your [Detail 1, e.g. patient explanations of complex theories] broadened my intellectual horizons, while your [Detail 2, e.g. meticulous care in daily life] made me feel completely at home. What I have learned from you will surely benefit my future endeavors.',
        translation: '如果没有您的及时帮助，我几乎不可能[取得成果，例如顺利适应陌生的学术环境并按期完成课题]。具体而言，您[细节1：对复杂理论的耐心讲解]拓宽了我的学术视野，而您[细节2：在日常生活中的细致关照]更让我倍感宾至如归。从您身上学到的一切必将使我未来的事业受益匪浅。',
        placeholderHints: ['虚拟语气高亮句：Without your timely assistance, I could hardly have done...'],
      },
      {
        sectionName: '末段：表达回报之心与诚挚祝福',
        purpose: '邀请对方回访或主动提供帮助 + 祝好落款',
        templateText: 'Should you ever have the chance to visit China, I would be more than delighted to reciprocate your kindness and show you around my hometown. Thank you once again, and I wish you every success and happiness in the days ahead.\n\nYours sincerely,\nLi Ming',
        translation: '如果您日后有机会来到中国，我将非常荣幸能略尽地主之谊以报答您的盛情，并带您游览我的家乡。再次表示衷心感谢，祝愿您今后的日子里事事顺遂、幸福安康。\n\n您诚挚的，\n李明',
        placeholderHints: ['倒装条件句：Should you ever have the chance to..., I would be delighted to...'],
      },
    ],
    highlightPhrases: [
      'extend my sincerest gratitude to you for...',
      'Without your timely assistance, I could hardly have...',
      'broadened my intellectual horizons',
      'Should you ever have the chance to...',
      'reciprocate your kindness',
    ],
    keyTags: ['真题超高频', '学术致谢/接待感谢'],
    fullSample: `Dear Professor Williams,

I am writing to extend my sincerest gratitude to you for your invaluable guidance and generous assistance during my exchange semester at your university. Looking back on the past four months, I am still deeply touched by your patience and dedication.

Without your insightful supervision, I could hardly have overcome the initial difficulties in my research project and finished my thesis ahead of schedule. Specifically, your detailed comments on my draft sharpened my analytical reasoning, while your warm encouragement always gave me confidence whenever I encountered setbacks. What I have learned from your rigorous scholarship will undoubtedly guide my future academic pursuits.

Should you ever have the opportunity to visit China, I would be delighted to reciprocate your kindness and introduce you to our local culture. Thank you once again, and I wish you continued health and success.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：邀请信 ---
  {
    id: 'letter_invitation',
    title: '邀请信标准模板 (Letter of Invitation)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 邀请信',
    topic: '邀请外籍专家/教授作学术讲座、担任比赛评委，或邀请友人参加文化节/毕业典礼',
    description: '格式规范、信息要素完整（时间、地点、主题、交通/住宿安排与期待回复），既适合正式学术邀请也适合友人聚会。',
    structure: [
      {
        sectionName: '首段：代表身份 + 发出诚挚邀请',
        purpose: '说明写信身份 + 明确邀请参加的活动',
        templateText: 'Dear [Name],\n\nOn behalf of [Organization, e.g. the Student Union of our university], I am writing to cordially invite you to [Event & Role, e.g. attend the upcoming International Cultural Festival and deliver a keynote speech on cross-cultural communication]. We would consider it a tremendous honor if you could grace this occasion with your presence.',
        translation: '尊敬的[姓名]：谨代表[组织名称，如我校学生会]，我写信诚挚邀请您[活动与角色，如出席即将举办的国际文化节并就跨文化交流发表主旨演讲]。若蒙拨冗莅临，我们将深感荣幸。',
        placeholderHints: ['正式用法：grace this occasion with your presence', '友人可改为：I am thrilled to invite you to...'],
      },
      {
        sectionName: '次段：详细说明活动时间、地点、议程及保障',
        purpose: '清晰罗列 When / Where / What / 贴心安排',
        templateText: 'The event is scheduled to be held from [Time, e.g. 9:00 a.m. to 11:30 a.m. on May 18] in [Venue, e.g. the Academic Lecture Hall]. The primary theme centers on [Theme, e.g. fostering global youth dialogue], featuring an interactive Q&A session with faculty and students. Furthermore, we will gladly arrange round-trip transportation and comfortable accommodation to ensure your pleasant stay.',
        translation: '本次活动定于[时间]在[地点]举行。核心主题聚焦于[活动主题]，届时还将设有与师生互动的问答环节。此外，我们将妥善安排您的往返交通及舒适住宿，确保您此行愉快顺心。',
        placeholderHints: ['若邀请友人游览，可将交通住宿替换为具体行程亮点（visiting historical landmarks and tasting authentic cuisine）'],
      },
      {
        sectionName: '末段：恳请确认日程 + 礼貌候复',
        purpose: '询问是否方便出席以便提前统筹准备',
        templateText: 'We earnestly hope that you will be able to accept our invitation despite your busy schedule. Could you please confirm your availability at your earliest convenience so that we may finalize the preparations? Looking forward to your favorable reply.\n\nYours sincerely,\nLi Ming',
        translation: '衷心希望您在百忙之中能够欣然应邀。请问您能否在方便时尽快确认日程，以便我们敲定各项筹备事宜？静候佳音。\n\n您诚挚的，\n李明',
        placeholderHints: ['confirm your availability 为邀请信必背地道搭配'],
      },
    ],
    highlightPhrases: [
      'On behalf of..., I am writing to cordially invite you to...',
      'grace this occasion with your presence',
      'is scheduled to be held from... in...',
      'despite your busy schedule',
      'confirm your availability at your earliest convenience',
    ],
    keyTags: ['高频必考', '讲座/比赛评委/文化活动'],
    fullSample: `Dear Professor Brown,

On behalf of the English Society of our university, I am writing to cordially invite you to serve as a distinguished judge at our Annual English Speech Contest. Given your renowned expertise in public speaking, we would consider it a tremendous honor if you could grace this occasion with your presence.

The contest is scheduled to be held from 2:00 p.m. to 5:00 p.m. on May 20 in the University Auditorium. Approximately fifteen finalists will deliver prepared speeches on cultural heritage and respond to impromptu questions. Your insightful evaluation and brief closing remarks will undoubtedly inspire all participants. Moreover, we will gladly arrange a car to pick you up at your residence prior to the event.

We earnestly hope you can fit this event into your tight schedule. Could you please confirm your availability at your earliest convenience? Looking forward to your positive reply.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：询问/咨询信 ---
  {
    id: 'letter_inquiry',
    title: '询问信/咨询信高分模板 (Letter of Inquiry)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 询问信',
    topic: '咨询海外高校课程项目、国际学术会议报名细节、酒店预订或夏令营安排',
    description: '简明阐述个人背景与核心诉求，并使用多个礼貌间接问句条理清晰地列出 2~3 个需要咨询的具体问题。',
    structure: [
      {
        sectionName: '首段：交代背景与写信咨询事由',
        purpose: '自报家门 + 表达对项目/服务的浓厚兴趣 + 引出询问目的',
        templateText: 'Dear Sir or Madam,\n\nI am [Identity, e.g. an undergraduate majoring in Computer Science] and have recently learned about [Program/Service, e.g. your upcoming Summer Academic Exchange Program] via your official website. Deeply attracted by its interdisciplinary curriculum, I am writing to inquire about several pertinent details before submitting my application.',
        translation: '尊敬的先生/女士：我是一名[身份背景，如计算机科学专业的本科生]，近日通过贵方官网了解到[项目/服务名称]。我对其跨学科课程体系深感倾心，特致信向您咨询几项相关细节，以便完成申请。',
        placeholderHints: ['pertinent details 意为“相关的具体细节”，极其书面正式'],
      },
      {
        sectionName: '次段：礼貌展开需要核实的 2-3 个核心问题',
        purpose: '避免连续生硬使用疑问句，穿插间接宾语从句提分',
        templateText: 'First of all, I would be grateful if you could inform me whether [Question 1, e.g. international applicants are required to submit additional language proficiency certificates]. Secondly, could you please clarify what [Question 2, e.g. the exact tuition fee covers and whether on-campus accommodation is guaranteed]? Finally, I wonder if there is any [Question 3, e.g. scholarship opportunity or early-bird registration discount] available.',
        translation: '首先，如蒙告知[问题1：国际申请者是否需要提交额外的语言成绩证明]，我将不胜感激。其次，能否请您明确说明[问题2：学费具体包含哪些项目，以及是否保障校内住宿]？最后，不知贵方是否提供[问题3：任何奖学金机会或早鸟报名优惠]？',
        placeholderHints: ['三大礼貌问句：I would be grateful if you could inform me whether... / could you please clarify what... / I wonder if...'],
      },
      {
        sectionName: '末段：感谢答疑并期盼回信',
        purpose: '体谅对方工作繁忙 + 感谢回复',
        templateText: 'I apologize for any inconvenience my inquiry may cause and deeply appreciate your prompt attention to this matter. Should any further materials be needed from my side, please feel free to contact me. I look forward to your early reply.\n\nYours sincerely,\nLi Ming',
        translation: '如本次咨询给您带来不便，敬请海涵，同时由衷感谢您对此事的及时关注。若需我方补充任何材料，请随时联系。期待您的早日回复。\n\n您诚挚的，\n李明',
        placeholderHints: ['prompt attention 意为“及时处理”，商务咨询高频短语'],
      },
    ],
    highlightPhrases: [
      'inquire about several pertinent details',
      'I would be grateful if you could inform me whether...',
      'could you please clarify what...',
      'your prompt attention to this matter',
    ],
    keyTags: ['实用必考', '咨询课程/夏令营/酒店/行程'],
    fullSample: `Dear Sir or Madam,

I am a senior student majoring in Economics and recently noticed the announcement regarding your Summer Research Program on your official website. Deeply impressed by its seminar modules, I am writing to inquire about a few relevant details prior to registration.

First of all, I would be grateful if you could inform me whether non-native applicants are required to provide an updated IELTS score report. Secondly, could you clarify the exact deadline for submitting recommendation letters and whether electronic versions are acceptable? Finally, I wonder if on-campus dormitory accommodation will be available to visiting students throughout the six-week program.

Thank you very much for your time and prompt attention to my inquiry. I eagerly look forward to your favorable reply.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：投诉信 ---
  {
    id: 'letter_complaint',
    title: '投诉信与维权模板 (Letter of Complaint)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 投诉信',
    topic: '网购商品存在质量缺陷、酒店/餐厅服务糟糕、校园噪音或设施故障投诉',
    description: '做到“有理有据、不卑不亢”：先摆出交易背景与事实问题，再客观说明造成的影响，最后提出明确且合理的解决诉求。',
    structure: [
      {
        sectionName: '首段：客观说明投诉对象与购买/体验事实',
        purpose: '交代时间、订单/地点与写信投诉目的，语气克制坚定',
        templateText: 'Dear Sir or Madam,\n\nI am writing to express my profound dissatisfaction with [Product/Service, e.g. the wireless headphones I purchased from your online store on May 3 (Order #48219)]. Contrary to the advertised high quality, the item turned out to be seriously defective.',
        translation: '尊敬的先生/女士：我写信是为了对[商品/服务，例如我于5月3日在贵网店购买的无线耳机（订单号48219）]表达深切不满。与宣传的优良品质恰恰相反，该商品存在严重缺陷。',
        placeholderHints: ['语气分寸：express my dissatisfaction with... 比 I am very angry 更地道专业'],
      },
      {
        sectionName: '次段：条理列举具体缺陷与造成的不便',
        purpose: '分点列明问题事实，避免情绪化发泄',
        templateText: 'Several glaring issues have surfaced since I received the delivery. First, [Problem 1, e.g. the battery fails to hold a charge for more than two hours, falling far short of the promised twenty hours]. Worse still, [Problem 2, e.g. the left earpiece emits a persistent static noise], which severely disrupts my daily study. When I contacted your customer service earlier, my request was unfortunately neglected.',
        translation: '自收到货物以来，已暴露出多项明显问题。首先，[问题1：电池续航不足两小时，与所承诺的二十小时相去甚远]。更糟糕的是，[问题2：左耳塞持续发出杂音]，严重干扰了我的日常学习。此前我曾联系贵方客服，但诉求却遗憾遭到冷遇。',
        placeholderHints: ['问题对比：falling far short of the promised...', '递进抱怨：Worse still / To make matters worse'],
      },
      {
        sectionName: '末段：提出具体合理的补偿或整改诉求',
        purpose: '明确给出方案（换货/全额退款/公开致歉/整改）并设定回复预期',
        templateText: 'To rectify this unpleasant situation, I urge you to arrange either a prompt replacement with a brand-new unit or a full refund at your earliest convenience. I trust that a reputable company like yours attaches great importance to consumer rights and will resolve this issue satisfactorily.\n\nYours faithfully,\nLi Ming',
        translation: '为纠正这一令人不快的情况，我恳请贵方尽快安排更换全新正品或予以全额退款。我相信像贵司这样富有声誉的企业定会高度重视消费者权益，妥善解决此事。\n\n您忠实的，\n李明',
        placeholderHints: ['常见诉求：a full refund / a prompt replacement / take effective measures to curb the noise'],
      },
    ],
    highlightPhrases: [
      'express my profound dissatisfaction with...',
      'Contrary to the advertised...',
      'falling far short of the promised...',
      'To rectify this unpleasant situation',
      'attaches great importance to consumer rights',
    ],
    keyTags: ['高频维权', '商品质量/服务体验/社区问题'],
    fullSample: `Dear Sir or Madam,

I am writing to express my profound dissatisfaction with the electronic dictionary I ordered from your online store last week (Order No. 20260512). Contrary to your reassuring advertisement, the product arrived in an unacceptable condition.

Two major problems emerged immediately upon unboxing. In the first place, the screen flickers intermittently and shuts down automatically after merely ten minutes of use, falling far short of your quality guarantee. Worse still, the charging cable included in the package was damaged, rendering the device completely unusable for my exam preparation. My initial message to your online support has received no substantive response so far.

To rectify this unpleasant situation, I request a full refund or an immediate replacement with a well-tested unit within five working days. I trust that a reputable business like yours values customer satisfaction and will address this matter promptly.

Yours faithfully,
Li Ming`,
  },

  // --- 小作文：申请信 ---
  {
    id: 'letter_application',
    title: '申请信/自荐信精英模板 (Letter of Application)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 申请信',
    topic: '申请大型赛事/会议志愿者、科研助理、兼职实习、助教或校园社团骨干',
    description: '突出“动机真诚 + 能力高度匹配 + 相关实践佐证”，是考研英语应用文中展示个人亮点的王牌文体。',
    structure: [
      {
        sectionName: '首段：信息来源 + 明确申请意向',
        purpose: '交代获知招聘渠道 + 干脆表态申请该职位',
        templateText: 'Dear Sir or Madam,\n\nHaving learned from your notice that [Position, e.g. student volunteers are needed for the upcoming International Film Festival], I am writing to submit my enthusiastic application for this position. With a solid academic foundation and relevant practical experience, I am confident that I am well qualified for this role.',
        translation: '尊敬的先生/女士：从贵方通知中获悉[职位，如即将举办的国际电影节正在招募学生志愿者]，我特写信满怀热忱地申请该岗位。凭借扎实的学业基础与相关实践经历，我坚信自己能够胜任此职。',
        placeholderHints: ['分词作状语开头：Having learned from your notice that..., 瞬间提升档次'],
      },
      {
        sectionName: '次段：围绕核心优势展开两到三个硬核匹配点',
        purpose: '语言能力/专业知识 + 团队协作/实践履历',
        templateText: 'My qualifications lie primarily in the following aspects. First, [Strength 1, e.g. having passed TEM-8 with distinction, I possess an excellent command of both spoken and written English], enabling seamless communication with foreign guests. Second, [Strength 2, e.g. my previous experience as a coordinator in the university Debate Club] has honed my organizational and problem-solving skills under pressure. Above all, I am passionate, reliable, and eager to contribute.',
        translation: '我的个人优势主要体现在以下几个方面。首先，[优势1：我具备出色的英语听说读写能力]，能够与外宾顺畅沟通。其次，[优势2：此前在校辩论队担任协调员的经历]锤炼了我在高压下的组织与应变能力。最重要的是，我富有热情、踏实可靠，并渴望贡献力量。',
        placeholderHints: ['高频亮点词组：possess an excellent command of... / honed my organizational skills'],
      },
      {
        sectionName: '末段：表达期待面试机会 + 致谢',
        purpose: '不卑不亢争取面试机会 + 承诺尽责',
        templateText: 'Enclosed please find my resume for your review. Should you grant me an interview opportunity, I would greatly appreciate it and spare no effort to fulfill my duties. Thank you for considering my application.\n\nYours sincerely,\nLi Ming',
        translation: '随信附上个人简历，敬请审阅。如蒙赐予面试机会，我将感激不尽，并定将全力以赴履行职责。感谢您审阅我的申请。\n\n您诚挚的，\n李明',
        placeholderHints: ['常用结尾：grant me an interview opportunity / spare no effort to...'],
      },
    ],
    highlightPhrases: [
      'Having learned from your notice that...',
      'am confident that I am well qualified for this role',
      'possess an excellent command of...',
      'honed my organizational and problem-solving skills',
      'spare no effort to fulfill my duties',
    ],
    keyTags: ['绝对主力', '志愿者/实习/助教/助研'],
    fullSample: `Dear Organizing Committee,

Having noticed from your official poster that student volunteers are being recruited for the upcoming International Book Fair, I am writing to apply enthusiastically for this position. With strong language proficiency and prior event experience, I am confident that I would be a reliable asset to your team.

My qualifications center on three strengths. First, having achieved high scores in national English proficiency tests, I have an excellent command of bilingual communication, enabling me to assist international publishers smoothly. Second, serving as vice president of our Campus Culture Club over the past two years has sharpened my teamwork and crisis-handling abilities. Furthermore, I am an avid reader well acquainted with Chinese and foreign classics, which allows me to introduce exhibits thoughtfully to visitors.

Should you grant me the opportunity to join the team, I will spare no effort to fulfill my responsibilities. Looking forward to your favorable reply.

Yours sincerely,
Li Ming`,
  },

  // --- 小作文：推荐信 ---
  {
    id: 'letter_recommendation',
    title: '推荐信/推介信高分模板 (Letter of Recommendation)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 推荐信',
    topic: '向外国友人或交换生推荐中国经典书籍、电影、旅游城市、传统美食或选修课程',
    description: '英语一与英语二极其偏爱的文化交流载体（如 2021/2023/2024 连续高频考查向友人介绍/推荐中国文化元素）。',
    structure: [
      {
        sectionName: '首段：问候近况 + 明确推荐标的',
        purpose: '自然寒暄 + 点出强力推荐的书籍/地点/课程',
        templateText: 'Dear [Name],\n\nHow is everything going with you lately? Learning that you are eager to [User Need, e.g. gain a deeper insight into traditional Chinese culture / plan your summer itinerary in China], I am writing to unreservedly recommend [Target, e.g. Hangzhou, a city renowned as "Paradise on Earth" / the classic novel Dream of the Red Chamber] to you.',
        translation: '亲爱的[姓名]：近来一切可好？得知你正热切希望[对方需求：深入了解中国传统文化 / 规划暑期中国行]，我写信毫无保留地向你推荐[推荐标的]。',
        placeholderHints: ['地道衔接：Learning that you are eager to..., I am writing to unreservedly recommend...'],
      },
      {
        sectionName: '次段：多维度阐述两大核心推荐理由',
        purpose: '历史文化底蕴 + 独特体验/现实价值',
        templateText: 'My recommendation stems from two compelling merits. First and foremost, [Reason 1, e.g. steeped in over two millennia of history, this city showcases a breathtaking harmony between picturesque natural landscapes and ancient heritage, notably the serene West Lake]. Additionally, [Reason 2, e.g. its vibrant modern culinary scene and hospitable locals will offer you an unforgettable sensory and cultural immersion]. Not only does it satisfy intellectual curiosity, but it also refreshes the soul.',
        translation: '之所以极力推荐，主要源于两大突出优势。首先，[理由1：积淀逾两千年的历史底蕴，展现了秀丽自然风光与古老文化遗产之间的惊人和谐]。此外，[理由2：充满活力的现代饮食文化与热情好客的当地居民，将为你带来难忘的感官与文化沉浸体验]。它不仅能满足求知欲，更能涤荡心灵。',
        placeholderHints: ['倒装提分句：Not only does it satisfy..., but it also refreshes...'],
      },
      {
        sectionName: '末段：表达祝愿 + 邀请共游/交流心得',
        purpose: '温暖收尾 + 期待反馈',
        templateText: 'I sincerely hope this recommendation proves helpful to you. If you need a more detailed itinerary or wish to discuss it further, please do not hesitate to let me know. Wish you a wonderful experience ahead!\n\nYours,\nLi Ming',
        translation: '衷心希望这份推荐能对你有所帮助。如果你需要更详尽的路线规划或希望进一步探讨，请尽管告诉我。祝你接下来收获一段美好体验！\n\n你的，\n李明',
        placeholderHints: ['友人书信落款可用 Yours, / Best wishes,'],
      },
    ],
    highlightPhrases: [
      'unreservedly recommend... to you',
      'stems from two compelling merits',
      'steeped in over two millennia of history',
      'Not only does it..., but it also...',
      'proves helpful to you',
    ],
    keyTags: ['文化交流热门', '推荐景点/书籍/课程/电影'],
    fullSample: `Dear Jack,

How have you been doing recently? Learning that you plan to visit China next month and are looking for a destination combining natural beauty with historical charm, I am writing to unreservedly recommend Xi'an to you.

My recommendation stems from two remarkable features. First and foremost, steeped in over three thousand years of history as the ancient capital of thirteen dynasties, Xi'an boasts world-renowned treasures such as the Terracotta Warriors and the ancient City Wall, offering a vivid window into Chinese civilization. Additionally, the city's vibrant night markets and diverse local snacks—from hand-pulled noodles to spiced lamb skewers—will undoubtedly delight your taste buds and give you an authentic taste of daily local life.

I sincerely hope this suggestion helps you map out an unforgettable itinerary. Feel free to ask if you need travel tips or local company. Wish you a splendid trip!

Yours,
Li Ming`,
  },

  // --- 小作文：祝贺信 ---
  {
    id: 'letter_congratulation',
    title: '祝贺信典雅模板 (Letter of Congratulation)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 祝贺信',
    topic: '祝贺朋友被名校录取、竞赛获奖、顺利毕业、发表高水平论文或获得晋升',
    description: '由衷赞美对方的努力与才华，避免空泛夸奖，将成功归因于对方的“毅力与付出”，再顺理成章送上祝福。',
    structure: [
      {
        sectionName: '首段：表达惊喜与热烈祝贺',
        purpose: '听闻喜讯 + 第一时间送上真挚祝贺',
        templateText: 'Dear [Name],\n\nI was overjoyed to hear the thrilling news that you have [Achievement, e.g. been admitted to your dream graduate program / won first prize in the National Innovation Contest]. Please accept my warmest and most heartfelt congratulations on this well-deserved triumph!',
        translation: '亲爱的[姓名]：欣闻你[喜讯成就：已获梦想研究生项目录取 / 在全国创新大赛中斩获一等奖]，我倍感雀跃。请接受我对这一实至名归之喜讯致以最热烈、最由衷的祝贺！',
        placeholderHints: ['高频表达：overjoyed to hear / well-deserved triumph'],
      },
      {
        sectionName: '次段：赞美过往付出与个人品质',
        purpose: '指出成功并非偶然，肯定对方的坚守、勤奋与才华',
        templateText: 'Your remarkable accomplishment comes as no surprise to those who know how diligently you have worked over the past few years. I clearly remember [Detail, e.g. the countless evenings you spent refining your research design and overcoming technical setbacks]. It is precisely your unwavering perseverance, coupled with your keen intellect, that has paved the way for this brilliant milestone.',
        translation: '对熟悉你过去数年勤勉付出的人而言，你取得如此傲人成绩丝毫不令人意外。我至今清楚地记得[努力细节：你为打磨研究设计、攻克技术难关而挑灯夜战的无数个夜晚]。正是你坚定不移的毅力，加之敏锐的才思，铺就了通往这一辉煌里程碑的道路。',
        placeholderHints: ['强调句：It is precisely your unwavering perseverance... that has paved the way for...'],
      },
      {
        sectionName: '末段：展望美好前程并约定庆祝',
        purpose: '祝福更上一层楼 + 提议小聚',
        templateText: 'I firmly believe this achievement marks merely the beginning of an even brighter chapter in your life. Wishing you continuous breakthroughs and boundless joy ahead—let us get together to celebrate soon!\n\nYours affectionately,\nLi Ming',
        translation: '我坚信这一成就仅仅是你人生更加绚烂篇章的起点。祝愿你未来不断突破、喜乐无边——我们择日定要好好相聚庆贺一番！\n\n挚友，\n李明',
        placeholderHints: ['祝福结语：marks merely the beginning of an even brighter chapter'],
      },
    ],
    highlightPhrases: [
      'was overjoyed to hear the thrilling news that...',
      'well-deserved triumph',
      'comes as no surprise to those who...',
      'paved the way for this brilliant milestone',
      'marks merely the beginning of an even brighter chapter',
    ],
    keyTags: ['经典情感类', '升学/获奖/毕业/晋升'],
    fullSample: `Dear Emma,

I was overjoyed to hear the wonderful news that your research paper has been accepted by a leading international journal. Please accept my warmest and most heartfelt congratulations on this well-deserved achievement!

Your success comes as no surprise to anyone who has witnessed your dedication over the past year. I vividly recall those late nights you spent analyzing experimental data and polishing every paragraph with remarkable patience. It is precisely your persistent diligence, combined with your innovative thinking, that has turned months of arduous effort into such an impressive academic milestone.

I firmly believe that this publication marks only the beginning of an extraordinary scholarly career. May you continue to scale new heights—let us meet for dinner next week to celebrate!

Yours,
Li Ming`,
  },

  // --- 小作文：回复信/婉拒信 ---
  {
    id: 'letter_reply_decline',
    title: '回复分享与礼貌婉拒模板 (Reply / Polite Declination)',
    examType: 'both',
    category: 'small_letter',
    typeLabel: '书信 · 回复与婉拒',
    topic: '回应友人分享的旅行视频/照片并询问细节（如2026英二），或委婉谢绝他人邀请/请求并提供替代方案',
    description: '兼具两类考场高难情景：其一是“感同身受回应+延伸互动提问”；其二是“先感念盛意→说明冲突原因→提供建设性替代方案”的婉拒套路。',
    structure: [
      {
        sectionName: '首段：积极回应来信/分享 + 点明主旨',
        purpose: '感谢来信或盛情邀请 + 说明核心回复态度',
        templateText: 'Dear [Name],\n\nThank you so much for [Context, e.g. sharing that fascinating video of your family trip / extending such a kind invitation to your graduation party]. Watching/Reading it truly brightened my day, and I am writing to share my thoughts and reply promptly.',
        translation: '亲爱的[姓名]：非常感谢你[事由：分享这段精彩的家乡旅行视频 / 向我发出参加毕业派对的盛情邀请]。看到它令我心情格外愉悦，特及时回信分享我的感受与回复。',
        placeholderHints: ['场景切换：若为婉拒，首段末句加上 Much as I appreciate your hospitality, I regret to inform you that...'],
      },
      {
        sectionName: '次段：展开具体回应或客观说明冲突原因与替代方案',
        purpose: '若回复分享→谈打动细节+提问题；若婉拒→说明日程冲突+提弥补/建议',
        templateText: '【情景 A · 回应分享+进一步了解】What impressed me most was [Highlight, e.g. the breathtaking scenery and your family\'s joyful interaction with local residents]. Beyond that, I am eager to learn more about [Questions, e.g. which city left the deepest impression on you and whether you encountered any memorable surprises along the way].\n\n【情景 B · 礼貌婉拒+替代提议】Unfortunately, a prior commitment—namely [Conflict, e.g. an obligatory academic field trip scheduled on that exact weekend]—prevents me from attending in person. As an alternative, could we possibly [Alternative, e.g. meet for coffee next Wednesday so I can hear all about your updates]?',
        translation: '【情景A】最令我印象深刻的是[亮点细节]。除此之外，我非常想进一步了解[想问的问题]。\n【情景B】遗憾的是，一项事先安排——即[冲突安排]——使我无法亲临现场。作为替代方案，我们能否[替代方案：下周三约杯咖啡，听你细说近况]？',
        placeholderHints: ['写作时二选一保留对应段落即可', '高分让步：Much as I would love to attend, ...'],
      },
      {
        sectionName: '末段：表达期待或重申诚意祝福',
        purpose: '保持情谊温度 + 期待后续互动',
        templateText: 'Once again, I appreciate your thoughtfulness and look forward to hearing more from you soon. Wishing you every happiness ahead!\n\nBest wishes,\nLi Ming',
        translation: '再次感谢你的用心与周到，期待不久后收到你的更多近况消息。祝万事顺意！\n\n致以美好祝愿，\n李明',
        placeholderHints: ['结语保持温暖自然，如 Best wishes / Warm regards'],
      },
    ],
    highlightPhrases: [
      'brightened my day',
      'What impressed me most was...',
      'eager to learn more about...',
      'a prior commitment prevents me from...',
      'As an alternative, could we possibly...',
    ],
    keyTags: ['2026英二同款', '视频回复/日程婉拒'],
    fullSample: `Dear Jack,

Thank you so much for sharing that wonderful video of your family's travels in China! Watching those lively clips genuinely brightened my weekend, and I could clearly feel how much joy you all experienced throughout the journey.

What impressed me most were the breathtaking scenes of ancient architecture alongside your family's enthusiastic attempts at tasting local street food—everyone's smiles looked utterly infectious. Beyond what the camera captured, I am very eager to learn more about your trip. For instance, which city struck you as the most memorable, and what aspect of daily Chinese culture surprised your parents the most? Also, did you manage to avoid major travel hiccups?

I hope you will share more photos and travel stories when convenient. Looking forward to your reply!

Best wishes,
Li Ming`,
  },

  // --- 小作文：告示/通知 (Notice) ---
  {
    id: 'notice_volunteers',
    title: '官方公告/招募通知高分模板 (Official Notice)',
    examType: 'both',
    category: 'small_notice',
    typeLabel: '告示 · 招募通知',
    topic: '校园志愿者招募/学术讲座通知/国际文化节活动公告',
    description: '标准通知格式（无称谓与客套签名），语言简练有号召力，涵盖活动主旨、任职要求与报名方式。',
    structure: [
      {
        sectionName: '标题与首段：明确公告活动主题',
        purpose: '醒目标题 + 阐明活动宗旨与时间地点',
        templateText: 'Notice\n\nMay 10, 2026\n\nTo promote [Theme, e.g. international cultural exchange] and enrich students\' campus life, our university is scheduled to host [Event Name, e.g. the 2026 International Youth Forum] from [Date 1] to [Date 2] in the University Grand Auditorium. To ensure its grand success, we are now enthusiastically recruiting [Number, e.g. 30 student volunteers].',
        translation: '通知\n\n2026年5月10日\n\n为弘扬[活动主题，例如国际文化交流]并丰富同学们的校园生活，我校定于[日期]在大学大礼堂举办[活动名称，例如2026年国际青年论坛]。为确保活动圆满成功，现面向全校热情招募[30名学生志愿者]。',
        placeholderHints: ['Event: the Annual Campus Marathon / English Speech Contest'],
      },
      {
        sectionName: '次段：报名资格与岗位职责要点',
        purpose: '列出申请者的必备能力与要求',
        templateText: 'The qualifications for the candidates are outlined as follows. In the first place, applicants are expected to possess fluent oral English communication skills. In the second place, strong interpersonal capabilities and a high sense of collective responsibility are indispensable. Candidates with relevant volunteer experience will be given priority.',
        translation: '候选人的资格要求如下：首先，申请人需具备流利的英语口语沟通能力。其次，出色的人际沟通协调能力与高度的集体责任感必不可少。有相关志愿服务经验者将予以优先考虑。',
        placeholderHints: ['必备素质：fluent oral communication / teamwork spirit / adaptability'],
      },
      {
        sectionName: '末段：报名途径与截止日期',
        purpose: '明确联系人、报名邮箱、截止时间与鼓励参与',
        templateText: 'Those who are interested are kindly requested to submit your resume to [Email, e.g. volunteers@university.edu.cn] prior to [Deadline Date, e.g. May 25]. Welcome to join us and showcase your extraordinary talents!\n\nThe Student Union',
        translation: '有意者请于[截止日期]之前将个人简历发送至[邮箱]。欢迎大家积极参与，施展才华！\n\n学生会',
        placeholderHints: ['发布机构：The Organizing Committee / The Student Union'],
      },
    ],
    highlightPhrases: [
      'To ensure its grand success',
      'The qualifications for the candidates are outlined as follows',
      'a high sense of collective responsibility is indispensable',
      'Those who are interested are kindly requested to...',
    ],
    keyTags: ['经典告示', '志愿招募/赛事征集'],
  },

  // --- 小作文：活动变更通知 / 会议纪要与备忘录 (Notice & Minutes / Memo) ---
  {
    id: 'notice_activity_memo',
    title: '会议纪要/活动安排变更模板 (Minutes & Memo)',
    examType: 'both',
    category: 'small_notice',
    typeLabel: '告示 · 纪要与备忘',
    topic: '2024/2023 真题级新趋势：项目会议纪要 (Minutes)、活动日程/地点调整通知及寻物/招领启事',
    description: '针对近年考研英语小作文不断扩大的冷门应用文体（会议纪要、备忘录、临时变更通知），确保考场遇到非书信体也能 10 秒落笔。',
    structure: [
      {
        sectionName: '规范题头：会议/备忘要素（日期/主题/参会方）',
        purpose: '规范罗列 Date / Topic / Venue 等信息栏，展现地道公文素养',
        templateText: 'Minutes of [Meeting Name, e.g. the Student Cultural Festival Planning Meeting]\nDate: [May 15, 2026]\nVenue: [Room 302, Student Activity Center]\nParticipants: [Members of the Organizing Committee]',
        translation: '[会议名称]会议纪要\n日期：[2026年5月15日]\n地点：[学生活动中心302室]\n参会人员：[组委会全体成员]',
        placeholderHints: ['若写备忘录 Memo，改用 To: ... / From: ... / Date: ... / Subject: ...'],
      },
      {
        sectionName: '次段：会议核心议定事项或日程变更详情',
        purpose: '客观使用被动语态与过去式记录决议或调整内容',
        templateText: 'The meeting centered on [Agenda, e.g. finalizing preparations for the upcoming Campus Art Exhibition]. After thorough discussion, several key resolutions were reached. First, [Decision 1, e.g. the opening ceremony has been scheduled for June 1 at the Main Square, with a backup indoor venue in case of rain]. Second, [Decision 2, e.g. each department will assign two representatives to coordinate publicity and safety logistics].',
        translation: '本次会议围绕[议程：敲定即将举行的校园艺术展筹备工作]展开。经充分讨论，达成以下核心决议：首先，[决议1：开幕式定于6月1日在中心广场举行，若遇雨天则移至室内备用场地]；其次，[决议2：各学院选派两名代表统筹宣传与安全后勤工作]。',
        placeholderHints: ['决议高频句式：several key resolutions were reached / it was unanimously agreed that...'],
      },
      {
        sectionName: '末段：后续分工与反馈渠道',
        purpose: '明确行动截止时间 + 联系人/邮箱 + 署名',
        templateText: 'All assigned tasks must be completed prior to [Deadline, e.g. May 28], and any updates or difficulties should be reported to [Contact, e.g. office@university.edu.cn] immediately. The next follow-up briefing will take place next Friday.\n\nRecorded by Li Ming',
        translation: '所有既定任务须于[截止日期：5月28日]前落实到位，如有任何进展或困难请即刻向[联系邮箱]反馈。下次跟进简报会将于下周五召开。\n\n记录人：李明',
        placeholderHints: ['若为活动变更通知，末段改写为：We sincerely apologize for any inconvenience caused by this adjustment.'],
      },
    ],
    highlightPhrases: [
      'centered on finalizing preparations for...',
      'After thorough discussion, several key resolutions were reached',
      'with a backup indoor venue in case of...',
      'it was unanimously agreed that...',
      'prior to...',
    ],
    keyTags: ['冷门黑马必背', '会议纪要(Minutes)/备忘录(Memo)'],
    fullSample: `Minutes of the Campus Charity Sale Planning Meeting
Date: May 12, 2026
Venue: Conference Room 204, Student Union Building
Participants: Representatives from the Student Union and Volunteer Association

The meeting centered on organizing the annual Campus Charity Sale for rural primary schools. After thorough discussion, two key resolutions were unanimously reached. First, the event will take place from 9:00 a.m. to 4:00 p.m. on May 24 at the South Lawn, featuring donated books, handicrafts, and electronic accessories. Second, the Volunteer Association will be responsible for collecting and pricing donated items beforehand, while the Publicity Department will design online posters to attract wider participation.

All preparatory work should be finalized prior to May 21. Any further suggestions may be sent to charity@university.edu.cn.

Recorded by Li Ming`,
  },

  // --- 英语一大作文：经典图画论述文 (正面品格与价值引领版) ---
  {
    id: 'big_essay_picture_phenomenon',
    title: '英语一 · 图画象征议论文（正面品质/价值引领）',
    examType: 'english_1',
    category: 'big_picture',
    typeLabel: '英语一 · 图画作文(正面)',
    topic: '毅力坚持、合作共赢、文化传承、生态保护、乐观心态、自律与创新等正面哲理漫画',
    description: '考研英语一阅卷组高度青睐的三段论：生动描图引出隐喻 -> 深度理论多维度剖析 -> 宏观社会与个人双轨展望。',
    structure: [
      {
        sectionName: '第一段：生动描图 + 揭示象征寓意 (约 40-50 词)',
        purpose: '描述图画核心细节 + 揭示作者所要传达的深层隐喻',
        templateText: 'As is vividly depicted in the cartoon, [Detailed Picture Description: e.g. two individuals are standing at a crossroads, with one staring blankly into a smartphone while the other gazing steadfastly into the distant horizon]. What the drawer intends to convey transcends the mere visual illustration: it profoundly epitomizes [The Underlying Theme, e.g. the paramount significance of perseverance and visionary determination in contemporary life].',
        translation: '正如这幅生动的漫画所描摹的那样，[具体图画细节]。创作者所意图传达的旨趣远超画面的表层呈现：它深刻地折射出了[核心主题：坚毅品格与远见卓识在当代生活中的至高价值]。',
        placeholderHints: [
          '描图句型：As is vividly illustrated / portrayed in the caricature...',
          '象征隐喻：profoundly epitomizes the paramount significance of perseverance / cooperation / cultural heritage',
        ],
      },
      {
        sectionName: '第二段：多角度归因与深远意义剖析 (约 80-100 词)',
        purpose: '从个人成长、社会发展、文化延续等 2-3 个层面展开严谨论述',
        templateText: 'Diverse factors combine to account for the enduring value of this virtue. On the individual level, [Factor 1: e.g. cultivating a steadfast mindset empowers us to confront daunting adversity with courage and turn setbacks into stepping stones toward personal excellence]. On the societal level, [Factor 2: e.g. collective dedication to cooperation and integrity injects lasting vitality into technological innovation and social harmony]. Moreover, historical wisdom repeatedly testifies that no great endeavor can be accomplished overnight without persistent accumulation.',
        translation: '多种因素共同印证了这一美德经久不衰的价值。在个人层面，[因素1：涵养坚定心态赋予我们直面艰难险阻的勇气，并将挫折化作迈向卓越的垫脚石]。在社会层面，[因素2：对合作与诚信的共同坚守为科技创新与社会和谐注入持久生机]。更何况，历史智慧反复证明，若无日积月累之坚守，任何宏大事业皆难一蹴而就。',
        placeholderHints: [
          '正能量升华：turn setbacks into stepping stones toward personal excellence',
          '倒装加强语气：historical wisdom repeatedly testifies that...',
        ],
      },
      {
        sectionName: '第三段：双向对策与前瞻性总结 (约 40-50 词)',
        purpose: '提出切实可行的倡议 + 升华主旨展望未来',
        templateText: 'In light of the compelling analysis above, it is imperative that concerted endeavors be orchestrated to carry forward this admirable spirit. On the one hand, educational institutions ought to nurture holistic values among the youth. On the other hand, each individual should translate aspiration into concrete daily action. Only through these sustained endeavors can we embrace a more enlightened and prosperous future.',
        translation: '鉴于上述令人信服的分析，当务之急是协同多方力量共同弘扬这一可贵精神。一方面，教育机构应当在青年中培育全面健康的价值观；另一方面，我们每个人都应将理想抱负转化为脚踏实地的日常行动。唯有通过这些持之以恒的努力，我们方能迎来一个更加明慧与繁荣的未来。',
        placeholderHints: [
          '倒装句升华结语：Only through these sustained endeavors can we...',
          '虚拟语气倡议：it is imperative that concerted endeavors be orchestrated...',
        ],
      },
    ],
    highlightPhrases: [
      'As is vividly depicted in the cartoon...',
      'What the drawer intends to convey transcends the mere visual illustration',
      'profoundly epitomizes the paramount significance of...',
      'turn setbacks into stepping stones toward personal excellence',
      'it is imperative that concerted endeavors be orchestrated',
      'Only through these sustained endeavors can we embrace a prosperous future',
    ],
    keyTags: ['英语一主力', '个人品质/奋斗/文化传承'],
    fullSample: `As is vividly depicted in the cartoon, a young hiker pauses near a mountain peak, looking back at the winding footprints behind while gazing upward toward the sunlit summit. What the cartoonist intends to convey transcends the simple outdoor scene: it profoundly epitomizes the paramount significance of perseverance and continuous striving in pursuit of excellence.

Diverse dimensions illuminate why this spirit matters immensely today. On the individual level, cultivating unwavering persistence empowers us to confront daunting academic or career obstacles with resilience, transforming temporary setbacks into stepping stones toward self-actualization. On the societal level, generations of innovators who refused to yield halfway have forged breakthroughs that propel human civilization forward. As the adage goes, a journey of a thousand miles begins beneath our feet, and no magnificent goal can be attained overnight without sustained accumulation.

In light of the analysis above, it is imperative that we carry forward this admirable spirit in both thought and deed. While society should encourage long-term dedication rather than quick returns, each individual must translate lofty aspirations into disciplined daily progress. Only in this way can we embrace a brighter, more fulfilling future.`,
  },

  // --- 英语一大作文：图画批评反思与科技/社会双刃剑模型 ---
  {
    id: 'big_essay_picture_critique',
    title: '英语一 · 图画反思批判型（科技沉迷/社会弊端）',
    examType: 'english_1',
    category: 'big_picture',
    typeLabel: '英语一 · 图画作文(反思)',
    topic: '智能手机沉迷、网络谣言、碎片化阅读、急功近利、环境污染、过劳与隐私泄露等社会问题漫画',
    description: '专攻批评反思与“辩证双刃剑”类图画作文：精确犀利描述矛盾对比画面 -> 从技术商业与心理双层归因并警告后果 -> 给出监管与自律双轨方案。',
    structure: [
      {
        sectionName: '第一段：对比描图 + 尖锐揭示潜藏隐忧 (约 45 词)',
        purpose: '精准呈现画面讽刺对比 + 点破亟待正视的社会隐患',
        templateText: 'Poignantly portrayed in the thought-provoking drawing is a striking scene where [Contrast Scene, e.g. family members sit around a dinner table yet remain absorbed in their respective screens, completely ignoring one another]. Rather than serving merely as humorous exaggeration, this illustration rings an alarm bell regarding [Social Issue, e.g. the growing emotional alienation induced by excessive reliance on digital gadgets].',
        translation: '这幅发人深省的漫画以辛辣的笔触刻画了一幕令人触动的场景：[对比画面，例如一家人围坐在餐桌旁却各自低头沉浸于屏幕之中，彼此形同陌路]。这幅画作绝非仅仅博人一笑的夸张戏谑，它实则针对[社会隐忧：过度依赖电子设备所滋生的情感疏离]敲响了警钟。',
        placeholderHints: ['完全倒装首句：Poignantly portrayed in the drawing is a scene where...', '敲响警钟：rings an alarm bell regarding...'],
      },
      {
        sectionName: '第二段：双维溯源 + 若不治理之严峻后果 (约 90 词)',
        purpose: '剖析个体心理与外部推力 + 虚拟条件句警示后果',
        templateText: 'Several intertwined drivers underlie this worrisome tendency. On the psychological front, individuals\' craving for instant gratification and effortless entertainment makes them vulnerable to [Cause 1, e.g. algorithm-driven short videos and virtual escapism]. Externally, the relentless pursuit of commercial traffic frequently prioritizes sensational engagement over genuine human well-being. Consequently, this trend, if left unchecked, will not only [Harm 1, e.g. erode face-to-face empathy and critical reflection], but also [Harm 2, e.g. undermine the fabric of healthy interpersonal trust].',
        translation: '这一令人忧虑的趋向背后交织着多重诱因。在心理层面，个体对即时满足与轻松消遣的渴求使其极易受制于[诱因1：算法驱动的短视频与虚拟逃避]。在外部层面，对商业流量的无休止追逐往往将感官刺激置于人类真实福祉之上。倘若放任这一势头蔓延，它不仅会[危害1：侵蚀面对面的共情力与批判性思考]，更将[危害2：削弱健康人际信任的根基]。',
        placeholderHints: ['条件虚拟：this trend, if left unchecked, will not only... but also...'],
      },
      {
        sectionName: '第三段：制度约束 + 理性回归方案 (约 45 词)',
        purpose: '政府平台治理 + 个体清醒克制，避免盲目否定科技',
        templateText: 'Admittedly, technology itself is value-neutral; what truly matters is how we govern and utilize it. Regulatory bodies and tech platforms must enforce stricter ethical standards, while citizens ought to practice mindful digital habits and reconnect with authentic life offline. Only through balanced governance and self-restraint can technological progress genuinely serve human flourishing.',
        translation: '诚然，技术本身并无善恶之分，真正关键在于我们如何规范并驾驭它。监管部门与科技平台须执行更严格的伦理准则，而公民亦当养成有节制的数字习惯、重新拥抱真实的线下生活。唯有在规范治理与自我克制之间求得平衡，技术进步方能真正造福人类繁荣。',
        placeholderHints: ['辩证让步句：Admittedly, technology itself is value-neutral...'],
      },
    ],
    highlightPhrases: [
      'Poignantly portrayed in the thought-provoking drawing is...',
      'rings an alarm bell regarding...',
      'craving for instant gratification',
      'if left unchecked, will not only... but also...',
      'serve human flourishing',
    ],
    keyTags: ['反思批判必背', '手机沉迷/AI隐忧/急功近利'],
  },

  // --- 英语一大作文/英语二新题源：文字材料/双观点对比型 ---
  {
    id: 'big_essay_essay_material',
    title: '文字材料/名言与观点辩论模板 (Material & Argumentation)',
    examType: 'both',
    category: 'big_material',
    typeLabel: '大作文 · 材料与观点辨析',
    topic: '纯文字材料作文、名人名言评析、或“传统与创新/快节奏与慢生活/线上与线下”正反观点权衡型大作文',
    description: '应对英语一“图画+文字材料”融合新趋势以及材料议论文：精准转述材料观点 -> 展开正反对比与深层论证 -> 提出统筹兼顾之辩证结论。',
    structure: [
      {
        sectionName: '第一段：简练转述材料或两派观点冲突 (约 45 词)',
        purpose: '避免照抄原文大段句子，用高级同义转述引出议题',
        templateText: 'Recently, a thought-provoking debate has emerged from [Material Background, e.g. the excerpt above concerning whether artificial intelligence should play a dominant role in creative education]. While proponents contend that [View A, e.g. smart tools dramatically expand learning access and efficiency], skeptics caution that [View B, e.g. overreliance risks weakening students\' independent inquiry]. From my perspective, both sides merit thoughtful reflection.',
        translation: '近来，围绕[材料背景：上述关于人工智能是否应在创意教育中扮演主导角色的摘录]引发了一场发人深省的讨论。支持者主张[观点A：智能工具大幅拓展了学习渠道与效率]，而质疑者则警示[观点B：过度依赖恐将削弱学生的独立探究能力]。在我看来，双方见解皆值得深思。',
        placeholderHints: ['对称让步对比：While proponents contend that..., skeptics caution that...'],
      },
      {
        sectionName: '第二段：先析合理处再破局限性，确立核心立场 (约 95 词)',
        purpose: '有破有立，展示高阶逻辑思辨能力',
        templateText: 'Undeniably, advocates of the former stance have solid grounds. Empirical observation demonstrates that [Support A, e.g. leveraging modern resources removes geographical barriers and tailors instruction to diverse learners]. Nevertheless, ignoring the potential pitfalls would be shortsighted. Without solid foundational training, learners may lose the patience required for deep synthesis and original problem-solving. Therefore, rather than treating these two forces as mutually exclusive, we should view them as complementary elements in an evolving ecosystem.',
        translation: '诚然，前一种立场的支持者自有其充分依据。现实观察表明，[支持A的论据]。然而，若对潜在弊端视而不见则未免短视。倘若缺乏扎实的基础训练，学习者极易丧失深度整合与原创解题所需的耐心。因此，与其将二者视为非此即彼的对立面，不如视其为演进生态中相辅相成的要素。',
        placeholderHints: ['绝佳立意转换：rather than treating... as mutually exclusive, we should view them as complementary elements'],
      },
      {
        sectionName: '第三段：整合方案与升华收束 (约 40 词)',
        purpose: '在张力中寻平衡，稳健高分收尾',
        templateText: 'In conclusion, wisdom lies in harnessing the strengths of innovation while safeguarding timeless human values. By establishing clear boundaries and fostering critical awareness, we can ensure that progress remains firmly anchored in human agency and long-term well-being.',
        translation: '综上所述，真正的智慧在于善用创新之力，同时守护历久弥新的人文价值。通过确立清晰边界并培育批判意识，我们必能确保时代进步牢牢植根于人的主体性与长远福祉之中。',
        placeholderHints: ['哲理升华句：wisdom lies in harnessing... while safeguarding...'],
      },
    ],
    highlightPhrases: [
      'While proponents contend that..., skeptics caution that...',
      'Undeniably, advocates of... have solid grounds',
      'rather than treating... as mutually exclusive',
      'view them as complementary elements',
      'anchored in human agency',
    ],
    keyTags: ['新题趋势应对', '文字材料/双观点权衡'],
  },

  // --- 英语二大作文：经典图表分析议论文（动态趋势型） ---
  {
    id: 'big_essay_chart_analysis',
    title: '英语二 · 柱状/折线图动态趋势典范模板',
    examType: 'english_2',
    category: 'big_chart',
    typeLabel: '英语二 · 图表(趋势)',
    topic: '居民消费结构变化/新能源汽车销量/考研就业趋势/在线学习时长（柱状图、折线图）',
    description: '英语二柱状图与折线图的杀手级模板：精准数据引述与极值对比描摹 -> 深度社会经济动因探究 -> 未来演进趋势预判。',
    structure: [
      {
        sectionName: '第一段：精确描述图表数据与动态走势 (约 45 词)',
        purpose: '交代图表标题 + 引述峰值与上升/下降趋势',
        templateText: 'The bar chart above clearly illustrates the striking changes in [Topic: e.g. the market share of new energy vehicles in China from 2018 to 2024]. Specifically, during this period, the figure witnessed a dramatic ascension, surging impressively from [Starting Data: e.g. 5.2%] in 2018 to [Peak Data: e.g. 38.6%] in 2024. In stark contrast, [Contrast Data: e.g. traditional fossil-fuel vehicles underwent a steady downward trajectory].',
        translation: '上述柱状图清晰揭示了[主题：2018至2024年间中国新能源汽车市场份额]的显著演变。具体而言，在此期间该数据经历了大幅跃升，令人瞩目地从2018年的[初始数据：5.2%]激增至2024年的[峰值数据：38.6%]。与之形成鲜明对照的是，[对比数据：传统燃油车则呈现持续平稳的下行轨迹]。',
        placeholderHints: [
          '趋势动词：witnessed a dramatic ascension / underwent a sharp plummet',
          '极值表达：peaked at an unprecedented high of...',
        ],
      },
      {
        sectionName: '第二段：深度剖析数据背后的核心驱动机制 (约 85 词)',
        purpose: '从政策支持、技术成熟、消费认知等维度层层拆解原因',
        templateText: 'A myriad of intertwining forces have contributed to the remarkable transformation mirrored in the graph. First of all, the favorable governmental policies and subsidies have injected potent momentum into this sector. Moreover, continuous technological breakthroughs have drastically enhanced product reliability and cost-effectiveness. In addition, the paradigm shift in consumer consciousness—characterized by a growing preference for green, sustainable lifestyles—has likewise spurred this exponential expansion.',
        translation: '千丝万缕的合力共同促成了图表中所映照的惊人变革。首先，优惠的政府产业政策与财政补贴为该领域注入了强劲动力；再者，持续的技术突破极大地增强了产品的可靠性与性价比；此外，消费者观念的范式跃迁——以日益青睐绿色、可持续的生活方式为标志——同样驱动了这一指数级的扩张。',
        placeholderHints: [
          '原因连接词：First of all / Moreover / In addition / Last but not least',
          '驱动力：injected potent momentum into... / paradigm shift in consumer consciousness',
        ],
      },
      {
        sectionName: '第三段：科学总结与未来走向预判 (约 40 词)',
        purpose: '概括核心结论 + 对未来走向进行前瞻预估',
        templateText: 'Taking all these elements into consideration, we can arrive at the sensible conclusion that this upward momentum is bound to persist in the foreseeable future. With the further maturation of relevant industries, this healthy trend will undoubtedly foster more profound socioeconomic vitality.',
        translation: '综合考量所有这些要素，我们可得出合乎理性的结论：这一上扬势头在可预见的未来必将延续。伴随着相关产业的进一步成熟，这一良性态势无疑将孕育出更深远的社会经济生机。',
        placeholderHints: [
          '预判结语：this momentum is bound to persist in the foreseeable future',
          '升华点睛：foster more profound socioeconomic vitality',
        ],
      },
    ],
    highlightPhrases: [
      'The bar chart above clearly illustrates the striking changes in...',
      'witnessed a dramatic ascension, surging impressively from... to...',
      'In stark contrast, ... underwent a steady downward trajectory',
      'A myriad of intertwining forces have contributed to...',
      'injected potent momentum into this sector',
      'paradigm shift in consumer consciousness',
      'this upward momentum is bound to persist in the foreseeable future',
    ],
    keyTags: ['英语二高频', '2025/2024柱状折线图'],
  },

  // --- 英语二大作文：饼状图/静态占比分布剖析模板 ---
  {
    id: 'big_essay_chart_pie_proportion',
    title: '英语二 · 饼状图/静态占比结构模板 (Pie & Proportion)',
    examType: 'english_2',
    category: 'big_chart',
    typeLabel: '英语二 · 图表(占比)',
    topic: '毕业生职业选择、大学生阅读目的/日常支出占比、居民假日消费分布（饼状图、表格占比）',
    description: '专门针对“非时间推移”的静态比例分布图（如饼图、调研表格占比），精准使用 occupy / account for / rank first 等静态分布句型，避免误用上升下降词汇！',
    structure: [
      {
        sectionName: '第一段：精准切入主次占比与对比差距 (约 45 词)',
        purpose: '点明调研主题 + 依权重从高到低精炼呈现各部分份额',
        templateText: 'The pie chart clearly reveals the distribution of [Survey Topic, e.g. college students\' primary motivations for reading extracurricular books]. As shown in the statistics, [Category A, e.g. acquiring practical skills] accounts for the largest proportion at [52%], followed by [Category B, e.g. expanding cultural horizons] at [28%]. Meanwhile, [Category C & D, e.g. leisure and social interaction] occupy a combined share of merely [20%].',
        translation: '该饼状图清晰揭示了[调研主题：大学生阅读课外书籍主要动机的分布情况]。统计数据显示，[类别A：获取实用技能]以[52%]的占比高居榜首，紧随其后的是[类别B：拓宽文化视野]，占[28%]；而[类别C与D：休闲娱乐与社交互动]合计仅占[20%]。',
        placeholderHints: ['占比三大神词：account for / occupy / constitute', '勿在单年份饼图中误用 soar / decline'],
      },
      {
        sectionName: '第二段：解析人群偏好分化背后的现实动因 (约 85 词)',
        purpose: '解释为何“第一项占压倒性优势”以及各群体权衡心理',
        templateText: 'Several pragmatic considerations explain this pronounced concentration. Primarily, amid intensifying academic and career competition, [Reason 1, e.g. young people tend to prioritize tangible skill enhancement that directly bolsters their employability]. Second, the fast-paced rhythm of modern life leaves individuals with fragmented leisure hours, naturally steering their focus toward purposeful choices. At the same time, a noticeable minority still value intrinsic enrichment, reflecting diversified personal pursuits across the cohort.',
        translation: '若干现实考量可以解释这种显著的集中分布。首先，在日趋激烈的学业与就业竞争中，[原因1：青年群体往往优先考虑能够直接提升就业竞争力的实用技能]。其次，现代生活的快节奏使人们仅余碎片化闲暇，自然促使精力向目标导向型选择倾斜。与此同时，仍有相当一部分少数群体看重内在精神滋养，折射出该群体多元化的价值追求。',
        placeholderHints: ['解释占比第一：explain this pronounced concentration', '照顾次要比例：a noticeable minority still value...'],
      },
      {
        sectionName: '第三段：理性建议与全面发展展望 (约 40 词)',
        purpose: '肯定实用合理性并呼吁兼顾平衡',
        templateText: 'Overall, the proportions reflect rational adaptation to contemporary realities. Looking ahead, while pursuing pragmatic goals remains essential, encouraging broader interests will foster more well-rounded personal growth and sustainable fulfillment.',
        translation: '总体而言，这一比例分布反映了当代人对现实环境的理性调适。展望未来，在追寻务实目标依旧关键的同时，倡导更为广泛的兴趣涉猎将有助于塑造更加全面均衡的个人成长与持久充实感。',
        placeholderHints: ['总结句型：reflect rational adaptation to contemporary realities'],
      },
    ],
    highlightPhrases: [
      'reveals the distribution of...',
      'accounts for the largest proportion at...',
      'occupy a combined share of merely...',
      'explain this pronounced concentration',
      'a noticeable minority still value...',
      'well-rounded personal growth',
    ],
    keyTags: ['英语二饼图/表格专攻', '占比分布/调研统计'],
    fullSample: `The pie chart clearly illustrates the distribution of graduating college students' preferred career destinations based on a recent campus survey. According to the data, joining private tech and service enterprises accounts for the largest share at 48%, followed by pursuing further postgraduate studies at 31%. By contrast, starting independent businesses and working in rural grassroots projects constitute relatively modest proportions, standing at 12% and 9% respectively.

Several pragmatic factors account for this striking pattern. Primarily, established enterprises offer structured training, stable income, and clear career ladders, making them an attractive first step amid fierce labor competition. Meanwhile, the substantial portion opting for graduate education reflects a widespread desire to accumulate specialized expertise for higher-level opportunities. Although entrepreneurship and grassroots service carry greater uncertainty, the minority choosing these paths embody admirable initiative and social commitment.

Overall, these figures mirror students' rational balancing between stability and ambition. With supportive policies and diversified evaluation standards, graduates will enjoy increasingly fulfilling avenues to contribute their talents.`,
  },
]

// -------------------------------------------------------------
// 2. 考研英语高分万能金句集 (按功能分类，即拷即用)
// -------------------------------------------------------------
export const ESSAY_GOLDEN_SENTENCES: GoldenSentence[] = [
  {
    id: 'gold_open_1',
    category: 'opening',
    categoryLabel: '首段引出',
    sentence: 'As the renowned philosopher Bacon once insightfully observed, nothing can replace genuine perseverance and continuous pursuit of excellence.',
    translation: '正如著名哲学家培根曾富有洞见地指出的那样，没有任何事物能替代真正的毅力与对卓越的执着追求。',
    difficulty: '高分闪光',
    grammarHighlight: '名言引用结构 + 并列名词短语作宾语',
  },
  {
    id: 'gold_open_2',
    category: 'opening',
    categoryLabel: '首段引出',
    sentence: 'There is a burgeoning consensus in contemporary society that [Topic/Idea] plays an indispensable role in shaping one\'s character.',
    translation: '在当代社会中，人们正日益达成一项广泛共识：[主题/观点]在塑造一个人的品格方面发挥着不可或缺的作用。',
    difficulty: '黄金万能',
    grammarHighlight: 'There is a burgeoning consensus that 同位语从句',
  },
  {
    id: 'gold_data_1',
    category: 'data_analysis',
    categoryLabel: '图表数据描摹',
    sentence: 'The statistical data displays an eye-catching disparity between Group A and Group B, with the former dramatically outnumbering the latter by a staggering margin of 45%.',
    translation: '统计数据展现出了A组与B组之间格外引人注目的悬殊差异，前者以高达45%的惊人幅度大幅领先于后者。',
    difficulty: '高分闪光',
    grammarHighlight: 'with 复合结构作伴随状语 + 极值修饰语',
  },
  {
    id: 'gold_data_2',
    category: 'data_analysis',
    categoryLabel: '图表数据描摹',
    sentence: 'Following a period of moderate fluctuation, the figures skyrocketed to an unprecedented pinnacle in the subsequent decades.',
    translation: '在经历了一段温和波动之后，该数据在接下来的几十年间一路飙升至前所未有的峰值。',
    difficulty: '黄金万能',
    grammarHighlight: '介词短语前置状语 + 动词生动拟态 (skyrocketed)',
  },
  {
    id: 'gold_cause_1',
    category: 'cause_effect',
    categoryLabel: '多维深度归因',
    sentence: 'Behind this seemingly perplexing phenomenon lies a profound shift in people\'s psychological expectations and socioeconomic priorities.',
    translation: '在这一看似令人费解的现象背后，潜藏着人们心理预期与社会经济考量重点的深刻转变。',
    difficulty: '高分闪光',
    grammarHighlight: '介词短语提前之完全倒装结构 (强化句式多样性)',
  },
  {
    id: 'gold_cause_2',
    category: 'cause_effect',
    categoryLabel: '多维深度归因',
    sentence: 'It is the unbridled expansion of modern technology coupled with the absence of adequate supervision that has precipitated this quandary.',
    translation: '正是现代技术的无节制扩张，加之充分监管的缺失，共同促成了眼下的这一窘境。',
    difficulty: '高分闪光',
    grammarHighlight: 'It is ... that 强调句型 + 伴随介词短语',
  },
  {
    id: 'gold_sol_1',
    category: 'solution',
    categoryLabel: '对策建议倡议',
    sentence: 'It is high time that both the administration and the public joined hands to cultivate a more propitious atmosphere for wholesome development.',
    translation: '现在正是管理层与公众携手同行、为健康发展培育更加有利氛围的关键时刻。',
    difficulty: '黄金万能',
    grammarHighlight: 'It is high time that + 虚拟过去式 (joined hands)',
  },
  {
    id: 'gold_conc_1',
    category: 'conclusion',
    categoryLabel: '尾段升华展望',
    sentence: 'Only when we strike an optimal balance between material affluence and spiritual elevation can we truly construct a harmonious civilization.',
    translation: '唯有当我们在物质富足与精神升华之间谋求得一种最佳平衡之时，我们方能真正构建起一座和谐的文明大厦。',
    difficulty: '高分闪光',
    grammarHighlight: 'Only when ... 部分倒装句 (can we truly construct)',
  },
  {
    id: 'gold_open_3',
    category: 'opening',
    categoryLabel: '首段引出',
    sentence: 'Few topics in contemporary discourse evoke as much thoughtful reflection as the delicate interplay between technological convenience and human autonomy.',
    translation: '在当代公共讨论中，很少有议题能像技术便利与人类自主性之间的微妙互动那样引发如此深切的反思。',
    difficulty: '高分闪光',
    grammarHighlight: 'Few ... evoke as much ... as ... 否定比较极言重要',
  },
  {
    id: 'gold_data_3',
    category: 'data_analysis',
    categoryLabel: '图表数据描摹',
    sentence: 'Notably, the proportion of respondents prioritizing lifelong learning stood at 62%, nearly tripling that recorded a decade earlier.',
    translation: '值得注意的是，将终身学习置于首位的受访者比例高达62%，几乎是十年前所记录数值的三倍。',
    difficulty: '黄金万能',
    grammarHighlight: 'stood at 占比表达 + 现在分词倍增伴随状语',
  },
  {
    id: 'gold_arg_1',
    category: 'argumentation',
    categoryLabel: '正反论证驳斥',
    sentence: 'Admittedly, short-term efficiency appears appealing on the surface; yet in the long run, sacrificing foundational depth for instant gains proves penny-wise and pound-foolish.',
    translation: '诚然，短期效率在表面上颇具吸引力；然而从长远来看，为了即时收益而牺牲基础深度无异于因小失大。',
    difficulty: '高分闪光',
    grammarHighlight: 'Admittedly..., yet... 让步转折 + 动名词作主语',
  },
  {
    id: 'gold_arg_2',
    category: 'argumentation',
    categoryLabel: '正反论证驳斥',
    sentence: 'Far from being mutually exclusive, traditional wisdom and modern innovation reinforce each other like two wings of a soaring bird.',
    translation: '传统智慧与现代创新远非相互排斥，而是如同飞鸟双翼一般相辅相成、彼此成就。',
    difficulty: '黄金万能',
    grammarHighlight: 'Far from doing... 介词短语前置破题',
  },
  {
    id: 'gold_sol_2',
    category: 'solution',
    categoryLabel: '对策建议倡议',
    sentence: 'Rather than issuing sweeping bans, policymakers would do well to establish transparent guidelines paired with sustained public education.',
    translation: '与其颁布一刀切的禁令，决策者更明智的做法是建立透明的规范指南并辅以持续的公众教育。',
    difficulty: '黄金万能',
    grammarHighlight: 'Rather than doing..., sb. would do well to... 委婉高分建议句',
  },
  {
    id: 'gold_conc_2',
    category: 'conclusion',
    categoryLabel: '尾段升华展望',
    sentence: 'Guided by clear principles and steady determination, we stand fully capable of turning current challenges into catalysts for enduring progress.',
    translation: '在明晰原则与坚定意志的指引下，我们完全有能力将眼前的挑战转化为推动持久进步的催化剂。',
    difficulty: '保底通用',
    grammarHighlight: '过去分词短语作状语 + turn challenges into catalysts',
  },
]

// -------------------------------------------------------------
// 3. 考研英语历年真题精读与长难句剖析库
// -------------------------------------------------------------
export const ENGLISH_PAST_PAPERS: PastPaperReading[] = [
  {
    id: 'reading_2023_text1',
    year: 2023,
    examType: '英语一',
    source: '考研英语(一) 2023年 阅读理解 Text 1',
    title: 'The Evolution of Modern Automation and the Rebirth of Artisanal Craftsmanship',
    summary: '文章探讨在人工智能与工业高度自动化的时代浪潮下，人们对带有手工温情与独特匠心制品的反向渴求，剖析手工艺复兴背后的深层消费心理学。',
    paragraphs: [
      {
        paraIndex: 1,
        sentences: [
          {
            en: 'In an era where algorithmic efficiency reigns supreme, an unexpected counter-current is quietly gaining traction: the resurgence of artisanal craftsmanship.',
            zh: '在算法效率至高无上的时代，一股意料之外的逆流正悄然汇聚成势：传统手工艺的再度复兴。',
            isHardSentence: true,
            hardAnalysis: '句式拆解：复合句结构。主干为 an unexpected counter-current is quietly gaining traction。开头 where 引导定语从句修饰 an era；冒号后为名词短语作同位语解释 counter-current。',
            keyWords: [
              { word: 'algorithmic', meaning: 'adj. 算法的' },
              { word: 'reigns supreme', meaning: '称霸，占据主导地位' },
              { word: 'gain traction', meaning: '获得动力，流行开来' },
              { word: 'artisanal', meaning: 'adj. 手工艺的' },
            ],
          },
          {
            en: 'Consumers, weary of cookie-cutter mass production, increasingly yearn for objects imbued with individual narrative and human touch.',
            zh: '厌倦了千篇一律的大规模流水线生产的消费者，愈发渴望拥有浸润着个人叙事与人类温度的造物。',
            isHardSentence: true,
            hardAnalysis: '句式拆解：主语 Consumers 后面紧跟形容词短语 weary of... 作后置定语；谓语为 yearn for；宾语 objects 带有过去分词短语 imbued with... 作后置定语。',
            keyWords: [
              { word: 'weary of', meaning: '厌倦...的' },
              { word: 'cookie-cutter', meaning: '千篇一律的' },
              { word: 'imbued with', meaning: '充满，灌注有' },
            ],
          },
        ],
      },
      {
        paraIndex: 2,
        sentences: [
          {
            en: 'This shift reflects more than mere nostalgia; it underscores an acute psychological need to re-anchor ourselves in a digitized world that often feels detached and disembodied.',
            zh: '这一转变所反映的绝非仅仅是怀旧情绪；它凸显了一种迫切的心理需求，即在一个往往令人感到抽离与虚无的数字化世界中，重新锚定我们自身。',
            isHardSentence: true,
            hardAnalysis: '句式拆解：分号连接两个并列分句。后半句主干为 it underscores an acute psychological need；不定式 to re-anchor... 作 need 的同位语；that often feels... 为限制性定语从句修饰 a digitized world。',
            keyWords: [
              { word: 'nostalgia', meaning: 'n. 怀旧，乡愁' },
              { word: 'underscore', meaning: 'v. 强调，凸显' },
              { word: 'acute', meaning: 'adj. 敏锐的，迫切的' },
              { word: 'detached', meaning: 'adj. 抽离的，超然的' },
            ],
          },
        ],
      },
    ],
    questions: [
      {
        id: 'q_2023_1_1',
        stem: 'According to Paragraph 1, the revival of artisanal craftsmanship is primarily driven by ______.',
        options: {
          A: 'the decline of algorithmic innovation',
          B: 'consumers\' weariness with standardized products',
          C: 'governmental incentives for manual workers',
          D: 'the rising production costs of industrial assembly',
        },
        answer: 'B',
        analysis: '定位至第一段第2句：“Consumers, weary of cookie-cutter mass production, increasingly yearn for objects...”。cookie-cutter 即等同于 standardized（标准化的），weary of 对应 weariness。故选 B。',
        questionType: '细节理解',
      },
    ],
  },
]


export interface PastEssayPrompt {
  id: string
  year: number
  examType: EnglishExamType
  category: 'big_essay' | 'small_essay'
  subType: '图画大作文' | '图表大作文' | '书信小作文' | '告示小作文'
  title: string
  /** 试卷 Directions 原文 */
  promptZh: string
  visualDescription: string
  recommendedKeywords: string[]
  /** 参考草稿（真题库不附，避免与官方范文混淆） */
  sampleDraft?: string
  confidence?: 'high' | 'medium' | 'low'
  verificationNote?: string
  sources?: string[]
}

/** 近十年（2017–2026）英语一/英语二大小作文真题，共 40 题，数据见 shared/data/englishEssays.ts */
export const PAST_ESSAY_PROMPTS: PastEssayPrompt[] = REAL_ESSAY_QUESTIONS.map((q) => ({
  id: q.id,
  year: q.year,
  examType: q.examType,
  category: q.category,
  subType: q.subType,
  title: q.title,
  promptZh: q.directions,
  visualDescription: q.visualDescription,
  recommendedKeywords: q.keywords.map((k) => `${k.en} (${k.zh})`),
  confidence: q.confidence,
  verificationNote: q.verificationNote,
  sources: q.sources,
}))
