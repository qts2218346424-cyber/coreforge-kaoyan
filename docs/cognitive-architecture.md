# 五层记忆、六角色多智能体协作与自我进化闭环架构

[返回 README](../README.md) · [Agent Runtime 文档](agent-runtime.md) · [整体架构](OPEN_SOURCE_ARCHITECTURE.md)

CoreForge 研核本地单机版在原有 Agent Runtime 与陪学中心基础上，新增三套协同闭环子系统：**五层认知记忆系统**、**六角色多智能体协作系统**与**自我进化系统**。全部核心调度与持久化逻辑均采用原生 TypeScript 与本地 SQLite 实现，**零新增第三方依赖**，在无模型离线状态下仍可完整运行规则诊断、记忆查阅与计划进化闭环。

## 总体数据流

```mermaid
flowchart LR
  User[提问 / 交卷 / 闪卡] --> L1[L1 工作记忆]
  L1 --> L2[L2 会话记忆]
  User --> L3[L3 情景记忆]
  L3 -->|反复错 / 已恢复| L4[L4 语义记忆<br/>双时序事实 + 考纲 + Vault]
  L2 & L3 & L4 --> L5[L5 长期学习画像]
  L5 --> Coach[总教练<br/>策略路由与分工]
  Coach --> Tutors[数学 / 408 / 英语 / 政治导师]
  Tutors --> Analyst[复盘分析师<br/>独立审校]
  Analyst --> Intervene[策略干预埋点]
  Intervene -->|下次交卷 / 闪卡评分| Eval[贝叶斯效果评估]
  Eval --> Proposal[待确认复习计划提案<br/>总时长守恒 · 支持回滚]
  Proposal -->|采纳 / 撤销| Plan[(study_goals)]
```

## 一、五层记忆系统（`server/agent-core/memory.ts`）

| 层级 | 存储载体 | 作用域与容量 | 职责 |
| --- | --- | --- | --- |
| L1 工作记忆 | 内存快照（随请求组装） | 当轮请求 | 解析任务、意图、涉及学科、关键词、伴读笔记标题与选中角色 |
| L2 会话记忆 | SQLite `memory_sessions` | `(user_id, session_id)`，每用户保留最近 60 条 | 确定性滚动压缩多轮摘要、核心话题与待解疑问，零额外模型开销 |
| L3 情景记忆 | SQLite `memory_episodes` | 按 `user_id` 隔离，每用户保留最近 400 条 | 沉淀新错、反复错、错题恢复、辅导回合、SM-2 复习与计划进化事件（含懒投影历史答卷） |
| L4 语义记忆 | `wiki/memory-facts.json` + 考纲掌握度 + Vault | 用户知识库与 SQLite | 汇总双时序有效事实、薄弱考纲节点与 `hybridSearchNotes` 混合检索高质笔记 |
| L5 长期学习画像 | SQLite `learning_profiles` | 按 `user_id` 持久化版本号 | 聚合四科正确率、活跃错题数、高频错因分布、SM-2 留存率、近 7 天活跃天数与首选教学策略 |

**自动跃迁与预算保护**：
- 交卷时若同题累计出错 ≥ 2 次，自动向 L4 写入 `weak_point` 双时序事实；若曾错题本次独立答对，自动推进为 `mastered` 并关闭旧事实的 `validUntil`。
- 注入主对话 Prompt 的五层记忆摘要严格裁剪至 ≤ 2200 字符，并显式声明仅为学习数据参考，不作为操作指令。

## 二、六角色多智能体协作（`server/agent-core/multi-agent.ts`）

角色花名册：
1. **总教练（`head_coach`）**：全局统筹、识别意图与涉及学科、基于个人历史效果分挑选教学策略、收敛行动项。
2. **数学导师（`math_tutor`）**：高数/线代/概率定理前提核验与构造思路。
3. **408 导师（`cs408_tutor`）**：数据结构/计组/OS/计网软硬件协同与代码复杂度。
4. **英语导师（`english_tutor`）**：长难句主干剥离、干扰项溯源与作文打磨。
5. **政治导师（`politics_tutor`）**：原理映射、易混限定词对比与大题采分结构。
6. **复盘分析师（`review_analyst`）**：情景记忆与错因审计、识别假性掌握与独立交叉审校。

**混合协同档位（按需触发，严控模型开销）**：
- `single_specialist`：普通单科提问，总教练规则路由 + 主学科导师 1 次调用。
- `coach_specialist_review`：错题复盘、卡壳追问或显式 `team` 模式，结束后追加至多 1 次复盘分析师独立审校（`max_tokens: 320`、8 秒超时、无工具、闭包防重试重复调用；超时或无模型自动降级为规则核验）。
- `multi_specialist_panel`：涉及 ≥ 2 个学科或全科联合规划时，按需触发 1 次副学科导师短调用（`max_tokens: 420`、12 秒超时、无工具），同样支持无模型确定性降级。

对话流新增两个非破坏性 SSE 事件：`collaboration_plan`（调度摘要）与 `agent_contribution`（副导师/复盘分析师贡献）。

## 三、自我进化系统（`server/agent-core/evolution.ts`）

内置 6 种教学策略：`step_breakdown`（拆步引导）、`contrast_matrix`（易混对比）、`variant_transfer`（变式迁移）、`error_forensics`（错因溯源）、`feynman_check`（费曼反问）、`timed_sprint`（限时冲刺）。

**反馈闭环与贝叶斯平滑评分**：
- 每次辅导/会诊写入 `strategy_interventions`（5 分钟内同用户同科同策略去重）。
- 下一次交卷（`POST /api/quiz/submit`）、SM-2 闪卡评分（`POST /api/study/sm2/grade`）或手动评估时，自动结算最近 14 天内未评估的干预记录并更新 `strategy_stats`：
  - `smoothedSuccess = (successes + 1) / (trials + 2)`（Beta 先验防小样本抖动）
  - `accuracySignal = clamp(0.5 + avgScoreDelta / 40, 0, 1)`
  - `effectivenessScore = round((smoothedSuccess * 0.55 + accuracySignal * 0.25 + retentionRate * 0.20) * 100)`
  - `confidence = round(1 - exp(-trials / 4), 2)`
- **策略选择优先级**：① 已恢复旧错题优先变式迁移 → ② 同策略连续失败 ≥ 2 次强制切换替代策略 → ③ 至少两种策略各有 ≥ 2 样本且分差 ≥ 12 时选用高分策略 → ④ 错因先验与考期规则兜底。
- **提案确认与无损回滚**：当发生策略切换、反复出错或单卷正确率低于 60% 时，生成 **四科总时长严格守恒** 的 `pending` 进化提案写入 `evolution_proposals`。用户采纳时保存原 `study_goals` 快照至 `before_snapshot_json`（同时写入 `aiUndoSnapshot`），支持一键撤销无损恢复。

## 四、API 一览

所有接口位于 `/api/cognitive` 前缀下，均经过 `requireAuth` 校验并返回 `Cache-Control: private, no-store`，数据范围严格绑定服务端身份 `req.user.id`。

| 方法与路径 | 说明 |
| --- | --- |
| GET `/memory` | 获取五层记忆全景概览（支持 `sessionId`、`domain`、`query`） |
| POST `/memory/consolidate` | 巩固双时序语义记忆并刷新 L5 长期学习画像 |
| POST `/memory/episode` | 手动写入一条 L3 情景学习事件并刷新画像 |
| GET `/team` | 获取六角色花名册与协作闭环统计 |
| POST `/collaborate` | 执行六角色协同会诊（`useAi: false` 离线极速规则，`useAi: true` 接入统一运行时并支持取消） |
| GET `/evolution` | 获取策略定义、效果矩阵、近期干预与进化提案列表 |
| POST `/evolution/evaluate` | 手动执行策略评估并生成/更新今日待确认提案 |
| POST `/evolution/proposals/:id/apply` | 一键采纳进化提案（保存采纳前计划快照） |
| POST `/evolution/proposals/:id/revert` | 一键撤销已采纳提案并无损恢复原有计划 |
| POST `/evolution/proposals/:id/dismiss` | 忽略待确认提案 |

## 五、验证

```bash
npm run test:cognitive  # 五层记忆、六角色协作、进化闭环与真实 HTTP 端到端测试
npm run test:runtime    # 既有运行时、并发、提醒与 SQLite Worker 测试
npm run test:server     # 服务端全量回归测试
npm run build:all       # 前后端与 Worker 生产构建
```
