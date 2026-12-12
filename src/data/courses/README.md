# 课堂学习课程数据（`/learn`）

课堂学习模块完全由本目录的数据驱动：页面 `src/pages/Learn.tsx` 只负责播放，不写死任何课程内容。

```
src/data/courses/
├── schema.ts          # 类型定义（唯一的结构来源）
├── index.ts           # 课程注册表 COURSES + 工具函数
├── dsLinearList.ts    # 试点章节：数据结构 · 线性表（4 课时）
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
4. 运行 `npx tsc -b` 检查类型，再打开 `/learn` 走一遍。

## 进度

进度存于 `localStorage` 的 `coreforge_learn_progress_v1`（每课的当前步、最远步、是否完成、小测首次作答对错，以及上次学习的课时）。服务端暂无通用课时进度接口，因此没有云端同步。
