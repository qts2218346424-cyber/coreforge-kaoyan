# 单机版 Agent Runtime 与陪学中心

[返回 README](../README.md) · [English overview](../README.en.md)

## 请求如何运行

```mermaid
flowchart LR
  Chat[对话请求] --> Gate[并发限制]
  Gate --> Run[AgentRun]
  Run --> Model[现有模型或 CLI]
  Run --> Budget[工具白名单与预算]
  Budget --> Tools[本地工具执行器]
  Bell[顶栏铃铛] --> API[陪学 API]
  API -->|查看或停止| Run
  Run -->|终态摘要| Worker[SQLite Worker]
  API -->|提醒与历史| Worker
  Worker --> DB[(本地 SQLite)]
```

- [HTTP 包装层](../server/agent-core/http.ts) 覆盖三个 POST 入口：`/api/local-agents/chat`、`/api/agent/chat`、`/api/chat`。接纳后响应携带 `X-Agent-Run-Id`。客户端断开、超时、主动停止或服务正常关闭时，取消信号会传给执行器。模型通道切换沿用同一任务和工具预算。
- [运行时](../server/agent-core/runtime.ts) 最多记录 16 个阶段。工具次数统计收到的调用请求，不等同于成功执行次数。每轮最多放行 24 次已注册的 AgentLoop 工具调用；外部 CLI 内部行为不在预算内。非聊天后台任务不在列表中。
- 停止请求成功只表示已发出取消信号。上游退出前仍占据并发名额，已执行的操作不会撤销。活动任务归属当前 Node 进程，刷新页面可重新查看，服务重启后不续跑。
- [并发限制](../server/middleware/ai-concurrency.ts) 超额时直接返回 429（个人）或 503（全局），不积压完整提示词。默认值见下表。

| 环境变量 | 默认 | 说明 |
| --- | ---: | --- |
| `COREFORGE_CHAT_CONCURRENCY` | 16 | 全进程并发上限，正整数 |
| `COREFORGE_CHAT_PER_USER` | 3 | 同一身份并发上限，正整数 |
| `COREFORGE_AGENT_TIMEOUT_MS` | 300000 | 任务时限，1000–1800000 毫秒；上游可更早超时 |

## 提醒与存储

[前端](../src/components/layout/AgentCenter.tsx) 在交卷、计划变更、重新聚焦、北京时间跨日和稍后提醒到期时刷新。页面可见时每 5 分钟检查提醒，打开任务页时每 3 秒查询任务。刷新只读取记录，不调用模型。

[Worker](../server/db/center-worker.ts) 从 `study_goals`、`quiz_records`、`error_questions` 和 `sm2_flashcards` 读取同一身份的已提交数据。单个进程按需启动一个 Worker，队列上限 64 个请求。生产包中的 `center-worker.mjs` 必须与 `server.mjs` 一起分发。

- 当日计数来自正确数与错误数之和，周回顾使用最近 7 个自然日。反复出错按题目 ID 归一化，每份答卷每题最多计一次；跳过未答、待自评、无效记录和超过 128 KiB 的答卷详情。仅回看最近 12 份答卷。
- `coach_marks` 保存各类别当天的操作和总开关。旧日期的操作不会覆盖今天的提醒。关掉提醒后直接返回空列表。
- `agent_runs` 仅保留每个身份最近 24 条终态摘要，包括 ID、类型、时间、状态、阶段和次数，不含问答正文或工具参数。历史为异步写入，存储失败时不重放模型请求。原有对话和学习记录仍遵循各自的保存逻辑。

## API

所有下列路径以 `/api/agent-center` 为前缀。服务端从请求身份确定数据范围，默认免登录身份为 `local-master`，开启认证后需要有效会话。响应禁止缓存。

| 方法与路径 | 内容 |
| --- | --- |
| GET `/inbox` | 返回 `enabled`、`events` 和可选的 `wakeAt` 毫秒时间戳 |
| POST `/inbox` | `{"enabled":false}` 或 `{"key":"从 events 取值","action":"later"}`；操作支持 `read`、`later`、`dismiss` |
| GET `/runs` | 返回 `active` 和 `recent` |
| POST `/runs/:id/cancel` | 发送空 JSON 对象；不存在、已结束或不属于当前身份时返回 404 |

## 验证

执行 `npm run test:runtime`。随后运行 `npm run build:all` 和 `node dist-server/server.mjs`，在浏览器打开工作台，验证提醒开关与任务记录。使用测试库尝试同题两次答错、第三次答对，确认反复出错提醒消失；再用测试模型生成长回答，在任务页停止并确认上游连接断开。
