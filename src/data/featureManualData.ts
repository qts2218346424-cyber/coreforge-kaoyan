// ============================================================================
// CoreForge 研核 · 全景视觉使用手册与备考秘籍数据字典 (v2.0 焕新版)
// 用直观大白话讲透每个功能「干嘛用的、在哪找到、怎么一步步操作、顺手提效窍门」
// ============================================================================

export type ManualCategoryKey =
  | 'all'
  | 'quick_start'
  | 'spectrum_graph'
  | 'study_flashcard'
  | 'courseware_tools'
  | 'ai_agent'
  | 'system_collab'

export type ManualColorTheme =
  | 'rose'
  | 'purple'
  | 'amber'
  | 'emerald'
  | 'blue'
  | 'teal'
  | 'cyan'
  | 'indigo'
  | 'slate'

export interface FeatureManualItem {
  id: string
  name: string
  category: Exclude<ManualCategoryKey, 'all'>
  categoryName: string
  badge: string
  color: ManualColorTheme
  iconName: string
  isNew?: boolean // 标记近期重磅升级或新上线特性
  tags?: string[] // 辅助搜索关键词
  whereToFind: string // 明确告诉用户在界面哪里能找到它
  summary: string // 一句话大白话说明它干嘛用
  problemSolved: string // 适合什么场景 / 帮你解决什么麻烦
  howToUse: string[] // 一看就懂的分步操作说明
  proTips: string[] // 顺手提效的小窍门
  shortcuts?: string[] // 快捷键（如有）
  route?: string // 一键跳转目标页
  routeText?: string // 跳转按钮文字
}

export interface QuickScenarioItem {
  id: string
  title: string
  subtitle: string
  iconName: string
  color: ManualColorTheme
  featureId?: string
  route?: string
  actionLabel: string
}

export interface TouchGuideGroup {
  id: string
  title: string
  subtitle: string
  iconName: string
  items: Array<{
    badge: string
    action: string
    scope: string
  }>
}

export interface ShortcutGroup {
  id: string
  title: string
  subtitle: string
  iconName: string
  items: Array<{
    keys: string[]
    macKeys?: string[]
    action: string
    scope: string
  }>
}

export interface StageRoadmapItem {
  stage: string
  period: string
  title: string
  goal: string
  color: 'indigo' | 'amber' | 'rose'
  recommendedModules: Array<{
    label: string
    tip: string
    route: string
  }>
}

export const MANUAL_CATEGORIES: Array<{
  key: ManualCategoryKey
  label: string
  shortLabel: string
  iconName: string
}> = [
  { key: 'all', label: '全部功能百科', shortLabel: '全部', iconName: 'Sparkles' },
  { key: 'quick_start', label: '刷题与高频必备', shortLabel: '高频必备', iconName: 'Zap' },
  { key: 'spectrum_graph', label: '薄弱查漏与图谱', shortLabel: '查漏图谱', iconName: 'Flame' },
  { key: 'study_flashcard', label: '研学·英语·政治', shortLabel: '研学语政', iconName: 'GraduationCap' },
  { key: 'courseware_tools', label: '仿真课件与心流', shortLabel: '课件专注', iconName: 'Cpu' },
  { key: 'ai_agent', label: 'AI导师与双宠伴学', shortLabel: 'AI与桌宠', iconName: 'Bot' },
  { key: 'system_collab', label: '笔记·PDF·多端同步', shortLabel: '笔记多端', iconName: 'ShieldCheck' },
]

export const HOT_SEARCH_TAGS: string[] = [
  '举一反三',
  '近20年真题',
  '考情档案',
  '一考点一页',
  '行内写卡',
  'LLM-Wiki记忆',
  '纸质册秒录',
  '闪卡闯关',
  '提分急救舱',
  '费曼追问',
  '史纲地图',
  'PDF提取',
]

// 1 分钟快速上手：8 大高频备考意图罗盘
export const QUICK_SCENARIO_GUIDES: QuickScenarioItem[] = [
  {
    id: 'sc-concept-page',
    title: '我想建考纲考点页 / 边写笔记边出 SM-2 闪卡',
    subtitle: '一键生成 408/数英政考纲骨架，输入 / 或 ::、{{}} 保存即入记忆队列，支持 AI 费曼追问',
    iconName: 'FileEdit',
    color: 'emerald',
    featureId: 'concept-one-page-inline-cards',
    route: '/editor',
    actionLabel: '去考点编辑器',
  },
  {
    id: 'sc-quiz',
    title: '我想刷近 20 年真题 / 专题举一反三',
    subtitle: '408(2009–2026)与数学(2004–2026)完整整卷、52大题型专项及解析跨年同源串联',
    iconName: 'ClipboardList',
    color: 'indigo',
    route: '/quiz',
    actionLabel: '去刷真题',
  },
  {
    id: 'sc-error',
    title: '我想消灭错题 / 3 步秒录纸质习题册',
    subtitle: '做错自动挂考点「易错点」，纸质册 3 步录入并按 1/3/7/15 天进阶提醒',
    iconName: 'Flame',
    color: 'rose',
    featureId: 'paper-book-mistakes-gap',
    route: '/quiz?tab=errors',
    actionLabel: '看错题本',
  },
  {
    id: 'sc-weak',
    title: '我想看哪块没学透 / 5题急救',
    subtitle: '红黄绿热力图一眼揪出高危盲区，点红点即开急救舱看课件+练5题',
    iconName: 'ShieldAlert',
    color: 'amber',
    route: '/graph',
    actionLabel: '查薄弱点',
  },
  {
    id: 'sc-pdf-ingest',
    title: '我想导入讲义 PDF / 自动拆考点出 5 题检测',
    subtitle: '双栏伴读 PDF，一键拆挂考纲骨架并产出主动回想问题与 5 题即时测验',
    iconName: 'Highlighter',
    color: 'teal',
    featureId: 'pdf-reader-extract',
    route: '/study',
    actionLabel: '去导入讲义',
  },
  {
    id: 'sc-vocab-eng',
    title: '我想背考研单词 / 刷英一二真题与批改作文',
    subtitle: '整合英一/英二全套真题、拼写默写、随身巡航、5阶词汇色谱与20分制AI精批，顶部支持横向滑轨与年份筛选',
    iconName: 'Languages',
    color: 'cyan',
    route: '/english?tab=vocab',
    actionLabel: '去英语与背词舱',
  },
  {
    id: 'sc-plan-gap',
    title: '我想看今日计划与目标院校分差',
    subtitle: '自动核销今日做题/背词/闪卡进度，按考前天数动态测算目标院校分数缺口',
    iconName: 'CalendarRange',
    color: 'blue',
    featureId: 'study-plan-hub',
    route: '/plan',
    actionLabel: '看学习计划',
  },
  {
    id: 'sc-ai-pet',
    title: '我想问大题推导 / 一键把 AI 精华存到考点',
    subtitle: '4 大分科 AI 导师结合双时序记忆拆解，聊天一键「存到考点」自动出 2 张卡片',
    iconName: 'Bot',
    color: 'purple',
    featureId: 'llm-wiki-temporal-memory',
    route: '/chat',
    actionLabel: '问 AI 导师',
  },
]

export const FEATURE_MANUAL_DATA: FeatureManualItem[] = [
  {
    id: 'concept-one-page-inline-cards',
    name: '一考点一页与行内写卡：考纲骨架 · :: / {{}} 秒入 SM-2 · 费曼追问',
    category: 'system_collab',
    categoryName: '笔记·PDF·多端同步',
    badge: '核心重构 · 学习科学驱动',
    color: 'emerald',
    iconName: 'FileEdit',
    isNew: true,
    tags: ['一考点一页', '考纲骨架', '行内写卡', '::', '{{}}', '斜杠菜单', '费曼追问', 'SM-2', '跳回原笔记'],
    whereToFind: '顶部「更多功能 → 笔记编辑」(`/editor`)，点击顶栏「考纲骨架」按钮',
    summary: '按考纲预建全科考点骨架（自动内化近 20 年真题考频与典型真题），统一五段式固定结构；边写笔记边用 :: 或 {{}} 生成 SM-2 复习卡，支持 AI 费曼追问漏洞与复习时一键跳回原笔记行号。',
    problemSolved: '解决新用户面对空库不知道写什么、笔记与闪卡/错题三套系统脱节、只抄摘要不自测的低效问题。',
    howToUse: [
      '第 1 步 · 生成考纲骨架：进入 `/editor` 点击顶栏「考纲骨架」，勾选备考科目（408 / 数一二三[数二自动剔除概率论及超纲] / 英一二 / 政治 / 自命题），一键生成章节考点页，初始状态自动标记为「未学」，并在 `## 相关真题` 与元数据中自动内化近 20 年真题考次、近 5 年趋势与代表真题。',
      '第 2 步 · 按五段固定结构填写：点开任意考点页（如 `操作系统 › 进程同步 › PV 操作`），直接按「一句话定义 → 我的理解 → 易错点 → 我的卡片 → 相关真题」五段结构填写，无需挑模板。',
      '第 3 步 · 行内写卡与 `/` 斜杠菜单：输入 `/` 弹出快捷菜单（`/卡片`、`/挖空`、`/公式`、`/链接考点`），或直接写 `问题 :: 答案`（问答卡）与 `{{关键词}}`（挖空卡）。按 `Ctrl + S` 保存后自动同步进你的 SM-2 复习队列，且保留既有复习间隔。',
      '第 4 步 · 费曼追问与双向跳转：写完「我的理解」后点击底部状态条「AI 费曼追问」，让 AI 针对薄弱逻辑追问 1~2 个漏洞；在 SM-2 闪卡复习界面点击「原笔记 L<行号>」，即可瞬间跳回原笔记对应行修订！',
    ],
    proTips: [
      '在 Obsidian 本地打开这些考点页仍然是 100% 纯文本 Markdown，不破坏任何本地优先特性！',
    ],
    shortcuts: ['/ 呼出快捷菜单', ':: 行内问答卡', '{{}} 挖空卡'],
    route: '/editor',
    routeText: '前往考点编辑器体验',
  },
  {
    id: 'llm-wiki-temporal-memory',
    name: '内置零门槛 LLM-Wiki 引擎 × 双时序 AI 记忆与三大自动沉淀',
    category: 'ai_agent',
    categoryName: 'AI导师与双宠伴学',
    badge: '前沿架构 · 全内置免配置',
    color: 'purple',
    iconName: 'Workflow',
    isNew: true,
    tags: ['LLM-Wiki', 'AI记忆', '双时序', '混合检索', '存到考点', '三大入口', '多租户隔离'],
    whereToFind: '全站内置自动运行（在 `/editor`、`/chat`、`/quiz`、`/study` 任何操作中自动触发）',
    summary: '全内置 Karpathy LLM-Wiki 索引日志、Mem0/Graphiti 风格双时序 AI 记忆与中文混合检索；做错题、问 AI、导讲义三大入口自动沉淀到考点页，云端多租户绝对隔离。',
    problemSolved: '传统知识库需要手写维护脚本且学习门槛高；聊完 AI 的好思路转头就忘；云端多用户场景担心记忆串库。',
    howToUse: [
      '规范四大分区 × 多级分科子目录开箱即用：新用户默认拥有 `00-新手指南/`、`wiki/`（已细分为 `01-考研数学/{高数,线代,概率}`、`02-408计算机/{数据结构,计组,操作系统,计网}`、`03-考研英语/*`、`04-考研政治/*`、`05-AI问答沉淀/*`、`06-自命题专业课/`、`07-真题与错题/*`）、`随手记/{公式与定理草稿,英语词句灵感,考前待办清单}` 与 `raw-sources/`；你可自由增删目录，系统尊重你的选择。',
      '全内置零操作：上传资料、保存笔记或提问时，后台自动维护全局目录 `wiki/index.md`、时间线日志 `wiki/log.md` 与原件不可变存档 `raw-sources/`，无需任何手动配置。',
      '三大入口自动沉淀到考点：① 做错题自动追加到对应考点的「易错点」；② 在 `/chat` 聊懂难题后点消息下方「存到考点」，只提炼精华并自动出 2 张 SM-2 卡片；③ 导入讲义/PDF 自动拆挂考纲骨架、产出主动回想问题并立弹 5 题检测。',
      '双时序记忆与混合检索：系统以有效时间区间记录你的掌握状态与薄弱项（`wiki/memory-facts.json`），攻克旧误区后自动由新事实继任并按遗忘曲线衰减巩固，提问时自动结合中文 2-gram + BM25 混合检索精准召回。',
      '云端多租户绝对隔离：每个账号独享独立物理目录沙箱，笔记、闪卡、错题与 AI 记忆彼此严格隔离，随时支持标准 Markdown 一键打包导出。',
    ],
    proTips: [
      '和 AI 导师聊透一道压轴大题后，千万别复制整段聊天记录——直接点「存到考点」，系统只留精华结论并自动帮你出好 2 张复习卡！',
    ],
    route: '/chat',
    routeText: '前往 AI 工作台体验沉淀',
  },
  {
    id: 'paper-book-mistakes-gap',
    name: '纸质习题册 3 步秒录（1/3/7/15 天进阶）与目标院校分差诊断',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '全新上线 · 纸数结合提分',
    color: 'rose',
    iconName: 'Flame',
    isNew: true,
    tags: ['纸质习题册', '3步秒录', '1/3/7/15天', '1000题', '880', '目标院校', '分差诊断'],
    whereToFind: '「刷题中心 → 错题本」或「学习计划中心 (`/plan`)」',
    summary: '刷张宇 1000 题、李林 880、王道单科等纸质书做错后 3 步秒录，按 1/3/7/15 天自动提醒重刷并挂入考点页「易错点」；支持目标院校分数缺口测算。',
    problemSolved: '买了一堆纸质辅导书和习题册，做错后拍照整理太慢、过几天就忘；不清楚离目标院校复试线还差多少分。',
    howToUse: [
      '纸质册 3 步秒录：在错题本打开「纸质习题册录入」，第 1 步选书名，第 2 步填页码/题号与对应考点，第 3 步选错因即可秒速建档（无需抄题干），并自动同步到对应考点页的「易错点」。',
      '1 / 3 / 7 / 15 天科学提醒：系统按遗忘节点自动推送今日待重刷纸质题号；连续做对逐级晋升直至彻底移出，做错则重置回第 1 天并累计错次。',
      '目标院校分差诊断：在 `/plan` 填写目标院校、专业、往年复试线与当前各科自评估分，系统自动算出总分与单科分差缺口，并按考前天数自动切换基础/强化/冲刺节奏。',
    ],
    proTips: [
      '周末集中重做纸质册到期错题时，只需对照题号翻开实体书重算一遍，回来点「做对进阶」即可，极省时间！',
    ],
    route: '/quiz?tab=errors',
    routeText: '打开错题与纸质册秒录',
  },
  {
    id: 'study-plan-hub',
    name: '智能学习计划中心：任务自动核销与 AI 学情一键调优',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '全新上线 · 每日行动罗盘',
    color: 'indigo',
    iconName: 'CalendarRange',
    isNew: true,
    tags: ['学习计划', '每日任务', '自动核销', 'AI调优', '时间配比', '冲刺', '预设'],
    whereToFind: '首页工作台「今日学习任务」区块，或顶部导航直达 `/plan`',
    summary: '首页优先呈现每日待办与四核学科研习室，做题/背词/闪卡达标后自动核销进度，支持三档强度预设与 AI 一键优化对比撤销。',
    problemSolved: '每天打开电脑不知道先刷题、背词还是复习闪卡；复习计划一成不变，做不完又懒得手动逐条修改。',
    howToUse: [
      '打开首页即可一眼看到「今日学习任务」与「四核学科研习室（408 与数学优先）」，点击任务卡片直接跳去对应练习。',
      '刷完题、背完词或清完到期闪卡后，系统会根据你的真实作答数据自动点亮核销状态，无需手动打卡。',
      '进入 `/plan` 学习计划中心，可一键切换「冲刺 / 均衡 / 在职」三档备考预设并拖动分配四科每日时长。',
      '点击「AI 学情一键优化」，系统结合你的薄弱考点与近期正确率生成调优对比清单（Diff），支持逐项勾选应用与一键撤销回滚。',
    ],
    proTips: [
      '备考节奏临时有变时大胆用 AI 优化重排，不满意随时点「撤销上次 AI 优化」一秒无损回退！',
    ],
    route: '/plan',
    routeText: '打开智能学习计划',
  },
  // ── 1. 刷题与高频必备 ──
  {
    id: 'quiz-modes',
    name: '刷题中心：近 20 年真题整卷 · 52 题型专项 · 举一反三串联',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '重磅升级 · 近20年全科真题',
    color: 'indigo',
    iconName: 'ClipboardList',
    isNew: true,
    tags: ['真题', '模考', '408', '考研数学', '李林', '题型专项', '仅刷真题', '举一反三', '练习模式', '考试模式'],
    whereToFind: '顶部导航栏 → 刷题中心（手机端底部导航点「刷题」）',
    summary: '收录 408（2009–2026 共 18 套）与考研数学（数一/数二 2004–2026 完整整卷及经典卷、李林模拟卷），支持 52 大题型专项仅刷历年真题与解析区跨年同源题举一反三串联。',
    problemSolved: '不同复习阶段需要不同刷法：既需要成套掐表 180 分钟摸底，也需要按 52 类高频题型纵向对比近 20 年考法演变，做懂一道题后立刻举一反三刷同类历年真题。',
    howToUse: [
      '打开「刷题中心」，顶部提供 4 大核心标签：「真题整卷」「题型专项」「自由组卷」「错题本」。',
      '【真题整卷】：按 408 / 数一 / 数二、真题 / 模拟与年份一键筛选历年完整真题整卷，支持“练习模式（逐题看解析）”与“考试模式（全真计时交卷后统一出成绩）”。',
      '【题型专项（融合近 20 年考情）】：已汇聚 52 大考研高频题型，每张专项卡直接展示真题年份跨度（如 2007–2026）、近 5 年考次与真实高频考法；支持开启「📜 仅刷历年真题」开关与「按年份顺序」纵向溯源。',
      '【解析区举一反三串联】：在练习模式查看解析时，解析下方会自动推荐 3~4 道跨年份同考点真题，点击卡片直接对比或「一键连刷同源题」串联巩固！',
    ],
    proTips: [
      '二轮攻克专题时建议打开题型专项的「仅刷历年真题」+「按年份顺序」，从 2026 年倒序往早年刷，命题套路演化一清二楚！',
      '练习模式下按键盘 Enter 可快速展开/收起解析，用方向键 ← / → 丝滑切换上一题、下一题，中途退出进度自动冻结保存。',
    ],
    shortcuts: ['Enter 看解析', '← / → 切题'],
    route: '/quiz',
    routeText: '进入刷题中心',
  },
  {
    id: 'error-diagnostic',
    name: '智能错题本：三维错因归档与 AI 变式重练',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '提分关键 · 查漏闭环',
    color: 'rose',
    iconName: 'Flame',
    tags: ['错题', '错因', '重练', '变式题', '归档'],
    whereToFind: '顶部导航栏 → 刷题中心 → 第 4 个标签「错题本」',
    summary: '刷题答错自动入库，支持按「概念混淆 / 计算失误 / 审题不清 / 思维定势」打标归因，并一键抽题重考或生成同类新题。',
    problemSolved: '做完卷子只扫一眼答案最容易产生“我看懂了”的错觉，过两周换个数又错。错题本帮你把失分点集中锁定、反复清零。',
    howToUse: [
      '进入「刷题中心 → 错题本」（手机端首页常用入口也可一键直达）。',
      '支持按学科、年份、考点和错因类型多层筛选当前未消灭的错题。',
      '点击「错题重练」，系统会将待攻克错题重新洗牌组卷；重做全对后即可标记为“已斩题”。',
      '在题目结算或详情页点击「存入错题本」可生成标准双链 Markdown 错题笔记；点击「AI 变式强化」可现场命制换汤不换药的同考点新题检验真水平。',
    ],
    proTips: [
      '做题时遇到侥幸蒙对但其实没吃透的好题，随手点右上角「星标收藏」，复盘时同样能快速调出。',
    ],
    route: '/quiz?tab=errors',
    routeText: '打开智能错题本',
  },
  {
    id: 'answer-palette-scratchpad',
    name: '考场双翼：交互答题卡 · 屏幕演草纸 · 定理速查',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '沉浸做题 · 免找纸笔',
    color: 'amber',
    iconName: 'LayoutGrid',
    tags: ['草稿纸', '答题卡', '手写', '定理速查', '演草'],
    whereToFind: '进入任意做题页面后的右侧伴随面板（手机端顶部点「答题卡」或底部点「草稿」）',
    summary: '右边看答题卡跳题号、切到屏幕草稿纸直接用鼠标或触控笔列竖式画树图，忘公式还能秒翻定理速查卡。',
    problemSolved: '做整卷经常漏看跳过的题；算二重积分、矩阵初等变换或二叉树指针调整时手边没演草纸，低头抬头还容易串行。',
    howToUse: [
      '做题界面右侧默认展示「答题卡」：已答、未答、标星复查题号分色高亮，点击任意题号瞬间定位。',
      '遇到暂时卡壳的题，点题干旁的小旗子/星标做记号，交卷前集中回头攻坚。',
      '切到第 2 个标签「草稿纸」，立刻展开顺滑演算画布，支持调画笔粗细、换色标注、橡皮擦与一键清屏。',
      '切到第 3 个标签「定理速查」，可当场查阅常用泰勒展开式、等价无穷小与 408 核心公式。',
    ],
    proTips: [
      '做题卡壳时直接轻点题干旁的「追问 AI」按钮（电脑键盘可按 Ctrl + J），可把当前题目连同题干上下文一键抛给 AI 导师拆解！',
    ],
    shortcuts: ['点击「追问 AI」 / Ctrl + J'],
    route: '/quiz',
    routeText: '体验做题演草面板',
  },
  {
    id: 'quick-note',
    name: '极速随手记：不打断心流的闪电灵感抽屉',
    category: 'quick_start',
    categoryName: '刷题与高频必备',
    badge: '全站呼出 · 秒记灵感',
    color: 'emerald',
    iconName: 'PenLine',
    tags: ['随手记', '便签', '速记', '灵感'],
    whereToFind: '电脑/平板顶栏「研学百宝箱 → 极速随手记」；手机端首页点「随手记」或底栏「全部 → 随手速记」',
    summary: '无论正在刷题还是看视频讲义，无需跳走页面，侧边滑出便签框记下易错点或公式，自动归档进本地知识库。',
    problemSolved: '刷题中途突然悟出一个秒杀结论，如果专门切去编辑器新建文件再切回来，做题思路早断了。',
    howToUse: [
      '在任意页面唤起「随手记」抽屉，系统已按当前时间戳自动填好标题，落笔就能敲字。',
      '点击顶部学科胶囊（如 `#408数据结构`、`#高数证明`、`#错题警示`）一键打好分类标签。',
      '快捷栏自带数学公式符号、待办复选框与代码块按钮，支持直接粘贴题目截图。',
      '点「保存到知识库」，内容即刻落盘至本地 `随手记` 文件夹，也可点「保存并打开编辑器」深度扩写。',
    ],
    proTips: [
      '睡前躺在床上用手机想到明天要查的盲区考点，用随手记记一条待办，第二天电脑打开工作台直接就能看到。',
    ],
    route: '/editor',
    routeText: '查看已存笔记',
  },

  // ── 2. 薄弱查漏与图谱 ──
  {
    id: 'mastery-spectrum',
    name: '考点掌握热力色谱图（红黄绿三色雷达找盲区）',
    category: 'spectrum_graph',
    categoryName: '薄弱查漏与图谱',
    badge: '王牌诊断 · 精准排雷',
    color: 'rose',
    iconName: 'Flame',
    tags: ['热力图', '红黄绿', '盲区', '掌握度', '薄弱点'],
    whereToFind: '顶部导航「知识图谱」或「研学中心 → 全景图谱」切换子视图',
    summary: '根据你真实的刷题对错率与闪卡记忆反馈，将全大纲考点自动渲染为绿（稳拿）、黄（待固）、红（高危盲区）三色星图。',
    problemSolved: '复习到中后期最怕“虚假努力”——会的题反复刷得很爽，真正考场上要丢分的盲区却一直藏在死角里。',
    howToUse: [
      '打开掌握热力图，认准三色信号灯：\n  • 🟢 绿色（熟练 ≥80%）：已稳固掌握，保持常规间隔复盘即可；\n  • 🟡 黄色（巩固 50%~80%）：懂原理但易掉陷阱，建议二轮重点补强；\n  • 🔴 红色（盲区 <50%，带脉冲呼吸光圈）：高危失分点！请优先点击抢救。',
      '顶部支持切换「408 计算机」与「考研数学」，并用状态胶囊一键只筛出「🔴 盲区」集中火力歼灭。',
      '单击任意红色/黄色圆点，立即弹出【提分急救舱】，上方内置该考点的「历年真题考情档案」（近 20 年考频、近 5 年考次、出题年份与命题角度），接着按“看历史错题 → 看动态仿真课件 → 测 5 道靶向题”把红灯救绿！',
    ],
    proTips: [
      '你在急救舱或刷题中心每做对一道同考点真题，热力图对应节点的颜色与分数都会实时自动回写升级！',
    ],
    route: '/graph',
    routeText: '查看热力色谱图',
  },
  {
    id: 'real-exam-knowledge-chain',
    name: '近 20 年真题考情内化 × 跨年举一反三真题串联',
    category: 'spectrum_graph',
    categoryName: '薄弱查漏与图谱',
    badge: '全新上线 · 真题知识化闭环',
    color: 'purple',
    iconName: 'Sparkles',
    isNew: true,
    tags: ['举一反三', '考情档案', '近20年真题', '高频考点', '题型专项', '跨年串联'],
    whereToFind: '已深度内化至：刷题解析区「举一反三」 · 刷题「题型专项」 · 知识图谱节点详情 · 考点笔记页',
    summary: '无需翻看繁琐统计看板，近 20 年真题的考频规律已全面内化进知识库、题型专项与刷题解析中，助你从“刷一题”自然延伸到“会一类”。',
    problemSolved: '解决刷完一道真题就丢、不知道该考点近 20 年考了多少次、也不清楚同类考法在别的年份是怎么出题变式的痛点。',
    howToUse: [
      '【考纲节点考情档案】：在 `/graph` 点开任意考纲节点（或在 `/editor` 生成考点页），直接查看该考点近 20 年累计考次、近 5 年考频、出题年份列表、高频命题角度与代表真题索引。',
      '【题型专项纵向归纳】：进入「刷题中心 → 题型专项」，52 大题型已自动汇总对应年份跨度与高频考法标签，勾选「仅刷历年真题」即可精准打磨高频大类。',
      '【解析区举一反三连刷】：在练习模式做题看解析时，下方会自动串联 3~4 道共享同核心考点的跨年份真题，点击卡片直接对比或「一键连刷同源题」！',
    ],
    proTips: [
      '遇到「必考高频」且自己在热力图上标红的考点，用「题型专项仅刷真题 + 举一反三连刷」集中过一遍近 5 年原题，命题角度立刻通透。',
    ],
    route: '/quiz?tab=topics',
    routeText: '前往题型专项与举一反三',
  },
  {
    id: 'mastery-rescue',
    name: '提分急救舱（薄弱考点 5 题靶向抢救闭环）',
    category: 'spectrum_graph',
    categoryName: '薄弱查漏与图谱',
    badge: '靶向抢救 · 即学即测',
    color: 'amber',
    iconName: 'ShieldAlert',
    tags: ['急救舱', '5题突击', '补弱'],
    whereToFind: '在「掌握热力图」中单击任意一个考点圆点自动弹出',
    summary: '针对单个薄弱考点提供“错因复盘 → 交互动画讲透机理 → 现场 5 题实弹检验”的最短闭环抢救方案。',
    problemSolved: '发现自己某块不会（比如银行家算法或斯托克斯公式），但再去翻几百页教材太慢，急救舱 10 分钟帮你定点打通。',
    howToUse: [
      '在热力图中点开目标考点，顶部直观显示当前掌握度百分比与薄弱诊断。',
      '先看「历史错题」回顾曾踩过的坑，再点「调取配套仿真课件」亲手单步推演核心过程。',
      '彻底想通后点击「开启 5 题靶向突击」，现场完成 5 道精选真题，达标后考点圆点当场由红转绿！',
    ],
    proTips: [
      '如果你在线下刷纸质书已经把该专题啃透了，也可以直接拖动急救舱右上角滑块手动校准掌握分。',
    ],
    route: '/graph',
    routeText: '去图谱点考点体验',
  },
  {
    id: 'knowledge-graph',
    name: 'Obsidian 双链知识星空图（全局脉络与孤岛检测）',
    category: 'spectrum_graph',
    categoryName: '薄弱查漏与图谱',
    badge: '全局织网 · 跨章串联',
    color: 'indigo',
    iconName: 'Network',
    tags: ['双链', '知识图谱', '关系网', '孤立笔记'],
    whereToFind: '顶部导航「知识图谱」或「研学中心 → 全景图谱」',
    summary: '将知识库中所有 Markdown 笔记通过 `[[双向链接]]` 织成交互式关系星空，核心枢纽与孤立知识盲点一目了然。',
    problemSolved: '408 四门课与高数线代知识点极度密集，单章看都懂，一到跨章节综合大题就想不起定理之间的串联桥梁。',
    howToUse: [
      '滚轮缩放星图、按住空白自由拖拽；节点体积越大代表被引用次数越多，是高频核心枢纽。',
      '顶部搜索框输入任意关键词（如 `特征值`、`死锁`），相关联的知识簇立刻聚光高亮。',
      '双击任意节点，右侧即刻滑出笔记原文抽屉就地精读，无需离开星图视野。',
    ],
    proTips: [
      '带有橙色呼吸边框的圆点说明是“孤岛笔记”，建议在复习时用 `[[关联考点]]` 把它并入主干知识网。',
    ],
    route: '/graph',
    routeText: '漫游双链星空图',
  },

  // ── 3. 研学·英语·政治 ──
  {
    id: 'vocab-cruise-dictation',
    name: '全新考研背词：拼写默写 · 随身巡航连播 · 5阶词汇色谱',
    category: 'study_flashcard',
    categoryName: '研学·英语·政治',
    badge: '重磅升级 · 听写串记一体',
    color: 'cyan',
    iconName: 'Languages',
    isNew: true,
    tags: ['背单词', '拼写默写', '巡航连播', '靶向词单', '词汇色谱', '词根', '一键存闪卡'],
    whereToFind: '顶部「学科专项 → 考研英语 → 背词中心」（已整合原考研背词入口，旧链接自动直达）',
    summary: '告别机械刷脸熟！集齐真题语境刷词、拼写默写防手生、耳机随身巡航自动连播、靶向高频词单与 5 阶词根色谱。',
    problemSolved: '看阅读好像认识单词，一写作文就拼错；通勤走路没法一直低头点屏幕，需要像听歌一样自动播报单词与释义。',
    howToUse: [
      '【拼写默写模式】：针对作文高频词与核心大纲词开启默写检验，看着中文释义与例句挖空亲手敲出英文拼写，杜绝考场提笔忘字。',
      '【随身巡航连播】：戴上耳机开启「随身巡航」，系统自动按节奏朗读英文发音、词性释义并自动翻页，食堂排队、操场散步解放双手磨耳朵。',
      '【靶向词单 & 一键存闪卡】：支持按熟词僻义、阅读高频、写作升格筛选靶向词单；遇到顽固难词点「一键存闪卡」直接汇入 SM-2 抗遗忘队列。',
      '【5 阶词汇色谱 & 词根族谱】：切到「词汇色谱」标签，用 Level 50（浅灰生词）到 Level 950（纯黑斩词）追踪记忆深度，顺着 `spec`、`tract`、`vert` 等高频词根一串记十个！',
    ],
    proTips: [
      '先把停留在 Level 50~200 的高危生词加入靶向词单，白天巡航听音混脸熟，晚上用拼写默写彻底斩词！',
    ],
    route: '/english?tab=vocab',
    routeText: '开启英语背词系统',
  },
  {
    id: 'english-full-suite',
    name: '考研英语实战舱：全题型真题整卷 · 20分制AI精批 · 每日外刊',
    category: 'study_flashcard',
    categoryName: '研学·英语·政治',
    badge: '英一英二 · 听说读写全通',
    color: 'indigo',
    iconName: 'BookOpen',
    isNew: true,
    tags: ['考研英语', '作文批改', '完形填空', '阅读理解', '新题型', '翻译', '点词即查', '外刊精读'],
    whereToFind: '顶部导航「学科专项 → 考研英语」',
    summary: '完整覆盖英一/英二近 20 年历年整卷（含 2025/2026 真题，覆盖完形/阅读/新题型/翻译/写作），支持顶部标签横向平滑滑动、年份筛选、阅读点词即查、每日外刊精读及约 1.2 秒 20 分制四维作文精批。',
    problemSolved: '英语真题文章长难句啃不动、查生词来回切词典软件太折腾；自己写完大小作文没人指出中式英语硬伤和高分替换词。',
    howToUse: [
      '【全题型沉浸刷卷 & 点词即查】：切换完形填空、传统阅读、新题型（七选五/排序/小标题）或英译汉真题，遇到任何生词直接鼠标点按即可弹出音标、考纲义项与例句浮窗，一键收入生词本。',
      '【20 分制 AI 四维作文精批】：选用图画/图表黄金三段论模板或粘贴自己的作文草稿，点击「AI 智能批改」，系统按内容切题、逻辑连贯、语法精准、词汇丰富四维打分，逐句标出平庸词并给出高分升格表达。',
      '【每日外刊同源精读】：切到「外刊精读」，阅读《经济学人》等考研题源级别的精选短文，拆解长难句主干语法树。',
    ],
    proTips: [
      '批改生成的「平庸词 → 闪光词」升格对照卡，建议一键存入随手记，考前三天集中背熟就是你自己的独门模板！',
    ],
    route: '/english',
    routeText: '进入考研英语实战舱',
  },
  {
    id: 'politics-spacetime-map',
    name: '考研政治百炼中枢：1839–2026 史纲全景地图 & 千题遮罩精粹',
    category: 'study_flashcard',
    categoryName: '研学·英语·政治',
    badge: '重磅升级 · 时空地理联动',
    color: 'rose',
    iconName: 'Landmark',
    isNew: true,
    tags: ['考研政治', '史纲地图', '时间轴', '1000题', '十五五', '时政', '史上第一次', '遮罩背诵'],
    whereToFind: '顶部导航「学科专项 → 考研政治」',
    summary: '高精度矢量中国地图串联 1839 虎门销烟/三元里抗英至 2026“十五五”时政热点，支持同城多史实循环联动、史上第一次汇总与千题即刷即改。',
    problemSolved: '近代史会议地点多、土地政策与著作易张冠李戴，最新大思政与“十五五”规划时政考点找不到系统梳理与配套刷题。',
    howToUse: [
      '【1839–2026 史纲时空地图】：在全屏中国历史地图与底部编年时间轴间联动漫游！点击上海、瑞金、遵义、延安、北京等重镇坐标，支持「同城多史实循环切换」，彻底理清同一城市不同时期的重大会议。',
      '【“史上第一次”与时政新思想】：内置近代以来“史上第一次”高频命题点对比（如三元里人民抗英、首部资产阶级宪法等），并全面更新 2024–2026 大思政与“十五五”规划核心考点。',
      '【五大模块千题即刷即改 & 遮罩背诵】：往下滑直接按马原、毛中特、新思想、史纲、思修分类刷题，错项附深度排雷辨析；重点大题框架开启「遮罩模式」点击刮开自测背诵。',
    ],
    proTips: [
      '政治多选题最爱考“同义混淆”和“超前/滞后定性”，沿着时空轴把《天朝田亩制度》vs《资政新篇》、八七会议 vs 遵义会议对照看一遍最稳妥。',
    ],
    route: '/politics',
    routeText: '漫游史纲时空大本营',
  },
  {
    id: 'sm2-flashcard',
    name: 'SM-2 独立记忆闪卡 & 一站式闯关背诵工作台',
    category: 'study_flashcard',
    categoryName: '研学·英语·政治',
    badge: '重磅简化 · 个人独立卡库',
    color: 'emerald',
    iconName: 'GraduationCap',
    isNew: true,
    tags: ['闪卡', '艾宾浩斯', 'SM-2', '闯关', '四选一', '错卡回炉', '独立卡库', '记忆曲线'],
    whereToFind: '顶部导航「研学中心」→ 点击「记忆闪卡」标签',
    summary: '每位用户拥有完全独立的个人闪卡库（与公共讲义分离、跨账号互不冲突），点击「开始背诵 · 闪卡闯关」即可一站式抽卡记忆或四选一挑战。',
    problemSolved: '408 计组微指令、计网头部字段、高数公式与政治马原背了又忘；旧版多个背诵入口容易混淆，且多人共用一份卡库会产生进度覆盖冲突。',
    howToUse: [
      '打开「研学中心 → 记忆闪卡」，默认已为你独立配备精选全科卡，同时与 `/editor` 中写下的 `::` / `{{}}` 行内卡片双向实时同步。',
      '点击橙色主按钮「开始背诵 · 闪卡闯关」，即可在统一大厅内按学科、章节、仅易忘或全库抽取卡片（支持「速认翻卡」与「四选一速答」双模式）。',
      '复习源于笔记的卡片时，卡片底部会显示「原笔记 L<行号>」，点击即可瞬间跳回原考点页的对应行号补充理解或查看上下文。',
      '闯关中答错或点击「忘了 / 模糊」的卡片会自动进入错卡回炉队列反复巩固，掌握后由 SM-2 算法自动拉长下次复习间隔。',
    ],
    proTips: [
      '先在外层打开「仅看易忘点」再点「开始背诵 · 闪卡闯关」，闯关大厅会自动为你预选易忘池，一触直达重点攻坚！',
    ],
    route: '/study?tab=flashcards',
    routeText: '打开个人记忆闪卡',
  },

  // ── 4. 仿真课件与心流 ──
  {
    id: 'interactive-courseware',
    name: '22+ 动态仿真课件实验室（亲手单步推演算法与微积分）',
    category: 'courseware_tools',
    categoryName: '仿真课件与心流',
    badge: '可视化黑科技 · 单步拆解',
    color: 'cyan',
    iconName: 'Cpu',
    tags: ['仿真课件', '动画', 'AVL', '红黑树', '泰勒展开', 'TCP', '页面置换', '流水线'],
    whereToFind: '顶部导航「研学中心」→ 点击「仿真课件 & 资料」标签（或在急救舱一键调取）',
    summary: '把教材上抽象难懂的静态插图，变成可单步回放、同步高亮 C 代码指针、支持自定义输入测试数据的交互实验室。',
    problemSolved: 'AVL 树 LR/RL 双旋、B+ 树分裂、两级页表地址拆分、TCP 拥塞窗口慢开始切换、泰勒高阶拟合等单靠文字脑补极易卡壳。',
    howToUse: [
      '进入「研学中心 → 仿真课件 & 资料」，按 408 数据结构/计组/操作系统/计网、考研高数线代或政治分类挑选实验。',
      '点击控制栏「上一步 / 下一步 / 自动推演」，对照左侧同步高亮的代码行或推导公式观察每一帧状态跃迁。',
      '在顶部参数框填入你做真题遇到的真实数字序列（如自定义插入节点或访问页号串），亲眼验证算法运行全过程！',
    ],
    proTips: [
      '考场遇到数据结构或操作系统综合大题，脑海里直接回放一遍仿真实验室的旋转/置换画面，步骤分一分不丢。',
    ],
    route: '/study?tab=coursewares',
    routeText: '进入仿真课件实验室',
  },
  {
    id: 'focus-music-pomodoro',
    name: '心流番茄钟 & 跨页不断流 Lofi 白噪音混音台',
    category: 'courseware_tools',
    categoryName: '仿真课件与心流',
    badge: '沉浸自习室 · 护眼伴学',
    color: 'purple',
    iconName: 'Music',
    tags: ['白噪音', '音乐', '电台', '番茄钟', '专注计时', '混音'],
    whereToFind: '顶部导航「更多功能」→「白噪音自习室」或「番茄专注」',
    summary: '内置雨夜书房、篝火木柴、翻书声多轨混音与精选 Lofi 电台，切去任何页面刷题音乐全程不断流，配合番茄钟沉淀每日专注热力。',
    problemSolved: '自习室周围走动杂音干扰心神，普通网页放白噪音一跳页就中断；一下午看似坐了很久却不清楚各科真实有效投入时长。',
    howToUse: [
      '在「白噪音自习室」一键点播“深夜刷高数”、“雨打窗棂”预设场景，或自由拉动多条环境音轨滑块调出专属混音。',
      '开启播放后全站右下角常驻迷你音波控制器，自由切换去刷卷、背词或写笔记均丝滑连播。',
      '打开「番茄专注」，绑定当前攻克学科开启 25 分钟心流倒计时（或设为 180 分钟全真考场计时），自动计入个人研学统计。',
    ],
    proTips: [
      '当番茄专注顺利结束时，桌面的奶龙或大肥鱼还会主动发声给你鼓掌庆祝并提醒远眺护眼哦！',
    ],
    route: '/pomodoro',
    routeText: '开启番茄专注自习室',
  },

  // ── 5. AI 导师与双宠伴学 ──
  {
    id: 'ai-tutor-studio',
    name: '分科 AI 导师工作台（思考链真流式 · 双师会诊 · 6款沉浸背景）',
    category: 'ai_agent',
    categoryName: 'AI导师与双宠伴学',
    badge: '重磅升级 · 4大名师随叫随到',
    color: 'indigo',
    iconName: 'Bot',
    isNew: true,
    tags: ['AI伴学', '导师', '研小核', '数小通', 'DeepSeek', '思考链', '双师同台', '划词追问', 'Claude', 'Codex'],
    whereToFind: '顶部导航栏「AI 伴学」（手机端底部中央入口），电脑外接键盘亦可按 Ctrl + Shift + A',
    summary: '内置 💻研小核、📐数小通、📚英小研、🏛️政小思 四位分科导师，支持深度思考链透明展开、随堂三题考纲防超纲测验、划词追问与 6 款护眼氛围背景。',
    problemSolved: '标准答案写一句“同理易证”让人抓狂；学完一个知识点想立刻做几道不超纲的随堂题检验，还需要看清完整的破题切入点。',
    howToUse: [
      '【四位专属导师 + 双时序记忆】：按需切换分科导师与「严谨推导 / 考前冲刺 / 苏格拉底启发」风格，系统自动注入你的最新双时序记忆与知识库索引摘要，回答更懂你的薄弱点。',
      '【一键「存到考点」只留精华出 2 卡】：在 AI 回复下方点击「存到考点」，系统自动提炼核心结论写入对应考纲考点页，并顺手生成 2 张 SM-2 记忆卡片，不再把整段冗长聊天塞进笔记库。',
      '【随堂三题（防超纲护栏 + 解析追问）】：导师讲解后可生成 3 道紧扣统考大纲的随堂巩固题，支持单题换题并在解析内直接向 AI 追问细节。',
      '【划词追问 & 6 款沉浸背景 & CLI 桥接】：选中任意没看懂的公式即刻追问；顶栏可切换 6 款护眼氛围背景；桌面本地版支持桥接本机 Claude Code / Codex CLI。',
    ],
    proTips: [
      '在任意页面点击右下角奶龙/大肥鱼气泡都能秒开「随身聊」浮窗（外接或电脑键盘按 Ctrl + Shift + A），不用离开正在看的卷子就能问清楚！',
    ],
    shortcuts: ['点击右下角萌宠 / Ctrl + Shift + A'],
    route: '/chat',
    routeText: '召唤分科 AI 导师',
  },
  {
    id: 'dual-pet-companion',
    name: '🐲 奶龙 × 🐟 大肥鱼 双魂伴学桌宠与自由缩放随身聊',
    category: 'ai_agent',
    categoryName: 'AI导师与双宠伴学',
    badge: '人气新宠 · 语音互动+随身聊',
    color: 'amber',
    iconName: 'Smile',
    isNew: true,
    tags: ['桌宠', '奶龙', '大肥鱼', '飞鱼', '语音', '随身聊', '自由拖动', '八向缩放'],
    whereToFind: '屏幕右下角悬浮伴学萌宠（点击互动或唤起随身聊窗口）',
    summary: '自由领养软萌「奶龙」或傲娇「大肥鱼」，内置 Flow 透明待机/投喂/跳舞/散步动图、30+ 条真人配音、伴学健康护眼作息提醒与可八向缩放的随身 AI 助手窗！',
    problemSolved: '独自备考几百天枯燥压抑缺陪伴；长时间盯屏容易疲劳，同时看讲义时需要一个不挡视线、能随意挪位置调大小的轻量随身助手。',
    howToUse: [
      '【双宠透明动图与投喂语音】：右下角可切换「🐲 奶龙」与「🐟 大肥鱼」，待机安静乖巧、悬停与投喂会触发跳舞/散步透明动图及 30+ 条真人配音。',
      '【健康护眼与作息提醒】：伴学系统会按连续学习时长贴心弹窗提醒远眺护眼、补水与休息，并支持在设置中自由开关 60fps 丝滑微动效。',
      '【自由拖动 + 八向缩放随身聊】：点击桌宠打开「随身聊」浮窗，按住标题栏拖拽并拉动八向边缘缩放，做题不挡视线；需要复杂长对话或四师会诊时点击顶部「全屏导师」直达主聊天页！',
    ],
    proTips: [
      '考场模拟需要极致安静时，可一键将桌宠最小化收纳贴边或静音，动静皆宜不打扰。',
    ],
    route: '/dashboard',
    routeText: '回工作台体验双宠互动',
  },

  // ── 6. 笔记·PDF·多端同步 ──
  {
    id: 'markdown-editor',
    name: '学术双链笔记系统（优先预览 · 富文本/源码 · Σ公式速插 · Obsidian同步）',
    category: 'system_collab',
    categoryName: '笔记·PDF·多端同步',
    badge: '知识大脑 · 100%本地主权',
    color: 'blue',
    iconName: 'FileEdit',
    tags: ['笔记', '编辑器', 'Markdown', 'LaTeX', '公式', 'Obsidian', '新建目录', '即学即练', '手写批注'],
    whereToFind: '顶部主导航「笔记编辑」（手机端「全部 → 笔记编辑」，或点放大镜秒搜直达）',
    summary: '专为考研数学与 408 定制的本地优先知识大脑：默认防误触高清预览，一键切富文本/源码顺滑写作，支持多级目录创建、KaTeX 公式速插、随页手写批注与本地 Obsidian 秒级双向同步。',
    problemSolved: '解决传统笔记“翻阅易手滑改乱、富文本打字丢字符、打微积分矩阵公式太慢、封闭云端锁死数据”五大痛点。',
    howToUse: [
      '【考纲骨架 & 默认优先预览】：点顶栏「考纲骨架」一键按考纲章节建好统一五段结构考点页；点击已有笔记默认防误触预览，点右上角「切换写作模式」秒切富文本/源码写作。',
      '【`/` 快捷菜单与行内写卡】：写作时输入 `/` 或点工具栏快捷按钮一键插入卡片、挖空、公式、双链；手写 `问题 :: 答案` 或 `{{关键词}}` 后点「保存」即同步入 SM-2 队列。',
      '【Σ 公式速插 & 传图配图 & 费曼追问】：点工具栏 Σ 秒插定积分、极限、矩阵模板；点「图片」按钮拍照/传相册图片（电脑截图后可直接 Ctrl + V 上传）；写完理解点「AI 费曼追问」当场查漏！',
      '【即学即练 & Obsidian 实时同步】：写完总结点「即学即练」现场生成 3 道配套真题自检；所有 `.md` 文件与本机 Obsidian 双向实时同步，随时无损导出。',
    ],
    proTips: [
      '输入 `[[考点名]]` 即可建立双链，若目标考点笔记尚不存在，点击双链会自动为你注入考纲标准框架草稿！',
    ],
    shortcuts: ['工具栏点击操作 / 键盘 Ctrl + S 保存'],
    route: '/editor',
    routeText: '打开双链笔记工作台',
  },
  {
    id: 'pdf-reader-extract',
    name: 'PDF 双栏高清精读器 & 真题讲义智能提取入库',
    category: 'system_collab',
    categoryName: '笔记·PDF·多端同步',
    badge: '重磅升级 · 电子书啃书神器',
    color: 'teal',
    iconName: 'Highlighter',
    isNew: true,
    tags: ['PDF', '教材', '讲义', '双栏阅读', '题库导入', '提取卡片', '电子书'],
    whereToFind: '「研学中心 → 真题教材 / 导入资源」或独立高清阅读页 `/pdf-reader`',
    summary: '内置完备中文字体支持的 PDF 高清画布渲染器，支持“左看电子原卷讲义、右记双链笔记”，并能从 PDF 教材/试卷中一键智能抽提题目与核心闪卡！',
    problemSolved: '网盘攒了几十个 G 的王道、李永乐、张宇 PDF 讲义和模拟卷，光看不练留不下痕迹，手动敲题录卡片又累到手酸。',
    howToUse: [
      '在「研学中心 → 真题教材」或编辑器导入面板上传你的本地 PDF 辅导书、讲义或历年真题卷。',
      '开启「双栏伴读视图」：左侧丝滑缩放阅读高清 PDF 原文并随手荧光笔标注，右侧同步撰写一考点一页笔记。',
      '点击「AI 整理 / 提取入库」：系统自动将讲义内容拆分并挂载回考纲骨架上，产出主动回想问题（而非单纯抄摘要）与 SM-2 记忆卡片，并在导入完成后立即弹出 5 道即时检测题检验吸收度！',
    ],
    proTips: [
      '把名师最后四套卷/八套卷 PDF 导入进来提取成在线题目，手机排队时也能直接刷最新押题卷！',
    ],
    route: '/study',
    routeText: '前往教材书架体验',
  },
  {
    id: 'search-theme-multidevice',
    name: '全站秒搜 · 护眼四主题 · 知识体检 · 手机扫码接力',
    category: 'system_collab',
    categoryName: '笔记·PDF·多端同步',
    badge: '全局基建 · 跨端无缝畅学',
    color: 'slate',
    iconName: 'Smartphone',
    tags: ['搜索', 'Ctrl+K', '护眼', '暗黑模式', '主题', '手机同步', 'PWA', '知识整理', '打卡积分'],
    whereToFind: '顶栏放大镜搜索按钮 / 风格主题胶囊 / 算力积分徽章 / 头像菜单 → 手机互联与系统设置',
    summary: '轻点顶栏🔍秒搜全站真题与笔记；一键切换极简/鲜艳/护眼/暗黑 4 大主题与 60fps 微动效开关；平板/手机端自适应精读顶栏，扫码即可 PWA 随身接力。',
    problemSolved: '深夜刷题白底刺眼；手机与平板阅读顶栏占屏幕太大或弹窗误触底层滚动；离开书桌去食堂、地铁想拿手机无缝接着刚才那套题往下刷。',
    howToUse: [
      '【全站极速搜索】：点击顶栏右上角🔍搜索按钮（电脑键盘亦可按 Ctrl + K），输入关键词或 `#标签名` 秒速定位真题、公式与笔记。',
      '【护眼四主题 & 动效开关】：在「极简白 / 鲜艳活力 / 暖调护眼 / 深邃暗黑」4 大主题间一键切换，支持按硬件习惯关闭/开启 60fps 纯 CSS 微动效。',
      '【移动端高密度精读 & 防滚动穿透】：手机和平板阅读讲义采用紧凑单行顶栏释放更多视野，全站弹窗内置滚动锁彻底防误触底层页面。',
      '【手机扫码 & 添加主屏幕】：手机访问官网或扫描「手机互联」二维码并添加到主屏幕，即刻拥有全屏原生级随身刷题 App！',
    ],
    proTips: [
      '别忘了每天点一下顶栏「算力积分」胶囊签到打卡，免费领取伴学积分用于 AI 深度答疑与英语精批！',
    ],
    shortcuts: ['点击顶栏🔍秒搜 / Ctrl + K'],
    route: '/settings',
    routeText: '打开系统与多端设置',
  },
]

// 第 3 标签页（平板与手机优先展示）：触屏交互与高频入口速查
export const TOUCH_GUIDE_GROUPS: TouchGuideGroup[] = [
  {
    id: 'touch-global',
    title: '全站触屏高频入口',
    subtitle: '单手/平板轻点一步直达，无需记忆键盘组合键',
    iconName: 'Smartphone',
    items: [
      {
        badge: '顶栏 🔍 放大镜',
        action: '全站极速搜索历年真题、公式与笔记（支持按 #标签 过滤）',
        scope: '全站顶栏',
      },
      {
        badge: '顶栏 / 底栏 AI 伴学',
        action: '随时进入 4 位分科 AI 导师工作台；或轻点右下角奶龙/大肥鱼打开随身聊',
        scope: '随时答疑',
      },
      {
        badge: '研学百宝箱 / 底栏「全部」',
        action: '一触呼出「极速随手记」「导入资料」「知识图谱」「使用手册与实景导览」',
        scope: '全能菜单',
      },
    ],
  },
  {
    id: 'touch-quiz',
    title: '平板 / 手机考场刷题技巧',
    subtitle: '配合 Apple Pencil / 手写笔与双指手势顺滑做卷',
    iconName: 'ClipboardList',
    items: [
      {
        badge: '答题卡题号点选',
        action: '顶部/右侧分色答题卡直接点选任意题号秒速跳题，旗标长存不遗漏',
        scope: '刷题作答页',
      },
      {
        badge: '「草稿纸」画板',
        action: '切到屏幕演草纸，直接用手指或手写笔列积分竖式、画二叉树旋转推演',
        scope: '刷题演草',
      },
      {
        badge: '题旁「追问 AI」按钮',
        action: '做题卡壳时轻点题干右上角「追问 AI」，直接带着原题上下文让导师拆解',
        scope: '沉浸解析',
      },
    ],
  },
  {
    id: 'touch-editor-graph',
    title: '触屏写笔记 & 漫游知识星图',
    subtitle: '相册传图、触控写公式与手势缩放全兼容',
    iconName: 'FileEdit',
    items: [
      {
        badge: '左下角「目录」按钮',
        action: '在手机/平板窄屏下随时侧滑唤出考纲目录树，阅读时收起让出全屏视野',
        scope: '笔记工作台',
      },
      {
        badge: '工具栏「Σ」&「传图」',
        action: '点「Σ」一键插入常用积分极限模板；点「传图」直接调起相机或相册插配图',
        scope: '写作模式',
      },
      {
        badge: '双指捏合 / 轻点节点',
        action: '在热力图与双链图谱支持双指缩放与单指拖拽，轻点闪烁红灯直开提分急救舱',
        scope: '图谱网络',
      },
    ],
  },
]

// 第 3 标签页（桌面电脑或外接蓝牙键盘）：全站效率快捷键速查矩阵
export const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    id: 'global',
    title: '全局效率指挥官',
    subtitle: '在全站任意页面均可瞬间响应',
    iconName: 'Zap',
    items: [
      {
        keys: ['Ctrl', 'K'],
        macKeys: ['⌘', 'K'],
        action: '秒开全站极速搜索（查真题 / 查笔记 / 按 #标签 过滤）',
        scope: '全站通用',
      },
      {
        keys: ['Ctrl', 'Shift', 'A'],
        macKeys: ['⌘', 'Shift', 'A'],
        action: '随时呼出 / 收起分科 AI 伴学导师悬浮窗',
        scope: '全站通用',
      },
      {
        keys: ['Esc'],
        action: '一键关闭当前弹窗、搜索面板或退出全屏试玩沙盒',
        scope: '弹窗与浮层',
      },
    ],
  },
  {
    id: 'quiz',
    title: '考场刷题加速键',
    subtitle: '双手不离键盘，行云流水推进真题',
    iconName: 'ClipboardList',
    items: [
      {
        keys: ['←'],
        action: '切换到上一道题目',
        scope: '刷题作答页',
      },
      {
        keys: ['→'],
        action: '切换到下一道题目',
        scope: '刷题作答页',
      },
      {
        keys: ['Enter'],
        action: '练习模式下快速展开或折叠本题标准解析',
        scope: '刷题练习模式',
      },
      {
        keys: ['Ctrl', 'J'],
        macKeys: ['⌘', 'J'],
        action: '将当前正在做的真题直接发给 AI 导师拆解追问',
        scope: '刷题作答页',
      },
    ],
  },
  {
    id: 'editor',
    title: 'Markdown 与公式排版',
    subtitle: '像飞一样撰写双链数学与 408 笔记',
    iconName: 'FileEdit',
    items: [
      {
        keys: ['Ctrl', 'S'],
        macKeys: ['⌘', 'S'],
        action: '立即落盘保存笔记并同步至本地 Obsidian 目录',
        scope: '笔记编辑器',
      },
      {
        keys: ['Ctrl', 'B'],
        macKeys: ['⌘', 'B'],
        action: '将选中文本设为粗体强调（Ctrl + I 为斜体）',
        scope: '写作模式',
      },
      {
        keys: ['Ctrl', '1 / 2 / 3'],
        macKeys: ['⌘', '1 / 2 / 3'],
        action: '一键将当前段落切换为一/二/三级章节标题',
        scope: '写作模式',
      },
      {
        keys: ['Ctrl', 'V'],
        macKeys: ['⌘', 'V'],
        action: '剪贴板截图秒速自动上传并转为 Markdown 图片嵌入',
        scope: '写作模式',
      },
      {
        keys: ['/'],
        action: '呼出斜杠快捷菜单（/卡片、/挖空、/公式、/链接考点）',
        scope: '写作模式',
      },
      {
        keys: [':: / {{}}'],
        action: '行内直接写问答卡（问题 :: 答案）或挖空卡（{{关键词}}），保存即入 SM-2',
        scope: '写作模式',
      },
    ],
  },
]

// 第 3 标签页：考研三阶段研核黄金通关路线图
export const STAGE_ROADMAP_DATA: StageRoadmapItem[] = [
  {
    stage: '第一阶段 · 基础筑基期',
    period: '3 月 – 6 月 · 一考点一页，边学边出卡',
    title: '一键生成考纲骨架，看动画破难点',
    goal: '用考纲预建全科考点骨架，边学边写 :: / {{}} 行内卡片入 SM-2，打牢 408 与高数底子。',
    color: 'indigo',
    recommendedModules: [
      {
        label: '考纲骨架 + 行内写卡 (/editor)',
        tip: '一键建好一考点一页五段骨架，写下自己的理解并用 AI 费曼追问查漏',
        route: '/editor',
      },
      {
        label: '22+ 动态仿真课件',
        tip: '单步推演 AVL 树、页面置换与泰勒拟合，彻底告别死记硬背',
        route: '/study?tab=coursewares',
      },
      {
        label: '考研英语背词（巡航 + 词根色谱）',
        tip: '每天早晚词根串记 + 走路随身巡航磨耳朵，消灭基础生词',
        route: '/english?tab=vocab',
      },
    ],
  },
  {
    stage: '第二阶段 · 强化攻坚期',
    period: '7 月 – 10 月 · 三大入口自动沉淀，精准拔除红灯',
    title: '刷真题 + 纸质册秒录 + 热力图靶向排雷',
    goal: '做错题自动挂考点「易错点」，纸质习题册 1/3/7/15 天进阶重刷，把红灯盲区逐个救绿。',
    color: 'amber',
    recommendedModules: [
      {
        label: '刷真题 + 举一反三串联 + 纸质册秒录',
        tip: '开启题型专项「仅刷真题」，解析区一键连刷跨年同考点真题；1000题/880 错题按 1/3/7/15 天提醒重刷',
        route: '/quiz',
      },
      {
        label: '掌握热力图 & 提分急救舱',
        tip: '每周盯紧闪烁红点，点开做 5 题靶向突击把盲区清零',
        route: '/graph',
      },
      {
        label: '1839–2026 史纲全景地图',
        tip: '结合中国历史地图与同城史实联动，刷透政治千题易混项',
        route: '/politics',
      },
    ],
  },
  {
    stage: '第三阶段 · 冲刺密押期',
    period: '11 月 – 12 月考前 · 分差校准，抗遗忘锁分',
    title: '目标院校分差诊断 + 整卷模考 + SM-2 清零',
    goal: '对齐目标院校分数缺口与考场生物钟，主观大题与大小作文踩准每一个得分点。',
    color: 'rose',
    recommendedModules: [
      {
        label: '目标院校分差诊断 & 整卷模考',
        tip: '在 /plan 核对分差缺口，开启 180 分钟考试模式演练时间分配',
        route: '/quiz',
      },
      {
        label: '英语 20 分制 AI 四维精批 + 单词默写',
        tip: '打磨个人高分作文模板，开启核心写作词拼写默写杜绝笔误',
        route: '/english',
      },
      {
        label: 'SM-2 每日到期闪卡清零（含原笔记回跳）',
        tip: '每天 15 分钟清空队列，卡壳点「原笔记 L<行号>」一键回跳考点页复习',
        route: '/study?tab=flashcards',
      },
    ],
  },
]
