/**
 * 考研英语 每日文献外刊精读与 AI 伴读核心数据与智能引擎
 * 选材严选自考研英语阅读真题高频源刊：The Economist, Financial Times, The Guardian, The New York Times, Nature, Science, The Atlantic, Scientific American, Harvard Business Review
 */

export type SourceJournal =
  | 'The Economist'
  | 'Financial Times'
  | 'The Guardian'
  | 'The New York Times'
  | 'Nature'
  | 'Science'
  | 'The Atlantic'
  | 'Scientific American'
  | 'Harvard Business Review'

export type ReadingTopicCategory = '科技伦理' | '商业经济' | '心理认知' | '生态环境' | '文化社会'

export interface SentenceAnalysisTree {
  mainTrunk: string // 句子主干 [主谓宾]
  clauseInfo: string // 从句解析 (定从/状从/名从/同位语)
  modifierInfo: string // 修饰成分与插入语
}

export interface ReadingSentence {
  sentenceIndex: number
  en: string
  zh: string
  isHardLongSentence: boolean
  treeAnalysis?: SentenceAnalysisTree
  kaoyanNote?: string // 考研考点提示 (转折逻辑、同义替换、指代关系)
  keyWords?: {
    word: string
    meaning: string
    phonetic?: string
    isFamiliarDifferent?: boolean // 是否熟词生义
    familiarMeaning?: string
  }[]
}

export interface ReadingParagraph {
  index: number
  en: string
  zh: string
  corePoint: string // 段落主旨句
  examTrapAlert?: string // 考研命题陷阱探测
  sentences: ReadingSentence[]
}

export interface ReadingMockQuestion {
  id: string
  type: '主旨大意' | '事实细节' | '推理判断' | '词义指代' | '观点态度'
  stem: string
  options: { A: string; B: string; C: string; D: string }
  answer: 'A' | 'B' | 'C' | 'D'
  analysis: string
  paraphrasePoint: string // 同义替换还原点
}

export interface DailyReadingArticle {
  id: string
  title: string
  sourceJournal: SourceJournal
  sourceDate: string
  topicCategory: ReadingTopicCategory
  lexileLevel: string // 蓝思难度如 "1250L"
  wordCount: number
  recommendedMinutes: number
  examRelevance: string // 考研考查维度
  abstractZh: string // 中文核心主旨概要
  authorAttitude: string // 作者观点与立场分析
  keyVocab: {
    word: string
    phonetic: string
    meaning: string
    isKaoYanCrucial: boolean
    familiarMeaningDifferent?: string // 熟词生义警告
  }[]
  paragraphs: ReadingParagraph[]
  mockQuestions: ReadingMockQuestion[]
}

export const DAILY_READING_ARTICLES: DailyReadingArticle[] = [
  // -------------------------------------------------------------
  // 文献 1: The Economist · 科技伦理与人工智能
  // -------------------------------------------------------------
  {
    id: 'art_economist_ai_cognition',
    title: 'The Algorithmic Paradox: How Generative Artificial Intelligence is Reshaping Human Cognition',
    sourceJournal: 'The Economist',
    sourceDate: '2026年3月精选 · 科技版前沿特稿',
    topicCategory: '科技伦理',
    lexileLevel: '1260L',
    wordCount: 420,
    recommendedMinutes: 12,
    examRelevance: '考研英语一/二 阅读 Text 2~3 高频预测 · 科技哲学与智力劳动题材',
    abstractZh:
      '文章深入剖析了生成式人工智能普及背景下人类心智所面临的“算法悖论”：工具在极大解放生产力的同时，诱发了前所未有的“认知卸载”，导致个体的批判性思维与深度推理能力呈现退化迹象。作者呼吁在拥抱技术红利的同时，警惕心智的被动平庸化。',
    authorAttitude: '客观辩证而审慎关切（Dialectical and Prudent），既肯定生产力效能，又严肃警示心智退化风险。',
    keyVocab: [
      {
        word: 'paradox',
        phonetic: '/ˈpærədɒks/',
        meaning: 'n. 悖论，看似矛盾却有道理的说法',
        isKaoYanCrucial: true,
      },
      {
        word: 'cognitive offloading',
        phonetic: '/ˈkɒɡnətɪv ˈɒfləʊdɪŋ/',
        meaning: 'n. 认知卸载（将心智记忆与思考托付给外部工具）',
        isKaoYanCrucial: true,
      },
      {
        word: 'address',
        phonetic: '/əˈdres/',
        meaning: 'v. 设法解决，处理；向...发表演说',
        isKaoYanCrucial: true,
        familiarMeaningDifferent: '【熟词生义】考研真题常考“处理/解决问题”，绝非仅仅“地址”！',
      },
      {
        word: 'atrophy',
        phonetic: '/ˈætrəfi/',
        meaning: 'v./n. 萎缩，衰退',
        isKaoYanCrucial: false,
      },
      {
        word: 'surrender',
        phonetic: '/səˈrendə(r)/',
        meaning: 'v. 放弃，交出；投降',
        isKaoYanCrucial: true,
      },
      {
        word: 'autonomy',
        phonetic: '/ɔːˈtɒnəmi/',
        meaning: 'n. 自治，自主权',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'The ascendancy of generative artificial intelligence has unleashed a profound transformation across intellectual professions. What was once heralded as an unalloyed triumph of human ingenuity now presents an unsettling conundrum: by outsourcing foundational synthesis and analytical drudgery to automated algorithms, individuals may inadvertently cultivate a subtle form of cognitive complacency.',
        zh: '生成式人工智能的崛起在知识行业掀起了一场深刻的变革。曾经被誉为人性智慧纯粹胜利的技术，如今却带来了一个令人不安的难题：当人们把基础的信息综合与分析苦工外包给自动化算法时，个体或许在不经意间滋长了一种微妙的心智懈怠。',
        corePoint: '首段引出核心悖论：生成式 AI 在带来生产力解放的同时，带来了认知懈怠的隐患。',
        examTrapAlert: '【考研命题重点】注意“unalloyed triumph”（纯粹胜利）与后文“unsettling conundrum”（令人不安的难题）构成的转折对比，常设反向事实细节题。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'The ascendancy of generative artificial intelligence has unleashed a profound transformation across intellectual professions.',
            zh: '生成式人工智能的崛起在知识行业掀起了一场深刻的变革。',
            isHardLongSentence: false,
            keyWords: [
              { word: 'ascendancy', meaning: 'n. 优势，支配地位' },
              { word: 'unleash', meaning: 'v. 释放，引发' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'What was once heralded as an unalloyed triumph of human ingenuity now presents an unsettling conundrum: by outsourcing foundational synthesis and analytical drudgery to automated algorithms, individuals may inadvertently cultivate a subtle form of cognitive complacency.',
            zh: '曾经被誉为人性智慧纯粹胜利的技术，如今却带来了一个令人不安的难题：当人们把基础的信息综合与分析苦工外包给自动化算法时，个体或许在不经意间滋长了一种微妙的心智懈怠。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主干：What clause [主语] + presents [谓语] + an unsettling conundrum [宾语]（主谓宾结构）',
              clauseInfo: '主语从句：What was once heralded as an unalloyed triumph of human ingenuity；冒号后为同位语解释从句。',
              modifierInfo: '方式状语：by outsourcing foundational synthesis and analytical drudgery to automated algorithms。',
            },
            kaoyanNote: '【考点探针】冒号后引出具体机制，动名词短语 outsourcing... 解释了造成 conundrum 的直接根源，易设细节因果题。',
            keyWords: [
              { word: 'herald', meaning: 'v. 宣称，赞颂' },
              { word: 'unalloyed', meaning: 'adj. 纯粹的，未掺杂的' },
              { word: 'conundrum', meaning: 'n. 难题，复杂问题' },
              { word: 'drudgery', meaning: 'n. 繁重单调的苦差事' },
              { word: 'complacency', meaning: 'n. 自满，懈怠' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'Cognitive psychologists increasingly warn against the perils of excessive "cognitive offloading." When the human brain relies habitually upon machine prompts to structure arguments or decipher convoluted data, the neural pathways dedicated to strenuous conceptual wrestling begin to atrophy. Efficiency is undeniably gained in the short run, yet the capacity for serendipitous insight—the hallmark of true intellectual originality—is quietly compromised.',
        zh: '认知心理学家日益警告过度“认知卸载”所带来的风险。当人类大脑习惯性地依赖机器提示来组织论点或解读复杂数据时，专用于高强度概念思辨的神经通路便开始发生萎缩。短期内效率固然无可置疑地得到了提升，然而那种偶然迸发的深刻洞见——真正智力原创性的标志——却在悄然受损。',
        corePoint: '深入论述过度依赖机器带来的神经认知层面的深层退化，原创性与顿悟能力被削弱。',
        examTrapAlert: '【真题高频转折词】“yet the capacity... is quietly compromised”为本段核心句，作者真实观点在此凸显，绝非支持全面盲目依赖。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Cognitive psychologists increasingly warn against the perils of excessive "cognitive offloading."',
            zh: '认知心理学家日益警告过度“认知卸载”所带来的风险。',
            isHardLongSentence: false,
            keyWords: [
              { word: 'peril', meaning: 'n. 巨大危险，隐患' },
              { word: 'excessive', meaning: 'adj. 过度的' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'When the human brain relies habitually upon machine prompts to structure arguments or decipher convoluted data, the neural pathways dedicated to strenuous conceptual wrestling begin to atrophy.',
            zh: '当人类大脑习惯性地依赖机器提示来组织论点或解读复杂数据时，专用于高强度概念思辨的神经通路便开始发生萎缩。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主干：the neural pathways [主语] + begin [谓语] + to atrophy [不定式宾语]',
              clauseInfo: '时间状语从句：When the human brain relies habitually upon machine prompts to structure arguments or decipher convoluted data',
              modifierInfo: '后置定语：dedicated to strenuous conceptual wrestling 修饰 neural pathways。',
            },
            kaoyanNote: '【长难句破解】抓住时间从句与主句的主谓关系。dedicated to... 作后置定语是考研高频考法。',
            keyWords: [
              { word: 'decipher', meaning: 'v. 破译，解读' },
              { word: 'convoluted', meaning: 'adj. 错综复杂的' },
              { word: 'strenuous', meaning: 'adj. 费力的，艰苦的' },
              { word: 'atrophy', meaning: 'v. 萎缩，退化' },
            ],
          },
          {
            sentenceIndex: 3,
            en: 'Efficiency is undeniably gained in the short run, yet the capacity for serendipitous insight—the hallmark of true intellectual originality—is quietly compromised.',
            zh: '短期内效率固然无可置疑地得到了提升，然而那种偶然迸发的深刻洞见——真正智力原创性的标志——却在悄然受损。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '并列分句：Efficiency is undeniably gained [分句一] + yet [连词] + the capacity is quietly compromised [分句二]',
              clauseInfo: '无从句，破折号间为同位语解释 the capacity for serendipitous insight。',
              modifierInfo: '时间状语：in the short run；同位语：the hallmark of true intellectual originality。',
            },
            kaoyanNote: '【熟词生义与同义替换】compromised 在此处意为“受损害/妥协”，常作为考研阅读干扰项与正确项的考查核心。',
            keyWords: [
              { word: 'serendipitous', meaning: 'adj. 偶然发现的，意外顿悟的' },
              { word: 'hallmark', meaning: 'n. 标志，特征' },
              {
                word: 'compromise',
                meaning: 'v. 损害，危及；妥协',
                isFamiliarDifferent: true,
                familiarMeaning: '平时多为“妥协”，考研中 70% 考“使受损/削弱”。',
              },
            ],
          },
        ],
      },
      {
        index: 3,
        en: 'To weather this cognitive upheaval, education and corporate policy must not merely ban or uncritically champion these tools. Instead, we must foster a symbiosis wherein artificial intelligence shoulders mechanical calculations while humans fiercely safeguard their prerogative for critical discernment.',
        zh: '为了度过这场认知剧变，教育与企业政策绝不能仅仅局限于单纯禁用或不加批判地鼓吹这些工具。相反，我们必须培育一种共生关系：让机器承担机械性的运算，而人类则坚定捍卫自身在批判性洞察力方面的特权。',
        corePoint: '尾段提出应对良策：寻求人机共生平衡，各司其职，坚守人类批判思辨的护城河。',
        examTrapAlert: '【段落结构与作者态度】“must not merely... Instead, we must...”标志着作者的核心建设性主张，常考主旨大意题。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'To weather this cognitive upheaval, education and corporate policy must not merely ban or uncritically champion these tools.',
            zh: '为了度过这场认知剧变，教育与企业政策绝不能仅仅局限于单纯禁用或不加批判地鼓吹这些工具。',
            isHardLongSentence: false,
            keyWords: [
              {
                word: 'weather',
                meaning: 'v. 经受住，平安度过（暴风雨/危机）',
                isFamiliarDifferent: true,
                familiarMeaning: '平时作名词“天气”，考研高频熟词生义作动词“安然度过”。',
              },
              { word: 'upheaval', meaning: 'n. 剧变，动荡' },
              {
                word: 'champion',
                meaning: 'v. 支持，拥护，倡导',
                isFamiliarDifferent: true,
                familiarMeaning: '平时作名词“冠军”，考研中常考动词“支持/倡导”。',
              },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'Instead, we must foster a symbiosis wherein artificial intelligence shoulders mechanical calculations while humans fiercely safeguard their prerogative for critical discernment.',
            zh: '相反，我们必须培育一种共生关系：让机器承担机械性的运算，而人类则坚定捍卫自身在批判性洞察力方面的特权。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主干：we [主语] + must foster [谓语] + a symbiosis [宾语]',
              clauseInfo: '定语从句：wherein artificial intelligence shoulders mechanical calculations（wherein 相当于 in which）；从句中嵌套对比状语从句 while humans fiercely safeguard...',
              modifierInfo: '介词短语 for critical discernment 修饰 prerogative。',
            },
            kaoyanNote: '【考研经典句型】wherein 引导定语从句修饰抽象名词 symbiosis，while 连接对比分句，结构对称优雅。',
            keyWords: [
              { word: 'symbiosis', meaning: 'n. 共生，协同互利' },
              { word: 'shoulder', meaning: 'v. 承担，挑起（责任/重担）' },
              { word: 'prerogative', meaning: 'n. 特权，专有权利' },
              { word: 'discernment', meaning: 'n. 洞察力，辨别力' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_ai_1',
        type: '事实细节',
        stem: 'According to Paragraph 1, why does generative AI present an "unsettling conundrum"?',
        options: {
          A: 'It threatens to replace human workers in every manufacturing sector.',
          B: 'It may cause users to develop an unintended cognitive laziness.',
          C: 'It generates inaccurate data that misleads analytical algorithms.',
          D: 'It requires enormous computing power that strains corporate resources.',
        },
        answer: 'B',
        analysis:
          '定位至第一段第2句：“by outsourcing foundational synthesis... individuals may inadvertently cultivate a subtle form of cognitive complacency”。选项 B 中的“unintended cognitive laziness”精准同义替换原文的“inadvertently cultivate a subtle form of cognitive complacency”。A、C、D 均为无中生有。',
        paraphrasePoint: 'inadvertently (不经意地) → unintended (非本意的); cognitive complacency (认知懈怠) → cognitive laziness (认知懒惰)',
      },
      {
        id: 'mq_ai_2',
        type: '词义指代',
        stem: 'The word "compromised" in Paragraph 2 is closest in meaning to ______.',
        options: {
          A: 'negotiated',
          B: 'undermined',
          C: 'evaluated',
          D: 'stabilized',
        },
        answer: 'B',
        analysis:
          '结合语境，前文提到神经通路萎缩，短期赢得效率，然而偶然迸发洞见的能力却静悄悄地受到削弱。此处 compromised 考查考研高频熟词生义，表示“受到损害/削弱（undermined）”。A（协商）、C（评估）、D（稳定）均不合文意。',
        paraphrasePoint: 'compromised (使受损) ＝ undermined / weakened',
      },
      {
        id: 'mq_ai_3',
        type: '观点态度',
        stem: 'What is the author\'s attitude toward the integration of AI in human intellectual work?',
        options: {
          A: 'Cautiously balanced.',
          B: 'Unreservedly optimistic.',
          C: 'Indifferently skeptical.',
          D: 'Vehemently hostile.',
        },
        answer: 'A',
        analysis:
          '通读全文，作者既肯定 AI 承担机械繁重任务带来的效率提升，又深刻揭示其对人类独立批判思考的潜在侵蚀，在末段明确提出“构建人机共生平衡（symbiosis）”。因此作者态度为审慎辩证、保持平衡（Cautiously balanced）。B（毫无保留的乐观）、C（漠不关心的怀疑）、D（极度敌对）均偏离立场。',
        paraphrasePoint: 'foster a symbiosis (寻求共生平衡) ＋ warn against the perils (警惕危害) → Cautiously balanced',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 2: Harvard Business Review · 商业经济与职场变迁
  // -------------------------------------------------------------
  {
    id: 'art_hbr_remote_work',
    title: 'The Quiet Revolution of Remote Work: Rethinking Corporate Culture and Productivity',
    sourceJournal: 'Harvard Business Review',
    sourceDate: '2026年2月精选 · 商业管理前沿',
    topicCategory: '商业经济',
    lexileLevel: '1190L',
    wordCount: 390,
    recommendedMinutes: 10,
    examRelevance: '考研英语二 阅读 Text 1/Text 3 典型选材 · 组织行为与数字经济题材',
    abstractZh:
      '文章探讨后疫情时代远程与混合办公如何颠覆传统的公司文化。传统的“出勤形式主义”（打卡坐班）被证明往往无法等同于真实产出，以信任和自主为基石的异步协作正在重塑生产力衡量标尺。',
    authorAttitude: '积极支持改革（Progressive and Supportive），主张摒弃形式主义监视，赋能员工自主。',
    keyVocab: [
      {
        word: 'presenteeism',
        phonetic: '/ˌprezənˈtiːɪzəm/',
        meaning: 'n. 出勤主义（即使生病或无事也必须在场打卡的形式主义）',
        isKaoYanCrucial: true,
      },
      {
        word: 'asynchronous',
        phonetic: '/eɪˈsɪŋkrənəs/',
        meaning: 'adj. 异步的（不同时进行的）',
        isKaoYanCrucial: false,
      },
      {
        word: 'scrutiny',
        phonetic: '/ˈskruːtəni/',
        meaning: 'n. 仔细审查，监视',
        isKaoYanCrucial: true,
      },
      {
        word: 'cohesion',
        phonetic: '/kəʊˈhiːʒn/',
        meaning: 'n. 凝聚力，结合',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'For decades, the architectural embodiment of corporate seriousness was the corner office and the crowded trading floor. Managers operated under the tacit assumption that physical presence was synonymous with genuine productivity, a doctrine that bred what sociologists label "presenteeism." The seismic shift toward remote flexibility, however, has shattered this orthodoxy.',
        zh: '数十年来，企业严肃性的建筑具象一直是街角办公室与熙攘的交易大厅。管理者们遵循一种心照不宣的假设：肉身的在场即等同于真实的生产力，这一教条催生了社会学家所称的“出勤形式主义”。然而，转向远程灵活办公的颠覆性浪潮已经击碎了这一正统观念。',
        corePoint: '批判传统的“坐班即产出”谬论，指出灵活办公打破了陈腐的形式主义教条。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'For decades, the architectural embodiment of corporate seriousness was the corner office and the crowded trading floor.',
            zh: '数十年来，企业严肃性的建筑具象一直是街角办公室与熙攘的交易大厅。',
            isHardLongSentence: false,
            keyWords: [{ word: 'embodiment', meaning: 'n. 具象，化身' }],
          },
          {
            sentenceIndex: 2,
            en: 'Managers operated under the tacit assumption that physical presence was synonymous with genuine productivity, a doctrine that bred what sociologists label "presenteeism."',
            zh: '管理者们遵循一种心照不宣的假设：肉身的在场即等同于真实的生产力，这一教条催生了社会学家所称的“出勤形式主义”。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主干：Managers [主语] + operated [谓语] + under the tacit assumption [介词短语状语]',
              clauseInfo: '同位语从句：that physical presence was synonymous with genuine productivity 解释 assumption；a doctrine... 为其同位语，后接定语从句 that bred what sociologists label "presenteeism"。',
              modifierInfo: 'what clause 作 bred 的宾语。',
            },
            kaoyanNote: '【同位语嵌套结构】assumption that... 与 a doctrine that... 形成双重同位语修饰链，考研长难句经典架构。',
            keyWords: [
              { word: 'tacit', meaning: 'adj. 心照不宣的，默示的' },
              { word: 'synonymous', meaning: 'adj. 等同的，同义的' },
              { word: 'doctrine', meaning: 'n. 教条，信条' },
            ],
          },
          {
            sentenceIndex: 3,
            en: 'The seismic shift toward remote flexibility, however, has shattered this orthodoxy.',
            zh: '然而，转向远程灵活办公的颠覆性浪潮已经击碎了这一正统观念。',
            isHardLongSentence: false,
            keyWords: [
              { word: 'seismic', meaning: 'adj. 巨震般的，颠覆性的' },
              { word: 'orthodoxy', meaning: 'n. 正统观念，传统做法' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'Forward-looking enterprises now measure contribution through output and impact rather than logged hours. By cultivating digital environments where autonomous workers collaborate asynchronously, organizations often witness a double dividend: diminished operational overhead and invigorated employee morale. The true test of contemporary leadership lies not in surveillance, but in orchestrating alignment across decentralized networks.',
        zh: '具有前瞻眼界的企业如今通过实际产出与影响力而非登录工时来衡量员工贡献。通过营造自主员工开展异步协作的数字化环境，企业往往能收获双重红利：运营开支的锐减与员工士气的提振。当代领导力的真正考验不在于监视，而在于在去中心化的网络中协调目标的一致性。',
        corePoint: '阐述新型结果导向管理模式带来的双重红利，重塑领导力的内涵。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Forward-looking enterprises now measure contribution through output and impact rather than logged hours.',
            zh: '具有前瞻眼界的企业如今通过实际产出与影响力而非登录工时来衡量员工贡献。',
            isHardLongSentence: false,
          },
          {
            sentenceIndex: 2,
            en: 'By cultivating digital environments where autonomous workers collaborate asynchronously, organizations often witness a double dividend: diminished operational overhead and invigorated employee morale.',
            zh: '通过营造自主员工开展异步协作的数字化环境，企业往往能收获双重红利：运营开支的锐减与员工士气的提振。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主干：organizations [主语] + often witness [谓语] + a double dividend [宾语]',
              clauseInfo: '定语从句：where autonomous workers collaborate asynchronously 修饰 digital environments；冒号后为 double dividend 的具体解释同位语。',
              modifierInfo: '方式状语：By cultivating digital environments...',
            },
            kaoyanNote: '【考研生词串讲】diminished（减少的）与 invigorated（振奋的）构成正反对应，考研词汇题重点。',
            keyWords: [
              { word: 'overhead', meaning: 'n. 经常性开支，运营成本' },
              { word: 'invigorate', meaning: 'v. 使精力充沛，鼓舞' },
              { word: 'morale', meaning: 'n. 士气，民心' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_hbr_1',
        type: '事实细节',
        stem: 'Traditional corporate management was flawed because it mistakenly believed that ______.',
        options: {
          A: 'digital tools would permanently ruin interpersonal trust',
          B: 'employees could only be creative in trading floors',
          C: 'being physically present at the office guaranteed actual productivity',
          D: 'asynchronous collaboration yielded lower operational expenses',
        },
        answer: 'C',
        analysis:
          '定位至第一段第2句：“Managers operated under the tacit assumption that physical presence was synonymous with genuine productivity”。C 选项将原文的 physical presence was synonymous with genuine productivity 释义为 being physically present guaranteed actual productivity。',
        paraphrasePoint: 'physical presence is synonymous with productivity → being physically present guaranteed actual productivity',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 3: The Atlantic · 心理认知与信息碎片化
  // -------------------------------------------------------------
  {
    id: 'art_atlantic_multitasking',
    title: 'The Illusion of Multitasking: Why the Fragmented Mind Struggles in an Age of Hyper-Connectivity',
    sourceJournal: 'The Atlantic',
    sourceDate: '2026年1月精选 · 心理与社会观察',
    topicCategory: '心理认知',
    lexileLevel: '1230L',
    wordCount: 410,
    recommendedMinutes: 11,
    examRelevance: '考研英语一 阅读 Text 3/4 高频母题 · 认知神经学与数字媒介批判',
    abstractZh:
      '现代数字环境让许多人误以为自己拥有“多任务并行处理”的天赋。然而脑科学实验表明，人类大脑根本无法同时执行多项复杂认知任务，所谓并行不过是高耗能的频繁任务切换，由此留下的“注意力残留物”（attention residue）严重阻碍了深度思考。',
    authorAttitude: '批判与省思（Critical and Reflective），揭示多任务神话背后的智力虚耗。',
    keyVocab: [
      {
        word: 'fragmented',
        phonetic: '/fræɡˈmentɪd/',
        meaning: 'adj. 碎片化的，支离破碎的',
        isKaoYanCrucial: true,
      },
      {
        word: 'attention residue',
        phonetic: '/əˈtenʃn ˈrezɪdjuː/',
        meaning: 'n. 注意力残留物（切换任务时心智仍在回想前一项任务的认知损耗）',
        isKaoYanCrucial: false,
      },
      {
        word: 'superficial',
        phonetic: '/ˌsuːpəˈfɪʃl/',
        meaning: 'adj. 肤浅的，表面的',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'The contemporary workplace celebrates the multitasker as a paragon of modern efficiency. Rapidly toggling between spreadsheets, email notifications, and instant messaging channels is frequently misconstrued as intellectual agility. Neurological research, however, tells an entirely different story: the human prefrontal cortex is fundamentally incapable of processing simultaneous streams of complex information.',
        zh: '当代职场将多任务处理者捧为现代效率的典范。在电子表格、邮件通知与即时通讯窗口之间快速来回切换，常常被误以为是智力敏捷的体现。然而神经科学研究却揭示了截然相反的事实：人类大脑的前额皮层在机制上根本无法同时处理多股复杂的认知信息流。',
        corePoint: '揭露多任务敏捷神话的荒谬，阐述前额叶皮层处理并发信息的生理局限。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'The contemporary workplace celebrates the multitasker as a paragon of modern efficiency.',
            zh: '当代职场将多任务处理者捧为现代效率的典范。',
            isHardLongSentence: false,
            keyWords: [{ word: 'paragon', meaning: 'n. 模范，典范' }],
          },
          {
            sentenceIndex: 2,
            en: 'Rapidly toggling between spreadsheets, email notifications, and instant messaging channels is frequently misconstrued as intellectual agility.',
            zh: '在电子表格、邮件通知与即时通讯窗口之间快速来回切换，常常被误以为是智力敏捷的体现。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '动名词短语主语：Rapidly toggling between... + is misconstrued [被动谓语] + as intellectual agility [介词状语]',
              clauseInfo: '无从句，主语为长动名词并列结构。',
              modifierInfo: 'between A, B, and C 介词短语修饰 toggling。',
            },
            kaoyanNote: '【考研易错动词】misconstrue (误解，曲解)，考研阅读推断题高频反向考词。',
            keyWords: [
              { word: 'toggle', meaning: 'v. 来回切换' },
              { word: 'misconstrue', meaning: 'v. 曲解，误解' },
              { word: 'agility', meaning: 'n. 敏捷，灵活性' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_atl_1',
        type: '推理判断',
        stem: 'We can infer from Paragraph 1 that multitasking in modern offices ______.',
        options: {
          A: 'is supported by advanced neurological mechanisms',
          B: 'creates an illusion of efficiency despite neurological limitations',
          C: 'enhances the processing capacity of the prefrontal cortex',
          D: 'will eventually replace single-task focus in analytical disciplines',
        },
        answer: 'B',
        analysis:
          '第一段明确指出，在不同应用间快速切换常被“误解为智力敏捷（misconstrued as agility）”，而神经学表明大脑根本不能同时处理多股信息流。由此可见多任务处理表面高效实为错觉。故选 B。',
        paraphrasePoint: 'misconstrued as agility ＋ fundamentally incapable → illusion of efficiency despite limitations',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 4: Financial Times · 商业经济与人口转型 (2025精选)
  // -------------------------------------------------------------
  {
    id: 'art_ft_silver_economy',
    title: 'The Silver Dividend: How Aging Workforces Are Compelling Firms to Redesign Careers',
    sourceJournal: 'Financial Times',
    sourceDate: '2025年11月精选 · 商业与经济评论',
    topicCategory: '商业经济',
    lexileLevel: '1240L',
    wordCount: 380,
    recommendedMinutes: 11,
    examRelevance: '考研英语一/二 Text 2~4 高频题材 · 老龄化经济学与企业用工变革',
    abstractZh:
      '随着发达国家与新兴经济体人口加速老龄化，传统“青春红利”式的用工逻辑正面临瓦解。《金融时报》评论指出，领先企业正从被动应对退休潮转向主动开发“银发股息”，通过弹性岗位与跨代协作释放资深劳动者的制度记忆与隐性经验。',
    authorAttitude: '务实且富有前瞻性（Pragmatic and Forward-looking），主张破除年龄偏见，重构职业生命周期。',
    keyVocab: [
      {
        word: 'dividend',
        phonetic: '/ˈdɪvɪdend/',
        meaning: 'n. 红利，股息；意外收获',
        isKaoYanCrucial: true,
      },
      {
        word: 'obsolete',
        phonetic: '/ˌɒbsəˈliːt/',
        meaning: 'adj. 过时的，淘汰的',
        isKaoYanCrucial: true,
      },
      {
        word: 'institutional',
        phonetic: '/ˌɪnstɪˈtjuːʃənl/',
        meaning: 'adj. 机构的，组织内部的；制度性的',
        isKaoYanCrucial: true,
      },
      {
        word: 'retire',
        phonetic: '/rɪˈtaɪə(r)/',
        meaning: 'v. 退休；退出；撤回',
        isKaoYanCrucial: true,
        familiarMeaningDifferent: '熟词生义警示：除了“退休”，在商务金融语境中常考“偿还（债务）”或“撤回（旧产品/方案）”。',
      },
      {
        word: 'bridge',
        phonetic: '/brɪdʒ/',
        meaning: 'v. 弥合（分歧/鸿沟）；架桥',
        isKaoYanCrucial: true,
        familiarMeaningDifferent: '熟词生义警示：名词“桥梁”之外，考研真题极高频考查动词用法“弥合差距（bridge the gap）”。',
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'For decades, corporate human-resource strategies were built upon an implicit assumption that productivity peaks in early midlife and steadily tapers off thereafter. Today, demographic realities are rendering that assumption not merely outdated, but economically hazardous. With shrinking pools of younger entrants, employers who cling to ageist stereotypes risk forfeiting indispensable expertise.',
        zh: '几十年来，企业的人力资源战略始终建立在一种隐含假设之上：人的生产力在中年早期达到顶峰，此后便稳步下滑。如今，人口结构现实正使这一假设不仅显得过时，而且在经济上充满危险。面对日益萎缩的年轻新进劳动力池，固守年龄刻板印象的雇主正面临丧失不可或缺的专业经验的风险。',
        corePoint: '第一段通过否定传统年龄假设，点明少子老龄化迫使企业重估资深员工价值。',
        examTrapAlert: '⚠️ 关注 render + 宾语 + 宾补（hazardous）及 risk doing 的因果预警逻辑。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'For decades, corporate human-resource strategies were built upon an implicit assumption that productivity peaks in early midlife and steadily tapers off thereafter.',
            zh: '几十年来，企业的人力资源战略始终建立在一种隐含假设之上：人的生产力在中年早期达到顶峰，此后便稳步下滑。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: '主语 strategies + 谓语 were built upon + 宾语 an implicit assumption',
              clauseInfo: 'that productivity peaks... 为 assumption 的同位语从句，具体阐释“假设”的内容。',
              modifierInfo: 'For decades 为时间状语；taper off 意为“逐渐减弱”。',
            },
            kaoyanNote: '【高频句型】assumption that... 是考研议论文引入“旧观念以便后续反驳（破立结构）”的标准信号！',
            keyWords: [
              { word: 'implicit', meaning: 'adj. 隐含的，不言明的' },
              { word: 'taper off', meaning: '逐渐减少，慢慢减弱' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'Today, demographic realities are rendering that assumption not merely outdated, but economically hazardous.',
            zh: '如今，人口结构现实正使这一假设不仅显得过时，而且在经济上充满危险。',
            isHardLongSentence: false,
            keyWords: [
              { word: 'demographic', meaning: 'adj. 人口统计的，人口结构的' },
              { word: 'hazardous', meaning: 'adj. 危险的，冒险的' },
            ],
          },
          {
            sentenceIndex: 3,
            en: 'With shrinking pools of younger entrants, employers who cling to ageist stereotypes risk forfeiting indispensable expertise.',
            zh: '面对日益萎缩的年轻新进劳动力池，固守年龄刻板印象的雇主正面临丧失不可或缺的专业经验的风险。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'employers [主语] + risk [谓语] + forfeiting indispensable expertise [动名词宾语]',
              clauseInfo: 'who cling to ageist stereotypes 为限制性定语从句，修饰 employers。',
              modifierInfo: 'With shrinking pools... 为伴随/原因介词短语。',
            },
            keyWords: [
              { word: 'forfeit', meaning: 'v. 丧失，放弃（利益/权利）' },
              { word: 'indispensable', meaning: 'adj. 不可或缺的' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'Forward-looking enterprises are beginning to replace rigid cliff-edge retirement with flexible mentorship roles and phased work schedules. Rather than viewing older staff as costly liabilities, such firms recognize that seasoned employees possess institutional memory—an intangible grasp of client nuances and crisis judgment—that cannot be replicated overnight by digital manuals.',
        zh: '具有前瞻性的企业正开始用灵活的导师角色与分阶段工作制，取代一刀切的悬崖式退休。这些公司不再将年长员工视为高成本负担，而是认识到资深员工拥有机构记忆——一种对客户细微需求与危机研判的无形把握——这是数字化手册无法一朝复制的。',
        corePoint: '第二段阐明企业创新用工形态，界定资深员工难以替代的“机构记忆”资产。',
        sentences: [
          {
            sentenceIndex: 4,
            en: 'Forward-looking enterprises are beginning to replace rigid cliff-edge retirement with flexible mentorship roles and phased work schedules.',
            zh: '具有前瞻性的企业正开始用灵活的导师角色与分阶段工作制，取代一刀切的悬崖式退休。',
            isHardLongSentence: false,
            keyWords: [{ word: 'rigid', meaning: 'adj. 僵化的，严格的' }],
          },
          {
            sentenceIndex: 5,
            en: 'Rather than viewing older staff as costly liabilities, such firms recognize that seasoned employees possess institutional memory—an intangible grasp of client nuances and crisis judgment—that cannot be replicated overnight by digital manuals.',
            zh: '这些公司不再将年长员工视为高成本负担，而是认识到资深员工拥有机构记忆——一种对客户细微需求与危机研判的无形把握——这是数字化手册无法一朝复制的。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'such firms [主语] + recognize [谓语] + that seasoned employees possess institutional memory [宾语从句]',
              clauseInfo: 'that cannot be replicated... 为定语从句，修饰先行词 institutional memory。',
              modifierInfo: '双破折号之间为 institutional memory 的同位语解释；Rather than viewing... 为对比状语。',
            },
            kaoyanNote: '【熟词生义】seasoned 作形容词常考“经验丰富的、老练的”，而非字面“调味的”。',
            keyWords: [
              { word: 'liability', meaning: 'n. 负担，累赘；债务' },
              { word: 'seasoned', meaning: 'adj. 经验丰富的' },
              { word: 'intangible', meaning: 'adj. 无形的，难以捉摸的' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_ft_1',
        type: '推理判断',
        stem: 'What does the author imply about the traditional assumption mentioned in Paragraph 1?',
        options: {
          A: 'It accurately predicts productivity drops across all industries.',
          B: 'It could harm companies if they maintain it amid demographic shifts.',
          C: 'It encourages younger entrants to innovate more rapidly.',
          D: 'It has already been abandoned by most traditional manufacturers.',
        },
        answer: 'B',
        analysis: '第一段指出人口现实正令该假设变得“economically hazardous（在经济上危险）”，固守年龄偏见的雇主将面临失去关键专长的风险，故 B 正确。',
        paraphrasePoint: 'economically hazardous + risk forfeiting expertise → could harm companies amid demographic shifts',
      },
      {
        id: 'mq_ft_2',
        type: '词义指代',
        stem: 'According to Paragraph 2, "institutional memory" refers to ______.',
        options: {
          A: 'archived corporate files stored in digital manuals',
          B: 'formal training programs designed for newly hired managers',
          C: 'tacit workplace insight accumulated through long-term experience',
          D: 'historical financial records of past economic crises',
        },
        answer: 'C',
        analysis: '第二段破折号同位语直接定义 institutional memory 为“an intangible grasp of client nuances and crisis judgment（对客户细节与危机判断的无形把握）”，且数字化手册无法复制。故选 C（tacit 意为隐性的，同义替换 intangible）。',
        paraphrasePoint: 'intangible grasp ... that cannot be replicated by digital manuals → tacit insight from experience',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 5: The Guardian · 生态环境与维修权立法 (2025精选)
  // -------------------------------------------------------------
  {
    id: 'art_guardian_right_to_repair',
    title: 'Built to Break? Why the "Right to Repair" Movement Is Challenging Tech Giants',
    sourceJournal: 'The Guardian',
    sourceDate: '2025年9月精选 · 科技与环境专栏',
    topicCategory: '生态环境',
    lexileLevel: '1220L',
    wordCount: 365,
    recommendedMinutes: 10,
    examRelevance: '考研英语一/二 高频生态与科技监管题源 · 企业逐利与法规博弈',
    abstractZh:
      '现代消费电子设备越来越倾向于“胶水封装与专有螺丝”，致使消费者不得不弃旧换新。《卫报》深入报导了欧美兴起的“维修权”立法运动如何在保护独立维修工坊、遏制电子垃圾激增与企业知识产权安全抗辩之间艰难平衡。',
    authorAttitude: '支持绿色可持续改革（Supportive yet Analytical），揭示商业“计划报废”逻辑的生态代价。',
    keyVocab: [
      {
        word: 'obsolescence',
        phonetic: '/ˌɒbsəˈlesns/',
        meaning: 'n. 过时，淘汰（planned obsolescence 计划报废）',
        isKaoYanCrucial: true,
      },
      {
        word: 'proprietary',
        phonetic: '/prəˈpraɪətəri/',
        meaning: 'adj. 专有的，专利的；私有的',
        isKaoYanCrucial: true,
      },
      {
        word: 'curb',
        phonetic: '/kɜːb/',
        meaning: 'v. 遏制，控制，约束',
        isKaoYanCrucial: true,
      },
      {
        word: 'deter',
        phonetic: '/dɪˈtɜː(r)/',
        meaning: 'v. 威慑，阻止，使不敢',
        isKaoYanCrucial: true,
      },
      {
        word: 'discard',
        phonetic: '/dɪˈskɑːd/',
        meaning: 'v. 丢弃，抛弃',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'When a smartphone battery weakens or a washing machine sensor fails, consumers increasingly discover that replacing the entire unit costs barely more than fixing a single component. Critics contend that this economic distortion is no accident, accusing manufacturers of subtly designing products with glued casings and proprietary fasteners that deter independent repair shops.',
        zh: '当智能手机电池衰减或洗衣机传感器失灵时，消费者愈发发现更换整机几乎不比维修单个零件贵多少。批评者认为这种经济扭曲绝非偶然，指责制造商暗中采用胶封外壳和专有紧固件来设计产品，从而阻挠独立维修店开展修理。',
        corePoint: '第一段揭示维修成本高昂背后的商业设计壁垒。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'When a smartphone battery weakens or a washing machine sensor fails, consumers increasingly discover that replacing the entire unit costs barely more than fixing a single component.',
            zh: '当智能手机电池衰减或洗衣机传感器失灵时，消费者愈发发现更换整机几乎不比维修单个零件贵多少。',
            isHardLongSentence: false,
            keyWords: [{ word: 'component', meaning: 'n. 零件，组成部分' }],
          },
          {
            sentenceIndex: 2,
            en: 'Critics contend that this economic distortion is no accident, accusing manufacturers of subtly designing products with glued casings and proprietary fasteners that deter independent repair shops.',
            zh: '批评者认为这种经济扭曲绝非偶然，指责制造商暗中采用胶封外壳和专有紧固件来设计产品，从而阻挠独立维修店开展修理。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'Critics [主语] + contend [谓语] + that this economic distortion is no accident [宾语从句]',
              clauseInfo: 'that deter independent repair shops 为定语从句，修饰 glued casings and proprietary fasteners。',
              modifierInfo: 'accusing manufacturers of... 为现在分词短语作伴随状语。',
            },
            kaoyanNote: '【经典观点句型】Critics contend that..., accusing A of B —— 考研英语二极爱考“反对派指控某现象”。',
            keyWords: [
              { word: 'distortion', meaning: 'n. 扭曲，曲解' },
              { word: 'subtly', meaning: 'adv. 微妙地，巧妙地' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'In response, lawmakers across Europe and North America are advancing "Right to Repair" mandates requiring tech firms to supply spare parts and diagnostic manuals at fair prices. Although corporations warn that opening repair ecosystems could compromise cybersecurity or water resistance, environmental advocates counter that extending device lifespans by even two years would dramatically curb the global flood of toxic electronic waste.',
        zh: '作为回应，欧洲和北美的立法者正大力推进“维修权”强制令，要求科技企业以合理价格提供备件和诊断手册。尽管企业界警告开放维修生态可能损害网络安全或防水性能，环保倡导者则反驳称，哪怕仅将设备寿命延长两年，也能大幅遏制全球有毒电子垃圾的泛滥。',
        corePoint: '第二段展现立法推进中“安全防水抗辩”与“延长寿命减排”的博弈。',
        examTrapAlert: '⚠️ Although 引导企业担忧（让步），主句 environmental advocates counter that... 才是核心反驳重点！',
        sentences: [
          {
            sentenceIndex: 3,
            en: 'Although corporations warn that opening repair ecosystems could compromise cybersecurity or water resistance, environmental advocates counter that extending device lifespans by even two years would dramatically curb the global flood of toxic electronic waste.',
            zh: '尽管企业界警告开放维修生态可能损害网络安全或防水性能，环保倡导者则反驳称，哪怕仅将设备寿命延长两年，也能大幅遏制全球有毒电子垃圾的泛滥。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'environmental advocates [主语] + counter [谓语] + that extending... would curb... [宾语从句]',
              clauseInfo: 'Although corporations warn that... 为句首让步状语从句。',
              modifierInfo: 'extending device lifespans 为动名词短语作宾语从句的主语。',
            },
            keyWords: [
              { word: 'mandate', meaning: 'n. 法令，指令，授权' },
              { word: 'compromise', meaning: 'v. 损害，危及；妥协' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_gua_1',
        type: '事实细节',
        stem: 'Manufacturers are criticized in Paragraph 1 mainly because they ______.',
        options: {
          A: 'charge excessive fees for replacing smartphone screens',
          B: 'intentionally complicate product designs to discourage third-party repair',
          C: 'refuse to upgrade battery lifespan in newer models',
          D: 'ignore safety warnings issued by independent repair shops',
        },
        answer: 'B',
        analysis: '第一段末句指出“accusing manufacturers of subtly designing products with glued casings and proprietary fasteners that deter independent repair shops”，对应选项 B。',
        paraphrasePoint: 'subtly designing ... that deter independent repair shops → intentionally complicate designs to discourage third-party repair',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 6: Nature · 城市生态重构与生物多样性 (2025精选)
  // -------------------------------------------------------------
  {
    id: 'art_nature_biodiversity_cities',
    title: 'Rewilding Concrete Jungles: How Urban Design Can Rescue Vanishing Ecosystems',
    sourceJournal: 'Nature',
    sourceDate: '2025年7月精选 · 生态与城市科学',
    topicCategory: '生态环境',
    lexileLevel: '1300L',
    wordCount: 390,
    recommendedMinutes: 12,
    examRelevance: '考研英语一 科普实验类 Text 3~4 同源母版 · 生态环境与城市治理',
    abstractZh:
      '过去生态学家往往把城市视作生物多样性的荒漠，而《自然》近期多篇研究揭示：经过科学规划的“微栖息地”与本土野花绿廊，正使大都市成为濒危传粉昆虫意想不到的避难所。然而，单纯追求“整齐美观的修剪草坪”却适得其反。',
    authorAttitude: '科学严谨且积极倡导（Evidence-based and Advocating），推翻“城市必然破坏自然”的旧定式。',
    keyVocab: [
      {
        word: 'biodiversity',
        phonetic: '/ˌbaɪəʊdaɪˈvɜːsəti/',
        meaning: 'n. 生物多样性',
        isKaoYanCrucial: true,
      },
      {
        word: 'corridor',
        phonetic: '/ˈkɒrɪdɔː(r)/',
        meaning: 'n. 走廊；生态通道',
        isKaoYanCrucial: true,
      },
      {
        word: 'sterile',
        phonetic: '/ˈsteraɪl/',
        meaning: 'adj. 贫瘠的，无生机的；无菌的',
        isKaoYanCrucial: true,
      },
      {
        word: 'pollinator',
        phonetic: '/ˈpɒləneɪtə(r)/',
        meaning: 'n. 传粉者（如蜜蜂、蝴蝶等）',
        isKaoYanCrucial: true,
      },
      {
        word: 'thrive',
        phonetic: '/θraɪv/',
        meaning: 'v. 繁茂，兴旺，茁壮成长',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'For much of the twentieth century, conservationists viewed sprawling cities as ecological wastelands, reserving protective efforts almost exclusively for pristine wilderness areas. Yet an accumulating body of field data challenges this sharp dichotomy, demonstrating that thoughtfully engineered urban green corridors can harbor remarkably resilient populations of pollinators and migratory birds.',
        zh: '在20世纪的大部分时间里，生态保护学者将不断扩张的城市视作生态荒漠，几乎把所有保护资源都专门留给了原始荒野地区。然而，日益积累的野外监测数据挑战了这一非此即彼的二分法，证明经过精心设计的城市绿色走廊能够庇护韧性惊人的传粉昆虫与候鸟种群。',
        corePoint: '第一段用科学监测数据推翻“城市与生态二元对立”的传统观点。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'For much of the twentieth century, conservationists viewed sprawling cities as ecological wastelands, reserving protective efforts almost exclusively for pristine wilderness areas.',
            zh: '在20世纪的大部分时间里，生态保护学者将不断扩张的城市视作生态荒漠，几乎把所有保护资源都专门留给了原始荒野地区。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'conservationists [主语] + viewed [谓语] + sprawling cities [宾语] + as ecological wastelands [宾补]',
              clauseInfo: '无从句；后半部分为现在分词短语作伴随状语。',
              modifierInfo: 'reserving protective efforts almost exclusively for... 补充说明此前保护策略的局限性。',
            },
            keyWords: [
              { word: 'sprawling', meaning: 'adj. 蔓延扩张的，杂乱无章延伸的' },
              { word: 'pristine', meaning: 'adj. 原始的，未受污染的' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'Yet an accumulating body of field data challenges this sharp dichotomy, demonstrating that thoughtfully engineered urban green corridors can harbor remarkably resilient populations of pollinators and migratory birds.',
            zh: '然而，日益积累的野外监测数据挑战了这一非此即彼的二分法，证明经过精心设计的城市绿色走廊能够庇护韧性惊人的传粉昆虫与候鸟种群。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'an accumulating body of field data [主语] + challenges [谓语] + this sharp dichotomy [宾语]',
              clauseInfo: 'that thoughtfully engineered... 为宾语从句，作分词 demonstrating 的宾语。',
              modifierInfo: '句首 Yet 强转折标记新实验发现。',
            },
            kaoyanNote: '【熟词生义】harbor 作动词意为“庇护、给……提供栖息地”，也可考“心怀（怨恨/疑虑）”，极高频！',
            keyWords: [
              { word: 'dichotomy', meaning: 'n. 二分法，截然对立' },
              { word: 'harbor', meaning: 'v. 庇护，栖息；心怀', isFamiliarDifferent: true, familiarMeaning: '名词“港口”之外，动词极常考“怀有/庇护”。' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'The critical shift lies in abandoning manicured, monoculture lawns in favor of wildflower meadows and native shrubs. Ironically, intensive agricultural regions plagued by chemical pesticides have sometimes become more hostile to wild bees than diverse city parks that tolerate a modest degree of natural untidiness.',
        zh: '关键转变在于摒弃精细修剪的单一草坪，转而培育野花草甸与本土灌木。极具讽刺意味的是，受化学农药困扰的集约化农业区，有时对野生蜜蜂而言甚至比那些容忍适度自然杂乱的多样化城市公园更加充满敌意。',
        corePoint: '第二段对比单一人工草坪与野花栖息地，指出适度保留“野性”的重要性。',
        sentences: [
          {
            sentenceIndex: 3,
            en: 'Ironically, intensive agricultural regions plagued by chemical pesticides have sometimes become more hostile to wild bees than diverse city parks that tolerate a modest degree of natural untidiness.',
            zh: '极具讽刺意味的是，受化学农药困扰的集约化农业区，有时对野生蜜蜂而言甚至比那些容忍适度自然杂乱的多样化城市公园更加充满敌意。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'intensive agricultural regions + have become + more hostile to wild bees + than diverse city parks',
              clauseInfo: 'that tolerate a modest degree of natural untidiness 为定语从句，修饰 city parks。',
              modifierInfo: 'plagued by chemical pesticides 为过去分词短语作后置定语，修饰 agricultural regions。',
            },
            keyWords: [
              { word: 'manicured', meaning: 'adj. 精心修整的' },
              { word: 'hostile', meaning: 'adj. 敌对的，不利于生长的' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_nat_1',
        type: '主旨大意',
        stem: 'Which of the following best reflects the main finding of recent field data in the passage?',
        options: {
          A: 'Wilderness reserves are losing funding due to urban expansion.',
          B: 'Properly managed urban greenery can serve as valuable habitats for wildlife.',
          C: 'Migratory birds prefer manicured lawns over wildflower meadows.',
          D: 'Chemical pesticides are mostly concentrated inside metropolitan parks.',
        },
        answer: 'B',
        analysis: '第一、二段围绕“thoughtfully engineered urban green corridors”与“diverse city parks”可庇护野生传粉者与鸟类展开，故选 B。',
        paraphrasePoint: 'thoughtfully engineered urban green corridors can harbor ... pollinators → properly managed urban greenery serves as habitats',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 7: Scientific American · 神经科学与认知心理学 (2024精选)
  // -------------------------------------------------------------
  {
    id: 'art_sciam_sleep_neuroscience',
    title: 'The Quiet Architecture of Sleep: Why Chronic Sleep Debt Disrupts Memory Consolidation',
    sourceJournal: 'Scientific American',
    sourceDate: '2024年10月精选 · 脑科学与心理学',
    topicCategory: '心理认知',
    lexileLevel: '1270L',
    wordCount: 375,
    recommendedMinutes: 11,
    examRelevance: '考研英语一/二 心理与生命科学类必读源刊 · 实验对比研究型',
    abstractZh:
      '熬夜刷题真的能多学到东西吗？《科学美国人》结合最新海马体神经元成像研究指出：大脑并非在清醒输入信息时完成“长期存储”，而是在慢波深睡期间将日间零散记忆回放重塑。慢性睡眠债将直接切断这一突触整合机制。',
    authorAttitude: '客观中立且具警示意味（Objective and Cautionary），基于脑科学实验反对透支睡眠。',
    keyVocab: [
      {
        word: 'consolidate',
        phonetic: '/kənˈsɒlɪdeɪt/',
        meaning: 'v. 巩固，加强；整合',
        isKaoYanCrucial: true,
      },
      {
        word: 'deprivation',
        phonetic: '/ˌdeprɪˈveɪʃn/',
        meaning: 'n. 剥夺，匮乏（sleep deprivation 睡眠剥夺）',
        isKaoYanCrucial: true,
      },
      {
        word: 'fleeting',
        phonetic: '/ˈfliːtɪŋ/',
        meaning: 'adj. 短暂的，转瞬即逝的',
        isKaoYanCrucial: true,
      },
      {
        word: 'compensate',
        phonetic: '/ˈkɒmpenseɪt/',
        meaning: 'v. 补偿，弥补（compensate for）',
        isKaoYanCrucial: true,
      },
      {
        word: 'rehearse',
        phonetic: '/rɪˈhɜːs/',
        meaning: 'v. 排练；重演，回放记忆',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'Far from being an idle state of biological downtime, human sleep is an intensely active phase during which the brain edits, filters, and stabilizes newly acquired information. Neuroimaging experiments reveal that patterns of neural firing recorded while learning a complex skill are spontaneously replayed at accelerated speeds during slow-wave sleep, transferring fragile memories from the hippocampus to durable cortical networks.',
        zh: '人类睡眠远非生理停机般的无所事事状态，而是一个高度活跃的阶段；在此期间，大脑会对新获取的信息进行编辑、筛选与稳固。神经影像学实验揭示，人们在学习复杂技能时所记录下的神经放电模式，会在慢波睡眠期间以倍速自发回放，从而将脆弱的记忆从海马体转移至持久的大脑皮层网络。',
        corePoint: '第一段阐明睡眠并非消极停机，而是记忆转移与稳固的关键生理期。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Far from being an idle state of biological downtime, human sleep is an intensely active phase during which the brain edits, filters, and stabilizes newly acquired information.',
            zh: '人类睡眠远非生理停机般的无所事事状态，而是一个高度活跃的阶段；在此期间，大脑会对新获取的信息进行编辑、筛选与稳固。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'human sleep [主语] + is [系动词] + an intensely active phase [表语]',
              clauseInfo: 'during which the brain edits... 为介词 + 关系代词引导的定语从句，修饰 phase。',
              modifierInfo: 'Far from being... 为介词短语置于句首表否定对比。',
            },
            keyWords: [
              { word: 'idle', meaning: 'adj. 闲置的，无所事事的' },
              { word: 'stabilize', meaning: 'v. 使稳固，使稳定' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'Neuroimaging experiments reveal that patterns of neural firing recorded while learning a complex skill are spontaneously replayed at accelerated speeds during slow-wave sleep, transferring fragile memories from the hippocampus to durable cortical networks.',
            zh: '神经影像学实验揭示，人们在学习复杂技能时所记录下的神经放电模式，会在慢波睡眠期间以倍速自发回放，从而将脆弱的记忆从海马体转移至持久的大脑皮层网络。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'Neuroimaging experiments reveal + that patterns ... are spontaneously replayed ...',
              clauseInfo: 'that 引导宾语从句；recorded while learning... 为过去分词短语后置修饰 patterns。',
              modifierInfo: 'transferring fragile memories... 为现在分词短语作结果状语。',
            },
            keyWords: [
              { word: 'spontaneously', meaning: 'adv. 自发地，无意识地' },
              { word: 'durable', meaning: 'adj. 持久的，耐用的' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'Crucially, weekend catch-up sleep rarely repairs the cognitive deficit accumulated over five consecutive short nights. Even when participants subjectively feel alert after a few cups of coffee, objective recall tests expose lingering lapses in associative reasoning—suggesting that stimulants mask fatigue without restoring underlying synaptic consolidation.',
        zh: '尤为关键的是，周末补觉几乎无法修复连续五个短睡夜晚所累积的认知亏空。即便受试者在喝下几杯咖啡后主观上觉得清醒，客观回忆测试仍暴露出联想推理方面的持续缺口——这表明兴奋剂只是掩盖了疲劳，并未修复底层的突触整合。',
        corePoint: '第二段反驳“周末补觉+咖啡提神就能抵消熬夜”的日常误区。',
        sentences: [
          {
            sentenceIndex: 3,
            en: 'Even when participants subjectively feel alert after a few cups of coffee, objective recall tests expose lingering lapses in associative reasoning—suggesting that stimulants mask fatigue without restoring underlying synaptic consolidation.',
            zh: '即便受试者在喝下几杯咖啡后主观上觉得清醒，客观回忆测试仍暴露出联想推理方面的持续缺口——这表明兴奋剂只是掩盖了疲劳，并未修复底层的突触整合。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'objective recall tests [主语] + expose [谓语] + lingering lapses [宾语]',
              clauseInfo: 'Even when participants... 为让步时间状语从句；that stimulants mask... 为宾语从句。',
              modifierInfo: '破折号后 suggesting that... 作补充引申说明。',
            },
            keyWords: [
              { word: 'lingering', meaning: 'adj. 持续不散的， lingering' },
              { word: 'mask', meaning: 'v. 掩饰，伪装', isFamiliarDifferent: true, familiarMeaning: '名词“面具/口罩”之外，动词极常考“掩盖事实/情绪”。' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_sci_1',
        type: '观点态度',
        stem: 'According to Paragraph 2, caffeine can help sleep-deprived people to ______.',
        options: {
          A: 'accelerate neural firing during slow-wave sleep',
          B: 'fully recover from consecutive nights of poor rest',
          C: 'conceal tiredness temporarily without fixing cognitive impairment',
          D: 'strengthen associative reasoning in objective recall exams',
        },
        answer: 'C',
        analysis: '第二段破折号后直指“stimulants mask fatigue without restoring underlying synaptic consolidation”，即咖啡因等兴奋剂只是掩盖疲劳，不能真正恢复认知整合。mask 同义替换为 conceal。故选 C。',
        paraphrasePoint: 'mask fatigue without restoring consolidation → conceal tiredness without fixing impairment',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 8: The New York Times · 文化社会与“第三空间” (2024精选)
  // -------------------------------------------------------------
  {
    id: 'art_nyt_third_places',
    title: 'The Vanishing "Third Place": Why Accessible Community Hubs Matter More Than Ever',
    sourceJournal: 'The New York Times',
    sourceDate: '2024年12月精选 · 社会文化评论',
    topicCategory: '文化社会',
    lexileLevel: '1230L',
    wordCount: 360,
    recommendedMinutes: 10,
    examRelevance: '考研英语一/二 社会文化热点话题 · 公共空间与数字孤立',
    abstractZh:
      '家是“第一空间”，职场是“第二空间”，而咖啡馆、社区图书馆、街角公园等非功利的“第三空间”正悄然萎缩。《纽约时报》指出，当一切互动被迫迁往线上，社会正在丧失促进偶遇共情与跨群体信任的物理粘合剂。',
    authorAttitude: '温和关切并呼吁重建（Concerned and Constructive），强调低门槛线下公共交往不可替代。',
    keyVocab: [
      {
        word: 'civic',
        phonetic: '/ˈsɪvɪk/',
        meaning: 'adj. 公民的，市民的，市政的',
        isKaoYanCrucial: true,
      },
      {
        word: 'spontaneous',
        phonetic: '/spɒnˈteɪniəs/',
        meaning: 'adj. 自发的，自然产生的',
        isKaoYanCrucial: true,
      },
      {
        word: 'commercialize',
        phonetic: '/kəˈmɜːʃəlaɪz/',
        meaning: 'v. 使商业化',
        isKaoYanCrucial: true,
      },
      {
        word: 'cohesion',
        phonetic: '/kəʊˈhiːʒn/',
        meaning: 'n. 凝聚力，结合',
        isKaoYanCrucial: true,
      },
      {
        word: 'alienation',
        phonetic: '/ˌeɪliəˈneɪʃn/',
        meaning: 'n. 疏离，隔阂',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'Coined by sociologist Ray Oldenburg, the term "third place" denotes informal public gathering spots—such as neighborhood libraries, corner cafes, and community parks—where individuals congregate outside the demands of home and work. Unlike online feeds curated by engagement-maximizing algorithms, these physical sanctuaries foster unscripted conversations among strangers from vastly different walks of life.',
        zh: '由社会学家雷·奥尔登堡提出的“第三空间”一词，指的是除家庭与职场诉求之外，人们自由聚集的非正式公共场所——如社区图书馆、街角咖啡馆与社区公园。与由追求最大化互动的算法所筛选出的线上信息流不同，这些实体庇护所催生着来自截然不同阶层背景的陌生人之间未经剧本编排的真诚交谈。',
        corePoint: '第一段界定“第三空间”的内涵，并将其与算法筛选的线上空间形成对比。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Coined by sociologist Ray Oldenburg, the term "third place" denotes informal public gathering spots—such as neighborhood libraries, corner cafes, and community parks—where individuals congregate outside the demands of home and work.',
            zh: '由社会学家雷·奥尔登堡提出的“第三空间”一词，指的是除家庭与职场诉求之外，人们自由聚集的非正式公共场所——如社区图书馆、街角咖啡馆与社区公园。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'the term "third place" [主语] + denotes [谓语] + informal public gathering spots [宾语]',
              clauseInfo: 'where individuals congregate... 为定语从句，修饰 gathering spots。',
              modifierInfo: 'Coined by sociologist... 为过去分词作状语；破折号间作列举同位语。',
            },
            keyWords: [
              { word: 'coin', meaning: 'v. 创造（新词）；铸造', isFamiliarDifferent: true, familiarMeaning: '名词“硬币”之外，考研真题极高频考查“发明、首创词汇/短语”。' },
              { word: 'congregate', meaning: 'v. 聚集，集合' },
            ],
          },
          {
            sentenceIndex: 2,
            en: 'Unlike online feeds curated by engagement-maximizing algorithms, these physical sanctuaries foster unscripted conversations among strangers from vastly different walks of life.',
            zh: '与由追求最大化互动的算法所筛选出的线上信息流不同，这些实体庇护所催生着来自截然不同阶层背景的陌生人之间未经剧本编排的真诚交谈。',
            isHardLongSentence: false,
            keyWords: [
              { word: 'sanctuary', meaning: 'n. 庇护所，净土' },
              { word: 'walks of life', meaning: '各行各业，不同社会阶层' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'However, rising urban rents, suburban sprawl, and the convenience of app-based delivery have quietly hollowed out these accessible hubs. Rebuilding civic cohesion therefore requires more than digital connectivity; it demands municipal investment in welcoming, non-commercial spaces where presence does not carry a hefty price tag.',
        zh: '然而，节节攀升的城市租金、郊区蔓延以及外卖应用带来的便利，正悄然掏空这些低门槛的社区枢纽。因此，重建公民社会凝聚力需要的不仅仅是数字联通，更需要市政当局对欢迎大众、非商业化的公共空间进行投入，使身处其中不必背负高昂的消费门槛。',
        corePoint: '第二段剖析第三空间衰落原因，并呼吁市政建设免费可及的公共场所。',
        sentences: [
          {
            sentenceIndex: 3,
            en: 'Rebuilding civic cohesion therefore requires more than digital connectivity; it demands municipal investment in welcoming, non-commercial spaces where presence does not carry a hefty price tag.',
            zh: '因此，重建公民社会凝聚力需要的不仅仅是数字联通，更需要市政当局对欢迎大众、非商业化的公共空间进行投入，使身处其中不必背负高昂的消费门槛。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'Rebuilding civic cohesion requires...; it demands municipal investment...',
              clauseInfo: 'where presence does not carry a hefty price tag 为定语从句修饰 spaces。',
              modifierInfo: '动名词短语 Rebuilding civic cohesion 作前半句主语；分号前后构成“不止……而且更需……”递进。',
            },
            keyWords: [
              { word: 'municipal', meaning: 'adj. 市政的，城市的' },
              { word: 'hefty', meaning: 'adj. 沉重的，巨额的（a hefty price tag 高昂代价/价格）' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_nyt_1',
        type: '推理判断',
        stem: 'According to the author, what distinguishes physical "third places" from online feeds?',
        options: {
          A: 'They maximize commercial profits for local coffee shops.',
          B: 'They encourage spontaneous interactions across diverse social groups.',
          C: 'They filter conversations based on users’ prior preferences.',
          D: 'They replace the emotional responsibilities of family life.',
        },
        answer: 'B',
        analysis: '第一段指出线上 feed 受算法定制（curated by algorithms），而实体第三空间“foster unscripted conversations among strangers from vastly different walks of life”，对应选项 B（spontaneous 同义替换 unscripted）。',
        paraphrasePoint: 'unscripted conversations among strangers from different walks of life → spontaneous interactions across diverse groups',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 9: The Economist · 商业经济与订阅疲态 (2025精选)
  // -------------------------------------------------------------
  {
    id: 'art_economist_subscription_fatigue',
    title: 'Subscription Fatigue: Why Consumers Are Rebelling Against the "Everything-as-a-Service" Economy',
    sourceJournal: 'The Economist',
    sourceDate: '2025年12月精选 · 商业与消费版',
    topicCategory: '商业经济',
    lexileLevel: '1280L',
    wordCount: 385,
    recommendedMinutes: 12,
    examRelevance: '考研英语二 Text 1~4 极高频商业现象剖析 · 消费心理与监管介入',
    abstractZh:
      '从流媒体、云存储到汽车座椅加热，万物皆可按月订阅曾被华尔街视作稳赚不赔的印钞机。然而，《经济学人》观察指出，愈演愈烈的“订阅疲态”与复杂隐蔽的退订“暗黑模式”，正引发消费者的强烈抵触与监管当局的重拳整顿。',
    authorAttitude: '犀利讽刺而客观剖析（Incisive and Analytical），指出滥用订阅透支消费信任的反噬效应。',
    keyVocab: [
      {
        word: 'recurrent',
        phonetic: '/rɪˈkʌrənt/',
        meaning: 'adj. 周期性重复的，经常发生的',
        isKaoYanCrucial: true,
      },
      {
        word: 'friction',
        phonetic: '/ˈfrɪkʃn/',
        meaning: 'n. 摩擦，阻力，冲突',
        isKaoYanCrucial: true,
      },
      {
        word: 'lucrative',
        phonetic: '/ˈluːkrətɪv/',
        meaning: 'adj. 利润丰厚的，赚钱的',
        isKaoYanCrucial: true,
      },
      {
        word: 'scrutiny',
        phonetic: '/ˈskruːtəni/',
        meaning: 'n. 严格审查，细查',
        isKaoYanCrucial: true,
      },
      {
        word: 'backlash',
        phonetic: '/ˈbæklæʃ/',
        meaning: 'n. 强烈抵制，激烈反响',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'For years, Silicon Valley investors championed recurring-revenue subscriptions as the gold standard of modern business, promising predictable cash flows far superior to one-off sales. Yet that enthusiasm has recently collided with a stubborn reality: households overwhelmed by dozens of monthly auto-renewals are experiencing acute "subscription fatigue," scrutinizing every recurring charge with newfound skepticism.',
        zh: '多年来，硅谷投资者将周期性订阅收入推崇为现代商业的黄金准则，称其有望带来远胜于一次性销售的可预测现金流。然而，这股热情近来撞上了顽固的现实：被数十项按月自动扣费压得喘不过气的家庭正经历严重的“订阅疲态”，开始以崭新的怀疑目光审视每一笔周期性扣款。',
        corePoint: '第一段通过投资者狂热与消费者疲态的反差切入主题。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Yet that enthusiasm has recently collided with a stubborn reality: households overwhelmed by dozens of monthly auto-renewals are experiencing acute "subscription fatigue," scrutinizing every recurring charge with newfound skepticism.',
            zh: '然而，这股热情近来撞上了顽固的现实：被数十项按月自动扣费压得喘不过气的家庭正经历严重的“订阅疲态”，开始以崭新的怀疑目光审视每一笔周期性扣款。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'that enthusiasm [主语] + has collided with [谓语] + a stubborn reality [宾语]',
              clauseInfo: '冒号后为同位语从句式解释 reality；overwhelmed by... 为过去分词后置修饰 households。',
              modifierInfo: 'scrutinizing every recurring charge... 为现在分词短语作伴随状语。',
            },
            keyWords: [
              { word: 'collide with', meaning: '与……冲突/碰撞' },
              { word: 'skepticism', meaning: 'n. 怀疑态度' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'What truly fuels consumer resentment is not merely the cumulative cost, but the deliberate asymmetry built into cancellation workflows—where signing up takes a single effortless tap, whereas opting out demands navigating labyrinthine menus or lengthy phone calls. In response, competition watchdogs have stepped in with "click-to-cancel" mandates, warning firms that relying on consumer inertia is no longer a sustainable growth model.',
        zh: '真正激怒消费者的并不仅仅是累计费用本身，更是退订流程中被刻意嵌入的不对称障碍——订阅只需轻松轻点一下即可完成，而退出却要穿梭于迷宫般的菜单之中或拨打冗长客服电话。作为回应，市场竞争监管机构已介入出台“一键退订”规定，警告企业依赖消费者惰性的做法已不再是可持续的增长模式。',
        corePoint: '第二段拆解订阅不对称设计引发不满与“一键退订”新规出台。',
        sentences: [
          {
            sentenceIndex: 2,
            en: 'What truly fuels consumer resentment is not merely the cumulative cost, but the deliberate asymmetry built into cancellation workflows—where signing up takes a single effortless tap, whereas opting out demands navigating labyrinthine menus or lengthy phone calls.',
            zh: '真正激怒消费者的并不仅仅是累计费用本身，更是退订流程中被刻意嵌入的不对称障碍——订阅只需轻松轻点一下即可完成，而退出却要穿梭于迷宫般的菜单之中或拨打冗长客服电话。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'What truly fuels consumer resentment [主语从句] + is + not merely A, but B [并列表语]',
              clauseInfo: 'where signing up... whereas opting out... 为定语从句，解释说明 workflows 中的不对称对比。',
              modifierInfo: 'built into cancellation workflows 为过去分词后置定语修饰 asymmetry。',
            },
            keyWords: [
              { word: 'asymmetry', meaning: 'n. 不对称，不对等' },
              { word: 'inertia', meaning: 'n. 惰性，惯性' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_eco_sub_1',
        type: '事实细节',
        stem: 'According to Paragraph 2, consumers feel particularly frustrated because ______.',
        options: {
          A: 'subscription fees fluctuate unpredictably every month',
          B: 'canceling a subscription is made deliberately far harder than subscribing',
          C: 'regulatory agencies fail to monitor one-off product sales',
          D: 'investors are withdrawing funds from digital media startups',
        },
        answer: 'B',
        analysis: '第二段首句直指问题核心为“the deliberate asymmetry built into cancellation workflows”，随后对比注册只需一键而退出宛如迷宫，故选 B。',
        paraphrasePoint: 'deliberate asymmetry built into cancellation workflows → canceling made deliberately harder than subscribing',
      },
    ],
  },

  // -------------------------------------------------------------
  // 文献 10: The Guardian · 教育反思与纸质深度阅读回归 (2026最新)
  // -------------------------------------------------------------
  {
    id: 'art_guardian_deep_reading_schools',
    title: 'Back to Paper: Why Leading Educators Are Reintroducing Print Books into Digital Classrooms',
    sourceJournal: 'The Guardian',
    sourceDate: '2026年2月精选 · 教育与文化纵深',
    topicCategory: '文化社会',
    lexileLevel: '1240L',
    wordCount: 370,
    recommendedMinutes: 11,
    examRelevance: '考研英语一/二 教育理念改革题材 · 呼应近年“读写素养”命题热点',
    abstractZh:
      '过去十年全球学校竞相引入平板电子教材，而北欧与欧洲多国近期却悄然重启纸质课本与手写笔记回归工程。《卫报》援引认知阅读研究指出，屏幕阅读极易诱导大脑进入“F型快速扫读模式”，削弱长篇逻辑建构与文本共情。',
    authorAttitude: '理性反思而不一刀切（Nuanced and Reflective），倡导数字化与纸质深阅读优势互补。',
    keyVocab: [
      {
        word: 'comprehension',
        phonetic: '/ˌkɒmprɪˈhenʃn/',
        meaning: 'n. 理解力，领悟（reading comprehension 阅读理解）',
        isKaoYanCrucial: true,
      },
      {
        word: 'skim',
        phonetic: '/skɪm/',
        meaning: 'v. 浏览，略读；撇去',
        isKaoYanCrucial: true,
      },
      {
        word: 'tactile',
        phonetic: '/ˈtæktaɪl/',
        meaning: 'adj. 触觉的，触感的',
        isKaoYanCrucial: true,
      },
      {
        word: 'pendulum',
        phonetic: '/ˈpendjələm/',
        meaning: 'n. 钟摆；（舆论/趋势的）摆动',
        isKaoYanCrucial: true,
      },
      {
        word: 'hybrid',
        phonetic: '/ˈhaɪbrɪd/',
        meaning: 'adj. 混合的，结合的',
        isKaoYanCrucial: true,
      },
    ],
    paragraphs: [
      {
        index: 1,
        en: 'After a decade in which school districts raced to replace textbooks with glowing tablets, the educational pendulum is beginning to swing back. Several European education ministries have recently restored funding for printed books and handwritten exercises, citing mounting assessments showing that reading comprehension declines noticeably when young learners tackle complex texts exclusively on screens.',
        zh: '在各地学区竞相用发光的平板电脑取代纸质课本的十年之后，教育的钟摆正开始回摆。欧洲多个教育部近期恢复了对纸质图书与手写练习的经费支持，他们引述的越来越多评估显示：当年轻学习者完全在屏幕上研读复杂文本时，其阅读理解能力会出现明显下滑。',
        corePoint: '第一段指出屏幕化教学降温，多国基于评估数据重拾纸质课本。',
        sentences: [
          {
            sentenceIndex: 1,
            en: 'Several European education ministries have recently restored funding for printed books and handwritten exercises, citing mounting assessments showing that reading comprehension declines noticeably when young learners tackle complex texts exclusively on screens.',
            zh: '欧洲多个教育部近期恢复了对纸质图书与手写练习的经费支持，他们引述的越来越多评估显示：当年轻学习者完全在屏幕上研读复杂文本时，其阅读理解能力会出现明显下滑。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'Several European education ministries [主语] + have restored [谓语] + funding [宾语]',
              clauseInfo: 'that reading comprehension declines... 为宾语从句，作 showing 的宾语；when 引导时间状语从句。',
              modifierInfo: 'citing mounting assessments showing... 为多层现在分词链式后置修饰/伴随状语。',
            },
            keyWords: [
              { word: 'restore', meaning: 'v. 恢复，重建，归还' },
              { word: 'tackle', meaning: 'v. 处理，应对，钻研' },
            ],
          },
        ],
      },
      {
        index: 2,
        en: 'Cognitive scientists attribute this gap not to screen glare alone, but to ingrained scrolling habits that condition readers to skim rather than absorb. Physical pages, by contrast, provide spatial landmarks—knowing roughly where an argument appeared on a left-hand sheet—that subtly anchor sequential reasoning. Rather than banishing digital tools entirely, educators increasingly champion a hybrid balance: screens for rapid exploration, and paper for sustained concentration.',
        zh: '认知科学家将这一差距不仅归因于屏幕眩光，更归因于根深蒂固的滑屏习惯——这种习惯促使读者习惯性地略读而非沉浸吸收。相比之下，实体书页提供了空间地标——大致记得某个论点出现在左侧书页的何处——从而潜移默化地锚定线性顺序推理。教育工作者并非主张彻底驱逐数字工具，而是日益倡导一种混合平衡：用屏幕进行快速检索探索，用纸张承载持久专注深思。',
        corePoint: '第二段分析实体书“空间地标”认知优势，并主张数字与纸质融合方案。',
        sentences: [
          {
            sentenceIndex: 2,
            en: 'Cognitive scientists attribute this gap not to screen glare alone, but to ingrained scrolling habits that condition readers to skim rather than absorb.',
            zh: '认知科学家将这一差距不仅归因于屏幕眩光，更归因于根深蒂固的滑屏习惯——这种习惯促使读者习惯性地略读而非沉浸吸收。',
            isHardLongSentence: true,
            treeAnalysis: {
              mainTrunk: 'Cognitive scientists + attribute + this gap + not to A, but to B',
              clauseInfo: 'that condition readers to skim... 为定语从句，修饰 scrolling habits。',
              modifierInfo: 'condition sb. to do 意为“习惯化/驯化某人去做某事”。',
            },
            kaoyanNote: '【熟词生义】condition 作动词考“使习惯于、训练，限制/决定”，非名词“条件”。',
            keyWords: [
              { word: 'ingrained', meaning: 'adj. 根深蒂固的' },
              { word: 'condition', meaning: 'v. 使适应，使习惯于；制约', isFamiliarDifferent: true, familiarMeaning: '名词“条件”之外，动词极高频考“训练养成某种习惯”。' },
            ],
          },
        ],
      },
    ],
    mockQuestions: [
      {
        id: 'mq_gua_read_1',
        type: '观点态度',
        stem: 'What is the attitude of the educators mentioned at the end of Paragraph 2 toward digital tools?',
        options: {
          A: 'Completely hostile due to worsening comprehension gaps.',
          B: 'Selectively appreciative when paired properly with print materials.',
          C: 'Unconditionally supportive for all academic tasks.',
          D: 'Indifferent to how students navigate online texts.',
        },
        answer: 'B',
        analysis: '第二段尾句明确表示“Rather than banishing digital tools entirely, educators increasingly champion a hybrid balance: screens for rapid exploration, and paper for sustained concentration”，体现并非全盘否定而是与纸质优势互补，故选 B。',
        paraphrasePoint: 'Rather than banishing... champion a hybrid balance → selectively appreciative when paired with print',
      },
    ],
  },
]

/**
 * 启发式 AI 长难句树状语法拆解生成器（支持用户粘贴任意英文句子）
 */
export function analyzeSentenceGrammarTree(enSentence: string): SentenceAnalysisTree {
  const s = enSentence.trim()

  // 1. 查找常见连词与从句标记
  const hasWhich = /\b(which|that|who|whom|whose)\b/i.test(s)
  const hasWhen = /\b(when|while|as|since|before|after|until)\b/i.test(s)
  const hasBecause = /\b(because|since|as|for)\b/i.test(s)
  const hasIf = /\b(if|unless|provided|as long as)\b/i.test(s)
  const hasAlthough = /\b(although|though|even though|whereas|while)\b/i.test(s)
  const hasHowever = /\b(however|yet|nonetheless|nevertheless|but)\b/i.test(s)

  let clauseInfo = '无明显复合从句（简单句结构或短语并列）'
  if (hasWhich) {
    clauseInfo = '含定语从句（that/which/who 引导，对其前行的名词进行限定或补充说明）'
  } else if (hasAlthough) {
    clauseInfo = '含让步状语从句（although/though 引导，表示反差转折，主句才是作者强调核心）'
  } else if (hasBecause) {
    clauseInfo = '含原因状语从句（because/since 引导，阐述前因后果）'
  } else if (hasWhen) {
    clauseInfo = '含时间/伴随状语从句（when/while 引导，刻画特定语境条件）'
  } else if (hasIf) {
    clauseInfo = '含条件状语从句（if/unless 引导，提出假设前提）'
  }

  // 2. 启发式切分主干
  const words = s.split(/\s+/)
  const firstComma = s.indexOf(',')
  let mainTrunk = '主干：' + (words.slice(0, Math.min(6, words.length)).join(' ') + ' ...')
  if (firstComma > 0 && firstComma < s.length - 20) {
    mainTrunk = `主干定盘：聚焦逗号前后的核心主谓结构（${words.slice(0, 4).join(' ')}...）`
  }

  // 3. 修饰与插入语
  let modifierInfo = '介词短语修饰、非谓语动词短语（分词/动名词）补充语义'
  if (s.includes('—') || s.includes('--')) {
    modifierInfo = '包含破折号插入语（起同位语解释或修辞补充作用，阅读时可先跳过破折号快速抓主干）'
  } else if (hasHowever) {
    modifierInfo = '带有强转折逻辑副词（yet/however），后半句往往承载考研真题的关键考点！'
  }

  return {
    mainTrunk,
    clauseInfo,
    modifierInfo,
  }
}

/**
 * 考研英语 AI 伴读导师对话逻辑（优先结合文章上下文生成高质量解析）
 */
export function generateAiCompanionReply(
  question: string,
  article: DailyReadingArticle,
  activeParagraphIndex?: number,
  activeSentenceEn?: string
): string {
  const q = question.toLowerCase()

  // 1. 询问主旨与作者态度
  if (q.includes('主旨') || q.includes('态度') || q.includes('核心论点') || q.includes('立场') || q.includes('main idea') || q.includes('attitude')) {
    return `🎯 **【考研 AI 伴读导师 · 文章主旨与态度深析】**

📖 **本文核心论点**：
${article.abstractZh}

⚖️ **作者真实立场（常考态度题）**：
${article.authorAttitude}

💡 **考研名师避坑指南**：
考研阅读命题人在出态度题时，最喜欢用“极端词”作为干扰项（如 *unreservedly optimistic* 毫无保留的乐观，或 *radically opposed* 极端反对）。本文作者始终保持了高水平外刊的学术审慎性（Prudent / Balanced），在答题时务必识别这类“辩证中立”正确选项！`
  }

  // 2. 询问熟词生义或重点词汇
  if (q.includes('生词') || q.includes('词汇') || q.includes('熟词生义') || q.includes('vocabulary') || q.includes('words')) {
    const crucialList = article.keyVocab.map(
      (v) => `• **${v.word}** \`${v.phonetic}\`：${v.meaning} ${v.familiarMeaningDifferent ? `\n  ⚠️ ${v.familiarMeaningDifferent}` : ''}`
    ).join('\n')

    return `📚 **【考研 AI 伴读导师 · 核心词汇与熟词生义清单】**

本文提炼出以下高频考研词眼：
${crucialList}

🔥 **考研真题规律**：
考研英语词汇考察往往“熟词考偏义”。例如 *address* 考“解决”、*weather* 考“度过危机”、*champion* 考“倡导”。背诵时请结合本文原句进行情境化记忆！`
  }

  // 3. 询问长难句或语法
  if (q.includes('长难句') || q.includes('语法') || q.includes('句子') || q.includes('从句') || q.includes('grammar') || activeSentenceEn) {
    const targetSentence = activeSentenceEn || article.paragraphs[0]?.sentences[1]?.en || article.paragraphs[0]?.sentences[0]?.en
    const analysis = analyzeSentenceGrammarTree(targetSentence)

    return `🧩 **【考研 AI 伴读导师 · 长难句语法树精拆】**

原句：
> *"${targetSentence}"*

🌳 **句子解剖学拆解**：
1. **${analysis.mainTrunk}**
2. **从句层级**：${analysis.clauseInfo}
3. **修饰与逻辑**：${analysis.modifierInfo}

💡 **长难句阅读技巧**：
“去枝叶，留主干”。先划去介词短语修饰语、跳过插入语，提炼出【谁（主语）在做什么（谓语）对什么（宾语）】，然后再逐层还原修饰语，句意瞬间豁然开朗！`
  }

  // 4. 询问真题命题预测或同义替换
  if (q.includes('命题') || q.includes('同义替换') || q.includes('出题') || q.includes('question') || q.includes('paraphrase')) {
    const sampleQ = article.mockQuestions[0]
    return `🎯 **【考研 AI 伴读导师 · 命题人思维与同义替换预测】**

如果命题人针对本篇出题，最核心的考法是**同义替换（Paraphrase）**：

📌 **预测题型**：${sampleQ?.type || '事实细节题'}
• **题干设问**：*${sampleQ?.stem || 'Why does the author argue that...?'}*
• **正确选项同义替换解密**：
  ${sampleQ?.paraphrasePoint || '原文中的关键动词与形容词在题干与选项中进行了词性转换或反义同义映射。'}

⚠️ **命题人经典干扰陷阱**：
1. **正反颠倒**：将从句的让步信息偷换为主句的结论；
2. **以偏概全**：将文中的一种可能夸大为必然普遍规律；
3. **熟词生义误导**：利用考生的第一表层词义设置诱人陷阱。`
  }

  // 默认通识性伴读解答
  return `🤖 **【考研英语 AI 伴读导师正在解答】**

关于您提到的问题：“*${question}*”，结合本篇 **《${article.title}》** 的上下文深度分析：

1. **语境定位**：本篇选自英国顶级政经外刊 *${article.sourceJournal}*，行文属于典型的西方严肃政论文体，遵循“提出社会现象/认知矛盾 → 剖析底层机制 → 引入学界警示与正反争议 → 提出建设性前瞻思考”的行文脉络。
2. **考研备考启示**：在精读此篇时，建议重点关注各段的段首与段尾句（Topic Sentences），尤其是含有 *however, yet, nonetheless, instead* 的句子，这些位置往往就是考研阅读理解 4 道单选题的命题题眼！
3. **打卡建议**：先通读全文抓取主旨，再逐段点击查看 AI 长难句树状拆解，最后完成配套的考研模考题检验理解度！`
}
