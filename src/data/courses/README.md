# 课堂学习课程数据（`/learn`）

课堂学习模块完全由本目录的数据驱动：页面 `src/pages/Learn.tsx` 只负责播放，不写死任何课程内容。

```
src/data/courses/
├── schema.ts          # 类型定义（唯一的结构来源）
├── syllabus.ts        # 考试大纲考点表 + 超纲词（内容边界）
├── index.ts           # 课程注册表 COURSES + 工具函数
├── dsLinearList.ts    # 数据结构 · 线性表（4 课时）
├── dsStackQueue.ts    # 数据结构 · 栈、队列和数组（4 课时）
├── dsBasics.ts / dsString.ts / dsTree.ts / dsGraph.ts / dsSearch.ts / dsSort.ts
│                      # 数据结构其余章节（覆盖 408 大纲 57/57 考点）
├── calcLimit.ts / calcDerivative.ts / calcIntegral.ts
│                      # 高等数学前三章（覆盖 ca.1–ca.3 共 20 个考点）
└── README.md
```

## 结构

```
Course（课程，如「数据结构」）
└── Chapter（章节，如「线性表」）  status: 'ready' | 'soon'
    └── Lesson（课时，如「顺序表」）  minutes / goal / examLink
        └── LessonStep[]（一页一页播放的步骤）
```

| 步骤 `kind` | 用途 | 关键字段 |
| --- | --- | --- |
| `explain` | 讲解 | `body`，可选 `callout: { tone: 'tip' \| 'warn', text }` |
| `figure` | 图示 / 代码 | `figure`：`array`（顺序存储格子）、`linked`（链表结点，支持头结点、双向、循环、指针标签）、`code`（代码块）；`caption`、`body` |
| `example` | 例题，分步揭晓 | `problem`、`steps[]`（每次点一下多显示一步）、`answer` |
| `quiz` | 即时小测 | `mode: 'choice'`：`options[]` + `answer`（下标从 0 开始）；`mode: 'fill'`：`accept[]`（比对时忽略空白和大小写）；都要写 `explanation` |
| `summary` | 小结 | `points[]`，可选 `body`（适合放对比表格） |

所有文本字段都是 Markdown，支持 KaTeX（`$...$`、`$$...$$`）、GFM 表格和代码块，用的是全站同一个 `MarkdownRenderer`。
在 TS 字符串里写 LaTeX 反斜杠要双写（`\\frac`）；模板字符串里的反引号写成 `` \` ``。

### 只讲考纲内容 `syllabus`

每节课必须用 `syllabus: ['ds.2.2.1', ...]` 标注它讲的大纲考点（id 见 `syllabus.ts`）。课程只讲考试大纲内的知识，大纲外的拓展一律不写。

```bash
npm run check:courses            # 检查 + 打印每个考点被哪些课覆盖
npm run check:courses -- --quiet # 只打印问题
```

- 失败：已上线课时没标考点、考点 id 不存在或不属于本科目、课文里出现 `error` 级超纲词（如跳表、线段树、留数）。
- 提示：`warn` 级超纲词（确认只是一句带过可保留）、尚无课程的考点。
- 页面上，课时顶部显示对应考点，课程目录显示「大纲考点 已覆盖/总数」。
- 数学考点用 `exams` 标出适用卷种（如曲率只考数一、数二）。
- 每年新版大纲出来后，逐条核对 `syllabus.ts` 再跑一次检查。

### 相关真题 `examLink`

```ts
examLink: {
  domain: 'cs_408',          // 或 'math'
  subject: '数据结构',        // 对应真题的 subject
  chapterAll: ['线性表'],     // chapter 必须全部包含
  chapterAny: ['顺序', '数组'], // 可选：chapter 至少包含其一
  quizKeyword: '顺序表',      // 可选：「去刷题中心练」跳转 /quiz?subject=&keyword=
}
```

点「相关真题」时才按需加载真题库（与刷题中心共用 chunk），按 `ALL_EXAM_PAPERS` 中真题的 `subject` + `chapter` 标签筛选，用刷题中心现成的 `RelatedChainQuizModal` 逐题作答。

## 新增一门课 / 一个章节

1. 新建 `src/data/courses/<名字>.ts`，导出一个 `Chapter`（参照 `dsLinearList.ts`）。
2. 在 `index.ts` 的 `COURSES` 中，把对应的 `soon('id', '标题')` 占位替换为新章节；新课程就追加一个 `Course`。
3. 约定：
   - 每课 6–10 步，至少 2 道例题和 2 道小测，最后一步是小结。
   - 同一门课内 `lesson.id` 不能重复（URL 是 `/learn/<courseId>/<lessonId>`）；同一课内 `step.id` 不能重复（小测结果按它记录）。
   - 课程内容须为自行编写，不得照抄受版权保护的教材原文。
4. 标注 `syllabus` 考点，运行 `npm run check:courses` 和 `npx tsc -b`，再打开 `/learn` 走一遍。

## 进度

进度存于 `localStorage` 的 `coreforge_learn_progress_v1`（每课的当前步、最远步、是否完成、小测首次作答对错，以及上次学习的课时）。服务端暂无通用课时进度接口，因此没有云端同步。
