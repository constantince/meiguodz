import type { AddressRegion } from "./address-data";

type CountryPageContent = {
  title: string;
  wikipediaZhHref?: string;
  intro: string;
  factsTitle: string;
  facts: string[];
  faqs: { q: string; a: string }[];
  metaDescription: string;
};

type CountryContentPair = {
  zh: CountryPageContent;
  en: CountryPageContent;
};

export const EXTENDED_COUNTRY_PAGE_CONTENT: Partial<
  Record<Exclude<AddressRegion, "us">, CountryContentPair>
> = {
  jp: {
    zh: {
      title: "日本国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/日本",
      intro:
        "日本位于东亚，由本州、北海道、九州、四国等主要岛屿及众多小岛组成，东临太平洋，西隔东海与中国、朝鲜半岛相望。日本历史漫长，从古坟时代、律令国家、武士幕府到明治维新与战后重建，形成了独特的神道与佛教并存、和食、茶道、浮世绘与当代流行文化并重的社会面貌。政治体制为议会制君主立宪，天皇为国家象征，内阁与国会负责实际治理。经济长期以制造业、汽车、电子、精密机械、动漫游戏和服务业闻名，东京、大阪、名古屋、横滨、福冈等城市构成世界级都市群。日本人口老龄化程度全球领先，公共医疗与社会保障体系完善，但劳动力短缺、地方衰退与自然灾害风险持续考验政策。对外关系上深度参与亚太经贸，日元、东芝、丰田等企业及动漫文化具有全球影响力。日本地址常用都道府县、市区町村与「〒」邮编（三位-四位），番地门牌顺序与西方国家不同，国际化表单测试时需特别注意字段顺序与汉字片假名混排。",
      factsTitle: "日本概况要点",
      facts: [
        "议会制君主立宪国家，经济以高端制造、汽车电子与服务业为支柱。",
        "人口高度集中于太平洋沿岸都市带，老龄化与地方人口减少突出。",
        "地址体系含都道府县、市区町村及七位邮编，书写顺序与欧美差异大。",
        "东京为世界主要金融中心之一，流行文化与旅游业影响力广泛。",
      ],
      faqs: [
        {
          q: "日本邮编格式有什么特点？",
          a: "常见为七位数字，常以「〒123-4567」形式书写，中间有连字符。系统不应强制五位美国邮编规则。",
        },
        {
          q: "日本地址为什么要区分都道府县和市区町村？",
          a: "都道府县相当于一级行政区，市区町村为基层单位，配送、统计与部分表单校验会依赖这两级字段。",
        },
        {
          q: "日本虚拟地址适合哪些测试？",
          a: "适合跨境电商、物流、日文表单、片假名/汉字混排及亚太区结账流程的联调与验收。",
        },
      ],
      metaDescription:
        "生成日本虚拟地址与虚拟身份，支持都道府县、城市、七位邮编与配套姓名字段，适合日文表单与国际化测试。",
    },
    en: {
      title: "Japan Virtual Address Format",
      intro:
        "Japan is an island nation in East Asia with dense coastal cities, an aging society, and a global manufacturing and technology base. Japanese addresses typically use prefecture, city/ward, town area, block, and building number, with seven-digit postal codes often written as 123-4567. Virtual Japan addresses help test charset handling, field order, and Asia-Pacific checkout flows.",
      factsTitle: "Japan Address Testing Notes",
      facts: [
        "Postal codes are usually seven digits, often hyphenated after the third digit.",
        "Prefecture and municipality fields are common in domestic and international forms.",
        "Kanji and kana in names and place labels require full Unicode support.",
        "Address line order differs from US-style street-city-state-zip layouts.",
      ],
      faqs: [
        {
          q: "How should Japanese postal codes be validated?",
          a: "Allow seven-digit formats with an optional hyphen; numeric-only five-digit ZIP rules will fail valid Japanese input.",
        },
        {
          q: "Are prefecture fields required?",
          a: "Many shipping, tax, and analytics flows expect prefecture plus city; keep both fields in your schema.",
        },
        {
          q: "What can I test with Japan virtual addresses?",
          a: "Ecommerce, logistics labels, Japanese localization, CRM entry, and multinational address autofill.",
        },
      ],
      metaDescription:
        "Generate Japan virtual addresses and identity fields with prefecture, city, postal code, phone, and email for QA and form testing.",
    },
  },
  it: {
    zh: {
      title: "意大利国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/意大利",
      intro:
        "意大利位于欧洲南部，伸入地中海的半岛国度，北部毗邻阿尔卑斯山脉，拥有罗马、威尼斯、佛罗伦萨、米兰等历史名城。意大利是古罗马帝国与文艺复兴的重要发源地，对西方法律、建筑、艺术与天主教文化影响深远。二战后成立共和国，实行议会民主，中央政府与二十个大区共同治理。经济以制造业、时尚奢侈品、机械、食品加工、旅游和设计产业见长，中小企业与家族企业传统深厚。北部工业区人均收入较高，南部社会发展相对滞后，青年就业与公共债务长期是政治议题。意大利是欧盟与欧元区创始成员国，里拉废止后使用欧元。人口老龄化、移民融合与气候变化下的极端天气亦受到关注。意式地址多含街道名、门牌号、五位 CAP 邮编、城市及省份缩写，测试欧盟南欧表单时宜验证重音字母与较长地名换行。",
      factsTitle: "意大利概况要点",
      facts: [
        "欧盟创始成员国，欧元区成员，议会制共和国。",
        "制造业、时尚、旅游和农业食品出口在经济中占重要地位。",
        "大区与省份两级行政划分常出现在地址与税费逻辑中。",
        "罗马为首都与文化中心，米兰为金融与时尚之都。",
      ],
      faqs: [
        {
          q: "意大利邮编 CAP 是几位？",
          a: "一般为五位数字。前两位常与省份区域相关，不宜与美国 ZIP 混用同一套校验。",
        },
        {
          q: "地址里常见 Via、Piazza 等前缀吗？",
          a: "常见。街道类型缩写应完整保存，避免在规范化时误删导致配送或发票异常。",
        },
        {
          q: "意大利虚拟地址适合什么场景？",
          a: "适合欧盟结账、西语/意语字符、省份字段及跨境物流表单的测试。",
        },
      ],
      metaDescription:
        "生成意大利虚拟地址与身份信息，支持省份、城市、五位邮编及电话邮箱字段，适合欧盟表单测试。",
    },
    en: {
      title: "Italy Virtual Address Format",
      intro:
        "Italy is a southern European republic and EU member known for manufacturing, fashion, tourism, and rich regional diversity. Addresses usually list street and number, five-digit CAP postal code, city, and often province. Virtual Italy addresses support EU checkout, accented Latin characters, and regional field validation.",
      factsTitle: "Italy Address Testing Notes",
      facts: [
        "CAP postal codes are typically five digits.",
        "Province or region fields appear frequently in shipping and tax flows.",
        "Street types such as Via and Piazza should be preserved in normalization.",
        "Unicode is required for accented Italian place names.",
      ],
      faqs: [
        {
          q: "How are Italian CAP codes structured?",
          a: "They are usually five digits; the first two often map to a province area—do not reuse US ZIP validation.",
        },
        {
          q: "Should province be stored with city?",
          a: "Yes for many carriers and tax rules; treat province as a first-class field, not optional metadata.",
        },
        {
          q: "When to use Italy virtual addresses?",
          a: "EU ecommerce, invoicing, CRM, and multilingual address display testing.",
        },
      ],
      metaDescription:
        "Generate Italy virtual addresses with province, city, CAP, phone, and email fields for EU form and shipping QA.",
    },
  },
  ru: {
    zh: {
      title: "俄罗斯国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/俄罗斯",
      intro:
        "俄罗斯横跨欧亚大陆，是世界上面积最大的国家，拥有极丰富的能源、矿产、森林与淡水资源。莫斯科为首都和政治经济中心，圣彼得堡是重要的文化港口城市，西伯利亚与远东地区地广人稀。历史从基辅罗斯、沙皇俄国、苏联到当代俄罗斯联邦，政治体制为联邦总统制，联邦主体包括共和国、边疆区、州等多样类型。经济高度依赖石油、天然气、金属与军火出口，制造业与科技产业在制裁环境下寻求再平衡。俄罗斯是多民族国家，俄语为官方语言，东正教文化影响深厚。人口分布西密东疏，面临人口停滞、基础设施区域差距及与周边国际关系波动等挑战。地址体系常用邮政编码（六位）、联邦主体、城市、街道与建筑号，西里尔字母为主，国际化系统须支持俄文编码与较长行政区名称。",
      factsTitle: "俄罗斯概况要点",
      facts: [
        "联邦总统制国家，能源与资源出口对经济影响显著。",
        "领土横跨十一时区，地域与民族构成极为多元。",
        "地址常用六位邮编及联邦主体、城市等层级字段。",
        "莫斯科、圣彼得堡集中了人口、金融与文化资源。",
      ],
      faqs: [
        {
          q: "俄罗斯邮编一般几位？",
          a: "常见为六位数字。校验规则与英美五位数不同，应单独配置。",
        },
        {
          q: "表单需要支持西里尔字母吗？",
          a: "需要。街道与城市名常以俄文书写，数据库、PDF 与邮件模板均应使用 UTF-8。",
        },
        {
          q: "俄罗斯虚拟地址适合哪些测试？",
          a: "适合东欧物流、多语言字符集、长字段布局及跨境账单地址的联调。",
        },
      ],
      metaDescription:
        "生成俄罗斯虚拟地址与虚拟身份，支持六位邮编、联邦主体与城市字段，适合俄文表单与国际化测试。",
    },
    en: {
      title: "Russia Virtual Address Format",
      intro:
        "Russia is the world’s largest country by area, a federal presidential republic with major cities such as Moscow and Saint Petersburg. Addresses commonly use a six-digit postal index, region, city, street, and building number, often in Cyrillic script. Virtual Russia addresses help test charset, long administrative names, and Eurasian shipping forms.",
      factsTitle: "Russia Address Testing Notes",
      facts: [
        "Postal codes are typically six digits.",
        "Federal subject and city fields are standard in domestic layouts.",
        "Cyrillic text requires Unicode throughout storage and rendering.",
        "Western and Asian field order assumptions may not match local practice.",
      ],
      faqs: [
        {
          q: "How long are Russian postal codes?",
          a: "Usually six digits—do not validate them with five-digit US ZIP logic.",
        },
        {
          q: "Is Cyrillic support mandatory?",
          a: "Yes for realistic labels and identity pairing; transliteration alone may break user expectations.",
        },
        {
          q: "What to test with Russia virtual addresses?",
          a: "Localization, CRM import, label printing, and cross-border billing address workflows.",
        },
      ],
      metaDescription:
        "Generate Russia virtual addresses and identity data with region, city, six-digit postal code, phone, and email fields.",
    },
  },
  ar: {
    zh: {
      title: "阿根廷国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/阿根廷",
      intro:
        "阿根廷位于南美洲南部，安第斯山脉西侧，东临大西洋，拥有潘帕斯草原、巴塔哥尼亚与丰富的农业资源。独立以来经历移民潮、出口导向发展与周期性经济危机，拉丁文化、探戈、足球与牛肉烧烤是其国际形象的重要符号。政治为联邦总统制，二十三省与联邦首都布宜诺斯艾利斯共享权力。经济传统上以大豆、玉米、牛肉、葡萄酒及能源矿产出口为支柱，制造业与服务业集中在首都圈。比索汇率波动与通胀、外债重组、收入分配与社会福利改革时常引发公共讨论。阿根廷人口以欧洲移民后裔为主，天主教影响广泛，南部与北部发展差距明显。地址格式常含街道、门牌、城市、省份与 CPA 邮编（字母数字组合），南部邮编与首都区差异较大，测试拉美西班牙语环境时宜注意重音与较长字段。",
      factsTitle: "阿根廷概况要点",
      facts: [
        "南美洲联邦共和国，农业与能源出口在经济中地位突出。",
        "布宜诺斯艾利斯为全国政治、金融与文化中心。",
        "邮编 CPA 可含字母数字，不宜仅用纯数字美国规则。",
        "西班牙语为主体语言，与拉美其他国家地址习惯相近。",
      ],
      faqs: [
        {
          q: "阿根廷邮编一定是纯数字吗？",
          a: "不一定。CPA 等新式邮编可包含字母，系统应允许多样格式或单独配置阿根廷规则。",
        },
        {
          q: "省份字段在地址里重要吗？",
          a: "重要。联邦各省份在税费、统计与配送分区中常被使用，应与城市一并保存。",
        },
        {
          q: "阿根廷虚拟地址适合哪些测试？",
          a: "适合拉美电商、西班牙语表单、跨境物流及比索区用户注册流程测试。",
        },
      ],
      metaDescription:
        "生成阿根廷虚拟地址与身份信息，支持省份、城市、CPA 邮编及电话邮箱，适合拉美表单测试。",
    },
    en: {
      title: "Argentina Virtual Address Format",
      intro:
        "Argentina is a large South American federal republic whose economy blends agriculture, energy, and services around Buenos Aires. Addresses typically include street, number, city, province, and postal codes that may use alphanumeric CPA formats. Virtual Argentina addresses support Latin American Spanish forms and cross-border shipping QA.",
      factsTitle: "Argentina Address Testing Notes",
      facts: [
        "Province fields are common alongside city names.",
        "Postal codes may be alphanumeric depending on the CPA pattern in use.",
        "Spanish diacritics require Unicode in names and streets.",
        "Layouts resemble other Latin American markets—useful for regional regression tests.",
      ],
      faqs: [
        {
          q: "Are Argentine postal codes numeric only?",
          a: "Not always—CPA-style codes can include letters; avoid US-only ZIP validators.",
        },
        {
          q: "Why store province with city?",
          a: "Tax, analytics, and carrier routing often rely on both fields together.",
        },
        {
          q: "Use cases for Argentina virtual addresses?",
          a: "LATAM signup, checkout, CRM, and Spanish UI copy testing.",
        },
      ],
      metaDescription:
        "Generate Argentina virtual addresses with province, city, postal code, phone, and email for LATAM QA.",
    },
  },
  tw: {
    zh: {
      title: "台湾地区概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/台湾",
      intro:
        "台湾位于东亚西太平洋，主体为台湾岛，另有澎湖、金门、马祖等群岛，地形多山，西部平原人口密集。近代经历清治、日治与战后发展，形成繁体中文为主、闽南、客家与原住民族文化并存的多元社会。政治体制为半总统制民主政体，地方政府分直辖市、县、市层级。经济从劳动密集型加工出口转向半导体、电子信息、精密机械与服务业，台积电等企业在全球芯片供应链中占据关键地位。台北、新北、台中、高雄等城市构成都会带，人均收入在亚洲偏高，全民健康保险与教育普及度高。地震与台风等自然灾害频繁，能源对外依存与两岸经贸关系亦影响长期政策讨论。台湾地址通常含邮递区号（三位或五位）、县市、乡镇市区及路街巷弄号，繁体字与「台」「臺」异体字在表单中可能出现，测试时宜支持完整 Unicode 与较细的门牌层级。",
      factsTitle: "台湾概况要点",
      facts: [
        "半导体与电子制造业在全球供应链中角色突出。",
        "使用繁体中文，地址层级含县市、乡镇市区及路街门牌。",
        "邮递区号多为三位或五位数字，与大陆邮编体系不同。",
        "西部平原人口密集，山地离岛地址格式可能更简略。",
      ],
      faqs: [
        {
          q: "台湾邮递区号几位？",
          a: "常见为三位（如 100）或扩展为五位，不应套用中国大陆六位邮编或美国五位 ZIP 的单一规则。",
        },
        {
          q: "地址需要写到「巷」「弄」「号」吗？",
          a: "本地习惯常包含巷弄楼层，国际化表单若省略字段，应在 UI 上说明或合并到街道行以保持可读性。",
        },
        {
          q: "台湾虚拟地址适合哪些测试？",
          a: "适合繁体中文界面、电商配送、发票地址及亚太区会员注册字段验证。",
        },
      ],
      metaDescription:
        "生成台湾虚拟地址与虚拟身份，支持县市、乡镇、邮递区号与繁体姓名字段，适合繁体表单测试。",
    },
    en: {
      title: "Taiwan Virtual Address Format",
      intro:
        "Taiwan is an island economy in East Asia known for advanced semiconductor manufacturing and dense urban counties. Addresses use postal codes (often three or five digits), county/city, district, and detailed lane/alley/building lines in Traditional Chinese. Virtual Taiwan addresses help test CJK charset, fine-grained street fields, and APAC registration flows.",
      factsTitle: "Taiwan Address Testing Notes",
      facts: [
        "Traditional Chinese labels need full Unicode support.",
        "Postal codes are not interchangeable with PRC six-digit formats.",
        "County/city and district layers are standard in local forms.",
        "Lane, alley, and floor details may appear in a single street line.",
      ],
      faqs: [
        {
          q: "How many digits are Taiwan postal codes?",
          a: "Often three or five digits—configure validation separately from US ZIP or PRC post codes.",
        },
        {
          q: "Should forms capture lane and alley details?",
          a: "Many local addresses include them; either dedicate fields or allow long free-text street lines.",
        },
        {
          q: "Testing scenarios?",
          a: "Traditional Chinese UI, ecommerce shipping, invoices, and member profile address entry.",
        },
      ],
      metaDescription:
        "Generate Taiwan virtual addresses and identity fields with county, district, postal code, phone, and email.",
    },
  },
  cn: {
    zh: {
      title: "中国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/中华人民共和国",
      intro:
        "中国位于东亚，国土辽阔，地形多样，东部分布密集的人口与城市群，西部则有高原、盆地与边境省份。中华文明历史悠久，改革开放以来经济快速增长，现已成为世界第二大经济体和全球制造业、贸易与数字支付的重要枢纽。政治体制为中国共产党领导的人民共和国，行政区域分省、自治区、直辖市及特别行政区。经济由制造业、基础设施建设、数字经济、消费服务与科技创新共同驱动，长三角、珠三角、京津冀等城市带吸纳大量人口与资本。人民币国际化、绿色转型、人口结构变化与区域协调发展是长期政策主题。普通话为官方语言，简体字为主，地址书写通常按省、市、区/县、街道/乡镇、门牌顺序排列，邮政编码为六位数字。跨境表单测试中国地址时，应校验行政区划级联、手机号格式及简体汉字存储。",
      factsTitle: "中国概况要点",
      facts: [
        "世界人口大国，制造业与数字经济规模居全球前列。",
        "行政区划含省、市、区县等多级，地址字段常与级联选择联动。",
        "邮政编码为六位数字，与省区间有对应关系但并非唯一确定门牌。",
        "简体中文与大陆手机号（11 位）在注册表单中极为常见。",
      ],
      faqs: [
        {
          q: "中国邮编一定是六位数字吗？",
          a: "是的，常见为六位。系统应允许前导零，并避免按美国 ZIP 截断或补零逻辑误处理。",
        },
        {
          q: "为什么需要省市区多个字段？",
          a: "配送、统计、发票与风控普遍依赖完整行政区划，缺少区级字段可能导致校验失败。",
        },
        {
          q: "中国虚拟地址适合哪些测试？",
          a: "适合大陆电商、物流、简体表单、手机号验证码流程及跨境对华业务的地址组件测试。",
        },
      ],
      metaDescription:
        "生成中国虚拟地址与虚拟身份，支持省市区、六位邮编、简体姓名与电话字段，适合大陆表单测试。",
    },
    en: {
      title: "China Virtual Address Format",
      intro:
        "China is a large East Asian economy with tiered administrative divisions—province, prefecture-level city, district/county—and six-digit postal codes. Simplified Chinese street addresses and 11-digit mobile numbers dominate signup flows. Virtual China addresses support cascaded region selectors, charset handling, and cross-border commerce QA.",
      factsTitle: "China Address Testing Notes",
      facts: [
        "Postal codes are six digits; preserve leading zeros.",
        "Province, city, and district fields are usually all required.",
        "Simplified Chinese requires UTF-8 end to end.",
        "Phone validation often expects mainland 11-digit mobile patterns.",
      ],
      faqs: [
        {
          q: "Are Chinese postal codes always six digits?",
          a: "Yes in common usage—do not apply five-digit US ZIP rules.",
        },
        {
          q: "Why multiple admin levels?",
          a: "Carriers, invoicing, and compliance frequently need province, city, and district together.",
        },
        {
          q: "What to test?",
          a: "Region cascades, ecommerce checkout, SMS OTP pairing, and CRM imports for mainland users.",
        },
      ],
      metaDescription:
        "Generate China virtual addresses with province, city, district, postal code, phone, and Simplified Chinese name fields.",
    },
  },
  tr: {
    zh: {
      title: "土耳其国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/土耳其",
      intro:
        "土耳其地跨欧亚，博斯普鲁斯海峡分隔欧洲与亚洲部分，历史上为奥斯曼帝国核心地带，既受中东文化影响又与欧洲制度接轨。1923 年成立共和国，现为议会共和制，安卡拉为首都，伊斯坦布尔为最大城市与商贸旅游中心。经济混合了制造业、纺织、汽车、建筑、旅游业与农业，是北约成员国，近年来推进区域枢纽与能源过境国战略。土耳其里拉汇率波动与通胀、叙利亚难民安置、世俗与宗教平衡、地震灾害重建等议题广受关注。人口年轻且增长较快，安纳托利亚内陆与沿海城市的发展差距明显。土耳其地址多含 mahalle（街区）、街道、门牌、 ilçe（区）、 il（省）及五位邮编，拉丁字母土耳其文含特殊字符（如 ğ、ş、ı），表单与邮件模板须支持完整拉丁扩展字符集。",
      factsTitle: "土耳其概况要点",
      facts: [
        "横跨欧亚的战略位置，伊斯坦布尔为重要经贸与旅游枢纽。",
        "制造业、建筑、旅游与农业在经济中占比高。",
        "地址含省、区及五位邮编，土耳其文拉丁字母含特殊字符。",
        "年轻人口结构明显，近年面临通胀与货币波动挑战。",
      ],
      faqs: [
        {
          q: "土耳其邮编几位？",
          a: "一般为五位数字。应与美国 ZIP 分开配置，并允许前导零。",
        },
        {
          q: "土耳其文字符如何测试？",
          a: "注意 ğ、ü、ş、ı、ö、ç 等字符在输入、存储与大写转换中的正确性。",
        },
        {
          q: "土耳其虚拟地址适合哪些场景？",
          a: "适合中东欧电商、跨境物流、多语言字符及欧盟邻近市场结账测试。",
        },
      ],
      metaDescription:
        "生成土耳其虚拟地址与身份信息，支持省份、区、五位邮编及土耳其语姓名字段，适合跨境表单测试。",
    },
    en: {
      title: "Turkey Virtual Address Format",
      intro:
        "Turkey bridges Europe and Asia, with major hubs in Istanbul and Ankara. Addresses use province, district, five-digit postal codes, and Turkish Latin script with special characters. Virtual Turkey addresses help test extended Latin charsets, MENA/EU border ecommerce, and shipping label layouts.",
      factsTitle: "Turkey Address Testing Notes",
      facts: [
        "Postal codes are typically five digits.",
        "Province and district fields appear together in many forms.",
        "Turkish-specific letters must survive uppercasing and persistence.",
        "Useful for testing between EU and Middle Eastern address conventions.",
      ],
      faqs: [
        {
          q: "Postal code length?",
          a: "Usually five digits—keep separate validators from US ZIP logic.",
        },
        {
          q: "Special character handling?",
          a: "Verify ğ, ş, ı, and related glyphs in inputs, PDFs, and emails.",
        },
        {
          q: "When to use Turkey virtual addresses?",
          a: "Cross-border checkout, CRM, localization, and carrier integration QA.",
        },
      ],
      metaDescription:
        "Generate Turkey virtual addresses with province, district, postal code, phone, and email for international forms.",
    },
  },
  kr: {
    zh: {
      title: "韩国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/大韩民国",
      intro:
        "韩国位于朝鲜半岛南部，三面环海，与朝鲜以军事分界线相邻。二战后经济从废墟崛起，形成以财阀、出口导向制造、半导体、造船、汽车、化妆品与流行文化（K-pop、影视）为特色的发展模式，被称为「汉江奇迹」。政治为总统制民主体制，首尔首都圈聚集全国约半数人口。韩国社会教育竞争激烈，互联网与智能手机普及率全球领先，人口老龄化与低生育率日益严峻。对外经贸依赖出口，与中美日等国关系深刻影响产业与安全政策。韩语谚文地址常含道/广域市、区/郡、道路名或洞名及五位邮编（2020 年起新地址体系推广道路名地址）。测试韩文表单时需支持谚文与汉字地名并存及韩国手机号格式。",
      factsTitle: "韩国概况要点",
      facts: [
        "出口导向高科技制造与流行文化产业发达。",
        "首尔都市圈人口高度集中，是全国经济与行政中心。",
        "邮编五位，地址体系含旧洞名与新道路名两种常见写法。",
        "互联网渗透率极高，移动端注册与支付场景普遍。",
      ],
      faqs: [
        {
          q: "韩国邮编是几位？",
          a: "一般为五位数字。校验逻辑应独立于美国 ZIP 与日本七位邮编。",
        },
        {
          q: "道路名地址和洞地址有什么区别？",
          a: "道路名地址为近年推广格式，旧表单可能仍使用洞/号；测试时应兼容较长街道行或双格式。",
        },
        {
          q: "韩国虚拟地址适合哪些测试？",
          a: "适合韩文界面、跨境电商、物流面单及亚太区手机号验证联调。",
        },
      ],
      metaDescription:
        "生成韩国虚拟地址与虚拟身份，支持广域市、区、五位邮编及韩文姓名字段，适合韩文表单测试。",
    },
    en: {
      title: "South Korea Virtual Address Format",
      intro:
        "South Korea is a high-income East Asian economy centered on Seoul, with strong electronics, automotive, and cultural exports. Addresses use metropolitan city, district, five-digit postal codes, and Korean script labels, including both legacy lot-based and newer road-name formats. Virtual Korea addresses support Hangul charset and mobile-first signup QA.",
      factsTitle: "South Korea Address Testing Notes",
      facts: [
        "Five-digit postal codes are standard.",
        "Road-name and dong-style addresses may coexist in the same product.",
        "Hangul requires UTF-8 across UI, APIs, and print.",
        "Phone fields often follow domestic mobile patterns.",
      ],
      faqs: [
        {
          q: "Postal code validation?",
          a: "Use five-digit rules—distinct from US ZIP and Japan seven-digit formats.",
        },
        {
          q: "Multiple address formats?",
          a: "Allow long street lines or optional subfields for road name vs. dong numbering.",
        },
        {
          q: "Testing use cases?",
          a: "Korean localization, ecommerce shipping, OTP flows, and CRM imports.",
        },
      ],
      metaDescription:
        "Generate South Korea virtual addresses with city, district, postal code, phone, and Hangul name fields.",
    },
  },
  sg: {
    zh: {
      title: "新加坡国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/新加坡",
      intro:
        "新加坡位于马来半岛南端，由新加坡岛及附近小岛组成，是世界重要的港口、金融与航运中心之一。1965 年独立后，实行议会民主的内阁制，人民行动党长期执政，以法治、低腐败与高效治理著称。经济高度外向，依赖转口贸易、金融服务、电子、生物医药、炼油与专业服务，人均国内生产总值居世界前列。多元种族社会以华人为主，兼有马来、印度与其他社群，英语为行政与商业通用语，同时保留华语、马来语、泰米尔语等官方语言。国土狭小但城市化率极高，组屋与私宅并存的住房政策、水资源与粮食进口依赖、区域人才竞争是其长期议题。新加坡邮编为六位数字，地址常简化为建筑名、门牌与邮编，街区字段较少，测试东南亚英文表单时仍须注意与马来西亚、印尼格式的差异。",
      factsTitle: "新加坡概况要点",
      facts: [
        "全球港口与金融中心，经济高度开放、人均产出高。",
        "多元种族社会，英语为主要商务与行政语言。",
        "六位数字邮编，地址行相对简练但建筑名常见。",
        "土地与住房政策严格，城市基础设施高度集约化。",
      ],
      faqs: [
        {
          q: "新加坡邮编几位？",
          a: "六位数字。不要与马来西亚五位邮编或美国 ZIP 混用同一校验器。",
        },
        {
          q: "为什么有些地址没有「州」字段？",
          a: "城邦国家无州省层级，表单应允许省略州字段或固定为国家/城市。",
        },
        {
          q: "新加坡虚拟地址适合哪些测试？",
          a: "适合东南亚英文结账、跨境支付、六位邮编及无州字段的国际地址组件测试。",
        },
      ],
      metaDescription:
        "生成新加坡虚拟地址与身份信息，支持六位邮编、建筑门牌及电话邮箱，适合东南亚表单测试。",
    },
    en: {
      title: "Singapore Virtual Address Format",
      intro:
        "Singapore is a city-state and global hub for finance, shipping, and trade with a multilingual society and six-digit postal codes. Addresses are compact—often block number, street or building name, and postcode—without a state/province layer. Virtual Singapore addresses test ASEAN English flows and city-state form layouts.",
      factsTitle: "Singapore Address Testing Notes",
      facts: [
        "Postal codes are six digits.",
        "No state field is required for most domestic layouts.",
        "Building names may carry routing meaning—avoid over-truncation.",
        "English labels dominate commercial forms but Unicode names still appear.",
      ],
      faqs: [
        {
          q: "Postal code length?",
          a: "Six digits—separate from Malaysia’s five-digit patterns and US ZIP rules.",
        },
        {
          q: "Missing state/province?",
          a: "Expected for Singapore; hard-coding US-style state validators will break forms.",
        },
        {
          q: "Use cases?",
          a: "ASEAN checkout, payments, CRM, and compact international address widgets.",
        },
      ],
      metaDescription:
        "Generate Singapore virtual addresses with six-digit postal code, street, phone, and email fields.",
    },
  },
  th: {
    zh: {
      title: "泰国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/泰国",
      intro:
        "泰国位于中南半岛中部，是东南亚唯一未曾遭西方殖民的国度，曼谷为首都与最大城市，清迈、普吉等地旅游闻名。政体为君主立宪制，国王在传统文化与社会认同中具有崇高地位，议会与内阁负责施政。经济以农业（稻米、橡胶）、制造业、汽车组装、电子、旅游与服务业为支柱，是东盟重要成员与区域性供应链节点。泰语为官方语言，佛教文化深刻影响社会风俗。收入分配、城乡差距、南部穆斯林地区议题及政治周期波动受到关注。泰国邮编为五位数字，地址常含街道、分区、县、府（changwat）等层级，泰文书写需 Unicode 支持，国际化电商测试时应注意府名长度与音译变体。",
      factsTitle: "泰国概况要点",
      facts: [
        "东盟核心旅游与制造基地，曼谷为区域航空与物流枢纽。",
        "君主立宪制，佛教文化在社会生活中影响深远。",
        "地址含府、县等层级，邮编为五位数字。",
        "泰语文字与罗马音转写可能在同一产品中共存。",
      ],
      faqs: [
        {
          q: "泰国邮编几位？",
          a: "一般为五位数字。应单独校验，避免套用其他国家规则。",
        },
        {
          q: "府（province）字段必填吗？",
          a: "多数配送与官方表格需要府与县信息，建议与城市字段一起校验与存储。",
        },
        {
          q: "泰国虚拟地址适合哪些测试？",
          a: "适合东南亚电商、泰语/英语双语界面、旅游预订与跨境物流表单测试。",
        },
      ],
      metaDescription:
        "生成泰国虚拟地址与虚拟身份，支持府、县、五位邮编及泰文姓名字段，适合东南亚表单测试。",
    },
    en: {
      title: "Thailand Virtual Address Format",
      intro:
        "Thailand is a constitutional monarchy in mainland Southeast Asia with Bangkok as its commercial hub and five-digit postal codes. Addresses include province, district, and Thai script lines. Virtual Thailand addresses help test ASEAN ecommerce, bilingual UI, and province-level shipping logic.",
      factsTitle: "Thailand Address Testing Notes",
      facts: [
        "Postal codes are typically five digits.",
        "Province and district layers are common in carriers and government forms.",
        "Thai script needs UTF-8; romanized labels may appear as alternates.",
        "Tourism and retail flows often mix English and Thai field labels.",
      ],
      faqs: [
        {
          q: "Postal code format?",
          a: "Usually five digits—configure separately from six-digit SG or US ZIP rules.",
        },
        {
          q: "Province required?",
          a: "Often yes for delivery—store province with city/district, not as free text only.",
        },
        {
          q: "Testing scenarios?",
          a: "ASEAN checkout, hotel/travel booking, logistics, and Thai localization.",
        },
      ],
      metaDescription:
        "Generate Thailand virtual addresses with province, district, postal code, phone, and email fields.",
    },
  },
  vn: {
    zh: {
      title: "越南国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/越南",
      intro:
        "越南位于中南半岛东部，海岸线漫长，北部与中国接壤，西部与老挝、柬埔寨相邻。历史上经历法国殖民、南北分治与统一，1986 年革新开放后经济高速增长，融入全球供应链，成为新兴制造业与出口基地。政治体制为共产党领导的社会主义共和国，河内为首都，胡志明市为最大经济中心。纺织、电子组装、农业、海产与旅游业是重要产业，外国直接投资与出口加工区遍布南北。越南人口年轻，城镇化加快，基础设施与数字支付快速普及。南海主权、环境问题与工资上涨下的产业升级亦受关注。越南文拉丁化文字（含声调符号）用于地址与姓名，邮编多为六位数字，地址层级含省/直辖市、区/县、坊/社及街道门牌，测试时应支持声调字母与较长行政区划名称。",
      factsTitle: "越南概况要点",
      facts: [
        "革新开放以来制造业与出口增长迅速，人口结构年轻。",
        "河内、胡志明市形成南北双核经济格局。",
        "使用越南语拉丁字母与声调符号，邮编常为六位。",
        "行政区划细分为省、区县、坊社等多级。",
      ],
      faqs: [
        {
          q: "越南邮编几位？",
          a: "常见为六位数字。校验应独立于五位 US ZIP 或部分东盟国家规则。",
        },
        {
          q: "声调符号在地址里要注意什么？",
          a: "省名、街道名含声调，输入框、URL 编码与数据库排序应使用 Unicode，避免去除声调导致重名冲突。",
        },
        {
          q: "越南虚拟地址适合哪些测试？",
          a: "适合东南亚制造供应链相关系统、跨境电商、越南语界面及跨境物流地址录入测试。",
        },
      ],
      metaDescription:
        "生成越南虚拟地址与身份信息，支持省、区、六位邮编及越南语姓名字段，适合东南亚表单测试。",
    },
    en: {
      title: "Vietnam Virtual Address Format",
      intro:
        "Vietnam is a fast-growing Southeast Asian manufacturing hub with Hanoi and Ho Chi Minh City as dual economic poles. Addresses use province, district, ward, street details, and typically six-digit postal codes in Vietnamese Latin script with diacritics. Virtual Vietnam addresses support ASEAN supply-chain apps and localization QA.",
      factsTitle: "Vietnam Address Testing Notes",
      facts: [
        "Postal codes are commonly six digits.",
        "Diacritics in province and street names must persist in storage.",
        "Multiple administrative tiers appear in domestic labels.",
        "Young workforce and mobile adoption favor phone-centric signup tests.",
      ],
      faqs: [
        {
          q: "Postal code length?",
          a: "Often six digits—do not reuse five-digit US or Thailand-only validators.",
        },
        {
          q: "Diacritic handling?",
          a: "Treat names as case- and accent-sensitive; avoid destructive normalization.",
        },
        {
          q: "Use cases?",
          a: "Ecommerce, factory logistics portals, Vietnamese UI, and CRM imports.",
        },
      ],
      metaDescription:
        "Generate Vietnam virtual addresses with province, district, postal code, phone, and email fields.",
    },
  },
  hk: {
    zh: {
      title: "香港地区概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/香港",
      intro:
        "香港位于中国南部珠江口东侧，由香港岛、九龙、新界及众多离岛组成，是国际金融中心、自由贸易港与航运枢纽。1997 年回归后实行「一国两制」，享有高度自治权，普通法传统与独立关税区地位使其连接内地与全球市场。经济以金融服务、贸易物流、专业服务、旅游及高端消费见长，港元与美元联系汇率制度支撑货币稳定。人口密集，住房价格高昂，中英文双语行政与商业环境并存，法治与低税负吸引跨国企业设立亚洲总部。近年来面临产业结构转型、人才竞争、北向融合与人口老龄化等议题。香港地址通常不含邮编，而依赖区（如中环、旺角）、街道、大厦名及楼层室号，国际化表单若强制邮编字段应允许留空或采用占位策略。",
      factsTitle: "香港概况要点",
      facts: [
        "国际金融与贸易中心，实行普通法与独立关税区。",
        "中英文双语社会，地址常无邮编而重区名与大厦名。",
        "人口高度密集，住房与土地成本位居全球前列。",
        "与粤港澳大湾区内地城市联系日益紧密。",
      ],
      faqs: [
        {
          q: "香港地址需要邮编吗？",
          a: "本地邮政系统不依赖邮编，许多表单邮编应为可选；强制五位 ZIP 会导致虚假数据泛滥。",
        },
        {
          q: "区（District）字段有多重要？",
          a: "中环、铜锣湾等区名对本地配送与识别很关键，应与街道、大厦字段一并展示。",
        },
        {
          q: "香港虚拟地址适合哪些测试？",
          a: "适合无邮编地区逻辑、繁体/英文双语表单、跨境支付与大湾区业务地址组件测试。",
        },
      ],
      metaDescription:
        "生成香港虚拟地址与虚拟身份，支持分区、街道、大厦及中英文姓名字段，适合无邮编地区表单测试。",
    },
    en: {
      title: "Hong Kong Virtual Address Format",
      intro:
        "Hong Kong is a major financial and trade hub with bilingual Chinese–English administration and typically no postal code in local addressing. Labels rely on district, street, building, and flat/floor lines. Virtual Hong Kong addresses test optional-postcode logic and dense urban formatting.",
      factsTitle: "Hong Kong Address Testing Notes",
      facts: [
        "Postal code fields are often optional or empty—do not require US ZIP patterns.",
        "District names (Central, Mong Kok, etc.) matter for routing context.",
        "Building and floor/unit lines are standard in dense towers.",
        "Traditional Chinese and English appear together in commercial forms.",
      ],
      faqs: [
        {
          q: "Should postcodes be required?",
          a: "Usually no for local Hong Kong addresses—allow blank or hide the field when country is HK.",
        },
        {
          q: "Key fields to capture?",
          a: "District, street, building name, and flat/floor—avoid oversimplified US-style schemas.",
        },
        {
          q: "Testing scenarios?",
          a: "Cross-border payments, Greater Bay Area products, bilingual UI, and optional-postcode validators.",
        },
      ],
      metaDescription:
        "Generate Hong Kong virtual addresses with district, street, building, phone, and bilingual name fields.",
    },
  },
  my: {
    zh: {
      title: "马来西亚国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/马来西亚",
      intro:
        "马来西亚由马来半岛与婆罗洲北部沙巴、砂拉越组成，热带气候，多元种族社会以马来族、华族、印度族为主，吉隆坡为首都，布城为行政中心。1957 年独立后成为君主立宪联邦，伊斯兰教为国教，马来语为官方语言，英语在商业与教育领域广泛使用。经济从橡胶、锡矿与棕榈油出口发展为电子、石化、伊斯兰金融与服务业并重的中等收入国家，依斯干达与槟城等地吸引外资制造。种族优惠政策、政治联盟制度及东西马发展差距是长期社会议题。马来西亚邮编为五位数字，地址含州（negeri）、城市、邮编及「Jalan」等马来文街道前缀，测试多语言电商时宜同时覆盖马来文、英文与华文地名变体。",
      factsTitle: "马来西亚概况要点",
      facts: [
        "联邦君主立宪，多元种族与宗教并存的社会结构。",
        "棕榈油、电子制造、旅游与伊斯兰金融为经济支柱。",
        "邮编五位，州字段在配送与行政统计中普遍使用。",
        "半岛与东马（沙巴、砂拉越）地址习惯略有差异。",
      ],
      faqs: [
        {
          q: "马来西亚邮编几位？",
          a: "五位数字。与新加坡六位、越南六位规则不同，应单独配置。",
        },
        {
          q: "州（Negeri）字段必填吗？",
          a: "多数物流与官方表格需要州与邮编组合验证，不应省略州字段。",
        },
        {
          q: "马来西亚虚拟地址适合哪些测试？",
          a: "适合东盟多语言电商、州下拉列表、五位邮编及跨境对华、对新贸易表单测试。",
        },
      ],
      metaDescription:
        "生成马来西亚虚拟地址与身份信息，支持州、城市、五位邮编及多语言姓名字段，适合东盟表单测试。",
    },
    en: {
      title: "Malaysia Virtual Address Format",
      intro:
        "Malaysia is a federal constitutional monarchy in Southeast Asia with five-digit postal codes, state (negeri) fields, and Malay–English bilingual commerce. Addresses often prefix streets with Jalan and similar tokens. Virtual Malaysia addresses support ASEAN multilingual checkout and state/postcode validation.",
      factsTitle: "Malaysia Address Testing Notes",
      facts: [
        "Postal codes are five digits.",
        "State selectors should list peninsular and East Malaysia states correctly.",
        "Malay and English labels may appear in the same form.",
        "Do not confuse with Singapore six-digit or US ZIP rules.",
      ],
      faqs: [
        {
          q: "Postal code validation?",
          a: "Five digits—separate rules from Singapore and Vietnam.",
        },
        {
          q: "Is state mandatory?",
          a: "Usually yes for carriers and tax—pair state with city and postcode.",
        },
        {
          q: "Use cases?",
          a: "ASEAN ecommerce, state dropdown QA, and bilingual CRM address entry.",
        },
      ],
      metaDescription:
        "Generate Malaysia virtual addresses with state, city, postal code, phone, and email fields.",
    },
  },
  ph: {
    zh: {
      title: "菲律宾国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/菲律宾",
      intro:
        "菲律宾由吕宋、米沙鄢、棉兰老等七千多岛屿组成，位于西太平洋，曾是西班牙与美国殖民地，独立后成为总统制共和国。马尼拉大都会区为政治与经济核心，宿务、达沃等城市亦为区域中心。人口年轻且英语普及率高，劳务输出与业务流程外包产业发达，海外汇款对经济支撑显著。经济以服务业、农业、电子制造与矿业为主，近年来吸引东盟内制造业转移。自然灾害（台风、地震）频繁，南海权益与南部摩洛地区和平进程是安全与政治议题。菲律宾地址层级含大区、省、市/自治市、描笼涯（barangay）及五位 ZIP 码，英语与菲律宾语并存，测试时应支持较长行政区划链与 barangay 字段。",
      factsTitle: "菲律宾概况要点",
      facts: [
        "群岛国家，人口众多且英语在西太平洋地区普遍使用。",
        "服务业、BPO 产业与海外务工人员汇款对经济影响大。",
        "地址含省、市及描笼涯层级，ZIP 为四位或五位数字。",
        "台风等自然灾害风险高，物流时效测试需考虑地理因素。",
      ],
      faqs: [
        {
          q: "菲律宾 ZIP 是几位？",
          a: "常见为四位或五位数字，马尼拉等大都会区有特定编码段，不应仅按美国 ZIP+4 处理。",
        },
        {
          q: "Barangay 字段需要吗？",
          a: "本地邮政与部分政府服务依赖描笼涯，国际化表单至少应预留扩展字段或长街道行。",
        },
        {
          q: "菲律宾虚拟地址适合哪些测试？",
          a: "适合英文为主的外包与出海产品、东南亚物流、长行政区划链及移动端注册测试。",
        },
      ],
      metaDescription:
        "生成菲律宾虚拟地址与虚拟身份，支持省、市、ZIP 及配套电话邮箱字段，适合东南亚英文表单测试。",
    },
    en: {
      title: "Philippines Virtual Address Format",
      intro:
        "The Philippines is an archipelagic republic with high English proficiency, young demographics, and administrative layers from region down to barangay. Postal codes are typically four or five digits. Virtual Philippines addresses help test long admin chains, English-language ASEAN flows, and BPO-style registration forms.",
      factsTitle: "Philippines Address Testing Notes",
      facts: [
        "ZIP codes are often four or five digits.",
        "Province, city, and barangay levels appear in domestic addressing.",
        "English labels are common in commercial software.",
        "Island geography may affect shipping SLA logic in your product rules.",
      ],
      faqs: [
        {
          q: "ZIP code length?",
          a: "Allow four- or five-digit patterns—do not assume nine-digit US ZIP+4 only.",
        },
        {
          q: "Barangay field?",
          a: "Many local contexts need it—support optional barangay or a long address line.",
        },
        {
          q: "Testing scenarios?",
          a: "English ASEAN signup, logistics, payroll/remittance UIs, and mobile onboarding.",
        },
      ],
      metaDescription:
        "Generate Philippines virtual addresses with province, city, ZIP, phone, and email fields for QA.",
    },
  },
};