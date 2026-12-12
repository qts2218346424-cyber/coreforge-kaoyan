# 课堂学习课程数据（`/learn`）

课堂学习是整合后的唯一学习模块：入口为 `/learn`，课时地址为
`/learn/:courseId/:lessonId`。学习中心只保留跳转入口；旧
`/study?tab=courses&course=...&lesson=...` 深链会自动跳转到对应讲次。

## 两层数据模型

```text
src/data/courses/
├── types.ts              # 结构化讲次源数据：目标 / 讲义 / 例题 / 练习 / 小结 / 资源
├── dataStructure.ts      # 408 数据结构
├── computerOrganization.ts
├── operatingSystem.ts
├── computerNetwork.ts
├── math.ts               # 数学一
├── english.ts            # 考研英语
├── politics.ts           # 考研政治（六大板块）
├── resources.ts          # 66 条公开免费资源链接与许可标注
├── dsLinearList.ts       # 线性表图示 / 代码步骤素材（已并入数据结构讲次）
├── schema.ts             # 课堂播放器步骤模型
└── index.ts              # 唯一注册表 + 源讲次到播放器步骤的适配层
```

内容维护只改各科源数据文件。`index.ts` 在运行时把一讲重组为播放器步骤：

```text
学习目标 → 讲义讲解（按二级标题拆步）→ 例题（解析分段揭晓）
→ 随堂练习（单选 / 多选即时判分）→ 小结与易错点 → 延伸免费资源
```

线性表只保留一套讲次：以数据结构第 2 章讲义为正文，试点实现中的
顺序表、链表图示与代码步骤插入对应讲次，不再并存第二套定义、例题和小测。

## 新增或续更讲次

1. 在对应科目源文件中找到章节，把讲次 `status` 改为 `ready` 并补齐
   `objectives`、`contentMd`、`examples`、`exercises`、`summary`、
   `pitfalls`、`resourceIds`。
2. 新科目才需要在 `index.ts` 的 `SOURCE_COURSES` 注册；已有科目新增章节
   只加源数据。
3. 讲次 `id` 发布后不要改名，本地进度以课程 id + 讲次 id 为键。
4. 多选题在练习中填写 `answerIndices`（全部正确下标），`answerIndex`
   填第一个正确项；播放器会按多选判分。
5. 未写章节保持 `coming_soon`，目录页显示“待更新”，不冒充完成。
6. 内容须自行编写；外部资源只放链接并逐条标注许可，不复制他人讲义正文。

## 相关真题与问老师

讲次可在 `index.ts` 的 `EXAM_LINKS` 中配置相关真题匹配规则。真题库按需
加载，408 / 数学使用综合真题库，英语使用英语真题库；政治目前没有可按
知识点可靠匹配的整卷真题库，因此不挂假入口。「问老师」复用全局
`open-ai-assistant` 事件，并携带课程、章节、讲次与当前步骤内容。

## 进度

统一进度存于 `localStorage` 的 `coreforge_learn_progress_v1`，记录每讲
当前步、最远步、完成状态、小测首次作答与上次学习讲次。读取时会迁移
整合前线性表试点和系统课程的本地完成记录。服务端暂无通用课时进度接口，
云端同步为后续工作。
