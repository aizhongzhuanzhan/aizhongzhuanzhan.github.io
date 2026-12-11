// 官方 API 指南页：对准「gemini api / deepseek api / gpt api / grok api / claude api」
// 这类产品词。搜索这些词的人要的是「怎么开通、多少钱、国内能不能用」，不是排行榜，
// 所以页面先回答开通与费用，再把中转站作为其中一种可选路径给出。

export const API_GUIDES = [
  {
    slug: "gemini-api",
    vendor: "Google",
    name: "Gemini API",
    title: "Gemini API 怎么获取？价格、限制与国内使用方式（2026）",
    description:
      "Gemini API 的官方开通入口是 Google AI Studio 与 Vertex AI：本文给出获取 Key 的步骤、按 token 计费的价格结构、免费额度与速率限制、OpenAI 兼容地址，以及国内使用时官方接口和中转站各自的条件。",
    h1: "Gemini API 怎么获取、多少钱、国内怎么用",
    lead:
      "Gemini API 有两个官方入口：面向个人与原型的 Google AI Studio，和面向企业结算的 Vertex AI。两者的 Key、配额和计费都不同，选错入口会让后面每一步都别扭。",
    sections: [
      ["entry", "两个官方入口，先分清", `<p><strong>Google AI Studio</strong> 是面向个人开发者的入口：浏览器里点几下就能生成 API Key，有免费额度，适合原型验证和轻量使用。限制是速率和每日调用量都比付费层低，且不提供企业级配额、权限与结算。</p>
<p><strong>Vertex AI</strong> 走 Google Cloud：需要项目、结算账号和 IAM 权限，Key 换成服务账号或访问令牌，配额可以申请提升，能做审计和成本分摊。企业项目和需要合同、发票的场景应该走这条。</p>
<p>很多人卡住的地方不是技术，而是条件：官方接口需要能访问 Google 服务的网络环境，以及支持境外扣款的支付方式。这两项条件决定了后面是直接用官方，还是考虑中转。</p>`],
      ["key", "获取 Key 的实际步骤", `<ol>
<li>打开 Google AI Studio，用 Google 账号登录。</li>
<li>在 API Key 页面创建 Key，选择或新建一个 Google Cloud 项目（Key 绑定在项目上，换了项目就是换了额度）。</li>
<li>把 Key 存进环境变量，不要写进代码仓库。</li>
<li>用一条 curl 确认能通，再接到客户端里。</li>
</ol>
<pre><code>curl "https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY"</code></pre>
<p>返回模型列表说明 Key、项目和网络都没有问题。如果这一步失败，先不要改客户端——问题在 Key 或网络，不在客户端配置。</p>`],
      ["endpoint", "接口地址与两种调用方式", `<p>Gemini 有原生 REST 接口，也提供 OpenAI 兼容层：</p>
<ul>
<li>原生：<code>https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent</code>，鉴权用 <code>x-goog-api-key</code> 或查询参数 <code>?key=</code>。</li>
<li>OpenAI 兼容：<code>https://generativelanguage.googleapis.com/v1beta/openai/</code>，用 <code>Authorization: Bearer</code>，可以接大部分只支持 OpenAI 协议的工具。</li>
</ul>
<p>兼容层不是完整等价：多模态输入、工具调用参数和部分新字段的支持程度与原生接口不同。涉及图片、长文档或函数调用时，优先用原生接口验证。</p>`],
      ["price", "价格由什么决定", `<p>Gemini 按输入与输出分别计费，单位是每百万 tokens，并且区分上下文长度档位：超长上下文的价格通常高于普通档位。免费层有速率和每日上限，超过后要么降速，要么切到付费层。</p>
<p>估算一次调用成本，需要三样东西：输入 token 数、输出 token 数、以及你所在模型档位的单价。提示词里塞长文档、或让模型输出长结构，成本会明显上升——这也是很多人「感觉比预期贵」的原因。</p>
<div class="formula-card"><span>粗算</span><code>输入 tokens / 1M × 输入单价 + 输出 tokens / 1M × 输出单价</code><small>具体单价以官方定价页当前档位为准</small></div>`],
      ["china", "国内使用：官方接口与中转站各要什么条件", `<p>官方接口需要：可访问 Google 服务的网络环境、能扣外币的支付方式、以及一个 Google Cloud 项目。三项都具备时，直接用官方在稳定性和数据链路上都更好。</p>
<p>中转站解决的是这三项里的前两项：用人民币充值、国内网络即可调用，代价是请求要经过第三方网关。选择时至少要确认三件事：站点是否支持 Gemini 原生协议还是只做了 OpenAI 兼容转发、图片和长文档这类大请求能否稳定通过、以及失败请求是否计费。</p>
<p>反过来，如果只做文本对话，OpenAI 兼容转发就够了；要做多模态或超长上下文，必须用接近真实负载的请求实测，短对话测不出问题。</p>`],
    ],
    faq: [
      ["Gemini API 免费吗？", "Google AI Studio 提供免费层，但有速率和每日调用上限，且模型档位受限；超出后需要开启结算走付费层。企业配额与合同需走 Vertex AI。"],
      ["Gemini API 的 Key 可以在多个项目间共用吗？", "Key 绑定在创建它的 Google Cloud 项目上，配额和计费都跟着项目走。换项目要重新生成 Key，只复制 Key 不会把额度带过去。"],
      ["国内没有海外信用卡怎么办？", "官方入口需要支持境外扣款的支付方式；没有的话，支持人民币结算的中转站是常见替代，但请求会经过第三方，涉及敏感数据时仍应优先官方。"],
      ["OpenAI 兼容地址能完全替代原生接口吗？", "不能。文本对话基本够用，但多模态输入、部分工具调用参数和新增字段在兼容层可能缺失或行为不同，复杂场景要用原生接口复核。"],
    ],
    related: [
      ["/gemini-zhongzhuanzhan/", "Gemini 中转站对比"],
      ["/gpt-api/", "GPT / OpenAI API 指南"],
      ["/", "中转站榜单"],
    ],
  },
  {
    slug: "deepseek-api",
    vendor: "DeepSeek",
    name: "DeepSeek API",
    title: "DeepSeek API 开放平台：怎么充值、多少钱、要不要中转（2026）",
    description:
      "DeepSeek API 的官方入口是开放平台 platform.deepseek.com：国内手机号注册、人民币充值、企业可开票，不需要海外支付。本文说明开通步骤、模型与价格结构、OpenAI 兼容地址，以及什么情况下才需要走中转站。",
    h1: "DeepSeek API 怎么开通、怎么充值、要不要中转",
    lead:
      "DeepSeek 和其他厂商不太一样：官方开放平台本身就支持国内手机号注册和人民币支付。所以「为什么要用中转站」这个问题，在 DeepSeek 身上要先想清楚。",
    sections: [
      ["entry", "官方开放平台是最短路径", `<p>DeepSeek 的官方入口是 <code>platform.deepseek.com</code>：注册、创建 API Key、充值都在同一个后台完成。不需要海外信用卡，不需要额外网络条件，企业可以申请发票。</p>
<p>如果你只用 DeepSeek 一家模型，这条路径在价格、稳定性和数据链路上都是最优的——没有中间层，也就没有中间层带来的限额、超时和余额风险。</p>`],
      ["models", "模型与接口", `<p>开放平台提供对话模型与推理模型两类，命名和版本以平台模型列表为准。接口与 OpenAI 兼容：</p>
<pre><code>curl https://api.deepseek.com/chat/completions \\
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"平台模型列表里的 ID","messages":[{"role":"user","content":"ping"}]}'</code></pre>
<p>兼容意味着大部分 OpenAI 客户端只改 Base URL 就能接入，<code>base_url</code> 填 <code>https://api.deepseek.com</code> 或 <code>https://api.deepseek.com/v1</code>，具体看客户端是否自己拼 <code>/v1</code>。</p>`],
      ["price", "价格结构与「缓存」这件事", `<p>DeepSeek 按输入、输出分别计费，并对命中缓存的输入 token 打折。如果你反复用同一段长提示词（系统提示、代码库上下文），缓存命中率会显著影响账单——这也是同一份代码在两个不同工具里成本不同的原因。</p>
<p>充值前建议先看两件事：当前模型档位的单价，以及是否有最低充值门槛。按用量充值、不囤大额余额，是这类服务通用的一条原则。</p>`],
      ["buy", "搜索「DeepSeek API 购买」时要注意什么", `<p>官方平台本身就能买额度，所以搜索这个词的人，往往是被第三方页面引导过去的。判断办法很简单：先确认域名是不是 <code>platform.deepseek.com</code>；如果是第三方站点，它提供的是「代为充值」还是「转发调用」，两者的风险和计费完全不同。</p>
<ul>
<li><strong>代为充值</strong>：本质是把钱打给第三方换官方额度，存在汇率、账号和退款风险。</li>
<li><strong>转发调用</strong>：即中转站，按 token 计费，Key 和余额都在第三方平台上。</li>
</ul>`],
      ["when", "什么情况下才需要中转站", `<p>三种情况值得考虑：需要用一个 Key 同时调用 DeepSeek、Claude、GPT 等多家模型；现有工具只允许配置一个 OpenAI 兼容地址，懒得为每家单独维护；官方接口在高峰期需要一条备用通道。</p>
<p>除此之外，直接官方更省事。本站收录的站点里标注支持 DeepSeek 的可以按在线率和延迟排序，但先确认自己属于上面哪一种，再决定要不要多这一层。</p>`],
    ],
    faq: [
      ["DeepSeek API 支持国内支付吗？", "支持。官方开放平台用国内手机号注册，充值走人民币，企业可以申请发票，不需要海外信用卡。"],
      ["DeepSeek API 有免费额度吗？", "开放平台的活动与赠送额度会变化，以平台当前公告为准。新注册账号通常有少量试用额度，长期使用需要充值。"],
      ["DeepSeek API 和网页版有什么区别？", "网页版是产品，API 是接口：API 按 token 计费、可编程调用、上下文与限流按平台规则走；网页会员的额度不能当 API 余额使用。"],
      ["为什么同一段代码两次调用费用不同？", "多数情况是缓存命中率不同。重复的输入命中缓存后按折扣价计费，命中率低时按原价计费。"],
    ],
    related: [
      ["/", "中转站榜单"],
      ["/gemini-api/", "Gemini API 指南"],
      ["/gpt-api/", "GPT / OpenAI API 指南"],
    ],
  },
  {
    slug: "gpt-api",
    vendor: "OpenAI",
    name: "GPT API",
    title: "GPT API（OpenAI）怎么开通、多少钱、国内怎么接（2026）",
    description:
      "GPT API 指 OpenAI 平台按 token 计费的接口：本文说明账号与 Key 的开通条件、按组织与项目区分密钥的方式、速率分级、接口地址与鉴权，以及国内使用时的支付与网络门槛和中转站的角色。",
    h1: "GPT API 怎么开通、多少钱、国内怎么接",
    lead:
      "GPT API 是 OpenAI 平台上的按量接口，和 ChatGPT 的订阅是两件事：一个按 token 计费、可编程调用，一个是产品订阅。"
    ,
    sections: [
      ["entry", "开通需要什么条件", `<p>OpenAI 平台账号需要邮箱注册，并绑定支付方式才能使用付费模型；免费试用额度通常有有效期。账号所在地区、支付方式和调用行为都会影响风控，这也是国内开发者最常见的卡点。</p>
<p>企业使用建议创建组织，再在组织下建项目，给每个项目单独发 Key——配额、用量和账单可以按项目分开看，出问题也只影响一个项目。</p>`],
      ["key", "Key、项目与速率分级", `<p>Key 归属于项目，项目归属于组织。速率限制按分级（tier）逐步放开：消费和充值历史会提升分级，分级越高，每分钟请求数与 token 上限越高。</p>
<p>刚注册的账号撞到 429，往往不是代码写错了，而是分级还低。这时可以做的是降低并发、加大退避，而不是反复重试。</p>`],
      ["endpoint", "接口地址与鉴权", `<pre><code>curl https://api.openai.com/v1/chat/completions \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"平台模型列表里的 ID","messages":[{"role":"user","content":"ping"}]}'</code></pre>
<p>鉴权统一用 Bearer。Base URL 是 <code>https://api.openai.com/v1</code>，客户端如果会自己拼 <code>/v1</code>，就只填到域名。</p>`],
      ["price", "价格怎么算", `<p>按输入与输出分别计费，不同模型档位价差很大；批量接口、缓存命中和推理模型通常有单独的计价规则。估算成本时，先确定模型档位，再把输入输出 token 分开算。</p>
<p>需要注意的是「看起来便宜」的渠道：第三方站点常按官方标价乘以倍率报价，但充值换算、缓存计费和失败请求规则不同，实际账单可能差好几倍。</p>`],
      ["china", "国内怎么接", `<p>官方接口需要可访问 OpenAI 的网络环境和支持外币的支付方式。两者都具备就直接用官方；缺一项时，支持国内支付和国内网络的中转站是常见替代。</p>
<p>用中转站要额外确认三件事：站点是否支持流式输出与工具调用（只做文本转发的站点在 Agent 场景里不可用）、模型 ID 与官方是否一致、以及失败请求是否计费。本站榜单可按在线率与延迟筛选，接入前仍建议小额实测。</p>`],
    ],
    faq: [
      ["GPT API 和 ChatGPT Plus 有什么区别？", "ChatGPT Plus 是产品订阅，按席位收费、在网页和客户端里用；GPT API 是按 token 计费的接口，用于程序调用。订阅额度不能当 API 余额用。"],
      ["为什么刚创建的 Key 一直 429？", "多半是账号速率分级还低，瞬时并发超过了当前档位。降低并发并做指数退避；持续不恢复再检查余额与项目配额。"],
      ["GPT API 支持哪些鉴权方式？", "统一使用请求头 Authorization: Bearer <key>。企业场景建议按项目发 Key，并设置用量告警。"],
    ],
    related: [
      ["/gpt-zhongzhuanzhan/", "GPT 中转站对比"],
      ["/deepseek-api/", "DeepSeek API 指南"],
      ["/", "中转站榜单"],
    ],
  },
  {
    slug: "grok-api",
    vendor: "xAI",
    name: "Grok API",
    title: "Grok API 怎么申请、多少钱、和 OpenAI 接口有什么区别（2026）",
    description:
      "Grok API 由 xAI 提供，接口兼容 OpenAI 协议但可选项较少。本文说明申请入口、Key 与计费方式、Base URL 与鉴权、和 OpenAI 接口的差异，以及国内使用时为什么常需要中转站。",
    h1: "Grok API 怎么申请、多少钱、怎么接",
    lead:
      "Grok 的 API 由 xAI 提供，协议上兼容 OpenAI，所以接入成本不高；真正的问题是可选项——官方和第三方渠道都比 OpenAI、Anthropic 少。",
    sections: [
      ["entry", "申请入口与前置条件", `<p>Grok API 的控制台在 xAI 官网（console.x.ai），用账号登录后创建团队与 API Key，再绑定支付方式。和 OpenAI 一样，官方接口需要可访问境外服务的网络与外币支付条件。</p>
<p>创建 Key 时建议按用途分开：测试一把、生产一把，后面出问题好定位。</p>`],
      ["endpoint", "接口地址与鉴权", `<pre><code>curl https://api.x.ai/v1/chat/completions \\
  -H "Authorization: Bearer $XAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"控制台模型列表里的 ID","messages":[{"role":"user","content":"ping"}]}'</code></pre>
<p>Base URL 为 <code>https://api.x.ai/v1</code>，鉴权用 Bearer。因为兼容 OpenAI，绝大多数客户端只改地址和 Key 就能用。</p>`],
      ["diff", "和 OpenAI 接口的差异", `<ul>
<li><strong>模型与能力范围</strong>：可选模型少，部分工具调用与多模态能力与 OpenAI 不完全对齐。</li>
<li><strong>速率与配额</strong>：分级规则不同，遇到 429 时的退避策略需要按自己的档位调。</li>
<li><strong>生态</strong>：第三方客户端适配程度不如 OpenAI，遇到问题时能查到的资料也少。</li>
</ul>
<p>如果你的项目重度依赖某套 OpenAI 特性，切到 Grok 前先用真实任务做一次对照测试，而不是只看价格。</p>`],
      ["price", "价格与可选渠道", `<p>官方按 token 计费，输入输出分开计价。因为支持 Grok 的第三方站点明显少于 OpenAI 和 Anthropic，选站时优先看综合型站点——通道异常时还能切到别的模型，不必重新找服务商。</p>`],
    ],
    faq: [
      ["Grok API 和 OpenAI 接口能直接互换吗？", "协议层兼容，改 Base URL 与 Key 即可尝试接入；但模型能力、工具调用参数和部分新字段不一致，复杂场景需要逐项验证。"],
      ["Grok API 支持国内支付吗？", "官方接口需要外币支付方式；没有的话，支持人民币结算的中转站是常见替代，请求会经过第三方网关。"],
      ["为什么支持 Grok 的中转站比较少？", "渠道覆盖面和上游供货有关，Grok 的第三方覆盖明显低于 OpenAI 与 Anthropic，这直接压缩了可选站点数量。"],
    ],
    related: [
      ["/", "中转站榜单"],
      ["/gpt-api/", "GPT / OpenAI API 指南"],
      ["/gemini-api/", "Gemini API 指南"],
    ],
  },
  {
    slug: "claude-api",
    vendor: "Anthropic",
    name: "Claude API",
    title: "Claude API 怎么申请、价格与 Anthropic 协议要点（2026）",
    description:
      "Claude API 由 Anthropic 提供，使用独立的 x-api-key 鉴权与 /v1/messages 接口。本文说明申请与计费方式、协议要点（流式、工具调用、Prompt Caching）、国内使用条件，以及和 OpenAI 兼容接口的差别。",
    h1: "Claude API 怎么申请、多少钱、协议要注意什么",
    lead:
      "Claude API 和 OpenAI 协议不同：它走 /v1/messages，鉴权用 x-api-key，还带一个必须填的版本头。这三点决定了哪些客户端能直接接、哪些接不上。",
    sections: [
      ["entry", "申请与计费", `<p>入口是 Anthropic Console（console.anthropic.com）：注册后创建 API Key，绑定支付方式，按 token 计费，输入与输出分开定价。企业可以申请合同与发票，具体条件需联系官方。</p>
<p>和 OpenAI 一样，官方接口需要可访问境外服务的网络与外币支付方式。</p>`],
      ["protocol", "协议要点：三个容易踩的坑", `<ul>
<li><strong>鉴权头是 x-api-key，不是 Bearer</strong>。用 OpenAI 的写法请求 Anthropic 接口，返回的是 401。</li>
<li><strong>必须带 anthropic-version 头</strong>，否则请求会被拒绝。</li>
<li><strong>路径是 /v1/messages</strong>，不是 /v1/chat/completions。客户端自己拼 /v1 时，Base URL 只填到域名。</li>
</ul>
<pre><code>curl https://api.anthropic.com/v1/messages \\
  -H "x-api-key: $ANTHROPIC_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"控制台模型列表里的 ID","max_tokens":64,"messages":[{"role":"user","content":"ping"}]}'</code></pre>`],
      ["features", "流式、工具调用与缓存", `<p>Claude 的流式响应和工具调用是两套独立能力，很多第三方转发只实现了前者。判断办法是用一个需要调用工具的任务测试，看它是否真的返回工具调用结构，而不是直接用文字作答。</p>
<p>Prompt Caching 会影响账单：重复的长系统提示或长文档可以命中缓存，按更低价格计费。长会话场景下，缓存是否生效对成本的影响比其他优化都大。</p>`],
      ["china", "国内使用与中转站", `<p>官方需要网络与外币支付两项条件。中转站能解决支付与网络，但要额外确认：站点是否支持 Anthropic 原生协议（只做 OpenAI 兼容转发的站点接不了 Claude Code）、是否支持长上下文与缓存、以及流式输出是否完整。</p>
<p>编程场景还要看在线率——单次会话 token 消耗大，一次中断往往要重来，稳定性比峰值速度更重要。</p>`],
    ],
    faq: [
      ["Claude API 和 OpenAI API 能共用同一个客户端吗？", "不能直接共用：协议、鉴权头和端点都不同。多数客户端需要单独选择「Anthropic」类型，或使用支持双协议的工具。"],
      ["为什么 Claude API 一直返回 401？", "最常见是把 x-api-key 写成了 Authorization: Bearer，或漏了 anthropic-version 头。两者都会让请求被拒绝。"],
      ["Claude API 支持缓存吗？", "支持 Prompt Caching，命中后按更低价格计费。长会话、长系统提示的场景收益最明显。"],
    ],
    related: [
      ["/claude-zhongzhuanzhan/", "Claude 中转站对比"],
      ["/gpt-api/", "GPT / OpenAI API 指南"],
      ["/", "中转站榜单"],
    ],
  },
  {
    slug: "codex-api",
    vendor: "OpenAI",
    name: "Codex API",
    title: "Codex API 怎么开通？价格、Codex CLI 配置与国内使用（2026）",
    description:
      "Codex API 开通与接入指南：分清 ChatGPT 订阅额度与 OpenAI Platform 按量 API Key 的区别，提供 Codex CLI 环境变量与 Base URL 配置、Responses API 验证、缓存计费说明与国内中转站验收要点。",
    h1: "Codex API 怎么开通、怎么配、国内怎么用",
    lead:
      "用 Codex 写代码有两种方式：用 ChatGPT 订阅账号登录，或直接走 OpenAI Platform 的 API Key 按量计费。两者的限额、并发和国内接入条件完全不同。",
    sections: [
      ["entry", "先分清两种入口：订阅登录 vs API Key 按量", `<p><strong>方式一：ChatGPT 订阅账号登录</strong>。适合个人日常开发，在官方 Codex CLI 里通过账号授权使用，按周期限额消费，不单独按 token 扣余额，但并发与高峰限流受套餐档位限制。</p>
<p><strong>方式二：OpenAI Platform API Key（按量计费）</strong>。适合自动化流水线、团队项目或高频重度编程，按输入、输出和缓存 token 计费，可自由切换模型与 Base URL，也是绝大多数自定义客户端和第三方中转站采用的接入方式。</p>`],
      ["config", "Codex CLI 接入与 Base URL 配置", `<p>走 API Key 模式时，先把密钥放进环境变量，再按官方文档在 <code>~/.codex/config.toml</code> 里指定 provider 与 <code>base_url</code>（默认指向 OpenAI 官方，切换兼容渠道时再改为目标地址）：</p>
<pre><code>export OPENAI_API_KEY="你的 API Key"
curl https://api.openai.com/v1/responses \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"控制台模型列表里的 ID","input":"ping"}'</code></pre>
<p>先用 <code>/v1/responses</code> 跑通一次最小请求，再启动 Codex CLI。如果 curl 报错 401/404，优先核对 Key 权限、Base URL 是否重复拼接 <code>/v1</code> 以及渠道是否支持 Responses API。</p>`],
      ["price", "价格、长上下文与缓存命中率", `<p>编程 Agent 往往在单次任务里反复读取多个代码文件，输入 token 远大于输出 token。此时真正决定账单的不是单次对话标价，而是<strong>Prompt Caching 命中率</strong>。</p>
<p>同样跑一个多文件重构任务，缓存稳定命中的通道费用可能只有未命中通道的几分之一。评估渠道成本时，务必用同一仓库跑一轮完整修改任务并核对账单里的缓存读取条目。</p>`],
      ["china", "国内使用与中转站验收要点", `<p>直连官方同样需要可访问 OpenAI 的网络环境与境外支付方式。国内开发者若改用 Codex 中转站，必须用真实代码仓库做三项验收，不能只测一句“你好”：</p>
<ul>
<li><strong>协议完整度</strong>：是否完整支持 Responses API、流式输出和工具调用（只转发旧版 Chat Completions 的站点跑 Codex 会频繁报错）。</li>
<li><strong>长任务稳定性</strong>：连续多轮编辑文件时是否中途断流、超时或触发 429 限流。</li>
<li><strong>缓存与扣费透明</strong>：账单是否明确区分普通输入与缓存读取，且失败请求不重复扣费。</li>
</ul>`],
    ],
    faq: [
      ["Codex API 和 GPT API 是同一个 Key 吗？", "官方体系下都在 OpenAI Platform 控制台管理，同一个项目的 API Key 只要具备对应模型权限即可调用；但 ChatGPT 网页订阅额度不能当作 API 余额使用。"],
      ["为什么普通 GPT 中转站接不上 Codex CLI？", "很多只支持旧版 /v1/chat/completions 的站点没有适配 Responses API、工具调用或长流式连接，导致 Codex CLI 初始化或执行命令时报错。选站前需确认明确支持 Codex。"],
      ["用 Codex 跑大型仓库为什么费用涨得很快？", "编程代理每轮都会带上大量上下文文件。如果上游频繁切号导致 Prompt Caching 失效，每一轮都会按全额输入计费，建议开启缓存监控并准备备用通道。"],
      ["Codex CLI 报错 401 或 404 先查什么？", "401 先查环境变量名与 Key 是否生效；404 重点检查 config.toml 里的 base_url 是否多拼或漏拼 /v1，以及所填模型 ID 是否在该站点的可用模型列表中。"],
    ],
    related: [
      ["/codex-zhongzhuanzhan/", "Codex 中转站对比"],
      ["/gpt-api/", "GPT / OpenAI API 指南"],
      ["/", "中转站榜单"],
    ],
  },
];

const escape = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

export function renderApiGuide({ guide, siteCount, updatedDate, origin, analytics, stylesHref = "/assets/styles.min.css" }) {
  const canonical = `${origin}/${guide.slug}/`;
  const faqHtml = guide.faq
    .map(([q, a]) => `<details class="faq-item"><summary>${escape(q)}</summary><div class="faq-answer"><p>${escape(a)}</p></div></details>`)
    .join("");
  const related = guide.related
    .map(([href, label]) => `<a href="${href}">${escape(label)}</a>`)
    .join("");
  const sections = guide.sections
    .map(([id, heading, body]) => `<section id="${id}"><h2>${escape(heading)}</h2>${body}</section>`)
    .join("\n");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: guide.title,
        description: guide.description,
        inLanguage: "zh-CN",
        dateModified: updatedDate,
        mainEntityOfPage: canonical,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "中转站榜单", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: guide.name, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  }).replaceAll("<", "\\u003c");

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="content-language" content="zh-CN" />
    <title>${escape(guide.title)}</title>
    <meta name="description" content="${escape(guide.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#f3f5f7" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escape(guide.title)}" />
    <meta property="og:description" content="${escape(guide.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="AI 中转站推荐" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:image" content="${origin}/assets/og-image.svg" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="zh-CN" href="${canonical}" />
    <link rel="alternate" hreflang="x-default" href="${canonical}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="${stylesHref}" />
    <script type="application/ld+json">${jsonLd}</script>
    ${analytics}
  </head>
  <body>
    <a class="skip-link" href="#main">跳到主要内容</a>
    <header class="topbar">
      <a class="wordmark" href="/" aria-label="AI 中转站推荐首页"><span>AI 中转站</span><strong>推荐</strong></a>
      <nav aria-label="主要导航"><a href="/#ranking">推荐榜</a><a href="/#topics">模型专题</a><a href="/api-guides/">API 指南</a><a href="/#faq">常见问题</a></nav>
    </header>
    <main id="main">
      <nav class="breadcrumbs" aria-label="面包屑"><a href="/">AI 中转站推荐</a><span aria-hidden="true">/</span><a href="/api-guides/">API 指南</a><span aria-hidden="true">/</span><span aria-current="page">${escape(guide.name)}</span></nav>
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">OFFICIAL API GUIDE · ${escape(updatedDate.replaceAll("-", "."))}</p>
          <h1>${escape(guide.h1)}</h1>
          <p class="hero-copy">${escape(guide.lead)}</p>
          <div class="hero-actions"><a href="#entry">从开通开始</a><a href="#price">直接看价格</a></div>
        </div>
        <aside class="hero__panel" aria-label="概览">
          <p>本站收录中转站</p><strong>${siteCount}</strong><span>家支持 ${escape(guide.name)}</span>
          <dl><div><dt>更新</dt><dd>${escape(updatedDate)}</dd></div><div><dt>页面类型</dt><dd>官方 API 指南</dd></div></dl>
        </aside>
      </section>

      <section class="topic-guide" aria-labelledby="guide-title">
        <div class="section-kicker">指南</div>
        <h2 id="guide-title">${escape(guide.name)} 的完整路径</h2>
        <p class="section-lead">先看官方怎么开通、怎么计费，再看国内条件下要不要多一层中转。每一步都给出可以自己验证的检查方法。</p>
${sections}
        <aside class="warning-box"><strong>先用最小额度验证</strong><p>无论走官方还是中转，第一次都只充最小金额，用真实任务跑一遍，确认输出质量、上下文和账单都对得上再增加用量。</p></aside>
      </section>

      <section class="faq-section" id="faq" aria-labelledby="faq-title">
        <div class="section-kicker">常见问题</div>
        <h2 id="faq-title">关于 ${escape(guide.name)} 的常见问题</h2>
        <div class="faq-list">
${faqHtml}
        </div>
      </section>

      <section class="topic-directory" aria-labelledby="related-title">
        <div class="topic-directory__head"><div><p class="section-kicker">相关页面</p><h2 id="related-title">接下来看什么</h2></div></div>
        <p class="related-links">${related}</p>
      </section>
    </main>
    <footer class="footer">
      <a class="wordmark" href="/"><span>AI 中转站</span><strong>推荐</strong></a>
      <p>官方 API 指南与中转站榜单，数据随行情更新。</p>
      <a href="#main">返回顶部 ↑</a>
    </footer>
  </body>
</html>
`;
}

export function renderApiGuideIndex({ guides, siteCounts, updatedDate, origin, analytics }) {
  const canonical = `${origin}/api-guides/`;
  const cards = guides.map((guide) => `<article>
    <span>${escape(guide.vendor)}</span>
    <h3><a href="/${guide.slug}/">${escape(guide.name)}</a></h3>
    <p>${escape(guide.lead)}</p>
    <div><strong>${siteCounts[guide.slug] || 0}</strong><small>家收录站点标注支持</small><a href="/${guide.slug}/">查看指南 →</a></div>
  </article>`).join("");
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="content-language" content="zh-CN" />
    <title>2026 官方 API 开通指南：Codex/Gemini/DeepSeek/GPT/Claude</title>
    <meta name="description" content="六个主流模型与编程工具官方 API（Codex、Gemini、DeepSeek、GPT、Grok、Claude）的开通条件、计费方式、接口地址与国内使用限制，并说明何时需要中转站。" />` +
    `
    <meta name="robots" content="index, follow" />
    <meta property="og:title" content="2026 官方 API 开通指南：Codex/Gemini/DeepSeek/GPT/Claude" />
    <meta property="og:description" content="六个主流模型官方 API 的开通条件、计费方式与国内使用限制。" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${origin}/assets/og-image.svg" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="zh-CN" href="${canonical}" />
    <link rel="alternate" hreflang="x-default" href="${canonical}" />
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/assets/styles.min.css" />
    ${analytics}
  </head>
  <body>
    <a class="skip-link" href="#main">跳到主要内容</a>
    <header class="topbar">
      <a class="wordmark" href="/" aria-label="AI 中转站推荐首页"><span>AI 中转站</span><strong>推荐</strong></a>
      <nav aria-label="主要导航"><a href="/#ranking">推荐榜</a><a href="/#topics">模型专题</a><a href="/api-guides/">API 指南</a></nav>
    </header>
    <main id="main">
      <nav class="breadcrumbs" aria-label="面包屑"><a href="/">AI 中转站推荐</a><span aria-hidden="true">/</span><span aria-current="page">API 指南</span></nav>
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">OFFICIAL API GUIDES · ${escape(updatedDate.replaceAll("-", "."))}</p>
          <h1>官方 API 指南</h1>
          <p class="hero-copy">先把「官方怎么开通、按什么计费」弄清楚，再决定要不要用中转站。六个主流模型与工具各一页，讲的都是能自己验证的步骤。</p>
        </div>
      </section>
      <section class="topic-directory">
        <div class="topic-directory__head"><div><p class="section-kicker">按厂商</p><h2>选择你要接的模型</h2></div><p>每页包含开通条件、计费结构、接口地址与国内使用的实际情况。</p></div>
        <div class="topic-directory__grid">${cards}</div>
      </section>
    </main>
    <footer class="footer">
      <a class="wordmark" href="/"><span>AI 中转站</span><strong>推荐</strong></a>
      <p>官方 API 指南与中转站榜单。</p>
      <a href="#main">返回顶部 ↑</a>
    </footer>
  </body>
</html>
`;
}
