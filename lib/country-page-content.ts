import type { AddressRegion } from "./address-data";
import { EXTENDED_COUNTRY_PAGE_CONTENT } from "./country-page-content-extended";

export type CountryPageContent = {
  title: string;
  wikipediaZhHref?: string;
  intro: string;
  factsTitle: string;
  facts: string[];
  faqs: { q: string; a: string }[];
  metaDescription: string;
};

type SupportedCountryRegion = Exclude<AddressRegion, "us">;

const CONTENT: Partial<
  Record<
    SupportedCountryRegion,
    { zh: CountryPageContent; en: CountryPageContent }
  >
> = {
  gb: {
    zh: {
      title: "英国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/英国",
      intro:
        "英国位于欧洲西北部，由英格兰、苏格兰、威尔士和北爱尔兰组成，首都伦敦是全球金融、文化和交通中心之一。英国历史上经历盎格鲁-撒克逊、诺曼征服、工业革命和大英帝国扩张，对现代议会制度、普通法、英语传播、海洋贸易和近代工业化产生深远影响。文化上，英国拥有莎士比亚文学、牛津剑桥教育传统、摇滚音乐、足球和多元移民社区。经济以服务业为主，金融、创意产业、高等教育、医药研发和专业服务占重要地位，制造业和能源产业仍具基础。政治制度为君主立宪制和议会民主，社会福利、医疗 NHS、区域自治和脱欧后的贸易政策长期受到关注。人口主要集中在伦敦、英格兰东南部和各大城市圈，居民收入水平整体较高，但地区之间存在明显差异。近年来英国也面对生产率增长放缓、生活成本上升、区域再平衡和移民政策调整等挑战。",
      factsTitle: "英国概况要点",
      facts: [
        "政治制度为君主立宪制，议会和内阁在国家治理中居核心地位。",
        "伦敦是欧洲重要金融中心，服务业、教育和创意产业发达。",
        "英国文化输出强，文学、音乐、足球和影视产业影响广泛。",
        "人口和收入高度集中于伦敦及英格兰东南部，区域差距明显。",
      ],
      faqs: [
        {
          q: "英国虚拟地址的邮编格式有什么特点？",
          a: "英国邮编通常由字母和数字组成，并在中间保留空格，例如 SW1A 2AA。测试表单时应确认系统不会错误地只接受纯数字邮编。",
        },
        {
          q: "英国地址里的郡字段一定要填写吗？",
          a: "不一定。部分英国地址可以只依赖城市和邮编完成识别，但许多国际表单仍会要求 county 或 region 字段，因此保留该字段更适合测试。",
        },
        {
          q: "英国虚拟地址适合哪些场景？",
          a: "适合注册、结账、物流、CRM 和国际化地址表单测试，不建议用于任何真实身份认证或违反服务条款的用途。",
        },
      ],
      metaDescription:
        "生成英国虚拟地址与虚拟身份，支持英国邮编、城市、郡、电话、邮箱等字段，适合国际化表单和开发测试。",
    },
    en: {
      title: "UK Virtual Address Format",
      intro:
        "UK addresses usually include a building number, street, town or city, county, and postcode. The postcode is the most distinctive part of the format, often combining letters and numbers such as SW1A 2AA. UK virtual addresses are useful for testing postcode validation, county fields, checkout forms, and international address layouts.",
      factsTitle: "UK Address Testing Notes",
      facts: [
        "Postcodes often include an outward code and inward code separated by a space.",
        "County may appear as county, region, or administrative area in forms.",
        "London, Manchester, and Birmingham are common city examples for UI testing.",
        "Paired identity data helps test English names, phone numbers, and emails together.",
      ],
      faqs: [
        {
          q: "What is special about UK postcode validation?",
          a: "UK postcodes combine letters and numbers and normally include a space, so forms should not assume a numeric-only postal code.",
        },
        {
          q: "Is the county field always required in UK addresses?",
          a: "Not always. Many UK addresses can be resolved by city and postcode, but international forms often still ask for county or region.",
        },
        {
          q: "When should I use a UK virtual address?",
          a: "Use it for signup, checkout, shipping, CRM, and internationalization testing. Do not use generated data for real identity verification or policy violations.",
        },
      ],
      metaDescription:
        "Generate UK virtual addresses and identity details with postcode, city, county, phone, and email fields for international form testing.",
    },
  },
  ca: {
    zh: {
      title: "加拿大国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/加拿大",
      intro:
        "加拿大位于北美洲北部，是世界面积第二大的国家，拥有辽阔森林、湖泊、草原、北极地区和东西两岸海岸线。其历史融合原住民文化、法国殖民、英国殖民和现代联邦国家建设，形成英语和法语并行、多元移民共存的社会特征。加拿大政治制度为联邦制议会民主和君主立宪制，各省在教育、医疗和地方政策中拥有较大权力。经济以资源、能源、农业、制造业、金融、科技和服务业共同支撑，石油、天然气、木材、矿产和粮食出口具有重要地位。多伦多、温哥华、蒙特利尔、卡尔加里等城市人口集中，生活质量高但住房成本上升明显。加拿大人均收入和社会福利水平较高，公共医疗、教育体系、移民政策和环境保护是其国家形象的重要组成部分。同时，加拿大也在处理原住民权益、能源转型、移民承载能力和城乡发展差异等长期议题。",
      factsTitle: "加拿大概况要点",
      facts: [
        "加拿大是联邦制国家，英语和法语均具有重要官方地位。",
        "资源、能源、农业、金融和科技服务共同构成经济基础。",
        "人口集中在美加边境附近的大城市带，北部地区地广人稀。",
        "公共医疗和移民体系完善，但主要城市住房成本压力较大。",
      ],
      faqs: [
        {
          q: "加拿大邮编可以按美国 ZIP Code 校验吗？",
          a: "不可以。加拿大邮编包含字母和数字，常见格式是 A1A 1A1，如果只允许五位数字会导致加拿大地址无法提交。",
        },
        {
          q: "加拿大地址里的省份字段重要吗？",
          a: "重要。省份通常影响税费、配送和区域展示，测试时应确认省份字段能和城市、邮编一起正常保存。",
        },
        {
          q: "加拿大虚拟地址适合哪些测试？",
          a: "适合跨境电商、物流、税费估算、注册表单和 CRM 地址录入测试。",
        },
      ],
      metaDescription:
        "生成加拿大虚拟地址与身份信息，支持省份、城市、A1A 1A1 格式邮编、电话和邮箱字段，适合北美表单测试。",
    },
    en: {
      title: "Canada Virtual Address Format",
      intro:
        "Canadian addresses typically contain a street, city, province, and postal code. The postal code follows an alternating letter-number pattern such as K1A 0A6, which differs from the numeric ZIP codes used in the United States. Canadian virtual addresses are useful for province selectors, bilingual forms, and North American checkout testing.",
      factsTitle: "Canada Address Testing Notes",
      facts: [
        "Postal codes commonly use the A1A 1A1 pattern with a space.",
        "Province fields may contain Ontario, Quebec, British Columbia, and other provinces.",
        "Canadian forms may need to support both English and French address contexts.",
        "Useful for comparing US ZIP validation with Canadian postal code validation.",
      ],
      faqs: [
        {
          q: "Can Canadian postal codes be validated like US ZIP codes?",
          a: "No. Canadian postal codes include letters and numbers, so numeric-only ZIP validation will reject valid Canadian-style input.",
        },
        {
          q: "Why does the province field matter?",
          a: "Province often affects tax, shipping, and regional display logic, so it should be stored and validated with the city and postal code.",
        },
        {
          q: "What can I test with Canada virtual addresses?",
          a: "They are useful for ecommerce, shipping, tax estimation, signup forms, and CRM address entry workflows.",
        },
      ],
      metaDescription:
        "Generate Canada virtual addresses and identity details with province, city, A1A 1A1 postal code, phone, and email fields.",
    },
  },
  au: {
    zh: {
      title: "澳大利亚国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/澳大利亚",
      intro:
        "澳大利亚位于南半球，是由澳大利亚大陆、塔斯马尼亚岛及周边岛屿组成的联邦国家，地理上拥有海岸城市、内陆荒漠、热带雨林和大堡礁等多样景观。其历史包括澳大利亚原住民长期文明、英国殖民、淘金潮、联邦成立和现代多元移民社会形成。政治制度为联邦议会民主和君主立宪制，各州和领地在教育、交通、医疗等方面有较大自治权。经济以矿产资源、农业、教育、旅游、金融服务和专业服务为支柱，铁矿石、煤炭、天然气和农产品出口影响巨大。人口主要集中在悉尼、墨尔本、布里斯班、珀斯、阿德莱德等沿海城市，内陆地区人口稀少。澳大利亚人均收入较高，社会福利较完善，但住房、气候变化、水资源和原住民权益仍是重要议题。其与亚太地区联系紧密，教育出口、移民结构和资源贸易也持续影响国家发展方向。",
      factsTitle: "澳大利亚概况要点",
      facts: [
        "澳大利亚为联邦制国家，州和领地拥有较大地方治理权。",
        "矿产、农业、教育、旅游和金融服务是经济核心板块。",
        "人口高度集中于沿海大城市，内陆地区面积广阔但人口较少。",
        "收入水平较高，住房成本、气候变化和原住民权益备受关注。",
      ],
      faqs: [
        {
          q: "澳大利亚邮编一般是几位？",
          a: "通常是四位数字。测试系统时应避免把所有国家都按五位或六位邮编处理。",
        },
        {
          q: "澳大利亚地址中的 suburb 是什么？",
          a: "suburb 可理解为郊区或本地地名，很多表单会把它放在 city 字段中，需要在 UI 和接口里保持兼容。",
        },
        {
          q: "澳大利亚虚拟地址适合什么用途？",
          a: "适合国际电商、物流地址、地区税费、账户注册和英文地址布局测试。",
        },
      ],
      metaDescription:
        "生成澳大利亚虚拟地址与身份信息，支持州/领地、城市、四位邮编、电话和邮箱字段，适合国际物流和表单测试。",
    },
    en: {
      title: "Australia Virtual Address Format",
      intro:
        "Australian addresses usually include a street, suburb or city, state or territory, and a four-digit postcode. State abbreviations such as NSW, VIC, QLD, and WA are common in forms. Australian virtual addresses are useful for international shipping, state mapping, and postcode validation tests.",
      factsTitle: "Australia Address Testing Notes",
      facts: [
        "Postcodes are usually four digits, such as 2000, 3000, or 4000.",
        "State or territory may appear as a full name or abbreviation.",
        "Suburb is common in Australian addresses and is often mapped to city fields.",
        "Useful for shipping forms and regional tax or delivery logic.",
      ],
      faqs: [
        {
          q: "How many digits are Australian postcodes?",
          a: "Australian postcodes are usually four digits, so forms should not assume five-digit or six-digit postal codes globally.",
        },
        {
          q: "What does suburb mean in Australian addresses?",
          a: "Suburb is a locality field and is often treated like a city field in international forms.",
        },
        {
          q: "What are Australia virtual addresses useful for?",
          a: "They are useful for ecommerce, shipping, tax logic, account signup, and English address layout testing.",
        },
      ],
      metaDescription:
        "Generate Australia virtual addresses and identity details with state, city or suburb, four-digit postcode, phone, and email fields.",
    },
  },
  de: {
    zh: {
      title: "德国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/德国",
      intro:
        "德国位于欧洲中部，是欧盟人口和经济规模最大的成员国之一。德国历史经历神圣罗马帝国、普鲁士崛起、两次世界大战、东西德分裂与统一，对欧洲政治、工业、哲学、音乐和科技发展影响深远。现代德国实行联邦议会民主制，各联邦州在教育、警务、文化等领域拥有重要权限。经济以制造业、汽车、机械、化工、电子、金融和出口贸易闻名，中小企业体系和职业教育制度是其产业竞争力的重要基础。德国文化强调规则、工程精神、古典音乐、哲学传统和地方节庆，也拥有多元移民社会。人口主要分布在莱茵-鲁尔、柏林、慕尼黑、汉堡、法兰克福等城市和工业区，收入水平较高，社会保障体系完善，但老龄化、能源转型和移民融合是长期政策议题。作为欧洲核心国家，德国的财政纪律、产业政策和对欧盟事务的态度也常影响周边国家。",
      factsTitle: "德国概况要点",
      facts: [
        "德国实行联邦议会民主制，各联邦州在教育和文化上有较大权力。",
        "汽车、机械、化工和高端制造是德国经济的重要支柱。",
        "人口分布在多个城市群和工业区，区域发展较均衡。",
        "收入和社会保障水平较高，老龄化与能源转型压力持续存在。",
      ],
      faqs: [
        {
          q: "德国地址的邮编格式是什么？",
          a: "德国邮编通常是五位数字，例如 10117。很多表单会显示为“邮编 + 城市”的顺序。",
        },
        {
          q: "德国地址是否需要州字段？",
          a: "多数普通表单不一定需要州字段，但地区字段仍可能用于统计、配送或税务逻辑。",
        },
        {
          q: "德国虚拟地址适合哪些测试？",
          a: "适合发票、账单地址、欧盟结账流程、德语字符和欧洲地址顺序测试。",
        },
      ],
      metaDescription:
        "生成德国虚拟地址与身份信息，支持街道、城市、五位邮编、电话和邮箱字段，适合欧盟账单和表单测试。",
    },
    en: {
      title: "Germany Virtual Address Format",
      intro:
        "German addresses typically include a street, house number, five-digit postal code, and city. The postal code often appears before the city, such as 10117 Berlin. German virtual addresses are useful for testing European address order, long street names, German characters, and billing forms.",
      factsTitle: "Germany Address Testing Notes",
      facts: [
        "German postal codes are usually five digits.",
        "Street names may include German characters or long compound words.",
        "House numbers commonly belong with the street field.",
        "Useful for EU billing addresses, invoices, and cross-border checkout flows.",
      ],
      faqs: [
        {
          q: "What format do German postal codes use?",
          a: "German postal codes are usually five digits and often appear before the city name.",
        },
        {
          q: "Do German addresses require a state field?",
          a: "Many forms do not require it for normal address entry, but region fields may still be used for analytics, delivery, or tax logic.",
        },
        {
          q: "What should I test with Germany virtual addresses?",
          a: "They are useful for invoices, billing forms, EU checkout flows, German characters, and European address ordering.",
        },
      ],
      metaDescription:
        "Generate Germany virtual addresses and identity details with street, city, five-digit postal code, phone, and email fields.",
    },
  },
  fr: {
    zh: {
      title: "法国国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/法国",
      intro:
        "法国位于西欧，拥有大西洋、地中海、阿尔卑斯山和广阔平原等多样地理环境，巴黎是其政治、经济、文化和交通中心。法国历史从法兰克王国、绝对君主制、法国大革命、拿破仑时代到现代第五共和国，对欧洲政治制度、人权理念、艺术、文学和法律体系产生重要影响。法国实行半总统制，中央政府影响力较强，同时地方大区承担区域发展职责。经济结构多元，航空航天、奢侈品、农业食品、旅游、核能、汽车、金融和文化产业都具有全球影响力。法国文化强调美食、时尚、电影、哲学、文学和公共生活品质。人口集中在巴黎大区、里昂、马赛、图卢兹、里尔等城市，收入水平较高，社会福利完善，但失业、养老金改革、移民融合和区域不平衡常引发公共讨论。法国还通过欧盟、法语国家组织和海外领地保持广泛国际影响力。",
      factsTitle: "法国概况要点",
      facts: [
        "法国实行半总统制，中央政府在国家治理中影响力较强。",
        "旅游、奢侈品、航空航天、农业食品和文化产业具有全球竞争力。",
        "法国文化重视美食、艺术、文学、电影和公共生活品质。",
        "收入和福利水平较高，但养老金、就业和移民议题争议较多。",
      ],
      faqs: [
        {
          q: "法国邮编一般是什么格式？",
          a: "法国邮编通常是五位数字，巴黎等城市会有多个邮编区域。",
        },
        {
          q: "法国地址测试要注意字符编码吗？",
          a: "需要。法语地址可能包含 é、è、ç 等字符，表单、数据库和邮件模板都应支持 Unicode。",
        },
        {
          q: "法国虚拟地址适合哪些场景？",
          a: "适合法语注册页、账单地址、欧盟结账流程、CRM 和多语言地址显示测试。",
        },
      ],
      metaDescription:
        "生成法国虚拟地址与身份信息，支持街道、城市、五位邮编、电话和邮箱字段，适合法语和欧盟表单测试。",
    },
    en: {
      title: "France Virtual Address Format",
      intro:
        "French addresses usually include a street, five-digit postal code, and city. A common layout places the street first and the postal code plus city afterward. French virtual addresses are useful for testing accented characters, EU postal fields, billing forms, and multilingual address displays.",
      factsTitle: "France Address Testing Notes",
      facts: [
        "French postal codes are usually five digits, such as 75008.",
        "Street and city names may contain accented characters and require Unicode support.",
        "Rue, Avenue, and Boulevard are common street type labels.",
        "Useful for French UI, EU checkout, and billing address tests.",
      ],
      faqs: [
        {
          q: "What format do French postal codes use?",
          a: "French postal codes are usually five digits, and large cities may have multiple postal code areas.",
        },
        {
          q: "Do French addresses require Unicode support?",
          a: "Yes. French names may include characters such as é, è, and ç, so forms, databases, and templates should support Unicode.",
        },
        {
          q: "What are France virtual addresses useful for?",
          a: "They help test French signup pages, billing addresses, EU checkout flows, CRM entry, and multilingual address display.",
        },
      ],
      metaDescription:
        "Generate France virtual addresses and identity details with street, city, five-digit postal code, phone, and email fields.",
    },
  },
  nl: {
    zh: {
      title: "荷兰国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/荷兰",
      intro:
        "荷兰位于欧洲西北部，地势低平，河流、运河、圩田和海堤构成独特地理景观，鹿特丹港和阿姆斯特丹长期连接欧洲贸易网络。荷兰历史上经历海上贸易扩张、荷兰共和国黄金时代、殖民贸易和现代福利国家建设，在航运、金融、绘画、科学和国际法方面影响显著。现代荷兰实行君主立宪制和议会民主，政治上以多党联合政府、社会协商和地方治理为特点。经济高度开放，物流、港口、农业科技、半导体设备、金融、创意产业和国际贸易发达。荷兰文化以宽容、务实、骑行城市、博物馆和设计传统著称。人口密度高，兰斯塔德城市群集中了阿姆斯特丹、鹿特丹、海牙和乌得勒支等核心城市，居民收入较高，但住房紧张、土地利用和气候适应是重要议题。由于国土低于海平面的区域较多，水利治理和城市规划也长期塑造国家发展模式。",
      factsTitle: "荷兰概况要点",
      facts: [
        "荷兰地势低平，海堤、运河和圩田是其地理和工程特色。",
        "港口物流、农业科技、金融和国际贸易支撑开放型经济。",
        "人口密度高，兰斯塔德城市群是经济和人口核心区域。",
        "收入水平较高，但住房紧张和气候适应压力突出。",
      ],
      faqs: [
        {
          q: "荷兰邮编是纯数字吗？",
          a: "不是。荷兰邮编通常由四位数字和两个字母组成，例如 1012 JS。",
        },
        {
          q: "荷兰地址里的门牌号重要吗？",
          a: "重要。街道和门牌号组合是定位地址的关键，测试时应确认门牌号不会被遗漏或错误拆分。",
        },
        {
          q: "荷兰虚拟地址适合哪些测试？",
          a: "适合欧盟结账、物流表单、混合邮编校验、CRM 地址录入和国际化 UI 测试。",
        },
      ],
      metaDescription:
        "生成荷兰虚拟地址与身份信息，支持街道、城市、四位数字加字母邮编、电话和邮箱字段，适合欧盟表单测试。",
    },
    en: {
      title: "Netherlands Virtual Address Format",
      intro:
        "Dutch addresses usually include a street, house number, postal code, and city. Postal codes often use four digits followed by two letters, such as 1012 JS Amsterdam. Netherlands virtual addresses are useful for testing alphanumeric postal codes, European address order, and international checkout forms.",
      factsTitle: "Netherlands Address Testing Notes",
      facts: [
        "Dutch postal codes often use the 1234 AB pattern.",
        "Postal code and city are commonly displayed on the same line.",
        "Street and house number together are important for delivery addresses.",
        "Useful for mixed postal code validation and EU-localized forms.",
      ],
      faqs: [
        {
          q: "Are Dutch postal codes numeric only?",
          a: "No. Dutch postal codes usually contain four digits followed by two letters, such as 1012 JS.",
        },
        {
          q: "Why does the house number matter?",
          a: "The street and house number together identify the delivery location, so forms should not drop or merge the house number incorrectly.",
        },
        {
          q: "What can I test with Netherlands virtual addresses?",
          a: "They are useful for EU checkout, shipping forms, alphanumeric postal code validation, CRM entry, and internationalized UI testing.",
        },
      ],
      metaDescription:
        "Generate Netherlands virtual addresses and identity details with street, city, alphanumeric postal code, phone, and email fields.",
    },
  },
  es: {
    zh: {
      title: "西班牙国家概况",
      wikipediaZhHref: "https://zh.wikipedia.org/wiki/西班牙",
      intro:
        "西班牙位于欧洲西南部伊比利亚半岛，拥有地中海、大西洋海岸、高原、山脉和群岛等多样地理环境，马德里是政治中心，巴塞罗那、瓦伦西亚、塞维利亚等城市在经济和文化上具有重要地位。西班牙历史融合罗马、哥特、伊斯兰安达卢斯、天主教王国统一、海外帝国和现代民主转型等阶段，形成丰富的建筑、语言、宗教和地方文化。政治制度为议会君主制，自治区制度使加泰罗尼亚、巴斯克、加利西亚等地区拥有较强地方身份。经济以旅游、汽车、农业食品、可再生能源、金融和服务业为重要支柱。西班牙文化以弗拉明戈、足球、美食、节庆和艺术传统闻名。人口主要集中在马德里、加泰罗尼亚、安达卢西亚和沿海城市，收入水平在西欧中等偏上，青年就业和地区差异是长期议题。西班牙也积极参与欧盟事务，旅游复苏、绿色能源和地方自治关系持续影响公共政策。",
      factsTitle: "西班牙概况要点",
      facts: [
        "西班牙实行议会君主制，自治区制度赋予地方较强自治权。",
        "旅游、汽车、农业食品、可再生能源和服务业是经济支柱。",
        "文化多元，地方语言、足球、美食、节庆和艺术传统鲜明。",
        "收入水平处于西欧中等偏上，青年就业和区域差异较受关注。",
      ],
      faqs: [
        {
          q: "西班牙邮编一般是什么格式？",
          a: "西班牙邮编通常是五位数字，前两位常可对应省份区域。",
        },
        {
          q: "西班牙地址需要省份字段吗？",
          a: "很多表单会要求省份或地区字段，用于配送、税务或地址标准化，因此建议测试该字段。",
        },
        {
          q: "西班牙虚拟地址适合哪些用途？",
          a: "适合西语表单、国际结账、物流地址、账单信息和 CRM 地址录入测试。",
        },
      ],
      metaDescription:
        "生成西班牙虚拟地址与身份信息，支持省份、城市、五位邮编、电话和邮箱字段，适合西语和欧盟表单测试。",
    },
    en: {
      title: "Spain Virtual Address Format",
      intro:
        "Spanish addresses usually include a street, house number, five-digit postal code, city, and province. Spain virtual addresses are useful for testing Spanish characters, province fields, European postal codes, checkout flows, and billing address workflows.",
      factsTitle: "Spain Address Testing Notes",
      facts: [
        "Spanish postal codes are usually five digits, with the first two often related to the province.",
        "Calle, Avenida, and Plaza are common street type labels.",
        "City and province fields often appear together in Spanish address forms.",
        "Spanish text and longer place names require good UI wrapping.",
      ],
      faqs: [
        {
          q: "What format do Spanish postal codes use?",
          a: "Spanish postal codes are usually five digits, and the first two digits often correspond to a province area.",
        },
        {
          q: "Do Spanish forms need a province field?",
          a: "Many forms ask for province or region for shipping, tax, or normalization logic, so it is worth testing.",
        },
        {
          q: "What are Spain virtual addresses useful for?",
          a: "They are useful for Spanish forms, international checkout, shipping addresses, billing information, and CRM address entry testing.",
        },
      ],
      metaDescription:
        "Generate Spain virtual addresses and identity details with province, city, five-digit postal code, phone, and email fields.",
    },
  },
  ...EXTENDED_COUNTRY_PAGE_CONTENT,
};

export const getCountryPageContent = (
  region: AddressRegion,
  locale: string
): CountryPageContent | undefined => {
  if (region === "us") return undefined;
  const loc = locale === "zh" ? "zh" : "en";
  const rich = CONTENT[region as SupportedCountryRegion];
  return rich?.[loc];
};
