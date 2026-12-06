/**
 * 考研英语（一）/（二）写作真题库（2017–2026）与官方写作评分标准
 *
 * - 题目：每题至少两个来源交叉核对，`confidence` 与 `verificationNote` 记录来源分歧（如图中文字、个别数字）。
 * - 评分标准：依据 2023 年起教育部教育考试院《考试大纲》写作部分原文（英一、英二描述相同，仅 B 节分值与词数不同）。
 * - 本文件由 scripts 外部整理生成，修改数据请同时更新来源说明。
 */

export type EssayExamType = 'english_1' | 'english_2'
export type EssayCategory = 'small_essay' | 'big_essay'
export type EssaySubType = '图画大作文' | '图表大作文' | '书信小作文' | '告示小作文'

export interface RealEssayQuestion {
  id: string
  year: number
  examType: EssayExamType
  category: EssayCategory
  subType: EssaySubType
  title: string
  /** 试卷 Directions 原文 */
  directions: string
  /** 图画/图表内容（中文客观描述，含图中数据）或小作文任务概述 */
  visualDescription: string
  keywords: { en: string; zh: string }[]
  confidence: 'high' | 'medium' | 'low'
  verificationNote: string
  sources: string[]
}

export interface EssayRubricTier {
  tier: '第五档' | '第四档' | '第三档' | '第二档' | '第一档' | '零档'
  range: string
  criteria: string[]
}

export const REAL_ESSAY_QUESTIONS: RealEssayQuestion[] = [
  {
    "id": "real_2026_eng1_small",
    "year": 2026,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2026 英语一 · 小作文 · 回复朋友 Paul：中国家庭手写家书及展出信息",
    "directions": "51. Directions:\nRead the following email from your friend Paul and write him a reply.\n\nHi Li Ming,\nI was really moved by the Chinese families' handwritten letters you posted yesterday. They are priceless! Could you please tell me a bit more about them? And are they currently on public display somewhere? I'm very keen to see them in person. Thanks.\nYours,\nPaul\n\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name in the email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "回复朋友 Paul：介绍你昨天发布的中国家庭手写家书，并告诉他这些信件目前是否在某处公开展出（以便他亲眼去看）（回信）。",
    "keywords": [
      {
        "en": "handwritten family letters",
        "zh": "手写家书"
      },
      {
        "en": "priceless / of great sentimental value",
        "zh": "无价之宝/情感价值极高"
      },
      {
        "en": "a time capsule of family history",
        "zh": "家庭历史的时间胶囊"
      },
      {
        "en": "be on public display at ...",
        "zh": "正在……公开展出"
      },
      {
        "en": "see them in person",
        "zh": "亲眼看看"
      },
      {
        "en": "I'd be glad to accompany you.",
        "zh": "我很乐意陪你去"
      }
    ],
    "confidence": "high",
    "verificationNote": "来信内容多源一致（懒笔记、英语真题、过级鸭、四季读书网；交汇点新闻报道“家书”考点）。措辞小差异：英语真题/懒笔记以 \"Thanks!\" 或 \"Thanks.\" 结尾、有无 \"Yours,\" 署名行各版不一（过级鸭、四季读书网无 \"Yours,\"，英语真题只有 \"Paul\"）；英语真题首句末行为 \"Write your answer in about 100 words\"，其余为 \"You should write about 100 words\"。注意：河南中华网 2025-12-20 的考后速览把 2025 年题目（青年工匠/耐用消费品）错标为 2026，已排除。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2026-english-one",
      "https://www.yingyuzhenti.com/papers/2026-english-one/writing",
      "https://www.guojiya.cn/exam/neem_2026_1",
      "https://www.sjds.net/a/461444.html",
      "https://jsnews.jschina.com.cn/jsyw/202512/t20251220_s6946a276e4b0be5ef3af3cdb.shtml",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2026_eng1_big",
    "year": 2026,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2026 英语一 · 大作文 · 养老机器人消费者接受度与首要关注点（饼图+柱状图）",
    "directions": "52. Directions:\nWrite an essay based on the charts below. In your essay, you should\n1) describe the charts briefly,\n2) interpret the charts, and\n3) give your comments.\nWrite your answer in 160-200 words on the ANSWER SHEET. (20 points)",
    "visualDescription": "双图表，图正下方文字：“一项关于养老机器人的消费者接受度和首要关注点的调查”。左侧饼图（接受度）：完全接受39.3%，部分接受32.8%，不接受27.9%。右侧柱状图（首要关注点）：安全46.30%，价格24.90%，便利10.70%（按高到低排列）。",
    "keywords": [
      {
        "en": "elderly-care robots",
        "zh": "养老机器人"
      },
      {
        "en": "fully / partially accept",
        "zh": "完全/部分接受"
      },
      {
        "en": "safety ranks first at 46.3%",
        "zh": "安全以46.3%居首"
      },
      {
        "en": "an aging population",
        "zh": "人口老龄化"
      },
      {
        "en": "reliability and affordability",
        "zh": "可靠性与可负担性"
      },
      {
        "en": "technology should serve people",
        "zh": "科技应以人为本"
      }
    ],
    "confidence": "medium",
    "verificationNote": "饼图三项数据（39.3/32.8/27.9）与柱状图三项（安全46.30、价格24.90、便利10.70）在懒笔记、英语真题范文、过级鸭中一致，识验室亦给出饼图数据。三项柱状数据合计仅81.9%，原图可能还有其他类别（如“其他”）未被任何来源列出——无法确认，未写入。Directions 版本：懒笔记/英语真题为 \"describe the charts briefly\"（采用）；过级鸭、四季读书网为 \"In your essay you should 1) describe the drawing briefly ... Write your answers in 160-200 words\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2026-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2026-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2026-english-one/writing",
      "https://www.guojiya.cn/exam/neem_2026_1",
      "https://www.sjds.net/a/461444.html",
      "https://jsnews.jschina.com.cn/jsyw/202512/t20251220_s6946a276e4b0be5ef3af3cdb.shtml",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2026_eng2_small",
    "year": 2026,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2026 英语二 · 小作文 · 回应Jack家人在华旅行视频",
    "directions": "Directions:\nSuppose your friend Jack has shared with you a video of his family's travel in China. Write an email to tell him\n1) how you feel about the video, and\n2) your wish to learn more about their travel.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "朋友Jack分享了一家人在中国旅行的视频，写邮件告诉他观后感，并表达想进一步了解这次旅行的愿望。",
    "keywords": [
      {
        "en": "Thank you for sharing the video",
        "zh": "谢谢你分享视频"
      },
      {
        "en": "breathtaking scenery",
        "zh": "令人惊叹的风景"
      },
      {
        "en": "It made me feel as if I were traveling with you",
        "zh": "仿佛和你一同旅行"
      },
      {
        "en": "I'm eager to know more about ...",
        "zh": "我很想多了解……"
      },
      {
        "en": "Which place impressed you most?",
        "zh": "哪里让你印象最深？"
      },
      {
        "en": "local food and customs",
        "zh": "当地美食与风俗"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote、yingyuzhenti、cnies、环球网校、希赛（12-22 版）一致。希赛 12-20 考后回忆版措辞不同（'Suppose you received a video from your friend Jack...'），属回忆版，未采纳。考试于2025年12月20日举行。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2026-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2026-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2026-en2/",
      "https://www.hqwx.com/mem-kaoshi/news/17664675648570.html",
      "https://www.educity.cn/mba/5442597.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2026_eng2_big",
    "year": 2026,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2026 英语二 · 大作文 · 某项关于儿童户外活动看法的调查柱状图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "柱状图，标题“某项关于儿童户外活动看法的调查”，四根柱：满足好奇心54.6%、促进观察力54.5%、强身健体37.2%、增强亲子互动33.2%（合计超过100%，应为可多选）。",
    "keywords": [
      {
        "en": "children's outdoor activities",
        "zh": "儿童户外活动"
      },
      {
        "en": "satisfy curiosity",
        "zh": "满足好奇心"
      },
      {
        "en": "develop observation skills",
        "zh": "促进观察力"
      },
      {
        "en": "build up physical fitness",
        "zh": "强身健体"
      },
      {
        "en": "strengthen parent-child interaction",
        "zh": "增强亲子互动"
      },
      {
        "en": "all-round development",
        "zh": "全面发展"
      }
    ],
    "confidence": "high",
    "verificationNote": "四个数值经 cnies 配图、lazynote、scorelab、环球网校范文一致（lazynote 写作54.60%等两位小数，配图为一位小数）。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2026-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2026-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2026-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2026-wB-fig1.png",
      "https://www.hqwx.com/mem-kaoshi/news/17664675648570.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2025_eng1_small",
    "year": 2025,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2025 英语一 · 小作文 · 回复同学 Paul：青年工匠校园创新手工艺展示",
    "directions": "51. Directions:\nRead the following email from your classmate Paul and write him a reply.\n\nDear Li Ming,\nI was really excited to hear that you'd invite some young craftsmen to demonstrate their innovative craft-making on campus. May I know more about what they'll show? Also, I'd like to help with your preparation work. Please let me know what I can do.\nYours,\nPaul\n\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in the email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "回复同学 Paul：介绍受邀青年工匠将在校园展示的创新手工艺内容，并告诉他可以帮忙做哪些准备工作（回信）。",
    "keywords": [
      {
        "en": "young craftsmen / artisans",
        "zh": "青年工匠"
      },
      {
        "en": "demonstrate innovative craft-making",
        "zh": "展示创新手工艺制作"
      },
      {
        "en": "blend traditional techniques with modern design",
        "zh": "传统技艺与现代设计结合"
      },
      {
        "en": "hands-on experience",
        "zh": "亲手体验"
      },
      {
        "en": "Your help would be greatly appreciated.",
        "zh": "非常感谢你的帮忙"
      },
      {
        "en": "help set up the venue / design posters",
        "zh": "帮忙布置场地/设计海报"
      }
    ],
    "confidence": "high",
    "verificationNote": "来信正文多源一致。细小差异：掌上考研 PDF 写作 \"help with your presentation work\"（其余均为 preparation work）；天任考研版末句作 \"Please let me know what I can do?\"；英语真题版最后一句为 \"Do not use your own name in your email\"。另：河南中华网一篇 2026 考后速览把本题（青年工匠）和本年大作文（耐用消费品表格）误标为 2026 年真题，与其余来源冲突，已判定为错标。懒笔记 2025 整卷页本次抓取失败。",
    "sources": [
      "https://www.yingyuzhenti.com/papers/2025-english-one/writing",
      "https://www.guojiya.cn/exam/neem_2025_1",
      "https://static.kaoyan.cn/file/question/2024/12/21/18ded45bae038369e4c066a786618ec2.pdf",
      "http://www.tianrenedu.com.cn/bkzl/23604.html",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2025_eng1_big",
    "year": 2025,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2025 英语一 · 大作文 · 全国居民每百户耐用消费品拥有量（表格）",
    "directions": "52. Directions:\nWrite an essay based on the table below. In your essay, you should\n1) describe the table briefly,\n2) interpret the table, and\n3) give your comments.\nWrite your answer in 160-200 words on the ANSWER SHEET. (20 points)",
    "visualDescription": "表格，标题“近年来全国居民平均每百户年末主要耐用消费品拥有量”。列：年份、空调（台）、洗衣机（台）、电冰箱（柜）（台）。2014年：空调75.2、洗衣机83.7、电冰箱85.5；2017年：96.1、91.7、95.3；2020年：117.7、96.7、101.8；2023年：145.9、98.2、103.4。三类均上升，空调增幅最大（近翻倍）。",
    "keywords": [
      {
        "en": "per 100 households",
        "zh": "每百户"
      },
      {
        "en": "durable consumer goods",
        "zh": "耐用消费品"
      },
      {
        "en": "nearly double, from 75.2 to 145.9",
        "zh": "从75.2几乎翻倍至145.9"
      },
      {
        "en": "rise modestly / level off",
        "zh": "小幅上升/趋于平稳"
      },
      {
        "en": "rising disposable income",
        "zh": "可支配收入提高"
      },
      {
        "en": "improved living standards",
        "zh": "生活水平提高"
      }
    ],
    "confidence": "medium",
    "verificationNote": "数据分歧：2017年电冰箱，懒笔记、英语真题、掌上考研PDF、识验室均为95.3，天任考研、GitHub（及优路、聚英PDF搜索摘录）为93.3；此处取95.3（多数，含掌上考研试卷PDF），请在用到该数字时注明存疑。Directions 措辞三种版本：懒笔记/过级鸭为 \"based on the table below ... interpret the table ... Write your answer/essay in 160-200 words\"（采用）；英语真题为 \"Write an essay of 160-200 based on the following table ... explain its intended meaning ... write neatly\"；掌上考研PDF（考后版）为 \"based on the following drawing ... describe the drawing briefly, 2) explain its intended meaning\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2025-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2025-english-one/writing",
      "https://static.kaoyan.cn/file/question/2024/12/21/18ded45bae038369e4c066a786618ec2.pdf",
      "http://www.tianrenedu.com.cn/bkzl/23604.html",
      "https://www.guojiya.cn/exam/neem_2025_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2025_eng2_small",
    "year": 2025,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2025 英语二 · 小作文 · 策划古典小说改编短剧邀请John参演",
    "directions": "Directions:\nSuppose you are planning a short play based on a classic Chinese novel. Write your friend John an email to\n1) introduce the play, and\n2) invite him to take part in it.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "策划一部改编自中国古典小说的短剧，写邮件向朋友John介绍该剧并邀请他参演。",
    "keywords": [
      {
        "en": "adapt a classic Chinese novel into a short play",
        "zh": "将中国古典小说改编成短剧"
      },
      {
        "en": "Journey to the West / Dream of the Red Chamber",
        "zh": "《西游记》/《红楼梦》"
      },
      {
        "en": "play the role of ...",
        "zh": "扮演……角色"
      },
      {
        "en": "rehearsal",
        "zh": "排练"
      },
      {
        "en": "traditional costumes and props",
        "zh": "传统服装与道具"
      },
      {
        "en": "It would be wonderful if you could join us",
        "zh": "如果你能加入就太好了"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote 本题页面抓取失败；以 yingyuzhenti、cnies、新东方在线三源核对。注意：河南中华网等个别站点把本题误标为2026年。",
    "sources": [
      "https://www.yingyuzhenti.com/papers/2025-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2025-en2/",
      "https://kaoyan.koolearn.com/20241221/1790462.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2025_eng2_big",
    "year": 2025,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2025 英语二 · 大作文 · 某社区老年人主要日常休闲活动调查柱状图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "柱状图，标题“某社区老年人主要日常休闲活动调查”，五根柱按数值由高到低排列：看电视90.8%、散步68.3%、养花34.7%、阅读31.8%、下棋18.4%（合计超过100%，应为可多选）。",
    "keywords": [
      {
        "en": "leisure activities of the elderly",
        "zh": "老年人休闲活动"
      },
      {
        "en": "senior citizens",
        "zh": "老年人"
      },
      {
        "en": "watch TV / take a walk",
        "zh": "看电视/散步"
      },
      {
        "en": "grow flowers / play chess",
        "zh": "养花/下棋"
      },
      {
        "en": "rank first by a wide margin",
        "zh": "遥遥领先"
      },
      {
        "en": "enrich the lives of the elderly",
        "zh": "丰富老年人生活"
      }
    ],
    "confidence": "high",
    "verificationNote": "五个数值经 cnies 配图、lazynote、yingyuzhenti 文字、scorelab 一致。cnies 配图未含标题，标题取 lazynote/yingyuzhenti/scorelab。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2025-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2025-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2025-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2025-wB-fig1.png",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2024_eng1_small",
    "year": 2024,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2024 英语一 · 小作文 · 回复留学生 Paul：如何准备中国古代科学家口头报告",
    "directions": "51. Directions:\nRead the following email from an international student and write a reply.\n\nDear Li Ming,\nI've got a class assignment to make an oral report on an ancient Chinese scientist, but I'm not sure how to prepare for it. Can you give me some advice? Thank you for your help.\nYours,\nPaul\n\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "阅读留学生 Paul 的来信并回信：他要做一个关于中国古代科学家的口头报告，不知如何准备，请你提建议（读信+回信/建议信）。",
    "keywords": [
      {
        "en": "oral report / presentation",
        "zh": "口头报告"
      },
      {
        "en": "ancient Chinese scientist, e.g. Zhang Heng / Zu Chongzhi",
        "zh": "中国古代科学家，如张衡/祖冲之"
      },
      {
        "en": "consult reliable sources",
        "zh": "查阅可靠资料"
      },
      {
        "en": "organize your report into three parts",
        "zh": "把报告分成三部分"
      },
      {
        "en": "rehearse in advance",
        "zh": "提前演练"
      },
      {
        "en": "Feel free to contact me if you need further help.",
        "zh": "如需帮助请随时联系我"
      }
    ],
    "confidence": "high",
    "verificationNote": "来信正文各来源一致。最后一句：懒笔记/GitHub 为 \"Do not use your own name in your email\"，英语真题为 \"in the letter\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2024-english-one",
      "https://www.yingyuzhenti.com/papers/2024-english-one/writing",
      "http://m.tianrenedu.com.cn/bkzl/18741.html",
      "https://www.guojiya.cn/exam/neem_2024_1/answers",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2024_eng1_big",
    "year": 2024,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2024 英语一 · 大作文 · 家门口的新公园 + 某市公园数量柱状图",
    "directions": "52. Directions:\nWrite an essay based on the picture and the chart below. In your essay, you should\n1) describe the picture and the chart briefly,\n2) interpret the implied meaning, and\n3) give your comments.\nWrite your answer in 160-200 words on the ANSWER SHEET. (20 points)",
    "visualDescription": "漫画+柱状图组合。左侧漫画：公园（立有“市民健身区”牌子）里市民在活动——有人跑步、有人散步/聊天，一人说：“家门口新建的（小）公园真不错！”右侧柱状图：某市（近三年）公园数量（单位：座），2020年406座，2021年532座，2022年670座，逐年上升。",
    "keywords": [
      {
        "en": "newly built neighborhood park",
        "zh": "家门口新建的公园"
      },
      {
        "en": "rise steadily from 406 in 2020 to 670 in 2022",
        "zh": "从2020年的406座稳步增至2022年的670座"
      },
      {
        "en": "public fitness facilities",
        "zh": "公共健身设施"
      },
      {
        "en": "nationwide fitness campaign",
        "zh": "全民健身"
      },
      {
        "en": "improve residents' quality of life / well-being",
        "zh": "提升居民生活质量/幸福感"
      },
      {
        "en": "urban green space",
        "zh": "城市绿地"
      }
    ],
    "confidence": "medium",
    "verificationNote": "subType：本题是“漫画+柱状图”组合题，此处归为图画大作文，也可视为图表大作文。数据 406/532/670（2020/2021/2022）多源一致。分歧：人物原话为“家门口新建的公园真不错”（新东方网）或“家门口新建的小公园真不错！”（懒笔记、cnies、过级鸭）；图表标题为“某个城市公园数量”（新东方网）或“某市近三年公园数量（单位：座）”（cnies）；画面人数/动作各来源描述不一（新东方：两人跑、两人散步；懒笔记：5人，2个儿童跑步、1对情侣聊天）。英语真题网站把 Directions 首句写作 \"based on the picture below\"，其余为 \"picture and the chart below\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2024-english-one",
      "https://www.yingyuzhenti.com/papers/2024-english-one/writing",
      "https://kaoyan.xdf.cn/202312/13554851.html",
      "https://bu.cnies.org/posts/graduate-entrance/english/essay-templates/ai-guilai-2027/real-exam-topics/",
      "https://www.guojiya.cn/exam/neem_2024_1/answers",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2024_eng2_small",
    "year": 2024,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2024 英语二 · 小作文 · 与Jack调查古镇老房子保护提出计划征求意见",
    "directions": "Directions:\nSuppose you and Jack are going to do a survey on the protection of old houses in an ancient town. Write him an email to\n1) put forward your plan, and\n2) ask for his opinion.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "与国际学生Jack将调查古镇老房子的保护情况，写邮件提出调查计划并征求他的意见。",
    "keywords": [
      {
        "en": "conduct a survey on ...",
        "zh": "就……开展调查"
      },
      {
        "en": "protection of old houses",
        "zh": "老房子保护"
      },
      {
        "en": "ancient town",
        "zh": "古镇"
      },
      {
        "en": "interview local residents",
        "zh": "采访当地居民"
      },
      {
        "en": "put forward my plan",
        "zh": "提出我的计划"
      },
      {
        "en": "I'd appreciate your suggestions",
        "zh": "期待你的建议"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote 与 cnies 一致；yingyuzhenti 版本有 'old hoses' 拼写错误且字数句措辞不同；新东方 xdf 2024 页面误把2021年线上会议题当作2024小作文，未采纳。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2024-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2024-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2024-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2024_eng2_big",
    "year": 2024,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2024 英语二 · 大作文 · 某高校劳动实践课学生主要收获调查条形图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "横向条形图，标题“某高校劳动实践课学生主要收获调查”，横轴0%–100%，间隔20%。自上而下：提升了动手能力84.8%、学习了相关知识91.3%、增强了合作能力32.6%、感觉到心情舒畅54.4%（合计超过100%，应为可多选）。",
    "keywords": [
      {
        "en": "labor practice course",
        "zh": "劳动实践课"
      },
      {
        "en": "hands-on ability",
        "zh": "动手能力"
      },
      {
        "en": "acquire relevant knowledge",
        "zh": "学习相关知识"
      },
      {
        "en": "teamwork / cooperation",
        "zh": "合作能力"
      },
      {
        "en": "feel relaxed and happy",
        "zh": "心情舒畅"
      },
      {
        "en": "combine theory with practice",
        "zh": "理论联系实际"
      }
    ],
    "confidence": "high",
    "verificationNote": "四个数值经 cnies 配图、lazynote、石雷鹏讲义、scorelab 一致（新东方考后速报写成约数90/80/50/30，未采纳）。条目名称以配图为准；石雷鹏讲义作“提高了劳动能力”“感受到了心情舒畅”、标题作“某高校实践劳动课学生主要收获调查”，属措辞差异。cnies 配图未含标题，标题取 lazynote/scorelab。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2024-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2024-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2024-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2024-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics",
      "https://kaoyan.xdf.cn/202312/13554812.html"
    ]
  },
  {
    "id": "real_2023_eng1_small",
    "year": 2023,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "告示小作文",
    "title": "2023 英语一 · 小作文 · 为 Smith 教授校园体育研究项目招募学生的通知",
    "directions": "51. Directions:\nWrite a notice to recruit a student for Prof. Smith's research project on campus sports activities. Specify the duties and requirements of the job.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in the notice; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "写一则通知，为 Smith 教授关于校园体育活动的研究项目招募一名学生，说明岗位职责与要求（招聘通知）。",
    "keywords": [
      {
        "en": "recruit a student assistant",
        "zh": "招募一名学生助理"
      },
      {
        "en": "duties include ...",
        "zh": "职责包括……"
      },
      {
        "en": "Applicants are expected to ...",
        "zh": "申请者应……"
      },
      {
        "en": "campus sports activities",
        "zh": "校园体育活动"
      },
      {
        "en": "Those interested please send your résumé to ... by ...",
        "zh": "有意者请于……前将简历发送至……"
      }
    ],
    "confidence": "high",
    "verificationNote": "题意一致（审题点：招的是为研究项目工作的学生，不是体育活动参与者）。措辞版本：懒笔记/英语真题为 \"Write your answer in about 100 words ... Do not use your own name in the notice; use 'Li Ming' instead.\"（采用）；过级鸭为 \"You should write about 100 words ... Use 'Li Ming' instead.\"；新东方在线考后版为 \"Do not sign your own name at the end of the letter ... Do not write the address.\"",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2023-english-one",
      "https://www.yingyuzhenti.com/papers/2023-english-one/writing",
      "https://www.guojiya.cn/exam/neem_2023_1",
      "https://kaoyan.koolearn.com/20221224/1578637.html",
      "https://www.chinakaoyan.com/info/article/id/477571.shtml",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2023_eng1_big",
    "year": 2023,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2023 英语一 · 大作文 · 乡村龙舟赛越来越热闹",
    "directions": "52. Directions:\nWrite an essay based on the picture below. In your essay, you should\n1) describe the picture briefly,\n2) interpret the implied meaning, and\n3) give your comments.\nWrite your answer in 160-200 words on the ANSWER SHEET. (20 points)",
    "visualDescription": "单幅漫画：村中河上正在举行龙舟赛，龙舟上的人奋力划桨，岸边（及桥上）挤满观看、欢呼的村民。一对老人（老奶奶与老爷爷）在旁交谈，其中一人感叹：“真好啊！咱们村的龙舟赛越来越热闹了。”",
    "keywords": [
      {
        "en": "dragon boat race",
        "zh": "龙舟赛"
      },
      {
        "en": "traditional folk customs are thriving",
        "zh": "传统民俗日益兴盛"
      },
      {
        "en": "rural revitalization",
        "zh": "乡村振兴"
      },
      {
        "en": "cultural confidence",
        "zh": "文化自信"
      },
      {
        "en": "pass down cultural heritage from generation to generation",
        "zh": "代代传承文化遗产"
      },
      {
        "en": "strengthen community bonds",
        "zh": "增强乡邻凝聚力"
      }
    ],
    "confidence": "medium",
    "verificationNote": "主题多源一致（新东方在线、北京日报、过级鸭、GitHub）。老人原话按过级鸭及懒笔记范文中译、石雷鹏讲义摘录为“真好啊！咱们村的龙舟赛越来越热闹了”，但原图逐字文本未见到原图核对；说话者是老奶奶（新东方在线、新文道）还是老爷爷（部分范文）说法不一，故写作“一对老人”。龙舟数量（两条）与桥上人群出自过级鸭/懒笔记描述，其他来源未提及。懒笔记 2023 大作文分页本次抓取失败。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2023-english-one",
      "https://www.yingyuzhenti.com/papers/2023-english-one/writing",
      "https://kaoyan.koolearn.com/20221224/1578638.html",
      "https://xinwen.bjd.com.cn/content/s63a6e582e4b0450519f69edd.html",
      "https://www.guojiya.cn/exam/neem_2023_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2023_eng2_small",
    "year": 2023,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2023 英语二 · 小作文 · 艺术展与机器人展二选一给David建议",
    "directions": "Directions:\nAn art exhibition and a robot show are to be held on Sunday, and your friend David asks you which one he should go to. Write him an email to\n1) make a suggestion, and\n2) give your reason(s).\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use \"Li Ming\" instead. (10 points)",
    "visualDescription": "周日将举办艺术展和机器人展，朋友David询问去哪个，写邮件给出建议并说明理由。",
    "keywords": [
      {
        "en": "I would recommend that you go to ...",
        "zh": "我建议你去……"
      },
      {
        "en": "art exhibition / robot show",
        "zh": "艺术展/机器人展"
      },
      {
        "en": "broaden your horizons",
        "zh": "开阔视野"
      },
      {
        "en": "cutting-edge technology",
        "zh": "前沿科技"
      },
      {
        "en": "interactive experience",
        "zh": "互动体验"
      },
      {
        "en": "It suits your interest in ...",
        "zh": "符合你对……的兴趣"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote 本题页面抓取失败；以 cnies、yingyuzhenti、石雷鹏讲义交叉核对，koolearn 版本含 'to be hold' 等录入笔误。",
    "sources": [
      "https://www.yingyuzhenti.com/papers/2023-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2023-en2/",
      "https://kaoyan.koolearn.com/20221224/1578687.html",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2023_eng2_big",
    "year": 2023,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2023 英语二 · 大作文 · 2012-2021年我国居民健康素养水平折线图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "折线图，标题“2012-2021年我国居民健康素养水平”，纵轴0%–30%（标注“健康素养（health literacy）”）。逐年数值：2012年8.80%、2013年9.48%、2014年9.79%、2015年10.25%、2016年11.58%、2017年14.18%、2018年17.06%、2019年19.17%、2020年23.15%、2021年25.40%。图下注释：健康素养是指个人获取和理解基本健康信息和服务，并运用这些信息和服务作出正确决策，以维护和促进自身健康的能力；健康素养水平指具备基本健康素养的人在总人群（15-69岁城乡居民）中所占的比例。",
    "keywords": [
      {
        "en": "health literacy",
        "zh": "健康素养"
      },
      {
        "en": "climb steadily from 8.80% to 25.40%",
        "zh": "从8.80%稳步升至25.40%"
      },
      {
        "en": "nearly triple",
        "zh": "几乎增至三倍"
      },
      {
        "en": "health awareness",
        "zh": "健康意识"
      },
      {
        "en": "public health education",
        "zh": "公共健康教育"
      },
      {
        "en": "accelerate after 2016",
        "zh": "2016年后加速"
      }
    ],
    "confidence": "high",
    "verificationNote": "2012—2020年九个数值经 cnies 配图（图片裁切，缺2021点标注与标题）与 lazynote、石雷鹏讲义一致；2021年25.40%由 lazynote、石雷鹏讲义、scorelab 一致（并与国家卫健委公布值吻合）。标题与注释见新东方 xdf 页面与石雷鹏讲义。2023年起题干改为 'describe and interpret'；yingyuzhenti 版本作 'In your writing'，lazynote 作 'In your essay'，取 lazynote/cnies。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2023-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2023-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2023-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2023-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://kaoyan.xdf.cn/202312/13553079.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2022_eng1_small",
    "year": 2022,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2022 英语一 · 小作文 · 邀请英国大学教授组队参加本校国际创新大赛的邮件",
    "directions": "51. Directions:\nWrite an email to a professor at a British university, inviting him/her to organize a team for the international innovation contest to be held at your university.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "给英国某大学的教授写邮件，邀请其组队参加将在本校举办的国际创新大赛（邀请信）。",
    "keywords": [
      {
        "en": "international innovation contest",
        "zh": "国际创新大赛"
      },
      {
        "en": "organize / lead a team",
        "zh": "组建/带领队伍"
      },
      {
        "en": "I am writing on behalf of ... to invite you to ...",
        "zh": "谨代表……邀请您……"
      },
      {
        "en": "Accommodation and meals will be provided.",
        "zh": "提供食宿"
      },
      {
        "en": "I would appreciate it if you could reply at your earliest convenience.",
        "zh": "盼早日回复"
      }
    ],
    "confidence": "high",
    "verificationNote": "题意一致。措辞版本：懒笔记/英语真题/过级鸭为 \"international innovation contest ... Do not use your own name. Use 'Li Ming' instead.\"（采用）；新东方在线、华图考后版为 \"Write a email ... the international innovation ... Do not sign your own name at the end of the letter ... Do not write the address.\"",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2022-english-one",
      "https://www.yingyuzhenti.com/papers/2022-english-one/writing",
      "https://www.guojiya.cn/exam/neem_2022_1",
      "https://kaoyan.koolearn.com/20211225/1483406.html",
      "https://ah.huatu.com/2021/1226/2203604.html",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2022_eng1_big",
    "year": 2022,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2022 英语一 · 大作文 · 公告栏前的讲座之争（跨专业学习）",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the picture below. In your essay, you should\n1) describe the picture briefly,\n2) explain its intended meaning, and\n3) give your comments.\nYou should write neatly on the ANSWER SHEET. (20 points)",
    "visualDescription": "单幅黑白漫画：两名（穿校服的女）学生站在写有“公告栏”的布告栏前，栏上贴着“校园讲座”海报。左侧学生说：“不是我们专业的，听了也没（多大）用。”右侧学生回答：“去听听肯定有好处。”",
    "keywords": [
      {
        "en": "interdisciplinary learning",
        "zh": "跨学科学习"
      },
      {
        "en": "campus lecture outside one's major",
        "zh": "非本专业的校园讲座"
      },
      {
        "en": "broaden one's knowledge base",
        "zh": "拓宽知识面"
      },
      {
        "en": "narrow, utilitarian mindset",
        "zh": "狭隘功利的心态"
      },
      {
        "en": "Knowledge knows no boundaries.",
        "zh": "知识无边界"
      },
      {
        "en": "lifelong learning",
        "zh": "终身学习"
      }
    ],
    "confidence": "medium",
    "verificationNote": "主题多源一致。对话措辞不完全一致：左侧“不是我们专业的，听了也没用”（懒笔记）/“……听了也没多大用”（华图、GitHub）；右侧“去听听肯定有好处”（懒笔记、过级鸭）/“听听总会有好处”（GitHub）/“听了或许也有用”（华图）。Directions 版本：采用懒笔记/英语真题/过级鸭 \"picture below\"；新东方在线、华图考后版为 \"following drawing ... describe the drawing briefly\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2022-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2022-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2022-english-one/writing",
      "https://ah.huatu.com/2021/1226/2203604.html",
      "https://www.guojiya.cn/exam/neem_2022_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json"
    ]
  },
  {
    "id": "real_2022_eng2_small",
    "year": 2022,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2022 英语二 · 小作文 · 策划校园美食节邀请国际学生",
    "directions": "Directions:\nSuppose you are planning a campus food festival. Write an e-mail to the international students in your university to\n1) introduce the food festival, and\n2) invite them to participate.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "策划校园美食节，写邮件给本校国际学生介绍美食节并邀请其参加。",
    "keywords": [
      {
        "en": "campus food festival",
        "zh": "校园美食节"
      },
      {
        "en": "authentic local cuisine",
        "zh": "地道美食"
      },
      {
        "en": "cooking demonstration",
        "zh": "烹饪展示"
      },
      {
        "en": "promote cultural exchange",
        "zh": "促进文化交流"
      },
      {
        "en": "You are cordially invited to ...",
        "zh": "诚挚邀请你……"
      },
      {
        "en": "Your participation will be highly appreciated",
        "zh": "你的参与将十分宝贵"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote、yingyuzhenti、cnies 一致；石雷鹏讲义多 'Do not write your address.'，未采纳。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2022-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2022-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2022-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2022_eng2_big",
    "year": 2022,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2022 英语二 · 大作文 · 2018-2020年我国快递业务量变动柱状图",
    "directions": "Directions:\nWrite an essay based on the following chart. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "复式柱状图，标题“2018~2020年我国快递业务量变动情况（单位：十亿件）”。纵轴0–90，间隔10；白柱=总体，灰柱=农村。2018年：总体51、农村12；2019年：总体64、农村15；2020年：总体83、农村30。",
    "keywords": [
      {
        "en": "express delivery volume",
        "zh": "快递业务量"
      },
      {
        "en": "rural areas",
        "zh": "农村地区"
      },
      {
        "en": "billion parcels",
        "zh": "十亿件"
      },
      {
        "en": "online shopping / e-commerce",
        "zh": "网购/电子商务"
      },
      {
        "en": "logistics network",
        "zh": "物流网络"
      },
      {
        "en": "narrow the urban-rural gap",
        "zh": "缩小城乡差距"
      }
    ],
    "confidence": "high",
    "verificationNote": "数值与单位“十亿件”以 cnies 配图为准，lazynote 与 scorelab 一致；石雷鹏讲义将单位误作“十亿元”。本年题干为 'based on the following chart'（非 'below'）。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2022-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2022-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2022-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2022-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2021_eng1_small",
    "year": 2021,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2021 英语一 · 小作文 · 给打算来华求职的外国朋友写建议邮件",
    "directions": "51. Directions:\nA foreign friend of yours has recently graduated from college and intends to find a job in China. Write him/her an email to make some suggestions.\nYou should write about 100 words on ANSWER SHEET 2.\nDo not sign your own name at the end. Use \"Li Ming\" instead.\nYou do not need to write the address. (10 points)",
    "visualDescription": "一位外国朋友刚大学毕业、打算在中国找工作，给他/她写邮件提出建议（建议信）。",
    "keywords": [
      {
        "en": "I am delighted to hear that ...",
        "zh": "很高兴得知……"
      },
      {
        "en": "job hunting / seek employment in China",
        "zh": "在中国求职"
      },
      {
        "en": "polish your résumé",
        "zh": "完善简历"
      },
      {
        "en": "improve your Chinese proficiency",
        "zh": "提高汉语水平"
      },
      {
        "en": "It is advisable for you to ...",
        "zh": "建议你……"
      },
      {
        "en": "I hope my suggestions are of help to you.",
        "zh": "希望这些建议对你有帮助"
      }
    ],
    "confidence": "high",
    "verificationNote": "题意一致；末尾两行措辞有版本差异：英语真题、新东方在线考后版、233网校为 \"on ANSWER SHEET 2 ... You do not need to write the address.\"（采用此版）；懒笔记、过级鸭为 \"on the ANSWER SHEET ... Do not write the address.\"；新东方在线2021-07版为 \"Do not use your own name in the email; use 'Li Ming' instead.\"",
    "sources": [
      "https://www.yingyuzhenti.com/papers/2021-english-one/writing",
      "https://kaoyan.koolearn.com/20201226/1420078.html",
      "https://www.233.com/kaoyan/english/zhenti/202108/20172130293871-3.html",
      "https://english-exam.lazynote.cn/kaoyan/paper/2021-english-one",
      "https://www.guojiya.cn/exam/neem_2021_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2021_eng1_big",
    "year": 2021,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2021 英语一 · 大作文 · 穿戏服的孩子与父亲（坚持兴趣）",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the following drawing. In your essay, you should\n1) describe the drawing briefly,\n2) explain its intended meaning, and then\n3) give your comments.\nYou should write neatly on ANSWER SHEET 2. (20 points)",
    "visualDescription": "单幅漫画：一个装扮成美猴王（孙悟空）、手拿小棒（金箍棒）的孩子和父亲对话。孩子说：“爸爸，很多（好多）同学觉得（说）学唱戏不好玩。”父亲回答：“你自己不是喜欢吗？那就足够（够）了。”",
    "keywords": [
      {
        "en": "follow one's genuine interest",
        "zh": "追随真正的兴趣"
      },
      {
        "en": "be swayed by others' opinions",
        "zh": "被他人看法左右"
      },
      {
        "en": "traditional Chinese opera",
        "zh": "中国传统戏曲"
      },
      {
        "en": "self-confidence / be true to oneself",
        "zh": "自信/忠于自我"
      },
      {
        "en": "pass down traditional culture",
        "zh": "传承传统文化"
      },
      {
        "en": "As long as you love it, that is enough.",
        "zh": "只要你喜欢就够了"
      }
    ],
    "confidence": "medium",
    "verificationNote": "画面主题多源一致。对话措辞有两版：“爸爸，很多同学觉得学唱戏不好玩 / 你自己不是喜欢吗？那就足够了”（懒笔记、新东方王江涛直播、过级鸭）与“爸爸，好多同学说唱戏不好玩 / 你不是喜欢吗？那就够了”（新东方在线、GitHub）。过级鸭把孩子写成“女儿”，与多数来源（儿子/男孩）不符。英语真题网站范文把画面写成老人拉二胡，明显错误。Directions 版本分歧较大：此处采用新东方网（天津）、233网校文本（drawing / explain its intended meaning, and then）；懒笔记、过级鸭为 \"following picture ... describe the picture briefly, 2) interpret its intended meaning ... You should write neatly on the ANSWER SHEET\"。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2021-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2021-english-one/section3-part-b/",
      "https://kaoyan.xdf.cn/202101/11140116.html",
      "https://kaoyan.koolearn.com/20210625/1455878.html",
      "https://www.233.com/kaoyan/english/zhenti/202108/20172130293871-3.html",
      "https://www.guojiya.cn/exam/neem_2021_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://www.yingyuzhenti.com/papers/2021-english-one/writing"
    ]
  },
  {
    "id": "real_2021_eng2_small",
    "year": 2021,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2021 英语二 · 小作文 · 组织线上会议邀请国际学生Jack",
    "directions": "Directions:\nSuppose you are organizing an online meeting. Write an email to Jack, an international student, to\n1) invite him to participate, and\n2) tell him the details.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "组织一次线上会议，写邮件邀请国际学生Jack参加并告知会议细节。",
    "keywords": [
      {
        "en": "I am writing to invite you to an online meeting",
        "zh": "写信邀请你参加线上会议"
      },
      {
        "en": "via Tencent Meeting / Zoom",
        "zh": "通过腾讯会议/Zoom"
      },
      {
        "en": "meeting ID and password",
        "zh": "会议号和密码"
      },
      {
        "en": "Beijing time",
        "zh": "北京时间"
      },
      {
        "en": "Please confirm your attendance by ...",
        "zh": "请于……前确认参加"
      },
      {
        "en": "look forward to seeing you online",
        "zh": "期待线上见到你"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote 与 cnies 一致；yingyuzhenti 版本略简（缺字数与署名句）；石雷鹏讲义多一句 'Do not write your address.'，与 scorelab 所述（该句只见于2015—2019）不符，未采纳。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2021-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2021-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2021-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2021_eng2_big",
    "year": 2021,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2021 英语二 · 大作文 · 某市居民体育锻炼方式调查柱状图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "柱状图，标题“某市居民体育锻炼方式调查”。纵轴0.0%–60.0%，间隔10%。独自锻炼54.3%、和朋友一起47.7%、和家人一起23.9%、团体活动15.8%（合计超过100%，应为可多选调查）。",
    "keywords": [
      {
        "en": "ways of doing physical exercise",
        "zh": "体育锻炼方式"
      },
      {
        "en": "exercise alone",
        "zh": "独自锻炼"
      },
      {
        "en": "work out with friends / family",
        "zh": "和朋友/家人一起锻炼"
      },
      {
        "en": "group activities",
        "zh": "团体活动"
      },
      {
        "en": "flexible schedule",
        "zh": "时间灵活"
      },
      {
        "en": "fast pace of modern life",
        "zh": "现代生活节奏快"
      }
    ],
    "confidence": "high",
    "verificationNote": "四个数值经 cnies 配图、lazynote、石雷鹏讲义、scorelab 一致。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2021-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2021-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2021-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2021-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2020_eng1_small",
    "year": 2020,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "告示小作文",
    "title": "2020 英语一 · 小作文 · 学生会向留学生发布歌唱比赛通知",
    "directions": "51. Directions:\nThe Students' Union of your university has assigned you to inform the international students about an upcoming singing contest. Write a notice in about 100 words.\nWrite your answer on the ANSWER SHEET.\nDo not use your own name in the notice. (10 points)",
    "visualDescription": "受校学生会委托，写一则约100词的通知，告知国际学生即将举行的歌唱比赛（通知）。",
    "keywords": [
      {
        "en": "NOTICE",
        "zh": "通知（居中标题）"
      },
      {
        "en": "singing contest",
        "zh": "歌唱比赛"
      },
      {
        "en": "All international students are warmly welcome to ...",
        "zh": "热烈欢迎全体留学生……"
      },
      {
        "en": "Those interested should sign up at ... before ...",
        "zh": "有意者请于……前在……报名"
      },
      {
        "en": "The Students' Union",
        "zh": "学生会（落款）"
      }
    ],
    "confidence": "high",
    "verificationNote": "懒笔记与新东方网的文本均印作 \"White a notice\"（疑为原卷或录入笔误），此处按 \"Write\"；\"Students Union / Students' Union / students union\" 各来源写法不一。本题无 \"Li Ming\" 署名要求，只要求不写自己姓名（落款可用学生会）。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2020-english-one",
      "https://www.yingyuzhenti.com/papers/2020-english-one/writing",
      "https://kaoyan.xdf.cn/202001/11017825.html",
      "https://news.koolearn.com/20191221/1190527.html",
      "https://www.guojiya.cn/exam/neem_2020_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2020_eng1_big",
    "year": 2020,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2020 英语一 · 大作文 · 习惯（尽早完成 vs 不到最后不动手）",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the picture below. In your essay, you should\n1) describe the picture briefly,\n2) interpret the implied meaning, and\n3) give your comments.\nYou should write neatly on the ANSWER SHEET. (20 points)",
    "visualDescription": "标题为“习惯”的左右两幅对比漫画。左图：一人坐在书桌前埋头写作业/伏案工作，桌上堆着书本资料，想法/对话框为“尽早完成才安心（放心）”。右图：另一人瘫坐/靠在椅背或沙发上，桌上只有一本摊开的书和一支笔，想法为“不到最后不动手”。",
    "keywords": [
      {
        "en": "procrastination / put things off",
        "zh": "拖延"
      },
      {
        "en": "get things done ahead of schedule",
        "zh": "提前完成任务"
      },
      {
        "en": "time management",
        "zh": "时间管理"
      },
      {
        "en": "at the last minute",
        "zh": "到最后一刻"
      },
      {
        "en": "Habits shape our destiny.",
        "zh": "习惯塑造命运"
      },
      {
        "en": "feel at ease / peace of mind",
        "zh": "安心"
      }
    ],
    "confidence": "medium",
    "verificationNote": "主体（标题“习惯”、两句“尽早完成才安心/不到最后不动手”）多源一致。细节有分歧：人物多数来源为女孩（左）与男孩（右），懒笔记写作女性/男性；右图人物在沙发上（新东方、希赛）还是靠在椅子上（懒笔记）说法不一；左图原话有“才安心”（多数）与“，才放心”（懒笔记）两种。Directions 中 \"picture below\"（懒笔记、过级鸭）与 \"pictures below\"（英语真题、希赛网）不一致。过级鸭 2020 中文图意（背包袱）错误，未采信。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2020-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2020-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2020-english-one/writing",
      "https://news.koolearn.com/20191221/1190527.html",
      "https://kaoyan.xdf.cn/202001/11017825.html",
      "https://kaoyan.eol.cn/shiti/yingyu/201912/t20191221_1700457.shtml",
      "https://www.educity.cn/kyyy/2029182.html",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json"
    ]
  },
  {
    "id": "real_2020_eng2_small",
    "year": 2020,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2020 英语二 · 小作文 · 为国际学生介绍历史遗迹并给参观提示",
    "directions": "Directions:\nSuppose you are planning a tour of a historical site for a group of international students. Write an email to\n1) tell them about the site, and\n2) give them some tips for the tour.\nPlease write your answer on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "为一群国际学生策划历史遗迹参观，写邮件介绍该遗迹并给出参观提示。",
    "keywords": [
      {
        "en": "historical site",
        "zh": "历史遗迹"
      },
      {
        "en": "cultural heritage",
        "zh": "文化遗产"
      },
      {
        "en": "a window into Chinese history",
        "zh": "了解中国历史的窗口"
      },
      {
        "en": "wear comfortable shoes",
        "zh": "穿舒适的鞋"
      },
      {
        "en": "book tickets in advance",
        "zh": "提前订票"
      },
      {
        "en": "follow the rules of the site",
        "zh": "遵守景区规定"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote、yingyuzhenti、cnies 三源均无字数要求（scorelab 亦称2020年应用文未注明字数）；石雷鹏讲义版本写有 'about 100 words' 与 'Do not write the address'，属少数版本，未采纳。署名句 cnies/yingyuzhenti 作 'Do not use your own name, use \"Li Ming\" instead.'，标点小差异。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2020-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2020-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2020-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2020_eng2_big",
    "year": 2020,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2020 英语二 · 大作文 · 某高校学生手机阅读目的调查饼图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "饼图，标题“某高校学生手机阅读目的调查”，四项合计100%：学习知识59.5%、消磨时间21.3%、获取信息17.0%、其他2.2%。",
    "keywords": [
      {
        "en": "mobile reading",
        "zh": "手机阅读"
      },
      {
        "en": "acquire knowledge",
        "zh": "学习知识"
      },
      {
        "en": "kill time",
        "zh": "消磨时间"
      },
      {
        "en": "obtain information",
        "zh": "获取信息"
      },
      {
        "en": "take up more than half",
        "zh": "占一半以上"
      },
      {
        "en": "fragmented reading",
        "zh": "碎片化阅读"
      }
    ],
    "confidence": "high",
    "verificationNote": "四个百分比经 cnies 配图、lazynote、scorelab 一致；石雷鹏讲义图表数据一致，但其范文误写为58%/28%/12%，以图为准。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2020-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2020-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2020-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2020-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2019_eng1_small",
    "year": 2019,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2019 英语一 · 小作文 · 回复国际志愿者关于“援助乡村小学”项目的咨询邮件",
    "directions": "51. Directions:\nSuppose you are working for the \"Aiding Rural Primary School\" project of your university. Write an email to answer the inquiry from an international student volunteer, specifying the details of the project.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name in the email. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "以本校“援助乡村小学”项目工作人员身份，回复一名国际学生志愿者的询问，具体说明项目细节（回复/介绍信）。",
    "keywords": [
      {
        "en": "Thank you for your inquiry about ...",
        "zh": "感谢您对……的咨询"
      },
      {
        "en": "rural primary school / underprivileged areas",
        "zh": "乡村小学/欠发达地区"
      },
      {
        "en": "volunteer teaching",
        "zh": "支教"
      },
      {
        "en": "The project aims to ...",
        "zh": "该项目旨在……"
      },
      {
        "en": "Should you have any further questions, ...",
        "zh": "如有其他问题，……"
      }
    ],
    "confidence": "high",
    "verificationNote": "新东方在线考后版本为回忆措辞（\"write a letter ... You need to specify\"），GitHub 版本为 \"Aiding Rural Primary Schools\"（复数）；采用懒笔记/英语真题/过级鸭一致的版本。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2019-english-one",
      "https://www.yingyuzhenti.com/papers/2019-english-one/writing",
      "https://kaoyan.koolearn.com/20181223/1032117.html",
      "https://www.guojiya.cn/exam/neem_2019_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2019_eng1_big",
    "year": 2019,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2019 英语一 · 大作文 · 途中（登山坚持）",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the picture below. In your essay, you should\n1) describe the picture briefly,\n2) interpret the implied meaning, and\n3) give your comments.\nYou should write neatly on the ANSWER SHEET. (20 points)",
    "visualDescription": "单幅黑白漫画，标题（图下文字）“途中”。山间小路上两名登山者：一人坐在地上/台阶上，双手托腮、表情痛苦，说“累了，我不爬了”；另一人背着双肩包、拄着拐杖，递给他一瓶水，说“别呀，休息一下再接着爬”。",
    "keywords": [
      {
        "en": "give up halfway",
        "zh": "半途而废"
      },
      {
        "en": "perseverance / persistence",
        "zh": "坚持、毅力"
      },
      {
        "en": "take a break and then carry on",
        "zh": "歇一歇再继续"
      },
      {
        "en": "mutual encouragement",
        "zh": "相互鼓励"
      },
      {
        "en": "the road to success is never smooth",
        "zh": "成功之路从不平坦"
      },
      {
        "en": "reach the summit of one's goal",
        "zh": "抵达目标的顶峰"
      }
    ],
    "confidence": "high",
    "verificationNote": "对话原文有两种版本：“累了，我不爬了 / 别呀，休息一下再接着爬”（懒笔记、新东方在线2019-11、中国教育在线/万学海文）与“累了，不想爬 / 别，休息一下接着爬”（新东方在线考后速评、GitHub）。采用前者。注意：过级鸭 2019 页面的中文图意（终点/起点）明显错误，未采信。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2019-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2019-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2019-english-one/writing",
      "https://kaoyan.koolearn.com/20191121/1059452_2.html",
      "https://kaoyan.koolearn.com/20181223/1032117.html",
      "https://kaoyan.eol.cn/shiti/yingyu/201901/t20190116_1641951.shtml",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json"
    ]
  },
  {
    "id": "real_2019_eng2_small",
    "year": 2019,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2019 英语二 · 小作文 · 为Smith教授策划城市交通辩论",
    "directions": "Directions:\nSuppose Professor Smith asked you to plan a debate on the theme of city traffic. Write him an email to\n1) suggest a specific topic with your reasons, and\n2) tell him about your arrangements.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead.\nDo not write your address. (10 points)",
    "visualDescription": "受Smith教授委托策划以城市交通为主题的辩论，写邮件提出具体辩题及理由，并告知相关安排。",
    "keywords": [
      {
        "en": "plan a debate on city traffic",
        "zh": "策划城市交通主题辩论"
      },
      {
        "en": "I would suggest the topic \"...\"",
        "zh": "我建议辩题为“……”"
      },
      {
        "en": "traffic congestion",
        "zh": "交通拥堵"
      },
      {
        "en": "restrict private cars",
        "zh": "限制私家车"
      },
      {
        "en": "The debate is scheduled to be held on ... in ...",
        "zh": "辩论定于……在……举行"
      },
      {
        "en": "two teams of four debaters",
        "zh": "两队各四名辩手"
      }
    ],
    "confidence": "high",
    "verificationNote": "lazynote 版本无 'Do not write your address.'；yingyuzhenti 与 cnies 均有，scorelab 亦称该句出现于2015—2019年，故保留。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2019-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2019-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2019-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2019_eng2_big",
    "year": 2019,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2019 英语二 · 大作文 · 某高校2013年和2018年本科毕业生去向柱状图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "复式柱状图，标题“某高校2013年和2018年本科毕业生去向统计”。纵轴0.0%–80.0%，间隔10%；实心柱=2013年，斜线柱=2018年。就业：68.1%→60.7%；升学：26.3%→34.0%；创业：1.3%→2.6%。",
    "keywords": [
      {
        "en": "career choices of graduates",
        "zh": "毕业生去向"
      },
      {
        "en": "pursue further study",
        "zh": "继续深造/升学"
      },
      {
        "en": "start one's own business",
        "zh": "自主创业"
      },
      {
        "en": "drop from ...% to ...%",
        "zh": "从……%降至……%"
      },
      {
        "en": "double",
        "zh": "翻倍"
      },
      {
        "en": "fierce competition in the job market",
        "zh": "就业市场竞争激烈"
      }
    ],
    "confidence": "high",
    "verificationNote": "六个数值经 cnies 配图、lazynote、石雷鹏讲义、scorelab 一致。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2019-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2019-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2019-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2019-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2018_eng1_small",
    "year": 2018,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2018 英语一 · 小作文 · 邀请全体外籍专家出席毕业典礼的邮件",
    "directions": "51. Directions:\nWrite an email to all international experts on campus inviting them to attend the graduation ceremony. In your email you should include time, place and other relevant information about the ceremony.\nYou should write about 100 words neatly on the ANSWER SHEET.\nDo not use your own name at the end of the email. Use \"Li Ming\" instead. (10 points)",
    "visualDescription": "给校内全体外籍专家写邮件，邀请他们出席毕业典礼，写明时间、地点及其他相关信息（邀请信）。",
    "keywords": [
      {
        "en": "On behalf of ..., I am writing to invite you to ...",
        "zh": "谨代表……邀请您……"
      },
      {
        "en": "graduation ceremony",
        "zh": "毕业典礼"
      },
      {
        "en": "be held at ... on ...",
        "zh": "于……在……举行"
      },
      {
        "en": "We would be greatly honored if you could ...",
        "zh": "若您能……我们将深感荣幸"
      },
      {
        "en": "Kindly confirm your attendance by ...",
        "zh": "请于……前确认是否出席"
      }
    ],
    "confidence": "high",
    "verificationNote": "各来源题面一致；GitHub 版本写作 \"include the time, the place\"，其余为 \"include time, place\"，差异极小。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2018-english-one",
      "https://www.yingyuzhenti.com/papers/2018-english-one/writing",
      "https://kaoyan.eol.cn/shiti/yingyu/201712/t20171224_1575726.shtml",
      "https://www.guojiya.cn/exam/neem_2018_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2018_eng1_big",
    "year": 2018,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2018 英语一 · 大作文 · 选课进行时",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the picture below. In your essay, you should\n1) describe the picture briefly,\n2) interpret the meaning, and\n3) give your comments.\nYou should write neatly on the ANSWER SHEET. (20 points)",
    "visualDescription": "单幅漫画，图下文字（标题）“选课进行时”。一名学生坐在电脑前看选课系统，左右两侧分别列出两类课程的特点：一侧为“知识新，重创新，有难度……”，另一侧为“给分高，易通过，作业少……”，学生在两者间犹豫。",
    "keywords": [
      {
        "en": "course selection system",
        "zh": "选课系统"
      },
      {
        "en": "be torn between A and B",
        "zh": "在A与B之间纠结"
      },
      {
        "en": "cutting-edge knowledge and innovation",
        "zh": "前沿知识与创新"
      },
      {
        "en": "utilitarian / grade-oriented mindset",
        "zh": "功利的、唯分数的心态"
      },
      {
        "en": "step out of one's comfort zone",
        "zh": "走出舒适区"
      },
      {
        "en": "long-term growth outweighs short-term ease",
        "zh": "长远成长重于一时轻松"
      }
    ],
    "confidence": "high",
    "verificationNote": "“选课进行时”及两组文字多源一致（中国教育在线/跨考、文都、GitHub、过级鸭）。哪组在左、哪组在右各来源说法不一，故未写左右；懒笔记 2018 大作文分页本次抓取失败，配图细节以 eol 与 GitHub 为准。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2018-english-one",
      "https://www.yingyuzhenti.com/papers/2018-english-one/writing",
      "https://kaoyan.eol.cn/shiti/yingyu/201712/t20171223_1575561.shtml",
      "https://kaoyan.eol.cn/shiti/yingyu/201712/t20171224_1575726.shtml",
      "https://www.guojiya.cn/exam/neem_2018_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json"
    ]
  },
  {
    "id": "real_2018_eng2_small",
    "year": 2018,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2018 英语二 · 小作文 · 取消行程向Smith教授致歉并另约见面",
    "directions": "Directions:\nSuppose you have to cancel your travel plan and will not be able to visit Professor Smith. Write him an email to\n1) apologize and explain the situation, and\n2) suggest a future meeting.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead.\nDo not write your address. (10 points)",
    "visualDescription": "因取消旅行计划无法拜访Smith教授，写邮件致歉并说明情况，同时提议日后见面。",
    "keywords": [
      {
        "en": "I am writing to sincerely apologize for ...",
        "zh": "我写信诚挚地为……致歉"
      },
      {
        "en": "cancel my travel plan",
        "zh": "取消旅行计划"
      },
      {
        "en": "due to an unexpected situation",
        "zh": "由于突发情况"
      },
      {
        "en": "reschedule our meeting",
        "zh": "重新安排见面时间"
      },
      {
        "en": "at your convenience",
        "zh": "在您方便的时候"
      },
      {
        "en": "I apologize for any inconvenience caused",
        "zh": "对造成的不便深表歉意"
      }
    ],
    "confidence": "high",
    "verificationNote": "",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2018-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2018-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2018-en2/",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2018_eng2_big",
    "year": 2018,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2018 英语二 · 大作文 · 2017年某市消费者选择餐厅关注因素饼图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "饼图，标题“2017年某市消费者选择餐厅时的关注因素”，共五项且合计100%：特色36.30%、服务26.80%、环境23.80%、价格8.40%、其他4.70%。右侧图例依次为服务、价格、环境、特色、其他。",
    "keywords": [
      {
        "en": "pie chart",
        "zh": "饼图"
      },
      {
        "en": "take up / account for ...%",
        "zh": "占……%"
      },
      {
        "en": "distinctive features (specialties)",
        "zh": "特色"
      },
      {
        "en": "dining experience",
        "zh": "就餐体验"
      },
      {
        "en": "price is no longer the top concern",
        "zh": "价格不再是首要考虑"
      },
      {
        "en": "rising living standards",
        "zh": "生活水平提高"
      }
    ],
    "confidence": "high",
    "verificationNote": "五个百分比经 cnies 配图、lazynote 图意、石雷鹏讲义图表、scorelab 四方一致。石雷鹏讲义的范文正文误写为服务27.4%/环境24.3%/价格7.3%，以图为准。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2018-english-two/section-iv-part-b/",
      "https://www.yingyuzhenti.com/papers/2018-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2018-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2018-wB-fig1.png",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2017_eng1_small",
    "year": 2017,
    "examType": "english_1",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2017 英语一 · 小作文 · 给新到任澳大利亚教授 James Cook 推荐本市景点的邮件",
    "directions": "51. Directions:\nYou are to write an email to James Cook, a newly-arrived Australian professor, recommending some tourist attractions in your city. Please give reasons for your recommendation.\nYou should write neatly on the ANSWER SHEET.\nDo not sign your own name at the end of the email. Use \"Li Ming\" instead.\nDo not write the address. (10 points)",
    "visualDescription": "给新到任的澳大利亚教授 James Cook 写邮件，推荐你所在城市的旅游景点并说明理由（推荐信）。",
    "keywords": [
      {
        "en": "I am writing to recommend ... to you",
        "zh": "我写信向您推荐……"
      },
      {
        "en": "tourist attraction / scenic spot",
        "zh": "旅游景点"
      },
      {
        "en": "be well worth a visit",
        "zh": "非常值得一游"
      },
      {
        "en": "time-honored history and culture",
        "zh": "悠久的历史文化"
      },
      {
        "en": "be conveniently located / easily accessible",
        "zh": "交通便利"
      },
      {
        "en": "I hope you enjoy your stay in our city",
        "zh": "祝您在我市过得愉快"
      }
    ],
    "confidence": "high",
    "verificationNote": "题意各来源一致。Directions 采用懒笔记/英语真题/过级鸭一致的版本（recommending some tourist attractions）；新东方网 2016-12-24 考后回忆版有拼写错误；GitHub 语料库引用的另一回忆版写作 \"recommend one of the tourist attractions ... about 100 words\"，与多数来源不符，未采信。注意本年小作文原题未写 \"about 100 words\"（按多数来源）。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2017-english-one",
      "https://www.yingyuzhenti.com/papers/2017-english-one/writing",
      "http://kaoyan.xdf.cn/201612/10592135.html",
      "https://www.guojiya.cn/exam/neem_2017_1",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2017_eng1_big",
    "year": 2017,
    "examType": "english_1",
    "category": "big_essay",
    "subType": "图画大作文",
    "title": "2017 英语一 · 大作文 · 有书与读书（双幅漫画）",
    "directions": "52. Directions:\nWrite an essay of 160-200 words based on the following pictures. In your essay, you should\n1) describe the pictures briefly,\n2) interpret the meaning, and\n3) give your comments.\nYou should write neatly on the ANSWER SHEET. (20 points)",
    "visualDescription": "左右两幅对比漫画，图题/图下文字为“有书”与“读书”。左图：一人靠坐（仰靠）在椅子上，面前/身后是塞满书的书架，对话框：“我有这么多书！”（神情自满，并未读书）。右图：另一人坐在书桌前读书，桌上只有少量书，对话框：“我争取今年读完20本书。”",
    "keywords": [
      {
        "en": "possessing books vs. reading books",
        "zh": "有书与读书"
      },
      {
        "en": "take pride in one's book collection",
        "zh": "以藏书为傲"
      },
      {
        "en": "actions speak louder than words",
        "zh": "行动胜于空谈"
      },
      {
        "en": "set a concrete and feasible goal",
        "zh": "制定具体可行的目标"
      },
      {
        "en": "translate intention into action",
        "zh": "把意愿付诸行动"
      },
      {
        "en": "broaden one's horizons",
        "zh": "开阔眼界"
      }
    ],
    "confidence": "high",
    "verificationNote": "画面主体（左藏书自满、右计划一年读20本书、标题“有书/读书”）多源一致。左图人物原话各来源略有出入：多数（武汉学院考生采访、懒笔记、名校题库摘录）为“我有这么多书”，GitHub 语料库写作“我搜集的书真多！”——取多数版本，原图逐字文本未能见到原图核对。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/paper/2017-english-one",
      "https://english-exam.lazynote.cn/kaoyan/sections/2017-english-one/section3-part-b/",
      "https://www.yingyuzhenti.com/papers/2017-english-one/writing",
      "http://news.whxy.edu.cn/info/1003/1023.htm",
      "https://kaoyan.xdf.cn/201612/10592307.html",
      "https://raw.githubusercontent.com/IKTNF/kaoyan-english-writing-corpus/main/data/00-index.json",
      "https://scorelab.seelf.cn/content/kaoyan-english-1-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2017_eng2_small",
    "year": 2017,
    "examType": "english_2",
    "category": "small_essay",
    "subType": "书信小作文",
    "title": "2017 英语二 · 小作文 · 回复Williams教授接受中国文化讲座邀请",
    "directions": "Directions:\nSuppose you are invited by Professor Williams to give a presentation about Chinese culture to a group of international students. Write a reply to\n1) accept the invitation, and\n2) introduce the key points of your presentation.\nYou should write about 100 words on the ANSWER SHEET.\nDo not use your own name. Use \"Li Ming\" instead.\nDo not write your address. (10 points)",
    "visualDescription": "回信接受Williams教授的邀请，为国际学生做中国文化主题报告，并介绍报告要点。",
    "keywords": [
      {
        "en": "I am honored to accept your kind invitation",
        "zh": "我很荣幸接受您的盛情邀请"
      },
      {
        "en": "give a presentation on Chinese culture",
        "zh": "做关于中国文化的报告"
      },
      {
        "en": "key points of my presentation",
        "zh": "我报告的要点"
      },
      {
        "en": "traditional festivals and customs",
        "zh": "传统节日与习俗"
      },
      {
        "en": "time-honored history",
        "zh": "悠久的历史"
      },
      {
        "en": "Please let me know if any adjustment is needed",
        "zh": "如需调整请告知"
      }
    ],
    "confidence": "high",
    "verificationNote": "题干仅写 'a reply'，未说明是信件还是邮件，按书信小作文归类。英语二写作实为 Section IV（Section III 为翻译）。",
    "sources": [
      "https://english-exam.lazynote.cn/kaoyan/sections/2017-english-two/section-iv-part-a/",
      "https://www.yingyuzhenti.com/papers/2017-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2017-en2/",
      "https://static.zmxiaodao.com/downloads/2017-eng2.pdf?v=d77540e78b",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  },
  {
    "id": "real_2017_eng2_big",
    "year": 2017,
    "examType": "english_2",
    "category": "big_essay",
    "subType": "图表大作文",
    "title": "2017 英语二 · 大作文 · 2013-2015年我国博物馆数量和参观人数折线图",
    "directions": "Directions:\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)",
    "visualDescription": "折线图，标题“2013-2015年我国博物馆数量和参观人数”。横轴：2013年、2014年、2015年；纵轴 0–10000，刻度间隔 2000。两条折线：①博物馆数量（家，菱形标记）：2013年4165、2014年4510、2015年4692；②参观人数（十万人次，方形标记）：2013年6378、2014年7177、2015年7811。两者均逐年上升。",
    "keywords": [
      {
        "en": "line chart",
        "zh": "折线图"
      },
      {
        "en": "the number of museums / museum visitors",
        "zh": "博物馆数量/参观人数"
      },
      {
        "en": "rise steadily from ... to ...",
        "zh": "从……稳步上升到……"
      },
      {
        "en": "cultural consumption",
        "zh": "文化消费"
      },
      {
        "en": "free admission to museums",
        "zh": "博物馆免费开放"
      },
      {
        "en": "enrich one's spiritual life",
        "zh": "丰富精神生活"
      }
    ],
    "confidence": "medium",
    "verificationNote": "六个数值来自 zmxiaodao 真题 PDF 与石雷鹏《写作讲义》两份来源一致（讲义写作 4.165/7.811 等千分位形式）；eol 王江涛解析另证 6378 与 4692。但 cnies 所载配图与 scorelab 称图中未标数值（仅可按纵轴估读，约4200→4500→4600、6400→7200→7800），因此“原卷是否标注数据”存在分歧；另有解析文章将2015年博物馆数写作4697、个别范文将两组数据对调，均视为笔误。lazynote 本题页面抓取失败，directions 用 yingyuzhenti/cnies/PDF 交叉核对。",
    "sources": [
      "https://www.yingyuzhenti.com/papers/2017-english-two/writing",
      "https://bu.cnies.org/posts/graduate-entrance/english/real/en2/2017-en2/",
      "https://gastigado.cnies.org/d/BrushUP/en-en2-2017-wB-fig1.png",
      "https://static.zmxiaodao.com/downloads/2017-eng2.pdf?v=d77540e78b",
      "https://www.yeyulingfeng.com/wendang/401977.html",
      "https://kaoyan.eol.cn/shiti/yingyu/201612/t20161224_1478850.shtml",
      "https://scorelab.seelf.cn/content/kaoyan-english2-2015-2026-writing-topics"
    ]
  }
]

export const ESSAY_RUBRIC = {
  "version": "2023年起（含2025、2026年）教育部教育考试院《全国硕士研究生招生考试英语（一）/英语（二）考试大纲（非英语专业）》“写作”评分标准；英一、英二评分原则与各档描述文字完全相同，仅B节分值区间与词数不同",
  "general": {
    "english_1": [
      "（1）一般评分标准适用于A、B两节。但根据两节不同的考查要点，评分时应有不同的侧重点。",
      "A节作文的评分重点在于内容要点的覆盖、文章的组织连贯性、语言的准确性、文体格式和语体的恰当性。对语法结构和词汇多样性的要求将根据具体试题做调整。",
      "B节作文的评分重点在于内容要点的覆盖和阐述、文章的组织连贯性、语法结构和词汇的多样性及语言的准确性。",
      "允许在作文中使用指导语或提示信息中的个别关键词语，但使用其中部分或整个语句的，将被酌情扣分。",
      "（2）评分时，先根据文章的内容和语言确定其所属档次，然后按该档次的要求来给分。",
      "（3）A节作文的词数要求是100词左右；B节作文的词数要求是160~200词。文章长度不符合要求的，酌情扣分。",
      "（4）拼写与标点符号是反映语言准确性的一个方面。评分时，要视其对交际的影响程度予以考虑。英、美拼写及词汇用法均可接受。",
      "（5）如书写较差，以致影响读者理解，将分数降低一个档次。"
    ],
    "english_2": [
      "（1）一般评分标准适用于A、B两节。但根据两节不同的考查要点，评分时应有不同的侧重点。",
      "A节作文的评分重点在于内容要点的覆盖、文章的组织连贯性、语言的准确性、文体格式和语体的恰当性。对语法结构和词汇多样性的要求将根据具体试题做调整。",
      "B节作文的评分重点在于内容要点的覆盖和阐述、文章的组织连贯性、语法结构和词汇的多样性及语言的准确性。",
      "允许在作文中使用指导语或提示信息中的个别关键词语，但使用其中部分或整个语句的，将被酌情扣分。",
      "（2）评分时，先根据文章的内容和语言确定其所属档次，然后按该档次的要求来给分。",
      "（3）A节作文的词数要求是100词左右；B节作文的词数要求是150词左右。文章长度不符合要求的，酌情扣分。",
      "（4）拼写与标点符号是反映语言准确性的一个方面。评分时，要视其对交际的影响程度予以考虑。英、美拼写及词汇用法均可接受。",
      "（5）如书写较差，以致影响读者理解，将分数降低一个档次。"
    ]
  },
  "small_essay": {
    "maxScore": 10,
    "tiers": [
      {
        "tier": "第五档",
        "range": "9~10",
        "criteria": [
          "很好地完成了试题规定的任务：",
          "包含并有效阐述所有内容要点；",
          "使用了丰富的语法结构和词汇；",
          "语法结构和词汇准确，错误极少；",
          "有效地使用了多种衔接手段，内容连贯、流畅，层次清晰；",
          "文体格式和语体恰当贴切。",
          "对目标读者完全产生了预期的效果。"
        ]
      },
      {
        "tier": "第四档",
        "range": "7~8",
        "criteria": [
          "较好地完成了试题规定的任务：",
          "包含所有内容要点，少数要点未能有效阐述；",
          "使用了较丰富的语法结构和词汇；",
          "语言基本准确，只有在试图使用较复杂结构或较高级词汇时才有个别错误；",
          "比较有效地使用了一些衔接手段，内容较连贯，层次较清晰；",
          "文体格式和语体较恰当。",
          "对目标读者产生了预期的效果。"
        ]
      },
      {
        "tier": "第三档",
        "range": "5~6",
        "criteria": [
          "基本完成了试题规定的任务：",
          "虽漏掉一些内容，但包含多数内容要点；",
          "语法结构和词汇基本满足任务的需求；",
          "存在一些语法结构或词汇错误，但基本不影响理解；",
          "使用了简单的衔接手段，内容基本连贯，层次基本清晰；",
          "文体格式和语体基本合理。",
          "对目标读者基本产生了预期的效果。"
        ]
      },
      {
        "tier": "第二档",
        "range": "3~4",
        "criteria": [
          "未能按要求完成试题规定的任务：",
          "漏掉或未能有效阐述一些内容要点，写了一些无关内容；",
          "语法结构单调，词汇有限；",
          "存在较多语法结构或词汇错误，影响理解；",
          "未采用必要的衔接手段，内容缺乏连贯性；",
          "文体格式和语体不恰当。",
          "未能清楚地把信息传达给读者。"
        ]
      },
      {
        "tier": "第一档",
        "range": "1~2",
        "criteria": [
          "未完成试题规定的任务：",
          "明显遗漏主要内容，写了许多不相关的内容；",
          "语法结构很单调，词汇很有限；",
          "语言错误很多，内容很难理解；",
          "未使用任何衔接手段，内容不连贯，缺少组织、分段；",
          "无文体格式和语体概念。",
          "未能把信息传达给读者。"
        ]
      },
      {
        "tier": "零档",
        "range": "0",
        "criteria": [
          "所传达的信息或所用语言太少，无法评价；内容与要求无关或无法辨认。"
        ]
      }
    ]
  },
  "big_essay_english_1": {
    "maxScore": 20,
    "tiers": [
      {
        "tier": "第五档",
        "range": "17~20",
        "criteria": [
          "很好地完成了试题规定的任务：",
          "包含并有效阐述所有内容要点；",
          "使用了丰富的语法结构和词汇；",
          "语法结构和词汇准确，错误极少；",
          "有效地使用了多种衔接手段，内容连贯、流畅，层次清晰；",
          "文体格式和语体恰当贴切。",
          "对目标读者完全产生了预期的效果。"
        ]
      },
      {
        "tier": "第四档",
        "range": "13~16",
        "criteria": [
          "较好地完成了试题规定的任务：",
          "包含所有内容要点，少数要点未能有效阐述；",
          "使用了较丰富的语法结构和词汇；",
          "语言基本准确，只有在试图使用较复杂结构或较高级词汇时才有个别错误；",
          "比较有效地使用了一些衔接手段，内容较连贯，层次较清晰；",
          "文体格式和语体较恰当。",
          "对目标读者产生了预期的效果。"
        ]
      },
      {
        "tier": "第三档",
        "range": "9~12",
        "criteria": [
          "基本完成了试题规定的任务：",
          "虽漏掉一些内容，但包含多数内容要点；",
          "语法结构和词汇基本满足任务的需求；",
          "存在一些语法结构或词汇错误，但基本不影响理解；",
          "使用了简单的衔接手段，内容基本连贯，层次基本清晰；",
          "文体格式和语体基本合理。",
          "对目标读者基本产生了预期的效果。"
        ]
      },
      {
        "tier": "第二档",
        "range": "5~8",
        "criteria": [
          "未能按要求完成试题规定的任务：",
          "漏掉或未能有效阐述一些内容要点，写了一些无关内容；",
          "语法结构单调，词汇有限；",
          "存在较多语法结构或词汇错误，影响理解；",
          "未采用必要的衔接手段，内容缺乏连贯性；",
          "文体格式和语体不恰当。",
          "未能清楚地把信息传达给读者。"
        ]
      },
      {
        "tier": "第一档",
        "range": "1~4",
        "criteria": [
          "未完成试题规定的任务：",
          "明显遗漏主要内容，写了许多不相关的内容；",
          "语法结构很单调，词汇很有限；",
          "语言错误很多，内容很难理解；",
          "未使用任何衔接手段，内容不连贯，缺少组织、分段；",
          "无文体格式和语体概念。",
          "未能把信息传达给读者。"
        ]
      },
      {
        "tier": "零档",
        "range": "0",
        "criteria": [
          "所传达的信息或所用语言太少，无法评价；内容与要求无关或无法辨认。"
        ]
      }
    ]
  },
  "big_essay_english_2": {
    "maxScore": 15,
    "tiers": [
      {
        "tier": "第五档",
        "range": "13~15",
        "criteria": [
          "很好地完成了试题规定的任务：",
          "包含并有效阐述所有内容要点；",
          "使用了丰富的语法结构和词汇；",
          "语法结构和词汇准确，错误极少；",
          "有效地使用了多种衔接手段，内容连贯、流畅，层次清晰；",
          "文体格式和语体恰当贴切。",
          "对目标读者完全产生了预期的效果。"
        ]
      },
      {
        "tier": "第四档",
        "range": "10~12",
        "criteria": [
          "较好地完成了试题规定的任务：",
          "包含所有内容要点，少数要点未能有效阐述；",
          "使用了较丰富的语法结构和词汇；",
          "语言基本准确，只有在试图使用较复杂结构或较高级词汇时才有个别错误；",
          "比较有效地使用了一些衔接手段，内容较连贯，层次较清晰；",
          "文体格式和语体较恰当。",
          "对目标读者产生了预期的效果。"
        ]
      },
      {
        "tier": "第三档",
        "range": "7~9",
        "criteria": [
          "基本完成了试题规定的任务：",
          "虽漏掉一些内容，但包含多数内容要点；",
          "语法结构和词汇基本满足任务的需求；",
          "存在一些语法结构或词汇错误，但基本不影响理解；",
          "使用了简单的衔接手段，内容基本连贯，层次基本清晰；",
          "文体格式和语体基本合理。",
          "对目标读者基本产生了预期的效果。"
        ]
      },
      {
        "tier": "第二档",
        "range": "4~6",
        "criteria": [
          "未能按要求完成试题规定的任务：",
          "漏掉或未能有效阐述一些内容要点，写了一些无关内容；",
          "语法结构单调，词汇有限；",
          "存在较多语法结构或词汇错误，影响理解；",
          "未采用必要的衔接手段，内容缺乏连贯性；",
          "文体格式和语体不恰当。",
          "未能清楚地把信息传达给读者。"
        ]
      },
      {
        "tier": "第一档",
        "range": "1~3",
        "criteria": [
          "未完成试题规定的任务：",
          "明显遗漏主要内容，写了许多不相关的内容；",
          "语法结构很单调，词汇很有限；",
          "语言错误很多，内容很难理解；",
          "未使用任何衔接手段，内容不连贯，缺少组织、分段；",
          "无文体格式和语体概念。",
          "未能把信息传达给读者。"
        ]
      },
      {
        "tier": "零档",
        "range": "0",
        "criteria": [
          "所传达的信息或所用语言太少，无法评价；内容与要求无关或无法辨认。"
        ]
      }
    ]
  },
  "wordCounts": {
    "english_1": {
      "small": "约100词（标点符号不计算在内）",
      "big": "160~200词（标点符号不计算在内）"
    },
    "english_2": {
      "small": "约100词（标点符号不计算在内）",
      "big": "约150词（标点符号不计算在内）；评分原则表述为“150词左右”"
    }
  },
  "sources": [
    "https://m.juyingonline.com/upload/202209/21/202209211109069702.pdf",
    "https://m.juyingonline.com/upload/202209/21/202209211109544022.pdf",
    "http://sc.kaoyan365.cn/sckybk/sckyyy/40224.html",
    "https://www.educity.cn/mba/5366723.html",
    "https://doc.kmf.com/datum/af/f4/aff449ed19f539fe9936e590a413dd1f.pdf",
    "https://kaoyan.eol.cn/kao_shi_da_gang/yingyu/202412/t20241204_2644742.shtml",
    "https://zhuanlan.zhihu.com/p/1962534640964309503"
  ]
}

export interface EssayWordCountRule {
  label: string
  officialMin: number
  officialMax: number
  softUnderMin: number
  severeUnderMin: number
  softOverMax: number
}

/** 满分：小作文 10 分；大作文英一 20 分、英二 15 分 */
export function getEssayMaxScore(examType: EssayExamType | 'both', category: EssayCategory): number {
  if (category === 'small_essay') return 10
  return examType === 'english_2' ? 15 : 20
}

/** 官方大纲词数要求：A节约100词；B节英一160~200词、英二约150词 */
export function getEssayWordCountRule(
  examType: EssayExamType | 'both',
  category: EssayCategory
): EssayWordCountRule {
  if (category === 'small_essay') {
    return {
      label: '约 100 词',
      officialMin: 90,
      officialMax: 120,
      softUnderMin: 80,
      severeUnderMin: 60,
      softOverMax: 145,
    }
  }
  if (examType === 'english_2') {
    return {
      label: '约 150 词',
      officialMin: 140,
      officialMax: 175,
      softUnderMin: 125,
      severeUnderMin: 95,
      softOverMax: 220,
    }
  }
  return {
    label: '160~200 词',
    officialMin: 160,
    officialMax: 200,
    softUnderMin: 145,
    severeUnderMin: 115,
    softOverMax: 240,
  }
}

export function getEssayRubricTiers(examType: EssayExamType | 'both', category: EssayCategory): EssayRubricTier[] {
  if (category === 'small_essay') return ESSAY_RUBRIC.small_essay.tiers as EssayRubricTier[]
  return (examType === 'english_2' ? ESSAY_RUBRIC.big_essay_english_2.tiers : ESSAY_RUBRIC.big_essay_english_1.tiers) as EssayRubricTier[]
}

/** 按分数定位官方档次（第五档最高，第一档最低非零档，零档为0分） */
export function getEssayTierForScore(score: number, examType: EssayExamType | 'both', category: EssayCategory): EssayRubricTier {
  const tiers = getEssayRubricTiers(examType, category)
  const maxScore = getEssayMaxScore(examType, category)
  const clamped = Math.max(0, Math.min(maxScore, Number.isFinite(score) ? score : 0))
  if (clamped <= 0) {
    return tiers.find((t) => t.tier === '零档') || tiers[tiers.length - 1]
  }
  const rounded = clamped < 1 ? 1 : Math.round(clamped)
  for (const t of tiers) {
    const [lo, hi] = t.range.split('~').map(Number)
    if (hi === undefined ? rounded === lo : rounded >= lo && rounded <= hi) return t
  }
  return rounded >= maxScore ? tiers[0] : (tiers.find((t) => t.tier === '第一档') || tiers[tiers.length - 1])
}

/** 分数钳制到合法区间 [0, maxScore]（精度 0.5 分）并绑定官方大纲档次 */
export function normalizeEssayScore(
  rawScore: number,
  examType: EssayExamType | 'both',
  category: EssayCategory
): { score: number; maxScore: number; tier: EssayRubricTier; tierLabel: string } {
  const maxScore = getEssayMaxScore(examType, category)
  const safeRaw = Number.isFinite(rawScore) ? rawScore : 0
  const clamped = Math.max(0, Math.min(maxScore, safeRaw))
  const score = Math.round(clamped * 2) / 2
  const tier = getEssayTierForScore(score, examType, category)
  return {
    score,
    maxScore,
    tier,
    tierLabel: `${tier.tier} (${tier.range}分)`,
  }
}

/** 生成给 AI 阅卷用的评分标准文本（含分节考查侧重点与词数要求） */
export function formatRubricForPrompt(examType: EssayExamType | 'both', category: EssayCategory): string {
  const exam = examType === 'english_2' ? 'english_2' : 'english_1'
  const general = ESSAY_RUBRIC.general[exam].join('\n')
  const wordRule = getEssayWordCountRule(exam, category)
  const focusNote =
    category === 'small_essay'
      ? '本节为 A 节小作文（应用文，满分 10 分，词数要求：约 100 词）：评分重点在于内容要点覆盖、组织连贯性、语言准确性、文体格式与语体恰当性；不强求复杂长难句堆积，切忌漏要点或称呼/落款格式错误。'
      : `本节为 B 节大作文（${exam === 'english_2' ? '英语二图表/文字情景写作，满分 15 分' : '英语一图画/图表写作，满分 20 分'}，词数要求：${wordRule.label}）：评分重点在于内容要点的覆盖和阐述、文章的组织连贯性、语法结构和词汇的多样性及语言的准确性。`
  const tiers = getEssayRubricTiers(examType, category)
    .map((t) => `${t.tier}（${t.range}分）：${t.criteria.join('')}`)
    .join('\n')
  return `【本节考查侧重与词数】\n${focusNote}\n\n【档次说明】\n第五档为最高分档，第一档为最低非零档，零档为 0 分，严禁混淆档次顺序。\n\n【一般评分原则】\n${general}\n\n【各档次标准（满分 ${getEssayMaxScore(examType, category)} 分）】\n${tiers}`
}
