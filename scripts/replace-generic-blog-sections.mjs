import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "blog");

const UNIQUE = {
  "address-line-1-2": `## 国际化标签与可访问性

多国站不应把美国 Line 1/2 直译成「地址一/地址二」而不解释含义。推荐使用国家切换后动态标签，例如美国显示 Line 1/2，英国显示 Address line 与 Town/City。屏幕阅读器应读出字段用途而非仅「文本框 1」。错误提示要说明「街道请填在第一行」而不是模糊的「格式错误」。

## 后端拼接与展示

持久化层建议分字段存储，展示层再按国家模板渲染。不要把两行在数据库强行合并成一条后用逗号拼接，以免国际上出现歧义。导出 CSV 给物流时，应保留原始列。Webhook 传给 ERP 时，映射关系写入版本化文档。

## 常见问答

**Q：日本地址能用两行美国模板吗？** 不能，应使用邮编在上、都道府县在下的结构。**Q：Line 2 放公司名可以吗？** B2B 可以，但住宅配送优先 Unit。**Q：自动补全把 Apt 写入 Line 1 怎么办？** 应提供拆分逻辑或用户确认对话框。`,

  "alaska-remote-addressing": `## 航空枢纽与腹地去配送

安克雷奇港口与机场承担大量腹地向内的邮件集散。用户下单时常误以为「美国本土包邮」覆盖阿拉斯加；测试运费模板须对 HI/AK 单独立项。内陆村庄可能要求「General Delivery」取件，应在地址类型枚举中单独支持或明确不支持并给出文案。

## 原住民村落与码头预约

一部分社区依赖季节性地驳船送货，收货窗口有限。大件商品需提前预约码头提货。客服脚本应包含「无法投递时的替代方案」，而非仅重复格式校验错误。

## 常见问答

**Q：阿拉斯加是否收州销售税？** 有地方销售税结构，不能按「免税州」误测。**Q：998xx 一定是朱诺吗？** 需查 ZIP 表，勿凭印象。**Q：冬季暂停配送如何测？** 用承运商 mock 返回季节性限制码。`,

  "apo-fpo-dpo-military": `## 自定义字段与承运商白名单

结账应提供「军用邮件」类型，自动带出 AE/AP/AA 州位与 APO/FPO/DPO 城市占位。禁止与民用快递产品组合，否则应在选择服务级别时拦截。地址校验 API 若不识别军邮，应 fallback 到本地规则而非误报无效。

## 隐私与安全

军邮用户身份敏感，日志中避免打印完整部队番号。客服权限分级查看地址。测试数据使用虚构番号，勿引用真实建制公开信息。

## 常见问答

**Q：DPO 与 APO 有何差别？** DPO 面向外交机构邮政渠道。**Q：能否将军邮当国际地址？** 资费分类依承运商规则，多数按国内军邮处理。**Q：ZIP 与本土相同吗？** 格式同为五位，但分配段不同。`,

  "avs-billing-address": `## 网关字段映射

Stripe Payment Element、PayPal 快捷支付对账单地址字段命名不同。统一内部模型 BillingAddress，对外适配层映射。AVS 结果码应在管理后台可检索，便于风控调参。测试时记录 cvc、zip、line1 组合对应的预期响应。

## 用户体验与失败恢复

AVS 软拒绝时，提示用户核对银行留存地址而非责怪「卡无效」。提供「为什么需要账单地址」帮助链接。国际卡可能返回不可用 AVS，应允许商户策略放行并记风险评分。

## 常见问答

**Q：收货 ZIP 能否用于 AVS？** 仅当发卡行用收货档案验证时极少见，默认不行。**Q：虚拟地址能通过 AVS 吗？** 沙箱可按文档返回指定结果，生产不能伪造。**Q：AVS 与 3DS 关系？** 互补的风控信号，应分别断言。`,

  "california-zip-cities": `## Prop 13 与物业语境（科普）

加州物业稅评估与邮寄地址不同域，但在地产表单中常同时出现。电商不必计算 Prop 13，但应在帮助文档避免把 ZIP 当物业估值输入。火灾高发区的邮编可能影响保险报价字段——属于另一个微服务。

## 西班牙裔社区地名

San José 等带重音地名，搜索应忽略重音或双向匹配。客户输入 San Jose 无音标时也应匹配正确条目。排序规则使用 localeCompare 指定 es-US 或 und 选项。

## 常见问答

**Q：90210 属于洛杉矶市吗？** 行政归属与邮政命名可能不同，以下拉列表为准。**Q：一个订单多个 ZIP？** 分拆包裹时每件商品可有不同发货 ZIP。**Q：县名是否必填？** 邮寄通常不必，部分税率引擎需要 county FIPS。`,

  "canada-postal-format": `## Forward Sortation Area 含义

邮编前三位为 FSA，反映区域邮局；后三位为本地投递单元 LDU。更改 FSA 可能影响营销分群。表单分区输入比一整段更易纠错，但 API 合并时要统一大写与单空格。

## 魁北克法语界面

省列表显示 Québec，错误拼写会导致用户不信任。街道类型法语缩写（Rue、Av.）与英语混用时应宽容解析。Bilingual 错误消息优先法语依法要求视具体业务而定。

## 常见问答

**Q：加拿大能否用美国 ZIP 字段？** 绝对不能共用组件校验。**Q：邮编带连字符吗？** 官方打印常带空格，存储建议去空格或统一格式。**Q：虚拟加拿大地址？** 本站提供格式练习，寄信须核实 Canada Post。`,

  "cross-border-shipping": `## 关税与 Incoterms

地址写在谁名下影响进口商记录，但 DDP/DAP 术语决定谁付关税。测试跨境报价时，用固定 CA 收货人与 US 发货人组合，断言 duties 字段是否出现。不要用随机地址测海关，以免 sandbox 与生产不一致。

## 币种与地址联动

显示 CAD 运费时，省字段必须完整。美国 PR 领地（波多黎各等）不是本博客重点，但全球化产品要另列国家，避免选 US 却填圣胡安邮编。

## 常见问答

**Q：多伦多地址要省名全称吗？** ON 缩写即可。**Q：跨境退货地址？** 需仓库级固定地址，不建议随机。**Q：A1A 1A1 小写？** 输入时自动转大写存储。`,

  "ecommerce-checkout-qa": `## 礼品订单与匿名配送

礼品单可能隐藏发件人价格，但地址仍须有效。测试「送给朋友」流程时，账单地址与收货地址分属不同 persona。留言字段 emoji 与多字节字符应不破坏面单编码。

## 地址簿与默认地址

登录用户切换默认地址后，税率与运费应即时刷新。删除默认地址时的 fallback 逻辑要测。地址簿中编辑旧订单地址不应 retroactive 改已支付订单，除非明确支持。

## 常见问答

**Q：自动填充浏览器地址？** 应触发 validate，不可跳过规则。**Q：Shop Pay / Apple Pay 地址？** 钱包返回的结构需映射到内部模型。**Q：黑五期间只测 CA？** 至少再测 TX、NY、OR 各一组。`,

  "form-validation-patterns": `## 客户端与服务端双重校验

前端校验为体验，服务端为安全。所有正则须在服务端重复。恶意请求可绕过浏览器直接打 API。对地址字段做长度上限与 Unicode 规范化（NFC）。

## 自定义地址与经纬度

部分店铺允许地图选点生成地址。需在保存时逆地理编码并提示用户确认邮编。测试 GPS 偏差点与 manual override 冲突。

## 常见问答

**Q：emoji 地址行？** 应拒绝或剥离非可打印字符。**Q：HTML 注入？** 输出编码，存储不执行。**Q：null byte？** 过滤 %00 防止下游 C 库截断。`,

  "hawaii-island-mail": `## 岛屿间航运与水产禁运

的活海鲜、植物有额外检疫。地址正确不代表可承运。产品应在商品维度维护禁运规则，而非地址模块单独承担。

## 时区与客户服务

夏威夷单一时区 Hawaii-Aleutian，客服排班与「今日达」文案需一致。跨日期线营销邮件注意日期字段。

## 常见问答

**Q：夏威夷是美国州吗？** 是，使用 HI 与美元。**Q：与关岛地址混淆？** 关岛为领地，国家代码不同。**Q：96815 区域？** 檀香山常见观光带，运费仍可能附加。`,

  "identity-fields-mock": `## 性别与称谓字段

欧美表单可能出现 salutation、middle initial。与本地身份证体系不同，测试应覆盖 optional 中间名、后缀 Jr.。GDPR 场景注意最小化收集。

## 邮箱与电话一致性

区号与州不匹配的 persona 可用来测风控提示。短信 OTP 测试使用 Twilio magic number 等，勿发到真实号。

## 常见问答

**Q：生日用 UTC 还是本地？** 年龄门槛以用户所选国家时区为准并写进规则。**Q：随机姓名冒犯？** 使用明显虚构组合或官方 fake name 列表。**Q：SSN 测试？** 仅用文档公布的测试号段。`,

  "legal-use-fake-data": `## 录音录像与证据效力

演示视频中的地址若被误认为真实，可能引发诽谤或骚扰风险。水印「DEMO DATA」与抖动处理可降低误解。法庭不采纳随意生成的记录作为真实居住证明。

## 儿童与弱势群体

勿生成看似真实的儿童身份用于非授权实验。遵守 COPPA 等平台专项法规。

## 常见问答

**Q：公开 GitHub 放 fixture？** 可以，但勿含真实泄露数据。**Q：客户要求删除测试数据？** 走数据保留政策，测试租户应可一键清空。**Q：政府招标演示？** 使用甲方提供的脱敏样本优先。`,

  "new-hampshire-sales-tax": `## 边境商场与马萨诸塞顾客

tax holiday 与邻州政策对比是媒体报道焦点，测试购物车宣传 banner 勿夸大。NH 车牌在停车场不算地址字段，但说明消费场景。

## 冬季旅游与滑雪村

白山地区度假租赁地址多，短租平台集成要注意 cleaning fee 税目。地址自动完成应包含 village 名。

## 常见问答

**Q：NH 收所得税吗？** 仅限利息股息等特定收入，与本文销售税主题不同。**Q：03101 曼彻斯特？** 常见但需列表验证。**Q：无税是否意味着无运费？** 否，物流另计。`,

  "nyc-apartment-address": `## 门卫签收与代为保管

Doorman building 可能需要手机号二次验证。测试 delivery instructions 字段 280 字符截断。大件家电需预约，与地址分离在物流服务表。

## 行政区与邮编错位

Brooklyn、Queens 用户心理「城市」与 USPS city 名可能不同。自动完成选官方承认名称，展示可用别名字段。

## 常见问答

**Q：NY vs NYC？** 州缩写 NY，城市字段填 New York 或区名视承运商。**Q：缺少 Apt 的后果？** 高概率退件或遗失。**Q：曼哈顿楼宇名？** 可放第二行辅助，不可取代门牌。`,

  "payment-sandbox-address": `## 对账与退款地址

退款原路返回时账单地址影响对账单展示，不改变物流。Webhook 中 billing_details 应完整存档。多币种订单地址字段仍常用英文美国格式作卡校验。

## PCI 范围

沙箱密钥与生产隔离；勿在日志打印完整卡号。地址属于持卡人数据周边，同样最小化记录。

## 常见问答

**Q：PayPal sandbox 国家？** 虚拟买家可设 US，地址填测试组合。**Q：失败 AVS 是否阻塞？** 依商户风险配置，在测试中逐一断言。**Q：订阅续费要重新收集地址吗？** 视网关 token 能力，需单独用例。`,

  "playwright-address-fixtures": `## 录制回放与数据脱敏

Codegen 可能把真实地址录进脚本，提交前 review。CI 环境变量注入 persona，避免硬编码 PII。失败截图马赛克处理再上传 artifact。

## 并行测试隔离

worker 间勿共享可变的地址计数器导致碰撞。数据库清理脚本按测试租户 truncate。

## 常见问答

**Q：visual regression 含地址？** 快照中地址可替换为固定字符串。**Q：mobile viewport 地址表单？** 单列布局另录一组用例。**Q：flaky 自动完成？** mock network 而非依赖 Google Places 实时。`,

  "po-box-street-mail": `## CMRA 与私人邮箱店

Commercial Mail Receiving Agency 地址看似街道实为信箱，快递政策可能拒绝。USPS 有特定标注要求。B2B 合同应披露是否接受 CMRA。

## 农村信箱集群

Cluster box 单位号码仍需在第二行标明。测试 rural 用户与普通城市用户切换运费。

## 常见问答

**Q：PO Box 写两行？** 标准写法 PO Box 在 Line1，城市州 ZIP 末行。**Q：FedEx 到信箱？** 历史政策多变，查阅当前服务说明。**Q：虚拟邮箱 vs PO Box？** 不同概念，电子邮箱不用于实体包裹。`,

  "real-address-vs-virtual": `## 性能与配额

真实样本若调用外部地理编码 API，注意速率限制。批量测试用缓存的静态 JSON。虚拟模式可无限生成但不可声称已验证。

## 法律与政府项目

政府采购可能要求数据可追溯来源。真实模式使用公开记录时，保留数据快照日期元数据。

## 常见问答

**Q：能否混用两种模式同一用例？** 前后端应标注 dataSource 字段。**Q：真实地址失败率？** 地图 API 偶发超时，需重试策略。**Q：用户上传地址验证？** 与生成器无关，走专用验证服务。`,

  "rural-route-highway": `## 重新编址通知

USPS 街道化项目会通知居民更新；CRM 中老地址可能失效。数据团队维护旧 RR 到新街道映射表用于历史订单查询。

## E911 与紧急服务

紧急定位系统地址不同于邮寄地址，政府项目需分库。一般电商只关心 mailing。

## 常见问答

**Q：HC Box 与 RR Box？** 都属于合约路线，解析规则类似。**Q：是否仍接收新 RR？** 各地不同，系统应宽松输入。**Q：导航软件不认 RR？** 常见，邮寄仍可能有效。`,

  "temp-mail-registration": `## 邮件延迟与刷新策略

临时 inbox 轮询间隔影响 E2E 时长。Playwright 应 waitForMail 带超时与退避。生产环境禁用一次性域名列表可配置。

## 链接安全

邮件内重置密码链接应只在测试租户可用。防止误发到员工真实邮箱的 staging 配置检查。

## 常见问答

**Q：HTML 邮件渲染测试？** 使用固定模板 snapshot。**Q：多因素 OTP 与邮件先后？** 编排两个 channel 的等待。**Q：GrabMail 类代理？** 注意会话过期与 CORS 仅测试环境。`,

  "texas-address-sprawl": `## ERCOT 与地址无关但要分库

德州电力市场独立，账单地址用于公用事业开户时是另一产品线。电商运费分区常用 ZIP cluster，达拉斯-沃斯堡大都市圈跨度大。

## 飓风与应急地址

应急疏散订单可能临时更改收货点，账户应支持一次性地址而不覆盖默认。

## 常见问答

**Q：TX 无收入税是否影响销售税？** 有州及地方销售税，勿混淆。**Q：770xx 休斯敦？** 常见核心区段。**Q：边境 El Paso？** 跨境物流另测海关。`,

  "uk-virtual-address-notes": `## Royal Mail 与地址别名

英国 locality 字段层次复杂，County 常可省略。 postcode 是投递关键。虚拟英国样本用于 UI，勿声称可用于 DVLA 等政府注册。

## 脱欧后海关

GB 与 EU 包裹需 EORI 等，与地址格式并行测试。北爱尔兰特殊安排另列规则。

## 常见问答

**Q：SW1A 1AA 示例？** 常用于白金汉宫邮编科普。**Q：flat 编号？** 相当于 Apt，放第二行。**Q：苏格兰、威尔士？** 国家字段选 UK，地方自称在地址行体现。`,

  "usps-verify-tools": `## NCOA 与搬家

National Change of Address 数据库用于批量邮件更新。营销系统与一次性生成的测试地址无直接关系，但 B2B 邮寄应了解。

## Delivery Point Validation

DPV 指标表示是否精确到投递点。SaaS 地址验证厂商据此收费。集成时区分「可投递」与「仅地理存在」。

## 常见问答

**Q：API 密钥生产？** 单独合同与计费。**Q：误杀有效地址？** 提供用户覆盖申诉流程。**Q：国际地址用 USPS？** 不负责，换各国邮政 API。`,

  "virtual-address-testing": `## 合成数据治理

企业应登记哪些系统允许合成地址、保留多久。过期自动 purge。与真实用户数据隔离网络与凭据。

## 基准测试

性能压测用虚拟地址避免意外触碰真实用户通知渠道（短信/邮件）。

## 常见问答

**Q：开源库 faker 与本站？** 可互补，注意许可与字段格式。**Q：截图打码？** 仍建议用明显虚构城市名。**Q：GDPR 删除权？** 虚拟测试 persona 无数据主体，但仍应清理库表。`,
};

const MARKER_START = "## 场景深化与实操清单";
const MARKER_END = "## 延伸阅读与工具配合";

for (const [slug, replacement] of Object.entries(UNIQUE)) {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) continue;
  let raw = fs.readFileSync(filePath, "utf8");
  const start = raw.indexOf(MARKER_START);
  const end = raw.indexOf(MARKER_END);
  if (start === -1 || end === -1) continue;
  raw =
    raw.slice(0, start) +
    replacement.trim() +
    "\n\n" +
    raw.slice(end);
  fs.writeFileSync(filePath, raw, "utf8");
}

const countChars = (s) => [...s.replace(/\s/g, "")].length;
const short = [];
for (const f of fs.readdirSync(BLOG_DIR).filter((n) => n.endsWith(".md") && n !== "README.md")) {
  const body = fs.readFileSync(path.join(BLOG_DIR, f), "utf8").replace(/^---[\s\S]*?---\n?/, "");
  const n = countChars(body);
  if (n < 1000) short.push([n, f]);
}
console.log("Replaced", Object.keys(UNIQUE).length, "generic sections.");
console.log("Under 1000:", short.length, short);
process.exit(short.length ? 1 : 0);